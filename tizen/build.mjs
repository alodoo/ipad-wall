// Packs and signs the TV's own app: node tizen/build.mjs [--out file.wgt]
//
// Needs, outside the repository (it is public), the folder in PARED_TIZEN (default ~/.pared-tizen) with
//   ajustes.json       { "calendarUrl": "https://script.google.com/macros/s/…/exec" }   optional: the wall can also be connected by hand
//   tizen-developer-ca.cer, tizen-developer-ca-privatekey.pem, tizen-distributor-signer.p12   the public ones of Tizen Studio
//   author.key, author.crt   made here the first time; keep them: the TV only updates an app signed by the same author
// TVs before 2023 (Tizen 7) take an app signed like this in developer mode, with no Samsung account.
import { createHash, createSign, X509Certificate } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { homedir, tmpdir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const KEYS = process.env.PARED_TIZEN || join(homedir(), '.pared-tizen');
const arg = process.argv.indexOf('--out');
const OUT = resolve(arg > 0 ? process.argv[arg + 1] : 'Pared.wgt');
const openssl = (...a) => execFileSync('openssl', a, { cwd: KEYS, stdio: ['ignore', 'pipe', 'pipe'] }).toString();
// The passwords of Tizen Studio's own test certificates: the same for everybody, published by Samsung (@tizentv/webide-common-tizentv)
const CA_PASS = 'tizencertificatefordevelopercaroqkfwk', DISTRIBUTOR_PASS = 'tizenpkcs12passfordsigner';

/* ---------- certificates ---------- */
const pems = (text) => text.match(/-----BEGIN CERTIFICATE-----[\s\S]+?-----END CERTIFICATE-----/g) ?? [];
function author() {
  if (!existsSync(join(KEYS, 'author.key'))) {
    openssl('genrsa', '-out', 'author.key', '2048');
    openssl('req', '-new', '-key', 'author.key', '-subj', '/CN=Pared/O=Pared/C=ES', '-out', 'author.csr');
    writeFileSync(join(KEYS, 'author.ext'), 'basicConstraints=CA:TRUE\nkeyUsage=keyCertSign,digitalSignature,nonRepudiation,keyEncipherment,dataEncipherment\nextendedKeyUsage=codeSigning\n');
    openssl('x509', '-req', '-in', 'author.csr', '-CA', 'tizen-developer-ca.cer', '-CAkey', 'tizen-developer-ca-privatekey.pem', '-passin', `pass:${CA_PASS}`,
      '-set_serial', String(Date.now()), '-days', '2920', '-sha256', '-extfile', 'author.ext', '-out', 'author.crt');
  }
  return { key: readFileSync(join(KEYS, 'author.key'), 'utf8'), chain: [...pems(readFileSync(join(KEYS, 'author.crt'), 'utf8')), pems(readFileSync(join(KEYS, 'tizen-developer-ca.cer'), 'utf8'))[0]] };
}
function distributor() {
  const p12 = (...a) => openssl('pkcs12', '-in', 'tizen-distributor-signer.p12', '-passin', `pass:${DISTRIBUTOR_PASS}`, '-legacy', ...a);
  return { key: p12('-nocerts', '-nodes'), chain: [...pems(p12('-clcerts', '-nokeys')), ...pems(p12('-cacerts', '-nokeys'))] };
}

/* ---------- signature (W3C widgets-digsig, as Tizen Studio writes it) ---------- */
const sha = (data) => createHash('sha256').update(data).digest('base64');
const files = (dir, base = dir) => readdirSync(dir).filter((f) => !f.startsWith('.')).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? files(p, base) : [relative(base, p).replace(/\\/g, '/')];
}).sort();
const object = (id, role) => `<Object Id="prop"><SignatureProperties xmlns:dsp="http://www.w3.org/2009/xmldsig-properties"><SignatureProperty Id="profile" Target="#${id}"><dsp:Profile URI="http://www.w3.org/ns/widgets-digsig#profile"></dsp:Profile></SignatureProperty><SignatureProperty Id="role" Target="#${id}"><dsp:Role URI="http://www.w3.org/ns/widgets-digsig#role-${role}"></dsp:Role></SignatureProperty><SignatureProperty Id="identifier" Target="#${id}"><dsp:Identifier></dsp:Identifier></SignatureProperty></SignatureProperties></Object>`;
/** The object as canonical XML writes it: with the namespace of the signature around it. */
const canonical = (o) => o.replace('<Object Id', '<Object xmlns="http://www.w3.org/2000/09/xmldsig#" Id');

function sign(dir, name, id, role, who) {
  const NS = 'xmlns="http://www.w3.org/2000/09/xmldsig#"', o = object(id, role);
  const ref = (uri, digest, more = '') => `<Reference URI="${uri}">\n${more}<DigestMethod Algorithm="http://www.w3.org/2001/04/xmlenc#sha256"></DigestMethod>\n<DigestValue>${digest}</DigestValue>\n</Reference>\n`;
  const list = files(dir).filter((f) => !/^signature\d+\.xml$/.test(f) && !(role === 'author' && f === 'author-signature.xml'));
  const info = '\n<CanonicalizationMethod Algorithm="http://www.w3.org/2001/10/xml-exc-c14n#"></CanonicalizationMethod>\n'
    + '<SignatureMethod Algorithm="http://www.w3.org/2001/04/xmldsig-more#rsa-sha256"></SignatureMethod>\n'
    + list.map((f) => ref(encodeURIComponent(f), sha(readFileSync(join(dir, f))))).join('')
    + ref('#prop', sha(canonical(o)), '<Transforms>\n<Transform Algorithm="http://www.w3.org/2006/12/xml-c14n11"></Transform>\n</Transforms>\n');
  const value = createSign('RSA-SHA256').update(`<SignedInfo ${NS}>${info}</SignedInfo>`).sign(who.key, 'base64');
  const certs = who.chain.map((c) => `<X509Certificate>\n${new X509Certificate(c).raw.toString('base64').match(/.{1,64}/g).join('\n')}\n</X509Certificate>\n`).join('');
  writeFileSync(join(dir, name), `<Signature ${NS} Id="${id}">\n<SignedInfo>${info}</SignedInfo>\n<SignatureValue>${value}</SignatureValue><KeyInfo><X509Data>\n${certs}</X509Data>\n</KeyInfo>\n${o}\n</Signature>\n`);
}

/* ---------- pack ---------- */
const dir = mkdtempSync(join(tmpdir(), 'pared-'));
try {
  cpSync(join(HERE, 'app'), dir, { recursive: true });
  const own = join(KEYS, 'ajustes.json'), settings = existsSync(own) ? JSON.parse(readFileSync(own, 'utf8')) : {};
  writeFileSync(join(dir, 'ajustes.js'), `window.AJUSTES = ${JSON.stringify(settings)};\n`);
  sign(dir, 'author-signature.xml', 'AuthorSignature', 'author', author());
  sign(dir, 'signature1.xml', 'DistributorSignature', 'distributor', distributor());
  rmSync(OUT, { force: true });
  mkdirSync(dirname(OUT), { recursive: true });
  execFileSync('zip', ['-X', '-q', OUT, ...files(dir)], { cwd: dir });
  console.log(`${OUT} · ${(statSync(OUT).size / 1024).toFixed(0)} KB · calendar ${settings.calendarUrl ? 'inside' : 'not included'}`);
} finally { rmSync(dir, { recursive: true, force: true }); }
