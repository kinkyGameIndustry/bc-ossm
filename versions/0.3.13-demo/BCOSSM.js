(async function BCOSSM(){
'use strict';
if(!['https://bondage-europe.com','https://www.bondage-europe.com'].includes(location.origin)||!location.pathname.startsWith('/R135/BondageClub/'))return;
if(typeof GameReadyState==='undefined')return alert('Open Bondage Club R135 first.');
await GameReadyState.load;
if(document.getElementById('bcossm'))return;
const VERSION='0.3.13-demo',BUILD='2026-12-29.7b08';
const mod=bcModSdk.registerMod({name:'BCOSSM',fullName:'BC OSSM · Next Gen',version:VERSION});
const ICON='data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22128%22%20height%3D%22128%22%20viewBox%3D%220%200%20128%20128%22%3E%3Cg%20stroke%3D%22%2310131c%22%20stroke-width%3D%223%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M18%2063h92v10H18z%22%20fill%3D%22%23aab4c3%22%2F%3E%3Cpath%20d%3D%22M3%2060l13-5v26L3%2076z%22%20fill%3D%22%2377839a%22%2F%3E%3Crect%20x%3D%2216%22%20y%3D%2250%22%20width%3D%228%22%20height%3D%2236%22%20rx%3D%222%22%20fill%3D%22%23aab4c3%22%2F%3E%3Crect%20x%3D%22104%22%20y%3D%2250%22%20width%3D%228%22%20height%3D%2236%22%20rx%3D%222%22%20fill%3D%22%23aab4c3%22%2F%3E%3Cpath%20d%3D%22M112%2058h13v20h-13z%22%20fill%3D%22%2377839a%22%2F%3E%3Cpath%20d%3D%22M116.500%2058v20M121%2058v20%22%20stroke-width%3D%222%22%2F%3E%3Cpath%20d%3D%22M43%209h42q6%200%207%206l7%2053q2%2019-13%2030L76%20117q-2%203-6%203H58q-4%200-6-3L42%2098Q27%2087%2029%2068l7-53q1-6%207-6z%22%20fill%3D%22%237c3aed%22%2F%3E%3Cpath%20d%3D%22M34%2090h60q-3%205-8%208L76%20117q-2%203-6%203H58q-4%200-6-3L42%2098q-5-3-8-8z%22%20fill%3D%22%234c1d95%22%2F%3E%3C%2Fg%3E%3Cpath%20d%3D%22M44%2017h40%22%20stroke%3D%22%23c4b5fd%22%20stroke-width%3D%224%22%20stroke-linecap%3D%22round%22%2F%3E%3Ccircle%20cx%3D%2264%22%20cy%3D%22103%22%20r%3D%226%22%20fill%3D%22%23a78bfa%22%2F%3E%3Cpath%20d%3D%22M60.500%20103h7%22%20stroke%3D%22%2310131c%22%20stroke-width%3D%222%22%2F%3E%3Cpath%20d%3D%22M50%2053h28m-6-7%207%207-7%207M78%2053H50m6-7-7%207%207%207%22%20fill%3D%22none%22%20stroke%3D%22%2380e7cf%22%20stroke-width%3D%225%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E';
/** Repeats fn, also at full pace while the tab is hidden: browsers slow down page timers there, but not those of a worker. */
const every=(()=>{
  const jobs=new Map();let worker=null,count=0;
  const run=id=>{
    const job=jobs.get(id),t=performance.now();
    // Messages that piled up while the page was busy count once
    if(!job||t-job.last<job.ms/2)return;
    job.last=t;job.fn();
  };
  const local=(id,job)=>{job.timer=setInterval(()=>run(id),job.ms);};
  try{
    const url=URL.createObjectURL(new Blob(['const t={};onmessage=e=>{const [id,ms]=e.data;if(ms)t[id]=setInterval(()=>postMessage(id),ms);else{clearInterval(t[id]);delete t[id];}};'],{type:'text/javascript'}));
    worker=new Worker(url);
    worker.onmessage=e=>run(e.data);
    worker.onerror=()=>{if(!worker)return;worker=null;for(const [id,job] of jobs)local(id,job);};
  }catch{worker=null;}
  return (ms,fn)=>{
    const id=++count,job={ms,fn,last:-Infinity};jobs.set(id,job);
    if(worker)worker.postMessage([id,ms]);else local(id,job);
    return ()=>{jobs.delete(id);clearInterval(job.timer);worker?.postMessage([id,0]);};
  };
})();
/** Choices kept in this browser. Reading gives null and saving gives false when the browser does not allow it. */
function stored(key){try{return localStorage.getItem(key);}catch{return null;}}
function storedJson(key){try{return JSON.parse(localStorage.getItem(key));}catch{return null;}}
function store(key,value){try{localStorage.setItem(key,value);return true;}catch{return false;}}

// Byte helpers that work the same in Node and in the browser (no Buffer).

const encoder = new TextEncoder();
const decoder = new TextDecoder();

const utf8 = (text) => encoder.encode(text);
const fromUtf8 = (bytes) => decoder.decode(bytes);

function concat(...parts) {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let offset = 0;
  for (const part of parts) {
    out.set(part, offset);
    offset += part.length;
  }
  return out;
}

function randomBytes(length) {
  return globalThis.crypto.getRandomValues(new Uint8Array(length));
}

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

function toBase64(bytes) {
  let out = '';
  for (let i = 0; i < bytes.length; i += 3) {
    const n = (bytes[i] << 16) | ((bytes[i + 1] ?? 0) << 8) | (bytes[i + 2] ?? 0);
    out += ALPHABET[(n >> 18) & 63] + ALPHABET[(n >> 12) & 63];
    out += i + 1 < bytes.length ? ALPHABET[(n >> 6) & 63] : '=';
    out += i + 2 < bytes.length ? ALPHABET[n & 63] : '=';
  }
  return out;
}

/** Decodes base64 or base64url; returns null for anything else. */
function fromBase64(text) {
  const clean = String(text).trim().replace(/-/g, '+').replace(/_/g, '/').replace(/=+$/, '');
  if (!/^[A-Za-z0-9+/]*$/.test(clean) || clean.length % 4 === 1) return null;
  const out = new Uint8Array(Math.floor((clean.length * 3) / 4));
  let bits = 0;
  let value = 0;
  let index = 0;
  for (const char of clean) {
    value = (value << 6) | ALPHABET.indexOf(char);
    bits += 6;
    if (bits >= 8) {
      bits -= 8;
      out[index++] = (value >> bits) & 0xff;
    }
  }
  return out;
}

// SHA-256, HMAC-SHA256, HKDF-SHA256 and ChaCha20-Poly1305 (RFC 8439) in plain
// JavaScript, so the encrypted OSSM session works the same in Node and in a
// browser extension (WebCrypto has no ChaCha20-Poly1305, and is asynchronous).
// test/crypto.test.js checks every function against Node's crypto module.



// ---------------------------------------------------------------- SHA-256

const K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);

const rotr = (x, n) => (x >>> n) | (x << (32 - n));

function sha256(data) {
  const length = data.length;
  const blocks = Math.ceil((length + 9) / 64);
  const padded = new Uint8Array(blocks * 64);
  padded.set(data);
  padded[length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(padded.length - 8, Math.floor(length / 0x20000000));
  view.setUint32(padded.length - 4, (length * 8) >>> 0);

  const h = new Uint32Array([0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19]);
  const w = new Uint32Array(64);
  for (let block = 0; block < blocks; block++) {
    for (let i = 0; i < 16; i++) w[i] = view.getUint32(block * 64 + i * 4);
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
    }
    let [a, b, c, d, e, f, g, hh] = h;
    for (let i = 0; i < 64; i++) {
      const t1 = (hh + (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
      const t2 = ((rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
      hh = g; g = f; f = e; e = (d + t1) | 0;
      d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    h[0] += a; h[1] += b; h[2] += c; h[3] += d; h[4] += e; h[5] += f; h[6] += g; h[7] += hh;
  }
  const out = new Uint8Array(32);
  const outView = new DataView(out.buffer);
  for (let i = 0; i < 8; i++) outView.setUint32(i * 4, h[i]);
  return out;
}

function hmacSha256(key, data) {
  const block = new Uint8Array(64);
  block.set(key.length > 64 ? sha256(key) : key);
  const inner = block.map((b) => b ^ 0x36);
  const outer = block.map((b) => b ^ 0x5c);
  return sha256(concat(outer, sha256(concat(inner, data))));
}

function hkdfSha256(key, salt, info, length) {
  const prk = hmacSha256(salt.length ? salt : new Uint8Array(32), key);
  const out = new Uint8Array(length);
  let previous = new Uint8Array(0);
  for (let i = 0, offset = 0; offset < length; i++) {
    previous = hmacSha256(prk, concat(previous, info, new Uint8Array([i + 1])));
    out.set(previous.subarray(0, length - offset), offset);
    offset += previous.length;
  }
  return out;
}

// ---------------------------------------------------------------- ChaCha20

function quarter(s, a, b, c, d) {
  s[a] = (s[a] + s[b]) | 0; s[d] = rotl(s[d] ^ s[a], 16);
  s[c] = (s[c] + s[d]) | 0; s[b] = rotl(s[b] ^ s[c], 12);
  s[a] = (s[a] + s[b]) | 0; s[d] = rotl(s[d] ^ s[a], 8);
  s[c] = (s[c] + s[d]) | 0; s[b] = rotl(s[b] ^ s[c], 7);
}
const rotl = (x, n) => (x << n) | (x >>> (32 - n));

function chachaBlock(key, counter, nonce) {
  const kv = new DataView(key.buffer, key.byteOffset, 32);
  const nv = new DataView(nonce.buffer, nonce.byteOffset, 12);
  const init = new Uint32Array(16);
  init[0] = 0x61707865; init[1] = 0x3320646e; init[2] = 0x79622d32; init[3] = 0x6b206574;
  for (let i = 0; i < 8; i++) init[4 + i] = kv.getUint32(i * 4, true);
  init[12] = counter;
  for (let i = 0; i < 3; i++) init[13 + i] = nv.getUint32(i * 4, true);
  const s = new Uint32Array(init);
  for (let i = 0; i < 10; i++) {
    quarter(s, 0, 4, 8, 12); quarter(s, 1, 5, 9, 13); quarter(s, 2, 6, 10, 14); quarter(s, 3, 7, 11, 15);
    quarter(s, 0, 5, 10, 15); quarter(s, 1, 6, 11, 12); quarter(s, 2, 7, 8, 13); quarter(s, 3, 4, 9, 14);
  }
  const out = new Uint8Array(64);
  const ov = new DataView(out.buffer);
  for (let i = 0; i < 16; i++) ov.setUint32(i * 4, (s[i] + init[i]) | 0, true);
  return out;
}

function chacha20(key, nonce, counter, data) {
  const out = new Uint8Array(data.length);
  for (let offset = 0, block = counter; offset < data.length; offset += 64, block++) {
    const stream = chachaBlock(key, block, nonce);
    const end = Math.min(64, data.length - offset);
    for (let i = 0; i < end; i++) out[offset + i] = data[offset + i] ^ stream[i];
  }
  return out;
}

// ---------------------------------------------------------------- Poly1305

const P1305 = (1n << 130n) - 5n;

function leBigInt(bytes) {
  let n = 0n;
  for (let i = bytes.length - 1; i >= 0; i--) n = (n << 8n) | BigInt(bytes[i]);
  return n;
}

function poly1305(key, message) {
  const r = leBigInt(key.subarray(0, 16)) & 0x0ffffffc0ffffffc0ffffffc0fffffffn;
  const s = leBigInt(key.subarray(16, 32));
  let acc = 0n;
  for (let offset = 0; offset < message.length; offset += 16) {
    const chunk = message.subarray(offset, offset + 16);
    acc = ((acc + leBigInt(chunk) + (1n << BigInt(chunk.length * 8))) * r) % P1305;
  }
  acc = (acc + s) & ((1n << 128n) - 1n);
  const tag = new Uint8Array(16);
  for (let i = 0; i < 16; i++) {
    tag[i] = Number(acc & 0xffn);
    acc >>= 8n;
  }
  return tag;
}

function macData(cipherText) {
  // No associated data: ciphertext, padding, 8 bytes AAD length (0), 8 bytes ciphertext length
  const padding = (16 - (cipherText.length % 16)) % 16;
  const out = new Uint8Array(cipherText.length + padding + 16);
  out.set(cipherText);
  const view = new DataView(out.buffer);
  const at = cipherText.length + padding + 8;
  view.setUint32(at, cipherText.length >>> 0, true);
  view.setUint32(at + 4, Math.floor(cipherText.length / 0x100000000), true);
  return out;
}

const TAG_LENGTH = 16;

/** ChaCha20-Poly1305 without associated data: ciphertext || 16 byte tag. */
function aeadSeal(key, nonce, plaintext) {
  const polyKey = chachaBlock(key, 0, nonce).subarray(0, 32);
  const cipherText = chacha20(key, nonce, 1, plaintext);
  return concat(cipherText, poly1305(polyKey, macData(cipherText)));
}

/** Returns the plaintext, or null when the message does not authenticate. */
function aeadOpen(key, nonce, sealed) {
  if (sealed.length < TAG_LENGTH) return null;
  const cipherText = sealed.subarray(0, sealed.length - TAG_LENGTH);
  const tag = sealed.subarray(sealed.length - TAG_LENGTH);
  const polyKey = chachaBlock(key, 0, nonce).subarray(0, 32);
  const expected = poly1305(polyKey, macData(cipherText));
  let diff = 0;
  for (let i = 0; i < TAG_LENGTH; i++) diff |= expected[i] ^ tag[i];
  if (diff !== 0) return null;
  return chacha20(key, nonce, 1, cipherText);
}


// Client side of the encrypted OSSM WebSocket session (protocol 2).
//
// Implemented from the protocol description in the OSSM firmware docs
// (docs/websocket-telemetry.md, "Handshake"), in plain JavaScript so it runs
// in Node and in the browser extension (src/lib/crypto.js):
//   proof = HMAC-SHA256(key, "ossm-ws-v2 client" || serverSalt || clientSalt)
//   keys  = HKDF-SHA256(key, serverSalt || clientSalt, "ossm-ws-v2 keys", 64)
//           bytes 0-31: machine -> client, bytes 32-63: client -> machine
//   frame = ChaCha20-Poly1305(ciphertext || 16 byte tag), no associated data,
//           nonce = 4 zero bytes || 64 bit little endian counter per direction




/** Decode the 43 character base64url access key. Returns null if it is not 32 bytes. */
function decodeKey(text) {
  if (typeof text !== 'string') return null;
  const bytes = fromBase64(text.trim());
  return bytes?.length === 32 ? bytes : null;
}

class Direction {
  constructor(key) {
    this.key = key;
    this.counter = 0n;
  }

  nonce() {
    const nonce = new Uint8Array(12);
    new DataView(nonce.buffer).setBigUint64(4, this.counter, true);
    this.counter += 1n;
    return nonce;
  }
}

const seal = aeadSeal;

/** Returns null when the message does not authenticate. */
const open = aeadOpen;

/**
 * Start a session from the machine's handshake message
 * ({"type":"handshake","protocol":2,"cipher":"chacha20-poly1305","salt":"..."}).
 * `client`: whose key it is, for an app that was paired (pairing.js); without it the shared access key.
 */
function startSession(key, handshake, { clientSalt = randomBytes(16), client = null } = {}) {
  if (handshake?.cipher && handshake.cipher !== 'chacha20-poly1305') {
    throw new Error(`unsupported cipher ${handshake.cipher}`);
  }
  const serverSalt = fromBase64(handshake.salt);
  if (!serverSalt) throw new Error('invalid salt');
  const proof = hmacSha256(key, concat(utf8('ossm-ws-v2 client'), serverSalt, clientSalt));
  const keys = hkdfSha256(key, concat(serverSalt, clientSalt), utf8('ossm-ws-v2 keys'), 64);
  const receive = new Direction(keys.slice(0, 32));
  const send = new Direction(keys.slice(32, 64));

  return {
    reply: JSON.stringify({
      type: 'handshake',
      ...(client ? { client } : {}),
      salt: toBase64(clientSalt),
      proof: toBase64(proof),
    }),
    encrypt: (text) => seal(send.key, send.nonce(), utf8(text)),
    decrypt: (bytes) => {
      const plain = open(receive.key, receive.nonce(), new Uint8Array(bytes));
      return plain && fromUtf8(plain);
    },
  };
}

const FRONT=['ItemVulva','ItemVulvaPiercings','ItemPenis','ItemGlans'];
const STROKES=['PenetrateSlow','PenetrateFast','MasturbateHand','MasturbateFist','MasturbateItem','MasturbateFoot','MasturbateTongue'];
const ORAL=['Suck','Lick','DeepThroat','SuckPenetrateItem'];
function activity(me,sender,m,penis){
  const name=m.ActivityName, group=m.FocusGroup?.Name;
  const target=m.TargetMemberNumber??m.TargetCharacter?.MemberNumber;
  const penetration=['PenetrateSlow','PenetrateFast'].includes(name);
  if(!Number.isInteger(target)||!Number.isInteger(sender))return;
  if(sender===me&&penis&&penetration&&m.ActivityAsset?.Name==='Penis'&&['ItemMouth','ItemVulva','ItemButt'].includes(group))return 'dick';
  if(target!==me)return;
  if(group==='ItemButt'&&STROKES.includes(name))return 'anal';
  if(!FRONT.includes(group))return;
  if(penis)return !penetration&&(STROKES.includes(name)||ORAL.includes(name))?'dick':undefined;
  if(STROKES.includes(name)||name==='Lick')return 'vaginal';
}
const vagina=items=>items.some(i=>i.Asset.Group.Name==='Pussy'&&i.Asset.Name.startsWith('Pussy'));
/** Whether an in-game fuck machine is used anally: chosen when it was placed, or the only way it fits. */
const analMachine=(item,items)=>item.Property?.BCOSSM==='anal'||!vagina(items);
/** The game knows four speeds. The add-on keeps steps in between next to the nearest lower one, for as long as that one is selected. */
const machineBase=speed=>speed>0?Math.max(1,Math.floor(speed/25)):0;
function machineSpeed(p){
  // After a change to a lower speed or Off the game can keep the old, higher Intensity until the next sync: the chosen mode decides
  const step=['Off','Low','Medium','High','Maximum'].indexOf(p?.Mode),i=p?.Intensity,own=p?.BCOSSMSpeed;
  if(step>=0)return step&&Number.isInteger(own)&&own>0&&own<=100&&machineBase(own)===step?own:step*25;
  return Number.isInteger(i)&&i>=0&&i<=3?(i+1)*25:0;
}
/** The chosen pattern as name#number. The number only makes choosing the same pattern again visible. */
const machinePattern=p=>typeof p?.BCOSSMPattern==='string'&&/^[^#]{1,40}#\d$/.test(p.BCOSSMPattern)?p.BCOSSMPattern:'';
/** The game's special modes, played as changes in speed. Only the mode counts, so it does not matter who chose it or with which add-ons. */
const SPECIALS={
  Random:'Another speed at random moments, now and then a short pause.',
  Escalate:'Starts slowly and rises to your maximum in three minutes.',
  Tease:'Slow, with short fast bursts at unexpected moments.',
  Deny:'Builds up, then stops completely for a moment. Again and again.',
  Edge:'Builds up to your maximum, holds it briefly and drops back to slow.',
};
/** One part of a mode: from one speed to another (0-1) in a time. r gives random numbers. */
function specialPart(mode,n,r){
  const b=(x,y)=>x+r()*(y-x),flat=(level,ms)=>({from:level,to:level,ms});
  switch(mode){
    case 'Random':return flat(!n?b(.1,.4):r()<.12?0:b(.1,1),b(4000,20000));
    case 'Escalate':return n?flat(1,60000):{from:.1,to:1,ms:180000};
    case 'Tease':return n%2?flat(b(.7,1),b(3000,7000)):flat(b(.15,.35),b(8000,20000));
    case 'Deny':return n%2?flat(0,b(6000,12000)):{from:.2,to:b(.8,.95),ms:b(25000,45000)};
    case 'Edge':return [{from:.15,to:1,ms:b(40000,70000)},flat(1,b(5000,10000)),flat(.15,b(10000,20000))][n%3];
  }
}
/** The state of a mode at a time. Speeding up takes a moment, slowing down does not. */
function specialStep(old,mode,time,r=Math.random){
  const s=old?.mode===mode?old:{mode,n:0,at:time,seen:time,level:0,part:specialPart(mode,0,r)};
  if(time-s.at>=s.part.ms){s.n++;s.at=time;s.part=specialPart(mode,s.n,r);}
  const {from,to,ms}=s.part,goal=from+(to-from)*(time-s.at)/ms;
  s.level=Math.min(goal,s.level+Math.max(0,time-s.seen)/2000);s.seen=time;
  return s;
}
function equipment(items){
  const result={machine:0,special:'',pattern:'',zone:'vaginal',anal:[],vaginal:[]};
  for(const item of items){
    const {Asset:a,Property:p}=item;
    if(a.Name==='FuckMachine'&&a.Group.Name==='ItemDevices'){
      result.machine=machineSpeed(p)/100;result.pattern=machinePattern(p);result.special=Object.hasOwn(SPECIALS,p?.Mode??'')?p.Mode:'';
      if(analMachine(item,items))result.zone='anal';
      continue;
    }
    const effects=p?.Effect??a.Effect??[];
    for(const [key,effect] of [['anal','IsPlugged'],['vaginal','FillVulva']]){
      if(effects.includes(effect))result[key].push(a.Group.Name+'/'+a.Name);
    }
  }
  return result;
}

// Used by the add-on and by the standalone guest page: controls, pattern explanation and preview.
const MODES={machine:'Fuck machine',anal:'Anal',vaginal:'Vaginal',dick:'Dick stroke'};
/** Reactions between players. The last three also act on the machine, always towards less motion. */
const REACTIONS={heart:['❤️','Love it'],thumb:['👍','Good'],slower:['🐢','Slower'],pause:['⏸','Pause'],stop:['⏹','Stop machine']};
/** What Sensation does, from low to high, for the patterns the firmware has. */
const SENSATION={
  'Deeper':['few steps','many steps'],'Insist':['few steps','many steps'],'Push':['few steps','many steps'],'Pull':['few steps','many steps'],
  'Jackhammer':['few steps','many steps'],'Hammerjack':['few steps','many steps'],'Stutter':['few, soft steps','many, sharp steps'],
  'Humanize':['little variation','much variation'],"Stop'n'Go":['short breaks','long breaks (10 s)'],'Robo Stroke':['smooth','robotic'],
  "Half'n'Half":['emphasis on the way out','emphasis on the way in'],'Teasing Pounding':['emphasis on the way out','emphasis on the way in'],
  'Knot':['knot near the entrance','knot at the deepest point'],'Simple Stroke':null,
};
const between=(x,min,max)=>min+(max-min)*(x/100+1)/2,stepsOf=(min,max)=>x=>Math.max(1,Math.floor(between(x,min,max)+1e-9))+' steps';
const ratio=x=>x>0?'+'+x+'% · in faster':x<0?x+'% · out faster':'0% · even',IN_STEPS=['Steps',stepsOf(2,22)],RATIO=['In/out speed ratio',ratio];
/** The name and value of Sensation for each pattern, the same as on ossm.local. */
const FEEL={
  'Deeper':IN_STEPS,'Insist':IN_STEPS,'Push':IN_STEPS,'Pull':IN_STEPS,'Jackhammer':IN_STEPS,'Hammerjack':IN_STEPS,'Stutter':['Steps & vibration',stepsOf(5,25)],
  "Half'n'Half":RATIO,'Teasing Pounding':RATIO,'Humanize':['Variation',x=>'up to '+Math.floor(between(x,5,40)+1e-9)+'%'],
  'Knot':['Knot position',x=>Math.round(between(x,10,90))+'%'],'Robo Stroke':['Smooth ↔ robotic',x=>Math.round(between(x,0,100))+'%'],
  "Stop'n'Go":['Pause length',x=>(Math.floor(between(x,100,10000)+1e-9)/1000).toFixed(1)+' s'],'Simple Stroke':['Sensation (no effect)',()=>'–'],
};
/** Writes what a sensation slider does for this pattern in the label before it and the output after it. */
function showFeel(input,name=input.pattern){
  input.pattern=name;
  const [label,text]=FEEL[name]??['Sensation',String],value=text(Number(input.value));
  setText(input.previousElementSibling,label);setText(input.nextElementSibling,value);
  input.classList.toggle('inert',SENSATION[name]===null);
  if(input.getAttribute('aria-valuetext')!==value){input.setAttribute('aria-label',label);input.setAttribute('aria-valuetext',value);}
}
function sensationText(name,text=''){
  const ends=SENSATION[name];
  // The label of the slider already says that it has no effect; the ends say more than the text from the OSSM
  if(ends!==undefined)text=text.replace(/\s*\bSensation\b[^.]*\.?/g,'').trim();
  return [text,ends&&'Sensation: '+ends[0]+' ← → '+ends[1]+'.'].filter(Boolean).join(' ');
}
/** Approximate positions of one cycle, 0 out and 1 deep: [{t,p}], or null for an unknown pattern. */
function patternFrames(name,sensation=0){
  const s=Math.min(1,Math.max(-1,sensation)),scale=(a,b)=>a+(s+1)/2*(b-a),frames=[{t:0,p:0}];
  let p=0,t=0;
  const go=(to,full=600)=>{t+=Math.max(70,Math.abs(to-p)*full);p=to;frames.push({t,p});};
  const steps=(a=2,b=22)=>Math.max(1,Math.floor(scale(a,b)));
  let n;
  switch(name){
    case 'Simple Stroke':go(1);go(0);break;
    case 'Robo Stroke':go(1);go(0);break;
    case 'Deeper':n=steps();for(let i=1;i<=n;i++){go(i/n);go(0);}break;
    case 'Insist':n=steps();go(1);for(let i=0;i<=n;i++){go(i/n);go(1);}go(0);break;
    case 'Push':n=steps();for(let i=1;i<=n;i++)go(i/n);go(0);break;
    case 'Pull':n=steps();go(1);for(let i=n-1;i>=0;i--)go(i/n);break;
    case 'Jackhammer':n=steps();for(let i=1;i<=n-2;i++){go((i+1)/n);go(i/n);}go(1);go(0);break;
    case 'Hammerjack':n=steps();go(1);for(let i=n-2;i>=1;i--){go(i/n);go((i+1)/n);}go(0);break;
    case 'Stutter':n=steps(5,25);for(let i=1;i<=n;i++)go(i/n);for(let i=n-1;i>=0;i--)go(i/n);break;
    case "Half'n'Half":go(1,600-240*s);go(0,600+240*s);go(.5,600-240*s);go(0,600+240*s);break;
    case 'Teasing Pounding':go(1,600-240*s);go(0,600+240*s);break;
    case 'Knot':go(scale(.1,.9));t+=120;frames.push({t,p});go(1,850);go(0,850);break;
    case 'Humanize':{const v=scale(5,40)/100;[.3,.9,.1,.6,.8,.2,.5,1].forEach((r,i)=>go(i%2?r*v:1-r*v,600+400*r*v));go(0);break;}
    case "Stop'n'Go":for(const count of [1,2,3]){for(let i=0;i<count;i++){go(1);go(0);}t+=scale(100,10000);frames.push({t,p});}break;
    default:return null;
  }
  return frames;
}
function frameAt(frames,time){
  const total=frames.at(-1).t,t=total?time%total:0;
  for(let i=1;i<frames.length;i++)if(frames[i].t>=t){
    const a=frames[i-1],b=frames[i],f=(t-a.t)/Math.max(1,b.t-a.t);
    return a.p+(b.p-a.p)*(1-Math.cos(Math.PI*f))/2;
  }
  return frames.at(-1).p;
}
/** Writes a text only when it changed: writing the same text again makes the browser lay out the page for nothing. */
function setText(el,text){if(el.textContent!==text)el.textContent=text;}
/** Runs at most once per interval, plus once more for the last call. */
function paced(ms,run){
  let sent=-Infinity,later=null;
  const call=(...args)=>{
    clearTimeout(later);
    const go=()=>{sent=performance.now();run(...args);},wait=ms-(performance.now()-sent);
    if(wait<=0)go();else later=setTimeout(go,wait);
  };
  call.cancel=()=>clearTimeout(later);
  return call;
}
// Drawings need no more than about 60 frames a second, also on a faster screen
const FRAME_MS=14;
/** A small animated drawing of a pattern. It never sends anything to the machine. */
function previewer(el){
  const W=300,H=54;let key='',frames=null,running=false,last=0;
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Pattern preview"><path d="M0 5H${W}M0 49H${W}" stroke="#34415a"/><path class="curve" fill="none" stroke="#80e7cf" stroke-width="2"/>
<line class="now" y1="3" y2="51" stroke="#b4c3d9" stroke-width="1"/><circle class="dot" r="5" fill="#b18cff"/></svg><small>Shape only, not your speed</small>`;
  const curve=el.querySelector('.curve'),dot=el.querySelector('.dot'),line=el.querySelector('.now');
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches,y=p=>49-44*p;
  const place=time=>{
    const total=frames.at(-1).t,x=W*(time%total)/total;
    dot.setAttribute('cx',x);dot.setAttribute('cy',y(frameAt(frames,time)));line.setAttribute('x1',x);line.setAttribute('x2',x);
  };
  // Stops when the drawing is out of sight; the next show() starts it again
  const draw=time=>{
    running=!!frames&&el.isConnected&&el.getClientRects().length>0;
    if(!running)return;
    if(time-last>=FRAME_MS){last=time;place(time);}
    requestAnimationFrame(draw);
  };
  return {show(name,sensation){
    if(!running&&!still){running=true;requestAnimationFrame(draw);}
    const next=name+'|'+sensation;
    if(next===key)return;
    key=next;frames=patternFrames(name,sensation);el.hidden=!frames;
    if(!frames)return;
    const total=frames.at(-1).t;
    curve.setAttribute('d',Array.from({length:301},(_,i)=>(i?'L':'M')+(W*i/300).toFixed(1)+' '+y(frameAt(frames,Math.min(total*i/300,total-.01))).toFixed(1)).join(''));
    place(0);
  }};
}
// A manual position is kept while it is held and this long after letting go; then whatever was playing goes on
const HOLD_MS=3000,HOLD_BEAT=700;
/** The units chosen in an OSSM, with its own measures: millimeters or percent. Only what people read; everything sent stays in percent. */
const PERCENT={mm:false,travel:0,speed:0};
const readUnits=u=>u&&typeof u==='object'&&[u.travel,u.speed].every(n=>Number.isFinite(n)&&n>0&&n<=5000)?{mm:u.mm===true,travel:u.travel,speed:u.speed}:PERCENT;
const lengthText=(percent,u=PERCENT)=>u.mm?Math.round(percent*u.travel/100)+' mm':Math.round(percent)+'%';
const speedText=(percent,u=PERCENT)=>u.mm?Math.round(percent*u.speed/100)+' mm/s':Math.round(percent)+'%';
/** The labels of a manual position: counted from all the way out, like depth. Without units from the OSSM it is a part of the stroke. */
const spotText=(u,range)=>v=>u?.travel&&range?lengthText((range.depth-range.stroke)*100+range.stroke*v,u):v+'%';
/** What a manual position does right now. left: milliseconds until it ends; pattern: something was playing and goes on. */
function holdText(el,left,pattern){
  if(el.held)return '✋ Holding at '+el.text(+el.value)+(pattern?' · the pattern waits':'');
  if(left>0)return pattern?'Pattern goes on in '+Math.ceil(left/1000)+' s':'Stays at '+el.text(+el.value);
  return 'Drag and hold the tip';
}
/** A dildo to drag between out (left) and deep (right): its tip is the position. Has value 0-100 and calls oninput while it moves,
    regularly while it is held still, and once more when it is let go. */
function stick(el){
  el.tabIndex=0;el.setAttribute('role','slider');el.setAttribute('aria-valuemin','0');el.setAttribute('aria-valuemax','100');
  const LEFT=122,LENGTH=172,x=v=>LEFT+LENGTH*v/100;
  el.innerHTML=`<svg viewBox="0 0 320 108" aria-hidden="true" font-family="system-ui">
<path d="M122 34H288a18 18 0 0 1 18 18v4a18 18 0 0 1-18 18H122z" fill="#0d1422"/><path d="M122 34H288a18 18 0 0 1 18 18v4a18 18 0 0 1-18 18H122" fill="none" stroke="#5a6b8c" stroke-width="2"/>
<g class="toy"><rect x="-400" y="50" width="296" height="8" fill="#8fa0bf"/><rect x="-106" y="36" width="12" height="36" rx="5" fill="#6b32d6"/><rect x="-96" y="42" width="82" height="24" fill="#8f5cf0"/><rect x="-94" y="45" width="78" height="6" rx="3" fill="#b18cff"/><path d="M-20 40h8q12 3 12 14t-12 14h-8q5-14 0-28z" fill="#d9c2ff"/></g>
${[0,25,50,75,100].map(v=>`<path d="M${x(v)} 78v6" stroke="#8fa0bf" stroke-width="1.500"/>`).join('')}
<text x="${x(50)}" y="99" fill="#b4c3d9" font-size="12" text-anchor="middle" class="mid"></text>
<text x="${x(0)}" y="99" fill="#e8eefb" font-size="13" font-weight="700" text-anchor="middle" class="out"></text><text x="308" y="99" fill="#e8eefb" font-size="13" font-weight="700" text-anchor="end" class="deep"></text>
<path class="mark" d="M0 24V80" stroke="#80e7cf" stroke-width="3" stroke-linecap="round"/>
<g class="tag"><rect x="-26" y="2" width="52" height="24" rx="12" fill="#80e7cf"/><text class="pct" y="19.500" fill="#10131c" font-size="15" font-weight="700" text-anchor="middle"></text></g></svg>`;
  let current=0,text=v=>v+'%';
  const draw=()=>{
    for(const part of ['.toy','.mark','.tag'])el.querySelector(part).setAttribute('transform',`translate(${x(current)} 0)`);
    for(const [q,t] of [['.pct',text(current)],['.mid',text(50).endsWith('%')?text(50):''],['.out',text(0)+' Out'],['.deep','Deep '+text(100)]])setText(el.querySelector(q),t);
    el.setAttribute('aria-valuenow',current);el.setAttribute('aria-valuetext',text(current)+' deep');
  };
  Object.defineProperty(el,'value',{get:()=>String(current),set:v=>{current=Math.min(100,Math.max(0,Math.round(Number(v)||0)));draw();}});
  /** How a value from 0 to 100 is written. */
  Object.defineProperty(el,'text',{get:()=>text,set:f=>{text=f;draw();}});
  const at=e=>{const r=el.firstElementChild.getBoundingClientRect();el.value=((e.clientX-r.left)/r.width*320-LEFT)/LENGTH*100;el.oninput?.();};
  let beat=0;
  Object.defineProperty(el,'held',{get:()=>!!beat});
  /** Lets go without telling anyone, for example when the permission ends. */
  el.release=()=>{el.onpointermove=null;clearInterval(beat);beat=0;};
  el.onpointerdown=e=>{el.release();el.setPointerCapture(e.pointerId);el.onpointermove=at;beat=setInterval(()=>el.oninput?.(),HOLD_BEAT);at(e);};
  el.onpointerup=el.onpointercancel=el.onlostpointercapture=()=>{if(!beat)return;el.release();el.oninput?.();};
  el.onkeydown=e=>{const step={ArrowLeft:-5,ArrowDown:-5,ArrowRight:5,ArrowUp:5}[e.key];if(step){e.preventDefault();el.value=current+step;el.oninput?.();}};
  draw();
}
/** What the device reports, as text. */
function motionText(r,u){
  if(!r)return 'no recent report';
  return [r.state,r.moving?'moving'+(r.speed?' · set to '+speedText(r.speed,u):''):'standing still',r.velocity?u&&!u.mm&&u.speed?speedText(r.velocity*100/u.speed,u):r.velocity+' mm/s':''].filter(Boolean).join(' · ');
}

// Real positions of a machine elsewhere, played back a moment later at the pace they were taken
const SAMPLE_MS=50;
const thousandth=n=>Number.isInteger(n)&&n>=0&&n<=1000?n/1000:undefined;
const newTrack=()=>({q:[],end:0,seen:-Infinity,depth:1,stroke:1});
const validTrack=m=>Array.isArray(m?.p)&&m.p.length>0&&m.p.length<=40&&m.p.every(n=>thousandth(n)!==undefined);
function trackPush(track,m,delay){
  const t=performance.now(),dt=Number.isInteger(m.dt)&&m.dt>=20&&m.dt<=200?m.dt:SAMPLE_MS,length=m.p.length*dt;
  let start=Math.max(track.end,t+delay-length);
  if(start>t+delay+1000)start=t+delay-length;
  track.q=track.q.filter(x=>x.t>t-1000);
  m.p.forEach((n,i)=>track.q.push({t:start+i*dt,p:n/1000}));
  track.end=start+length;track.seen=t;
  track.depth=thousandth(m.d)??track.depth;track.stroke=Math.min(thousandth(m.s)??track.stroke,track.depth);
}
/** The position at a time. The track must hold at least one sample. */
function trackPoint({q},t){
  if(t<=q[0].t)return q[0].p;
  for(let i=1;i<q.length;i++)if(q[i].t>=t){const a=q[i-1],b=q[i];return a.p+(b.p-a.p)*(t-a.t)/Math.max(1,b.t-a.t);}
  return q.at(-1).p;
}

// Direct connections between players
const ICE={iceServers:[{urls:'stun:stun.cloudflare.com:3478'}]};
const sixDigits=()=>String(crypto.getRandomValues(new Uint32Array(1))[0]%900000+100000);
/** Makes the own description and waits, at most five seconds, until it holds the network addresses. */
async function localSdp(pc,kind){
  await pc.setLocalDescription(kind==='offer'?await pc.createOffer():await pc.createAnswer());
  if(pc.iceGatheringState!=='complete')await new Promise(r=>{
    pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete')r();};
    setTimeout(r,5000);
  });
  return pc.localDescription.sdp;
}

/** A connection to a PeerJS server, which only passes on the offer and the answer. Returns the socket; keep it alive with beat(). */
const PEER_SERVER='0.peerjs.com';
function peerServer(server,id,token,receive){
  const ws=new WebSocket('wss://'+server+'/peerjs?key=peerjs&id='+id+'&token='+token+'&version=1.5.5');
  ws.onmessage=e=>{let m;try{m=JSON.parse(e.data);}catch{return;}if(m)receive(m);};
  ws.beat=()=>{if(ws.readyState===1)ws.send('{"type":"HEARTBEAT"}');};
  return ws;
}

// A link holds one random token of 128 bits. The number under which the server knows it and the ticket that opens it are made from
// the token separately, so the number alone gives no access. A custom server follows after a dot.
const LINK_TOKEN=/^([\w-]{22})(?:\.([\w.:-]{4,100}))?$/;
const newToken=()=>toUrl(crypto.getRandomValues(new Uint8Array(16)));
async function linkParts(token){
  const part=async kind=>bytesHex(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('bcossm-'+kind+':'+token)))).slice(0,32);
  return {id:await part('id'),ticket:await part('ticket')};
}

// A guest invitation holds only what differs per connection: keys, addresses and two codec numbers. Both sides know the rest.
const TWCC='http://www.ietf.org/id/draft-holmer-rmcat-transport-wide-cc-extensions-01',MDNS=/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}\.local$/;
const hexBytes=h=>h.match(/../g).map(x=>parseInt(x,16)),bytesHex=b=>[...b].map(x=>x.toString(16).padStart(2,'0')).join('');
const toUrl=b=>btoa(String.fromCharCode(...b)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
const fromUrl=t=>Uint8Array.from(atob(t.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0));
function addressBytes(host){
  if(/^\d{1,3}(\.\d{1,3}){3}$/.test(host))return [0,...host.split('.').map(Number)];
  if(MDNS.test(host))return [2,...hexBytes(host.slice(0,36).replaceAll('-',''))];
  if(!/^[a-f0-9:]+$/i.test(host)||/^fe80/i.test(host))return null;
  const [a,b]=host.split('::').map(x=>x?x.split(':'):[]),all=b?[...a,...Array(8-a.length-b.length).fill('0'),...b]:a;
  return all.length===8?[1,...hexBytes(all.map(x=>x.padStart(4,'0')).join(''))]:null;
}
/** The parts of a local description that the other side needs. */
function readSdp(sdp){
  const get=re=>sdp.match(re)?.[1],print=get(/^a=fingerprint:sha-256 ([A-F0-9:]{95})\r?$/im),first=sdp.split(/^m=/m)[1]??'';
  const media=[...sdp.matchAll(/^m=(\w+)/gm)].map(m=>m[1]).join(),mids=[...sdp.matchAll(/^a=mid:(\S+)/gm)].map(m=>m[1]).join();
  const ufrag=get(/^a=ice-ufrag:(\S+)/m),pwd=get(/^a=ice-pwd:(\S+)/m),pt=Number(get(/^a=rtpmap:(\d+) VP8\/90000/m));
  if(!print||!ufrag||!pwd||media!=='video,application'||mids!=='0,1'||!(pt>0&&pt<128))throw Error('Unsupported description');
  const found=[...first.matchAll(/^a=candidate:\S+ 1 udp (\d+) (\S+) (\d+) typ (host|srflx)/gim)].map(m=>({order:Number(m[1]),address:addressBytes(m[2]),port:Number(m[3]),outside:m[4]==='srflx'})).filter(c=>c.address&&c.port);
  const pick=outside=>found.filter(c=>c.outside===outside).sort((a,b)=>b.order-a.order).slice(0,outside?2:4);
  return {print:hexBytes(print.replaceAll(':','')),ufrag,pwd,pt,twcc:Number(get(new RegExp('^a=extmap:(\\d+)\\S* '+TWCC.replaceAll('.','\\.'),'m')))||0,active:/^a=setup:active/m.test(sdp),paths:[...pick(false),...pick(true)]};
}
/** Short text for a description. An answer starts with the beginning of the fingerprint it answers. */
function shortSdp(sdp,answers=[]){
  const d=readSdp(sdp),bytes=[...answers.slice(0,4),d.active?1:0,d.pt,d.twcc,...d.print];
  for(const c of d.paths)bytes.push(c.address[0]+(c.outside?4:0),...c.address.slice(1),c.port>>8,c.port&255);
  const plain=t=>t.replaceAll('+','-').replaceAll('/','_');
  return [plain(d.ufrag),plain(d.pwd),toUrl(bytes)].join('.');
}
/** The full description for the short text. For an answer, offer holds the own description it belongs to. */
function longSdp(text,offer=null){
  const parts=text.split('.');
  if(parts.length!==3||!parts.every(p=>/^[\w-]+$/.test(p))||text.length>700)throw Error('Invalid text');
  const [ufrag,pwd]=parts.slice(0,2).map(t=>t.replaceAll('-','+').replaceAll('_','/'));
  let b=[...fromUrl(parts[2])];
  if(offer&&b.splice(0,4).some((x,i)=>x!==offer.print[i]))throw Error('Another invitation');
  if(b.length<35||ufrag.length<4||pwd.length<22)throw Error('Invalid text');
  const active=b[0]===1,pt=offer?.pt??b[1],twcc=offer?.twcc??b[2],print=b.slice(3,35),paths=[];
  if(!(pt>0&&pt<128)||twcc>14)throw Error('Invalid text');
  for(b=b.slice(35);b.length;){
    const kind=b[0]&3,outside=b[0]&4,size=kind?16:4,a=b.slice(1,1+size),port=b[1+size]*256+b[2+size];
    if(kind===3||b.length<size+3||paths.length>=6)throw Error('Invalid text');
    const hex=bytesHex(a),host=kind===0?a.join('.'):kind===1?hex.match(/.{4}/g).join(':'):hex.replace(/^(.{8})(.{4})(.{4})(.{4})/,'$1-$2-$3-$4-')+'.local';
    paths.push('a=candidate:'+(paths.length+1)+' 1 udp '+((outside?1677729535:2113937151)-paths.length*256)+' '+host+' '+port+' typ '+(outside?'srflx raddr 0.0.0.0 rport 0':'host'));
    b=b.slice(size+3);
  }
  const link=['c=IN IP4 0.0.0.0','a=ice-ufrag:'+ufrag,'a=ice-pwd:'+pwd,'a=fingerprint:sha-256 '+print.map(x=>x.toString(16).padStart(2,'0').toUpperCase()).join(':'),'a=setup:'+(offer?active?'active':'passive':'actpass')];
  return ['v=0','o=- 1 1 IN IP4 127.0.0.1','s=-','t=0 0','a=group:BUNDLE 0 1','a=msid-semantic: WMS *',
    'm=video 9 UDP/TLS/RTP/SAVPF '+pt,...link,'a=mid:0','a='+(offer?'recvonly':'sendonly'),...(offer?[]:['a=msid:- camera']),'a=rtcp-mux','a=rtcp-rsize','a=rtpmap:'+pt+' VP8/90000',
    ...['goog-remb','ccm fir','nack','nack pli',...(twcc?['transport-cc']:[])].map(x=>'a=rtcp-fb:'+pt+' '+x),...(twcc?['a=extmap:'+twcc+' '+TWCC]:[]),...paths,'a=end-of-candidates',
    'm=application 9 UDP/DTLS/SCTP webrtc-datachannel',...link,'a=mid:1','a=sctp-port:5000','a=max-message-size:262144',''].join('\r\n');
}

function connectMachine({url,key,code},take,tell,onClose){
    let ws,crypto,auth=false,machine,seen=0,pattern,deadline=0,speed=0,limits,started=false,none,home=0,homing=false,rail=null,patterns=[],current=null,manual=0,aimed=0,canMove=false,pace=0,feel=0,velocity=0,velocityAt=0;
    // What the machine really does: its safety limits (fractions of the rail) and the pattern state it reports
    let target=null;
    let safety={depth:1,stroke:1,speed:1},reported=null;
    // Firmware with the feature `together` lets two operate the machine, such as this add-on and an M5 remote: `with` names the other one
    let shares=false,commanded=0;
    // The units every screen shows, kept in the OSSM; firmware without them gets percent, as before
    let units=null,fastest=0;
    const tellUnits=()=>tell({units:units&&rail&&fastest?{mm:units==='mm',travel:Math.round((rail[1]-rail[0])*10)/10,speed:Math.round(fastest)}:null});
    // With `relay` it passes messages on to the add-on for this one on an M5 remote
    let relays=false;
    // yielded: the other one took over. Until the player takes it back this side only watches and passes messages on.
    let yielded=false,settle=0;
    // The other one that just disappeared. The OSSM pauses then, which is no fault here.
    let gone=null;
    // begun: when motion was asked for from a standstill and not seen yet. outside: someone else stopped it, and it must stay still.
    let begun=0,ran=false,outside=0;
    const opened=Date.now();
    let last=opened,ping=0,closed=false,stopping=false;
    const send=m=>{
      if(yielded&&['set','play','resume','move'].includes(m.type))return;
      if(['set','play','resume','move'].includes(m.type))commanded=Date.now();
      if(crypto&&ws.readyState===1)ws.send(crypto.encrypt(JSON.stringify(m)));
    };
    const mine=m=>m.you||m.operator==='free'||!!m.with;
    /** The other one of the two changed something: the last change counts, within the maximum speed set here. */
    function follow(old){
      if(yielded||!machine?.with||!old||manual||Date.now()-commanded<700)return;
      const pct=v=>Number.isFinite(v)?Math.round(v*100):null,was=(k,own)=>deadline?own:pct(old[k]),change={};
      const depth=pct(reported.depth),stroke=pct(reported.stroke),sense=pct(reported.sensation);
      if(depth>=1&&stroke>=1&&(depth!==was('depth',limits?.depth)||stroke!==was('stroke',limits?.stroke))){
        change.depth=depth;change.stroke=Math.min(stroke,depth);
        if(deadline)limits={...limits,depth,stroke:change.stroke};
      }
      let rate=pct(reported.speed);
      if(deadline&&rate>limits.max){rate=limits.max;send({type:'set',speed:rate/100});change.limited=true;}
      if(rate>=1&&rate!==(speed||pct(old.speed)))change.speed=rate;
      if(sense!==null&&sense!==(speed?feel:pct(old.sensation))){change.sensation=sense;if(speed)feel=sense;}
      if(Number.isInteger(reported.pattern)&&reported.pattern!==(speed?current:old.pattern)&&patterns.some(p=>p.idx===reported.pattern)){
        change.pattern=reported.pattern;if(speed)current=reported.pattern;
      }
      if(!Object.keys(change).length)return;
      // Its speed stays until something here asks for another one
      if(tell({follow:change})===true&&speed&&change.speed)speed=change.speed;
    }
    function clearMotion(){
      speed=pace=manual=feel=begun=0;started=ran=false;current=target=null;
    }
    function halt(){
      if(auth)send({type:'stop'});
      deadline=home=0;clearMotion();
    }
    function stopManual(){
      // Firmware pause can finish the last target. An explicit cancellation must abort it.
      stopping=true;halt();tell({manualAborted:true});
    }
    /**
     * Stopped by someone else: this side stays connected and inactive. A command that was still on its way must not start the machine
     * again, so it is paused once more; stopped when the motor was off, because a start would calibrate then.
     * One of two that operate together may start it again itself.
     */
    const motorOff=()=>!machine.homed||reported?.engine==='idle';
    function quell(){commanded=Date.now();send({type:motorOff()?'stop':'pause'});}
    function stoppedOutside(){
      const busy=Date.now()-commanded<3000,who=machine.with??(gone&&Date.now()-gone.at<3000?gone.who:null);
      clearMotion();deadline=0;
      if(!who)outside=Date.now()+3000;
      if(busy)quell();
      tell({stopped:who??'remote',homed:!motorOff()});
    }
    // Holding a position that was reached: nothing is left to finish, so a pause is enough and the calibration stays
    const holding=()=>manual&&machine?.moving===false&&seen-aimed>400;
    /** retry: the connection was lost, without anyone asking for it. */
    function finish(error,busy=false,retry=false){
      if(closed)return;
      closed=true;endTimer();
      retry=retry&&auth&&!stopping;
      // After a takeover the machine is not ours to stop, unless the player asked for it
      if(!yielded||stopping)try{halt();}catch{}
      if(stopping||auth)error=(error?error+' · ':'')+(yielded&&!stopping?'M5 keeps control.':'Standstill unknown. Check the device.');
      if(error)tell({error,busy,together:busy&&shares,operator:busy&&machine&&!machine.you?machine.operator:null});
      ws?.close();onClose(retry,busy);
    }
    function still(){
      return auth&&!stopping&&!yielded&&!settle&&!outside&&machine&&machine.moving===false&&Date.now()-seen<2500&&mine(machine)&&
        (['paused','ready'].includes(machine.state)||machine.fault==='homing_failed');
    }
    const ready=()=>still()&&machine.homed===true&&!machine.fault;
    // Activating needs control of a calibrated machine; the first movement still waits for a standstill
    const armable=()=>auth&&!stopping&&!yielded&&!settle&&!outside&&machine&&Date.now()-seen<2500&&mine(machine)&&machine.homed===true&&!machine.fault;
    const canHome=()=>still()&&!machine.homed&&!home&&Number.isInteger(none);
    const endTimer=every(150,()=>{
      const now=Date.now();
      if(!auth&&now-opened>8000)return finish('OSSM is not responding');
      if(deadline&&now>=deadline)return finish('Time expired');
      if(now-last>2500||auth&&now-seen>2500)return finish(now-last>2500?'The game stood still for a moment':'The OSSM did not answer for a moment',false,true);
      if(home&&now>=home)return finish('Calibration timed out');
      if(settle){
        if(machine.moving===false&&machine.state!=='active')settle=0;
        else if(now>=settle){settle=0;stopping=true;halt();}
      }
      if(outside){
        const still=machine.moving===false&&!['active','homing'].includes(machine.state);
        if(!still&&now>=outside)return finish('Stopped externally');
        if(!still&&now-commanded>300)quell();
        // Nothing sent from here can arrive any more
        if(still&&seen-commanded>600)outside=0;
      }
      if(auth&&now-ping>=450){send({type:'ping'});ping=now;}
      // What the device itself says, apart from what was requested here
      const report=machine&&now-seen<2500?{state:reported?.engine??machine.state,moving:machine.moving===true,
        speed:Number.isFinite(reported?.speed)?Math.round(reported.speed*100):null,velocity:now-velocityAt<600?velocity:0}:null;
      tell({report,operator:!machine||now-seen>3000?'unknown':machine.you||machine.with?'you':machine.operator,with:machine?.with??null,ready:!!armable(),canHome:!!canHome(),state:!auth?'Connecting…':stopping?'Stop requested…':home?'Calibrating…':machine?.homed?machine.state:'Not calibrated'});
    });
    function command(m){
      if(closed)return;
      try{
        const now=Date.now();
        if(m.type==='stop'){
          if(!auth)return finish('Control not established.');
          stopping=true;halt();return;
        }
        if(m.type==='relay'){if(auth&&relays)send({type:'relay',app:'bcossm',data:m.data});return;}
        if(m.type==='yield'){
          if(!auth||!shares||home)return false;
          if(m.on===yielded)return true;
          yielded=m.on;
          // Taking it back stops the machine first. A pattern pauses, or is slowing down already; anything else needs a stop.
          if(!yielded&&!stopping&&(machine?.moving!==false||machine.state==='active')){
            if(['playing','paused'].includes(reported?.engine)){send({type:'pause'});settle=Date.now()+3000;}
            else{stopping=true;halt();}
          }
          return true;
        }
        if(manual&&!holding()&&(m.type==='cancel'||m.type==='disarm'))return stopManual();
        if(m.type==='units'){
          if(auth&&units&&['mm','percent'].includes(m.units))send({type:'units',units:m.units});
          return;
        }
        if(m.type==='cancel'){
          if(auth&&deadline&&(speed||manual))send({type:'pause'});
          clearMotion();return;
        }
        if(m.type==='disarm'){
          if(auth&&deadline)send({type:'pause'});
          clearMotion();deadline=0;return;
        }
        if(Math.abs(now-m.time)>600||!Number.isFinite(m.time)||now-last>2500)return finish('The game stood still for a moment',false,true);
        last=now;
        if(m.type==='home'){
          // The firmware homes before it plays. Pattern None then holds still.
          if(!canHome()||deadline)return;
          home=now+60000;homing=false;
          send({type:'set',speed:0});send({type:'play',pattern:none});return;
        }
        if(m.type==='arm'){
          if(!armable()||deadline||![m.depth,m.stroke,m.max].every(n=>Number.isInteger(n)&&n>=1&&n<=100)||m.stroke>m.depth||!Number.isInteger(m.minutes)||m.minutes<0||m.minutes>480)
            return finish('Check calibration, standstill, depth and stroke.');
          // 0 minutes: until the owner stops it
          limits=m;deadline=m.minutes?now+m.minutes*60000+500:Infinity;
          // Both start from the same settings
          if(machine.with)send({type:'set',depth:m.depth/100,stroke:m.stroke/100});
          return;
        }
        if(m.type==='limits'){
          // New limits while active: the machine follows them without stopping
          if(!deadline||![m.depth,m.stroke,m.max].every(n=>Number.isInteger(n)&&n>=1&&n<=100)||m.stroke>m.depth)return;
          if(limits.depth===m.depth&&limits.stroke===m.stroke&&limits.max===m.max)return;
          if(manual&&m.max<2)return stopManual();
          const retarget=manual&&(pace>m.max||limits.depth!==m.depth||limits.stroke!==m.stroke);
          limits={...limits,depth:m.depth,stroke:m.stroke,max:m.max};
          speed=Math.min(speed,m.max);pace=Math.min(pace,m.max);
          if(speed||manual)send({type:'set',depth:m.depth/100,stroke:m.stroke/100,speed:(manual?pace:speed)/100});
          else if(machine?.with)send({type:'set',depth:m.depth/100,stroke:m.stroke/100});
          // Manual velocity is sampled when the target is submitted.
          if(retarget){
            target=Math.max((m.depth-m.stroke)/100,Math.min(m.depth/100,target));
            send({type:'move',position:target});manual=aimed=now;
          }
          return;
        }
        if(m.type==='move'){
          // A manual position, as a fraction of the stroke: 0 shallowest, 1 deepest. The firmware keeps it within the stroke too.
          if(!deadline||now>=deadline||!canMove||limits.max<2||!Number.isFinite(m.position)||m.position<0||m.position>1||!Number.isInteger(m.speed)||m.speed<1||m.speed>limits.max)return;
          if(!manual&&!speed&&!ready())return;
          if(!manual||m.speed!==pace)send({type:'set',depth:limits.depth/100,stroke:limits.stroke/100,speed:m.speed/100,sensation:0});
          const shallow=(limits.depth-limits.stroke)/100;
          const to=Math.round((shallow+m.position*limits.stroke/100)*1000)/1000;
          // The same position again only means that it is still held
          if(!manual||to!==target||m.speed!==pace){target=to;send({type:'move',position:target});aimed=now;}
          if(!manual&&!speed)begun=now;
          manual=now;pace=m.speed;speed=0;current=null;return true;
        }
        if(m.type!=='tick'||!deadline)return;
        if(now>=deadline||!Number.isInteger(m.speed)||m.speed<0||m.speed>limits.max)return finish('Invalid speed');
        const want=Number.isInteger(m.pattern)&&patterns.some(p=>p.idx===m.pattern)?m.pattern:pattern;
        // Manual moves hold their position for a while before a pause
        if(manual&&!m.speed&&(now-manual<HOLD_MS||seen<manual||machine?.moving!==false))return;
        const sense=Number.isInteger(m.sensation)&&Math.abs(m.sensation)<=100?m.sensation:0;
        if(speed===m.speed&&(!m.speed||want===current&&sense===feel)&&!manual)return;
        if(!m.speed){send({type:'pause'});if(manual)tell({manualDone:true});clearMotion();}
        else if(!speed&&!manual){
          // Started by the other one: this goes on from there
          const running=machine?.with&&machine.state==='active'&&machine.homed&&!machine.fault&&Date.now()-seen<2500&&!stopping;
          if(!ready()&&!running)return;
          send({type:'set',depth:limits.depth/100,stroke:limits.stroke/100,speed:m.speed/100,sensation:sense/100});
          // Some v2 engines ignore play for the already selected paused pattern.
          if(!running||machine.pattern!==want)send(machine.state==='paused'&&machine.pattern===want?{type:'resume'}:{type:'play',pattern:want});
          current=want;feel=sense;begun=now;
        }else if(manual||want!==current){
          send({type:'set',depth:limits.depth/100,stroke:limits.stroke/100,speed:m.speed/100,sensation:sense/100});
          send({type:'play',pattern:want});current=want;feel=sense;manual=pace=0;target=null;tell({manualDone:true});
        }else{send({type:'set',speed:m.speed/100,sensation:sense/100});feel=sense;}
        speed=m.speed;
      }catch{finish('Invalid command');}
    }
    try{ws=new WebSocket(url);}catch{return finish('Blocked. Check local network access and the address.');}
    ws.binaryType='arraybuffer';
    ws.onclose=ws.onerror=()=>finish('Connection failed. Check Wi-Fi, local network access and the address.',false,true);
    ws.onmessage=e=>{
      if(closed)return;
      try{
        if(!crypto){
          const msg=JSON.parse(e.data);
          if(msg.type!=='handshake'||msg.protocol!==2)throw Error();
          crypto=startSession(decodeKey(key),msg);ws.send(crypto.reply);return;
        }
        const msg=JSON.parse(crypto.decrypt(e.data));
        if(msg.type==='hello'){
          pattern=msg.patterns.find(p=>p.name==='Simple Stroke')?.idx;
          none=msg.patterns.find(p=>p.name==='None')?.idx;
          if(Number.isFinite(msg.minPosition)&&msg.maxPosition>msg.minPosition)rail=[msg.minPosition,msg.maxPosition];
          if(Number.isFinite(msg.maxVelocity)&&msg.maxVelocity>0)fastest=msg.maxVelocity;
          tellUnits();
          canMove=msg.manual===true||msg.features.includes('manual');
          patterns=msg.patterns.filter(p=>Number.isInteger(p.idx)&&typeof p.name==='string'&&p.name!=='None').map(p=>({idx:p.idx,name:p.name.slice(0,40),text:typeof p.description==='string'?p.description.trim().slice(0,170):''}));
          shares=msg.features.includes('together');relays=msg.features.includes('relay');
          tell({patterns,pattern,manual:canMove,shares});
          if(!Number.isInteger(pattern)||!msg.features.includes('machine'))return finish('Unsupported firmware');
          send({type:'auth',code,take:take===true,...(take==='together'&&{together:true})});
        }
        if(msg.type==='relay'&&msg.app==='bcossm'&&typeof msg.text==='string'){
          let said=null;try{said=JSON.parse(msg.text);}catch{}
          if(auth&&said)tell({relay:said});
        }
        if(msg.type==='auth'){
          if(!msg.ok&&['busy','taken','moving'].includes(msg.reason))return finish('The M5 or another app controls the machine. '+(!shares?'Take over pauses it.':take==='together'?'Two control it already. Take over pauses it.':
            'Control together, or Take over to pause it.'),true);
          if(!msg.ok)return finish('Control unavailable: '+msg.reason);
          auth=true;seen=Date.now();
        }
        // After homing the status carries the measured rail, which replaces the one from hello
        if(msg.type==='status'&&Number.isFinite(msg.minPosition)&&msg.maxPosition>msg.minPosition&&(rail?.[0]!==msg.minPosition||rail[1]!==msg.maxPosition)){rail=[msg.minPosition,msg.maxPosition];tellUnits();}
        if(msg.type==='units'&&['mm','percent'].includes(msg.units)){units=msg.units;tellUnits();}
        if(msg.type==='limits'&&[msg.depth,msg.stroke].every(Number.isFinite))safety={depth:msg.depth,stroke:msg.stroke,speed:msg.speed??1};
        if(msg.type==='state'&&[msg.depth,msg.stroke].every(Number.isFinite)){
          const old=reported;reported=msg;if(auth)follow(old);
          // The engine reports a stop before the rod stands still: in time for someone who is dragging the position
          if(['playing','manual'].includes(msg.engine))ran=!!(speed||manual);
          else if(ran&&(speed||manual)&&deadline&&machine&&!machine.fault&&mine(machine)&&['paused','ready','idle'].includes(msg.engine))stoppedOutside();
        }
        if(msg.type==='motion'&&rail&&Number.isFinite(msg.position)){
          velocity=Number.isFinite(msg.velocity)?Math.round(Math.abs(msg.velocity)):0;velocityAt=Date.now();
          // The same sums as the firmware: the depth and stroke it really uses, within its safety limits
          const depth=Math.min(reported?.depth??(limits?limits.depth/100:1),safety.depth,1);
          const stroke=Math.min(reported?.stroke??(limits?limits.stroke/100:1),safety.stroke,depth);
          const measured=Number.isFinite(msg.measured);
          const fraction=mm=>Math.min(1,Math.max(0,(mm-rail[0])/(rail[1]-rail[0])));
          tell({measured:measured?fraction(msg.measured):null,motion:fraction(msg.position),depth,stroke,safety,manual:!!manual});
        }
        if(msg.type==='machine'){
          if(Number.isInteger(machine?.seq)&&Number.isInteger(msg.seq)&&msg.seq<=machine.seq)return;
          const joined=msg.with&&!machine?.with;
          if(machine?.with&&!msg.with)gone={who:machine.with,at:Date.now()};
          machine=msg;seen=Date.now();
          if(joined&&deadline&&!speed&&!manual)send({type:'set',depth:limits.depth/100,stroke:limits.stroke/100});
          if(stopping&&msg.moving===false&&!msg.fault&&['paused','ready'].includes(msg.state)){
            stopping=false;tell({standstill:true});
          }
          if(home){
            if(!mine(msg))return finish('Someone else took control');
            if(msg.state==='homing')homing=true;
            if(msg.fault&&(homing||msg.fault!=='homing_failed'))return finish('Calibration failed: '+msg.fault);
            if(msg.homed&&msg.state==='active')send({type:'pause'});
            if(msg.homed&&msg.state==='paused'&&!msg.moving)home=0;
          }
          if(deadline&&(msg.fault||!mine(msg)))return finish('Machine unavailable');
          if((speed||manual)&&msg.state==='active'){started=true;begun=0;}
          // The motor was switched off, or a motion that was asked for ended or never came
          if(deadline&&(!msg.homed||(speed||manual)&&['paused','ready'].includes(msg.state)&&(started||begun&&Date.now()-begun>2000)))
            stoppedOutside();
          else if(outside&&(msg.fault||!mine(msg)))return finish(msg.fault?'Machine unavailable':'Someone else took control');
        }
        // The OSSM stops by itself after two seconds without a message
        if(auth&&(msg.type==='control'&&msg.state==='lost'||msg.type==='error'&&msg.code==='not_in_control'))return finish('The OSSM lost contact for a moment',false,true);
        if(msg.type==='control')auth=false;
        if(msg.type==='control'||msg.type==='error')finish('Control stopped: '+(msg.code||msg.state));
      }catch{finish('Check the OSSM key');}
    };
      return {command,close:()=>finish()};
}

/** Transparent overlay over the game that shows the OSSM rail and where the rod is right now. */
function createOverlay(id=null,slot=0){
  const KEY='bcossm.v4.overlay';
  const box=document.createElement('div');
  // The main overlay remembers its place; the ones for other machines are stacked in the top left
  box.id='bcossm-overlay'+(id===null?'':'-'+id);box.hidden=true;document.body.append(box);
  const root=box.attachShadow({mode:'closed'});
  root.innerHTML=`<style>
:host{all:initial;position:fixed;left:var(--center,50%);bottom:var(--bottom,18px);transform:translateX(-50%);width:min(var(--width,440px),94vw,var(--space,100vw));box-sizing:border-box;z-index:2147483646;pointer-events:none;font:12px/1.35 system-ui;color:#edf4ff;padding:8px 12px;border-radius:15px;background:rgb(13 21 36 / var(--shade,.9));border:1px solid #99b4d65c;box-shadow:0 4px 18px #0005;text-shadow:0 1px 3px #000}
header,footer,nav{display:flex;align-items:center;gap:6px}
header{justify-content:space-between}
#label{margin:0;font-weight:600;overflow-wrap:anywhere;min-width:0}
nav{pointer-events:auto;gap:4px}
#controlledBy{margin:2px 0;font-size:14px;font-weight:600;color:#aebcd0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#controlledBy.busy{color:#86f5da}#links{margin:2px 0;color:#c3d0e4;overflow-wrap:anywhere}
svg{width:100%;height:auto;display:block}
footer{justify-content:space-between;color:#ddd2ff;font-variant-numeric:tabular-nums;flex-wrap:wrap}
#position{color:#86f5da;font-size:14px}
#meter{height:6px;border-radius:4px;background:#475571;position:relative;margin:10px 0}
#span{position:absolute;height:100%;background:#b18cff;border-radius:4px}
#marker{position:absolute;top:50%;transform:translate(-50%,-50%);width:10px;height:10px;background:#86f5da;border:2px solid #111927;border-radius:50%}
:host([data-small]){padding:6px 9px;width:min(300px,44vw)}
:host([data-small]) #label{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#compact{display:flex;flex-wrap:wrap;justify-content:center;gap:5px;pointer-events:auto;margin-top:5px}#compact button{width:auto;padding:3px 10px;line-height:20px;font-weight:600}#compact button[data-kind=stop]{background:#ec4357;border-color:#ff9aa7;color:#fff}#compact button[data-kind=main]{background:#80e7cf;border-color:#80e7cf;color:#0c2024}#compact button[aria-disabled=true]{opacity:.45;cursor:default}
button:focus-visible{outline:2px solid #80e7cf}button{all:unset;cursor:pointer;background:#28364c;color:#edf4ff;border:1px solid #536781;border-radius:6px;width:24px;height:24px;text-align:center;line-height:22px;font:14px system-ui}
#more[aria-pressed=true],button:hover{background:#405877}#grip{cursor:grab;touch-action:none}#grip:active{cursor:grabbing}
[hidden]{display:none!important}
.edge,.zoneGrip{pointer-events:auto;touch-action:none;cursor:ew-resize}.zoneGrip{cursor:grab}.edge:focus-visible{outline:2px solid #80e7cf}.edge path{stroke:#e9ddff;stroke-width:5;stroke-linecap:round}.edge:hover path,.edge.held path{stroke:#86f5da}#meter .edge{position:absolute;top:-7px;width:14px;height:20px;margin-left:-7px;border-radius:5px;background:#e9ddff}#meter .edge:hover,#meter .edge.held{background:#86f5da}
</style>
<header><p id="label"></p><nav><button id="grip" title="Drag to move" aria-label="Move overlay">✥</button><button id="hide" title="Hide overlay" aria-label="Hide overlay">×</button><button id="more" title="Show or hide compact controls" aria-label="Compact controls">▤</button></nav></header>
<p id="controlledBy" hidden></p><p id="links" hidden></p>
<svg viewBox="0 0 1000 200" aria-hidden="true">
<defs>
<linearGradient id="rod" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f4f8"/><stop offset=".5" stop-color="#a9a9b5"/><stop offset="1" stop-color="#6d6d78"/></linearGradient>
<linearGradient id="body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a77bff"/><stop offset="1" stop-color="#6b32d6"/></linearGradient>
<linearGradient id="cap" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#55556a"/><stop offset=".5" stop-color="#d8d8e2"/><stop offset="1" stop-color="#55556a"/></linearGradient>
</defs>
<g id="ticks" stroke="#cfc6e6" stroke-width="3" opacity=".7"></g>
<rect id="zone" y="40" height="100" rx="8" fill="#9b6bff" fill-opacity=".22" stroke="#b18cff" stroke-width="2.5" stroke-dasharray="7 7"/>
<rect id="zoneLine" y="150" height="5" rx="2.5" fill="#b18cff"/>
<rect id="rodBar" y="80" height="22" rx="10" fill="url(#rod)"/>
<g id="tip"><path d="M-12 28 12 28 0 42Z" fill="#b18cff"/><rect x="-24" y="50" width="26" height="80" rx="7" fill="url(#cap)" stroke="#2c2c38" stroke-width="2"/>
<path d="M-17 60v60M-11 60v60M-5 60v60" stroke="#30303c" stroke-width="2.5"/><rect x="2" y="70" width="14" height="42" rx="4" fill="#8f5cf0"/></g>
<rect id="zoneGrip" class="zoneGrip" y="40" height="100" fill="transparent" hidden></rect>
<g id="edgeDeep" class="edge" hidden><title>Drag to set the depth</title><rect x="-22" y="34" width="44" height="126" fill="transparent"/><path d="M0 44V136M-9 80V100M9 80V100"/></g><g id="edgeOut" class="edge" hidden><title>Drag to set the stroke length</title><rect x="-22" y="34" width="44" height="126" fill="transparent"/><path d="M0 44V136M-9 80V100M9 80V100"/></g>
<g transform="translate(840 0)"><rect x="-10" y="68" width="30" height="46" rx="6" fill="#3c3c4a"/>
<rect x="0" y="30" width="125" height="122" rx="22" fill="url(#body)" stroke="#c7a8ff" stroke-width="2"/>
<rect x="25" y="22" width="80" height="138" rx="18" fill="url(#body)" stroke="#d4bcff" stroke-width="2"/>
<rect x="55" y="36" width="20" height="6" rx="3" fill="#5ef0c6"/>
<path d="M50 70v45M60 70v45M70 70v45M80 70v45" stroke="#3a1680" stroke-width="5" stroke-linecap="round"/>
<circle cx="15" cy="48" r="5" fill="#ddd"/><circle cx="110" cy="48" r="5" fill="#ddd"/><circle cx="15" cy="135" r="5" fill="#ddd"/><circle cx="110" cy="135" r="5" fill="#ddd"/></g>
</svg>
<div id="meter" aria-hidden="true" hidden><div id="span"></div><div id="marker"></div><div id="barDeep" class="edge" hidden></div><div id="barOut" class="edge" hidden></div></div>
<footer><strong id="position"></strong><span id="limits"></span></footer>
<div id="compact" hidden></div>`;
  const $=q=>root.getElementById(q);
  const START=820,END=90,LEN=START-END;
  $('ticks').innerHTML=Array.from({length:21},(_,i)=>{const x=END+LEN*i/20;return `<line x1="${x}" x2="${x}" y1="170" y2="${i%5?182:188}"/>`;}).join('');
  const PLACE='bcossm.v4.overlayPlace';
  let chosen=null,panelEdge=innerWidth,dockEdge=innerWidth,dockHeight=0,preferredWidth=440;
  // A dragged position takes precedence. Only the default location avoids the panel.
  function avoidPanel(){
    if(chosen||id!==null)return;
    const space=panelEdge>=284?panelEdge-24:innerWidth;
    const width=Math.min(preferredWidth,space,innerWidth*.94);
    const center=Math.min(innerWidth/2,space-width/2+12);
    box.style.setProperty('--space',space+'px');
    box.style.setProperty('--center',center+'px');
    box.style.setProperty('--bottom',(center+width/2+8>dockEdge?dockHeight+24:18)+'px');
  }
  if(id!==null){box.dataset.small='';$('more').hidden=true;chosen={x:12,y:12+slot*94};}
  else{const at=storedJson(PLACE);if(Number.isFinite(at?.x)&&Number.isFinite(at?.y))chosen=at;}
  const fit=()=>{if(chosen)place(chosen.x,chosen.y);};
  fit();
  // Also when the label or the compact controls make it larger
  const observer=new ResizeObserver(fit);observer.observe(box);window.addEventListener('resize',fit);
  function place(left,top){
    // Completely in view, also while it is hidden and has no size yet
    const width=box.offsetWidth||Math.min(560,innerWidth*.7),height=box.offsetHeight||width*.22+20;
    left=Math.max(0,Math.min(left,innerWidth-width));top=Math.max(0,Math.min(top,innerHeight-height));
    Object.assign(box.style,{left:left+'px',top:top+'px',bottom:'auto',transform:'none'});
    return {x:left,y:top};
  }
  $('grip').onpointerdown=e=>{
    e.preventDefault();$('grip').setPointerCapture(e.pointerId);
    const r=box.getBoundingClientRect(),dx=e.clientX-r.left,dy=e.clientY-r.top;
    let at=null;
    $('grip').onpointermove=m=>{at=place(m.clientX-dx,m.clientY-dy);};
    $('grip').onlostpointercapture=$('grip').onpointerup=()=>{$('grip').onpointermove=$('grip').onpointerup=null;if(at){chosen=at;box.style.removeProperty('--space');fit();}if(at&&id===null)store(PLACE,JSON.stringify(at));};
  };
  $('hide').onclick=()=>{api.enabled=false;onToggle?.(false);};
  // Your own machine: drag an edge of the range, or the range as a whole
  let onLimits=null,range=[0,0];
  const EDGES={edgeDeep:'hi',barDeep:'hi',edgeOut:'lo',barOut:'lo',zoneGrip:'both'};
  function setLimits(part,p,[lo,hi]){
    const from=Math.round(lo*100),to=Math.round(hi*100),at=Math.round(p*100);
    if(part==='hi'){const depth=Math.min(100,Math.max(from+1,at));onLimits(depth,depth-from);}
    if(part==='lo'){const low=Math.min(to-1,Math.max(0,at));onLimits(to,to-low);}
    if(part==='both'){const size=to-from,depth=Math.min(100,Math.max(size,at));onLimits(depth,size);}
  }
  for(const [q,part] of Object.entries(EDGES)){
    const el=$(q);
    if(part!=='both'){el.tabIndex=0;el.setAttribute('role','slider');el.setAttribute('aria-label',part==='hi'?'Depth':'Start of the stroke');el.setAttribute('aria-valuemin','0');el.setAttribute('aria-valuemax','100');}
    const slim=q.startsWith('bar'),pointed=e=>{
      const r=(slim?$('meter'):root.querySelector('svg')).getBoundingClientRect(),f=(e.clientX-r.left)/r.width;
      return slim?1-f:(START-f*1000)/LEN;
    };
    el.onpointerdown=e=>{
      if(!onLimits)return;
      e.preventDefault();el.setPointerCapture(e.pointerId);el.classList.add('held');
      const start=[...range],grab=pointed(e)-(part==='lo'?start[0]:start[1]);
      el.onpointermove=m=>setLimits(part,pointed(m)-grab,start);
      el.onlostpointercapture=el.onpointerup=()=>{el.onpointermove=el.onpointerup=el.onlostpointercapture=null;el.classList.remove('held');};
    };
    el.onkeydown=e=>{
      const step={ArrowLeft:1,ArrowUp:1,ArrowRight:-1,ArrowDown:-1}[e.key];
      if(!step||!onLimits)return;
      e.preventDefault();e.stopPropagation();setLimits(part,(part==='lo'?range[0]:range[1])+step/100,range);
    };
  }
  let onToggle=null,onMore=null,alive=true,shownItems='';
  $('more').onclick=()=>onMore?.();
  const x=p=>START-LEN*Math.min(1,Math.max(0,p));
  let follow=null,enabled=id!==null||stored(KEY)!=='off';
  let real=null,label='',who=null;
  const percent=n=>Math.round(Math.max(0,Math.min(1,n))*100)+'%';
  let units;
  const measured=n=>lengthText(Math.max(0,Math.min(1,n))*100,units);
  let running=false,last=0,drawn='';
  // Runs only while there is something to show. A new sample or wake() starts it again.
  function frame(time){
    running=alive&&show(time);
    if(running)requestAnimationFrame(frame);
  }
  function wake(){
    if(running||!alive)return;
    running=true;requestAnimationFrame(frame);
  }
  function show(time){
    if(!box.hidden&&time-last<FRAME_MS)return true;
    last=time;
    let p=null,lo=0,hi=0,mine=false;
    if(real&&time-real.at<1500){mine=!!onLimits;p=real.position;lo=real.lo;hi=real.hi;who=real.who;units=real.units;}
    else{const v=follow?.();if(v){p=v.p;lo=v.lo;hi=v.hi;label=v.label||'';who=v.who;units=v.units;}}
    const hidden=!enabled||p===null;
    if(box.hidden!==hidden)box.hidden=hidden;
    if(hidden)return false;
    setText($('label'),label);
    $('controlledBy').hidden=!who;setText($('controlledBy'),who?.text??'');$('controlledBy').classList.toggle('busy',!!who?.busy);
    $('links').hidden=!who?.links;setText($('links'),who?.links??'');
    // A machine standing still costs nothing to draw
    const slim=!$('meter').hidden,now=[p,lo,hi,slim,mine,units?.mm,units?.travel].join();
    if(now===drawn)return true;
    drawn=now;range=[lo,hi];
    for(const [q,part] of Object.entries(EDGES)){$(q).toggleAttribute('hidden',!mine);if(part!=='both'){$(q).setAttribute('aria-valuenow',Math.round((part==='hi'?hi:lo)*100));$(q).setAttribute('aria-valuetext',measured(part==='hi'?hi:lo));}}
    setText($('position'),'Position '+measured(p));setText($('limits'),'Range '+measured(lo)+' – '+measured(hi));
    if(slim){
      $('marker').style.left=percent(1-p);
      $('barDeep').style.left=percent(1-hi);$('barOut').style.left=percent(1-lo);
      $('span').style.left=percent(1-hi);$('span').style.width=percent(hi-lo);
    }else{
      $('tip').setAttribute('transform',`translate(${x(p)} 0)`);
      $('rodBar').setAttribute('x',x(p));$('rodBar').setAttribute('width',START+20-x(p));
      $('edgeDeep').setAttribute('transform',`translate(${x(hi)-26} 0)`);$('edgeOut').setAttribute('transform',`translate(${x(lo)+18} 0)`);
      $('zoneGrip').setAttribute('x',x(hi)-4);$('zoneGrip').setAttribute('width',Math.max(0,x(lo)-x(hi)));
      // The box fits the whole tip at both ends; the line under it marks the limits exactly
      $('zone').setAttribute('x',x(hi)-26);$('zone').setAttribute('width',Math.max(0,x(lo)-x(hi)+44));
      $('zoneLine').setAttribute('x',x(hi));$('zoneLine').setAttribute('width',Math.max(2,x(lo)-x(hi)));
    }
    return true;
  }
  const api={
    /** Called when the overlay hides itself, so the panel can follow. */
    set ontoggle(f){onToggle=f;},
    /** A real sample from the machine: position and limits as fractions of the rail. */
    real(position,lo,hi,text,who,units){real={position,lo,hi,who,units,at:performance.now()};label=text||'';wake();},
    wake,
    /** Another machine to show while this player has none: a function that returns {p,lo,hi,label,who} or null. */
    follow(f){follow=f;},
    clear(){real=null;},
    /** Back to the standard place at the bottom. */
    reset(){chosen=null;avoidPanel();try{localStorage.removeItem(PLACE);}catch{}Object.assign(box.style,{left:'',top:'',bottom:'',transform:''});},
    reserve(panel,dock){
      panelEdge=panel.width?panel.left:innerWidth;
      dockEdge=dock.width?dock.left:innerWidth;
      dockHeight=dock.height;
      avoidPanel();
    },
    appearance(width,shade,slim){
      preferredWidth=Number(width);avoidPanel();
      box.style.setProperty('--width',width+'px');
      box.style.setProperty('--shade',shade/100);
      root.querySelector('svg').style.display=slim?'none':'block';
      $('meter').hidden=!slim;
    },
    get enabled(){return enabled;},
    set enabled(on){enabled=on;if(id===null)store(KEY,on?'on':'off');wake();},
    /** Dragged limits of your own machine: depth and stroke length in percent of the rail. */
    set onlimits(f){onLimits=f;},
    set onmore(f){onMore=f;},
    /** Buttons under the overlay: [{text,title,kind,disabled,run}], or none. */
    controls(items){
      const key=JSON.stringify(items.map(i=>[i.text,i.title,i.kind,!!i.disabled]));
      items.forEach((item,i)=>{api.actions[i]=item.disabled?null:item.run;});
      if(key===shownItems)return;
      shownItems=key;$('compact').hidden=!items.length;
      $('compact').replaceChildren(...items.map((item,i)=>{
        const b=document.createElement('button');b.type='button';b.textContent=item.text;b.title=item.title;b.dataset.kind=item.kind??'';
        b.setAttribute('aria-label',item.title);b.setAttribute('aria-disabled',String(!!item.disabled));b.tabIndex=0;
        b.onclick=()=>api.actions[i]?.();return b;
      }));
    },
    actions:[],
    remove(){alive=false;observer.disconnect();window.removeEventListener('resize',fit);box.remove();},
  };
  return api;
}
const overlay=createOverlay();

const isIPv4=s=>s.split('.').length===4&&s.split('.').every(x=>Number(x)<=255&&String(Number(x))===x&&Number(x)>=0);
function validate(data){
  const host=String(data.host||'').trim().toLowerCase();
  const [name,port,extra]=host.split(':');
  const local=isIPv4(name)?/^(10\.|127\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|169\.254\.)/.test(name):
    /^[a-z0-9][a-z0-9-]*(?:\.local)?$/.test(name)&&/[a-z]/.test(name);
  if(!local||extra!==undefined||port!==undefined&&(!/^\d{1,5}$/.test(port)||+port<1||+port>65535))
    throw Error('Enter a local host or IP address.');
  if(typeof data.key!=='string'||!/^[-_A-Za-z0-9]{43}$/.test(data.key))throw Error('The key has 43 characters.');
  if(typeof data.code!=='string'||!/^\d{6}$/.test(data.code))throw Error('Enter six digits.');
  return {host,url:'ws://'+host+'/ws',key:data.key,code:data.code};
}

const host=document.createElement('div');
host.id='bcossm';document.body.append(host);
const ui=host.attachShadow({mode:'closed'});
ui.innerHTML=`
<style>
:host{all:initial;position:fixed;right:14px;bottom:14px;z-index:2147483647;font:14px/1.45 system-ui;color:#e8eefb}
*{box-sizing:border-box}section{--line:#34415a;width:min(370px,94vw);display:flex;flex-direction:column;max-height:calc(100dvh - 90px);overflow:auto;background:#111927;border:1px solid #42506a;border-radius:18px;box-shadow:0 12px 50px #0007;margin-bottom:8px}
nav,header,.row,label{display:flex;align-items:center;gap:7px;justify-content:space-between}nav{justify-content:flex-end}
button,input,select{font:inherit;color:inherit;background:#28364c;border:0;padding:9px;border-radius:9px;min-width:0}
button{cursor:pointer;font-weight:600}button:hover{filter:brightness(1.2)}button:disabled{opacity:.48;cursor:default}
button[aria-pressed=true],.primary{background:#80e7cf;color:#0c2024}
#stop{background:#ec4357;color:white;padding:11px 20px}#open{background:#183c42;color:#a6f6e2;border:1px solid #75cbb8}
h3{margin:0;font-size:18px}h3,#open{display:flex;align-items:center;gap:8px}h3 img{width:32px;height:32px}#open img{width:24px;height:24px}small,p{color:#b4c3d9}p{margin:7px 0;overflow-wrap:anywhere}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:10px 0}
input[type=range]{width:49%;accent-color:#80e7cf;padding:0}output{width:42px;text-align:right}
input[type=checkbox]{accent-color:#80e7cf}label{margin:8px 0}
details{border-top:1px solid #34415a;margin-top:12px;padding-top:10px}summary{cursor:pointer;font-weight:bold}
#head{cursor:move;touch-action:none;user-select:none}#head button{padding:6px 10px}
.who{display:flex;align-items:center;gap:8px;font-size:13px}.who canvas{width:30px;height:30px;border-radius:50%;background:#28364c}
.motion{white-space:pre-line;font-size:13px;border-left:3px solid #42506a;padding-left:8px}.motion.mismatch{border-color:#ffb86b;color:#ffd6a5}
.info{display:block;margin:4px 0}.preview{background:#1a2333;border-radius:10px;padding:6px;margin:6px 0}.preview svg{display:block;width:100%;height:auto}
.react{display:flex;flex-wrap:wrap;gap:5px;margin:8px 0}.react button{padding:6px 10px}.list{display:grid;gap:5px;margin:6px 0}.list button{text-align:left}
.box{background:#1a2333;border-radius:10px;padding:8px;margin:8px 0}.box p{white-space:pre-line}.wheel{max-width:230px;margin:8px auto;text-align:center}.wheel svg{width:100%;height:auto;overflow:visible}
#asks>div{background:#3a2d12;border:1px solid #ffb86b;border-radius:10px;padding:8px;margin:8px 0}
#toasts{position:fixed;left:50%;top:12%;transform:translateX(-50%);display:grid;gap:6px;justify-items:center;pointer-events:none}#toasts p{background:#111927ee;color:#fff;border:1px solid #80e7cf;border-radius:20px;padding:6px 16px;margin:0;font-weight:600}
button:focus-visible,input:focus-visible,select:focus-visible,summary:focus-visible{outline:2px solid #80e7cf;outline-offset:2px}
video{width:100%;max-height:160px;border-radius:10px}select{width:100%}label select{width:60%}#log,.log{white-space:pre-wrap;overflow-wrap:anywhere;max-height:130px;overflow:auto}
[hidden]{display:none!important}#operator{display:flex;align-items:center;gap:6px;margin:0 0 6px;font-size:13px}#operator svg{width:12px;height:12px}#operator.you{color:#86e4cd}#operator.other{color:#ffb86b}.row>*{flex:1}#state{color:#86e4cd}
#watch.mini{position:fixed;left:16px;bottom:20px;width:min(34vw,340px);max-height:38vh;background:#101622;border:2px solid #80e7cf;border-radius:12px}
#hold{touch-action:none;user-select:none}#hold:active{background:#80e7cf;color:#101622}
#linkUrl{width:100%;margin:6px 0}#linkBox small{display:block}#revokeLinks{display:block;margin-top:6px}#revokeLinks[hidden]{display:none}#camsBack{background:#28364c}.mediaInfo:empty{display:none}#cams{position:fixed;inset:0;z-index:-1;pointer-events:none}.cam{position:fixed;pointer-events:auto;background:#000;border:1px solid #42506a;border-radius:12px;overflow:hidden;cursor:grab;touch-action:none;user-select:none;box-shadow:0 6px 24px #0007}.cam video{display:block;width:100%;height:auto;max-height:80vh;min-height:60px;border-radius:0}.cam p{margin:0;padding:34px 10px 10px;text-align:center}.cam header{position:absolute;top:0;left:0;right:0;gap:4px;padding:4px 6px;background:#0c111bb0;font-size:13px}.cam header span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#fff}.cam button{padding:2px 7px;font-size:13px;background:#28364cd0}
#exchange input,#webAddress input{width:100%;margin:6px 0}
.spot{margin:10px 0}.holdNote{margin:2px 0;font-size:13px;color:#86e4cd}.spot small{display:block;margin-top:4px}.stick{margin-top:4px;touch-action:none;user-select:none;cursor:grab;border-radius:10px;background:#1a2333;outline-offset:2px}.stick:active{cursor:grabbing}.stick svg{display:block;width:100%;height:auto}
#addonSettings{margin:12px 0;padding:12px;border:1px solid #40516b;border-radius:12px;background:#192539}
#addonSettings h4{margin:0 0 6px;font-size:15px;color:#90ebd5}
#addonSettings input[type=checkbox]{width:18px;height:18px;flex:none}
#addonSettings label{cursor:pointer}
#addonSettings small{display:block}
.group+.group{margin-top:14px}.page .group{margin:0}
section:not(.classic):not(.simple){height:640px}
section.page{max-width:none;border-radius:14px;margin:0;font-size:15px}
.page #tabs,.page #displayLink,.page #smaller,.page #larger{display:none}
.page #head{cursor:default}.page #pages{padding:0 22px 18px}
.page #addonSettings{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:14px;padding:0;border:0;background:none}
.page .group{padding:14px 18px;border:1px solid #40516b;border-radius:12px;background:#192539}
.page #settings{max-width:560px;border:0;margin-top:4px}.page #close{font-size:20px;padding:6px 16px}
#shared{padding-top:12px}
#panelTop{padding:10px 12px;border-bottom:1px solid var(--line)}
#tabs{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:4px;margin-top:10px}
#tabs button{padding:7px 1px;font-size:12px;overflow-wrap:anywhere}
#tabs button[data-live]::before{content:"";display:inline-block;width:6px;height:6px;background:currentColor;border-radius:50%;margin-right:4px}
#pages{min-height:0;padding:0 14px 14px;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#506486 transparent}
#pages>.box{margin-top:12px}
#pages .row{margin:7px 0}
#pages .row>*{min-width:0}
#pages label>input:not([type=checkbox]){max-width:60%}
#pages output{flex:none;white-space:nowrap;width:64px}
#pages .feel{flex-wrap:wrap}#pages .feel input{order:1;width:100%;max-width:none!important}#pages .feel output{width:auto}.inert{opacity:.4}
#state{background:#182736;padding:8px 14px;margin:0 -14px 10px;font-size:13px}
#ownStop,#hostStop,#pause{background:#563144;color:#ffbec7}
#pages #note,#pages #share{font-size:13px}
#pages #note:empty,#pages #share:empty,.offPage,.classic .tabOnly,.classic #tabs,section:not(.classic) #sharing>summary{display:none!important}
section:not(.classic) #sharing{border:0;padding:0}
#open span{max-width:50vw;overflow-wrap:anywhere}
#head h3{font-size:16px}
#head>span{flex:none}#head h3{min-width:0}#head button{padding:5px 8px}
@media(max-height:500px){#panelTop{padding:5px 8px}#tabs{margin-top:4px}#tabs button{padding:3px 1px}}
#m5Banner{display:flex;align-items:center;gap:8px;margin-top:8px;padding:8px 10px;border-radius:10px;background:#4a2f0c;border:1px solid #ffb86b;color:#ffe2bf}#m5Banner span{flex:1;min-width:0;font-size:13px}#build{display:block;margin-top:12px;opacity:.7}
#privateCard{position:fixed;left:14px;top:16px;box-sizing:border-box;width:min(330px,90vw);border:1px solid #766296;border-left:4px solid #c9abff;border-radius:12px;padding:12px;background:#1f1933f5;color:#f8f6ff;overflow-wrap:anywhere;box-shadow:0 6px 20px #0005;pointer-events:auto}
#privateCard b{color:#d9c0ff}#privateText{margin:6px 0 10px;max-height:6em;overflow:auto;white-space:pre-wrap}#privateCard button{width:auto;padding:5px 9px}
</style>
<section hidden>
<div id="panelTop"><header id="head" title="Drag to move. Double-click to reset."><h3><img src="${ICON}" alt=""><span id="title">OSSM · Next Gen</span></h3><span><button id="displayLink" data-tab="settings" aria-label="Settings" title="Settings">⚙</button> <button id="smaller" aria-label="Smaller panel" title="Smaller">A−</button> <button id="larger" aria-label="Larger panel" title="Larger">A+</button> <button id="close" aria-label="Close">×</button></span></header>
<div id="tabs" role="group" aria-label="OSSM menu">
<button data-tab="guest">Guest</button><button data-tab="controls">Control</button><button data-tab="patterns">Patterns</button><button data-tab="sharing">Share</button><button data-tab="shared">Join</button>
</div>
<div id="m5Banner" role="alert" hidden><b>M5 is in control</b><span id="m5Doing"></span><button id="takeBack" class="primary">Take back</button></div></div>
<div id="pages">
<p id="pageHint" class="box" hidden></p>
<div id="incoming" hidden><p id="request"></p><div class="row"><button id="accept" class="primary">Accept</button><button id="deny">Decline</button></div></div>
<div id="asks" hidden></div>
<div data-pages="shared" id="shared" hidden><b>Shared with you</b><select id="hosts" aria-label="Player"></select><p id="hostWho" class="who"><canvas width="60" height="60" hidden></canvas><span></span></p><p id="hostMotion" class="motion"></p>
<label>Speed<input id="hostPower" type="range" min="1" max="100" value="25"><output>25%</output></label>
<label>Pattern<select id="hostPattern"></select></label>
<div id="hostFine"><button id="hostSurprise">🎲 Surprise me</button><small id="hostPatternInfo" class="info"></small><div id="hostPreview" class="preview"></div>
<label class="feel"><span>Sensation</span><input id="hostSensation" type="range" min="-100" max="100" value="0"><output>0</output></label></div>
<div class="row"><button id="hostPlay" class="primary">Start pattern</button><button id="hostStop">Stop motion</button></div>
<div class="spot"><b>Manual position</b><p id="hostSpotNote" class="holdNote"></p><div id="hostSpot" class="stick"></div></div><p id="hostInfo"></p>
<div id="hostReact" class="react"></div>
<div id="hostQueue" class="box" hidden><p id="hostQueueInfo" role="status"></p><div class="row"><button id="joinQueue">Join queue</button><button id="endTurn" hidden>End my turn</button></div>
<div id="passBox" class="row" hidden><select id="passTo" aria-label="Pass turn to"></select><button id="passTurn">Pass turn</button></div></div>
<div id="hostWheel" class="wheel" hidden></div>
<div id="hostVote" class="box" hidden><p id="hostVoteInfo"></p><div id="hostVoteList" class="list"></div></div>
<button id="watchRoom" hidden>Watch camera</button><video id="roomVideo" autoplay muted playsinline hidden></video><div id="roomMedia" hidden></div>
<p id="roomLog" class="log" hidden></p><div id="roomSay" class="row" hidden><input maxlength="250" placeholder="Message"><button>Send</button></div></div>
<details data-pages="shared" id="nearby" hidden><summary></summary><div id="nearbyRows" class="list"></div></details>
<div data-pages="guest" id="viewer" hidden><p id="guestInfo"></p><p id="guestWho" class="who"><canvas width="60" height="60" hidden></canvas><span></span></p><p id="guestMotion" class="motion"></p><div id="guestReact" class="react"></div><video id="watch" hidden autoplay muted playsinline></video>
<div id="guestMedia" hidden></div><button id="pip" hidden>Picture-in-picture</button>
<div id="remote" hidden><label>Speed<input id="power" type="range" min="1" max="100" value="25"><output>25%</output></label>
<label>Pattern<select id="guestPattern"></select></label>
<div id="guestFine"><button id="guestSurprise">🎲 Surprise me</button><small id="guestPatternInfo" class="info"></small><div id="guestPreview" class="preview"></div>
<label class="feel"><span>Sensation</span><input id="guestSensation" type="range" min="-100" max="100" value="0"><output>0</output></label></div>
<div class="row"><button id="guestPlay" class="primary">Start pattern</button><button id="pause">Stop motion</button></div>
<div class="spot"><b>Manual position</b><p id="guestSpotNote" class="holdNote"></p><div id="guestSpot" class="stick"></div></div>
<button id="hold">Hold to move</button></div>
<button id="leave">Leave</button></div><main><p id="state"></p><p id="operator" data-pages="controls offline" role="status" hidden><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 6a2.6 2.6 0 1 0 0-5.2A2.6 2.6 0 0 0 6 6Zm-5 5.4a5 4.4 0 0 1 10 0Z" fill="currentColor"/></svg>In control: <b></b></p>
<div data-pages="settings offline"><button id="discover">Find local OSSM</button><small id="discovery" role="status"></small><small id="found" hidden>Enter your key or M5 link.</small></div>
<details data-pages="settings offline" id="settings"><summary>Address or M5 link</summary>
<div id="fields">
<small>Test unloaded first. Keep the emergency stop within reach.</small>
<label>Host or IP<input id="address" value="ossm.local" autocomplete="off"></label>
<label>Key<input id="secret" type="password" placeholder="Key or M5 link" autocomplete="new-password"></label>
<label>Code<input id="pin" type="password" placeholder="6 digits" maxlength="6" autocomplete="new-password"></label>
<label title="Other add-ons on this site can read it">Remember here, unencrypted<input id="remember" type="checkbox" checked></label>
<div class="row"><button id="apply">Save</button><button id="forget">Forget</button></div>
</div>
</details><div data-pages="controls offline" class="row"><button id="connect">Connect</button><button id="arm" class="primary">Activate</button></div>
<div data-pages="controls offline" class="row"><button id="together" hidden>Control together</button><button id="take" hidden>Take over</button><button id="home" hidden>Calibrate</button></div>
<p id="note" role="status"></p><small id="lastStop" hidden></small>
<div id="own" hidden><div data-pages="controls" class="grid"><button data-mode="machine">Fuck machine</button><button data-mode="anal">Anal</button><button data-mode="vaginal">Vaginal</button><button data-mode="dick">Dick stroke</button></div>
<div data-pages="controls" id="ownDrive"><p id="ownWho" class="who"><canvas width="60" height="60" hidden></canvas><span></span></p><p id="linked" hidden></p><p id="ownMotion" class="motion"></p></div><p data-pages="controls" id="seen"></p>
<p id="selectedPattern" data-pages="controls" class="tabOnly"></p><label data-pages="patterns">Pattern<select id="pattern"><option value="">Simple Stroke</option></select></label>
<div data-pages="patterns" class="row"><button id="star" aria-pressed="false">☆ Favorite</button><button id="surprise">🎲 Surprise me</button></div>
<small data-pages="patterns" id="patternInfo" class="info"></small><div data-pages="patterns" id="patternPreview" class="preview"></div>
<label data-pages="patterns" class="feel"><span>Sensation</span><input id="sensation" type="range" min="-100" max="100" value="0"><output>0</output></label>
<label data-pages="controls">Depth<input id="depth" type="range" min="1" max="100" value="10"><output></output></label>
<label data-pages="controls">Stroke length<input id="length" type="range" min="1" max="100" value="10"><output></output></label>
<label data-pages="controls" title="The limit for everyone">Max speed<input id="speed" type="range" min="1" max="100" value="10"><output></output></label>
<label data-pages="controls" id="unitsRow" title="The same on every OSSM screen" hidden>Units<select id="units"><option value="mm">Millimeters</option><option value="percent">Percent</option></select></label>
<label data-pages="controls" title="How long one game action moves the machine">Action time<input id="duration" type="range" min="1" max="60" value="2"><output></output></label>
<label data-pages="controls">Active for<select id="minutes"><option value="1">1 min</option><option value="2">2 min</option><option value="5">5 min</option><option value="10">10 min</option><option value="15">15 min</option><option value="20">20 min</option><option value="30" selected>30 min</option><option value="45">45 min</option><option value="60">1 hour</option><option value="90">1½ hours</option><option value="120">2 hours</option><option value="180">3 hours</option><option value="240">4 hours</option><option value="360">6 hours</option><option value="480">8 hours</option><option value="0">Until I stop</option></select></label>
<label data-pages="controls patterns">Your speed<input id="ownSpeed" type="range" min="1" max="100" value="10"><output></output></label>
<div data-pages="controls patterns" class="row"><button id="ownPlay" class="primary">Start pattern</button><button id="ownStop">Stop motion</button></div>
<div data-pages="controls" class="spot"><b>Manual position</b><p id="ownSpotNote" class="holdNote"></p><div id="ownSpot" class="stick"></div></div>
<details data-pages="controls" id="sessionSummary"><summary>Session</summary><p id="sessionStats"></p><small id="sessionPatterns"></small></details>
<button data-pages="controls" id="try">Test for 1 second</button>
<details data-pages="patterns" id="profiles" hidden><summary>Saved profiles</summary><select id="profile" aria-label="Profile"></select>
<div class="row"><button id="loadProfile" title="Pauses the machine">Load</button><button id="deleteProfile">Delete</button></div>
<div class="row"><input id="profileName" maxlength="30" placeholder="Name" aria-label="Profile name"><button id="saveProfile">Save current</button></div></details>
<details data-pages="sharing" id="sharing"><summary>Share controls</summary>
<div id="linkBox" class="box"><b>Links for any browser</b>
<small>Whoever has a link controls your machine and can see your IP address.</small>
<label>Name<input id="linkName" type="text" maxlength="30" placeholder="Only you see it"></label>
<label>Valid for<select id="linkTime"><option value="5">5 min</option><option value="15">15 min</option><option value="30">30 min</option><option value="45">45 min</option><option value="60" selected>1 hour</option><option value="120">2 hours</option><option value="240">4 hours</option><option value="480">8 hours</option><option value="720">12 hours</option><option value="1440">1 day</option><option value="4320">3 days</option><option value="10080">1 week</option><option value="0">Until revoked</option></select></label>
<label>Patterns and speed<input id="linkPatterns" type="checkbox" checked></label>
<label>Manual position<input id="linkManual" type="checkbox" checked></label>
<label>Camera (no sound)<input id="linkCamera" type="checkbox"></label>
<button id="makeLink" class="primary">Create link</button><input id="linkUrl" readonly hidden aria-label="Link"><p id="linkInfo" role="status"></p><div id="linkList" class="list"></div>
<label>Send link to everyone who enters<input id="roomLinks" type="checkbox"></label>
<div id="roomLinksBox" hidden><p id="roomLinksInfo" role="status"></p><button id="roomLinksNow">Send to everyone here</button></div>
<button id="revokeLinks" hidden>Revoke all links</button></div>
<label title="Also for game actions. Items follow your game permissions.">Who can control<select id="access"><option value="room">Everyone in the room</option><option value="friends">Friends</option><option value="granted">Players I approve</option><option value="invited">One invited player</option></select></label>
<div id="roomShare"><div><label>Patterns and speed<input id="roomPatterns" type="checkbox" checked></label>
<label>Manual position<input id="roomManual" type="checkbox" checked></label>
<label>Camera<input id="roomCamera" type="checkbox"></label>
<label>My microphone<input id="roomMic" type="checkbox"></label>
<label>Their camera and microphone<input id="roomBack" type="checkbox"></label>
<label>Chat<input id="roomChat" type="checkbox"></label>
<div id="requestsBox"><label>Accept requests, visible to the room<input id="requests" type="checkbox"></label></div>
</div><label>Take turns<select id="turns"><option value="0" selected>Off</option><option value="15">15 s</option><option value="30">30 s</option><option value="45">45 s</option><option value="60">1 min</option><option value="90">1½ min</option><option value="120">2 min</option><option value="180">3 min</option><option value="300">5 min</option><option value="600">10 min</option><option value="900">15 min</option></select></label>
<label>Next turn<select id="order"><option value="line">In queue order</option><option value="wheel">Wheel of fortune</option></select></label>
<button id="shareRoom" class="primary">Start sharing</button>
<div id="ownReact" class="react"></div>
<div id="grantBox" class="box" hidden><b>Temporary access</b><div class="row"><select id="grantWho" aria-label="Player"><option value="">Choose a player</option></select><select id="grantTime" aria-label="Duration"><option value="1">1 min</option><option value="2">2 min</option><option value="5" selected>5 min</option><option value="10">10 min</option><option value="15">15 min</option><option value="20">20 min</option><option value="30">30 min</option><option value="45">45 min</option><option value="60">1 hour</option><option value="120">2 hours</option></select></div><button id="grant">Give access</button><div id="grantList" class="list"></div></div>
<div id="queueBox" class="box" hidden><p id="queueInfo"></p><div class="row"><button id="skipTurn">Skip turn</button><button id="spin">🎡 Spin the wheel</button></div></div>
<div id="ownWheel" class="wheel" hidden></div>
<button id="startVote">Start a vote</button><div id="voteBox" class="box" hidden><p id="voteInfo"></p><div id="voteList" class="list"></div></div><p id="viewerCount"></p>
<p id="hostLog" class="log" hidden></p><div id="hostSay" class="row" hidden><input maxlength="250" placeholder="Message to viewers"><button>Send</button></div></div>
<div id="inviteBox" hidden><small>The guest can see your IP address and record video.</small>
<select id="who" aria-label="Player"></select><button id="starPlayer" hidden>☆ Favorite player</button>
<details id="routeBox"><summary>Connection method</summary><select id="route" aria-label="Guest access"><option value="auto" selected>Automatic</option><option value="internal">In game · add-on</option><option value="external">Browser · link</option><option value="code">Browser · link and reply</option></select>
<div id="webAddress" hidden><input id="page" placeholder="Optional · https://…/guest.html" aria-label="Your own guest page"><small>Only use a page you trust.</small></div></details>
<div id="exchange" hidden><input id="ticket" readonly aria-label="Guest invitation"><button id="copyTicket">Copy link</button>
<div id="replyBox" hidden><input id="reply" placeholder="Reply · BCA2.…" aria-label="Reply of the guest"><button id="submitReply">Apply reply</button></div></div>
<label>Camera<input id="camera" type="checkbox"></label>
<label>My microphone · add-on only<input id="mic" type="checkbox"></label>
<label>Their camera and microphone · add-on only<input id="back" type="checkbox"></label>
<label>Chat<input id="chat" type="checkbox"></label>
<label>Patterns and speed<input id="control" type="checkbox" checked></label>
<label>Manual position<input id="inviteManual" type="checkbox" checked></label>
<div class="row"><button id="invite">Invite</button><button id="revoke" disabled>Revoke</button></div>
<div id="verify" hidden><p>Check who whispered the code, then allow access.</p><div class="row"><input id="code" inputmode="numeric" maxlength="6" placeholder="6 digits"><button id="allow">Allow access</button></div></div>
<video id="preview" autoplay muted playsinline hidden></video></div>
<p id="share"></p></details></div></main>

<div data-pages="settings" id="addonSettings">
<div class="group"><h4>Overlay</h4>
<label>Show in the game<input id="overlay" type="checkbox"></label>
<label>Style<select id="overlayStyle"><option value="machine">Machine</option><option value="bar">Slim bar</option></select></label>
<label>Width<input id="overlayWidth" type="range" min="280" max="640" step="20" value="440"><output id="widthValue"></output></label>
<label>Background<input id="overlayShade" type="range" min="20" max="100" step="5" value="90"><output id="shadeValue"></output></label>
<label>Compact controls<input id="compactOn" type="checkbox"></label>
<label>One for every machine here<input id="multi" type="checkbox"></label>
<label>Cameras over the game<input id="camFloat" type="checkbox" checked></label>
<button id="centerOverlay">Reset position</button></div>
<details class="group"><summary>Messages and M5</summary>
<label>Let my M5 edit limits<input type="checkbox" id="remoteLimits" checked></label>
<small>Also lets the M5 take over.</small>
<label title="The radio signal is not encrypted">Send unread count to M5<input type="checkbox" id="privateM5"></label>
<label title="Room chat and messages from guests">Messages on my overlay<input type="checkbox" id="directChat" checked></label>
<label>Whispers on my overlay<input type="checkbox" id="whispers"></label>
<label>Stream mode · hide private text<input type="checkbox" id="streamMode"></label>
<label>Sound in this browser<input type="checkbox" id="privateAudio"></label>
<button id="privateClear" hidden>Mark read</button>
</details><div class="group"><h4>Menu and room</h4>
<label title="Also under Preferences → Extensions → BC OSSM">OSSM button in the game<input type="checkbox" id="showMenu" checked></label>
<label>One long list<input type="checkbox" id="classic"></label>
<label>Show my icon to the room<input id="presence" type="checkbox"></label>
<label>Saved profiles<input id="showProfiles" type="checkbox"></label>
<label>Random, Escalate, Tease, Deny and Edge<input id="showSpecials" type="checkbox" checked></label>
<small id="saveHint"></small></div>
</div>
<small data-pages="settings offline" id="build">BC OSSM ${VERSION} · build ${BUILD}</small>
<form data-pages="guest sharing" hidden><p id="log"></p><div class="row"><input maxlength="250" placeholder="Message"><button>Send</button></div></form>
</div>
</section>
<aside id="privateCard" hidden aria-live="polite"><b id="privateFrom"></b><div id="privateText"></div><button id="privateRead">Mark read</button> <button id="privateHide">Hide</button></aside>
<div id="cams"></div><nav><button id="camsBack" hidden>Show cameras</button><button id="open" aria-expanded="false"><img src="${ICON}" alt=""><span>OSSM</span></button><button id="stop">STOP</button></nav><div id="toasts" role="status" aria-live="polite"></div>`;
const $=q=>ui.querySelector(q), modes=new Set(), now=()=>performance.now();
// The same short address for every version: this page also understands the links of older versions
const GUEST_PAGE='https://kinkygameindustry.github.io/bc-ossm/guest';
// What a variant of the add-on may add; see demo.js
// Links for people outside the game, by a negative number; see links.js
const outside=new Map();
const extension={allowed:()=>false,pages:list=>list,tick(){},stop(){},holder:()=>undefined,links:()=>null};
let openVideo=()=>navigator.mediaDevices.getUserMedia({video:true,audio:false});
let socket,drive,armed=0,previous,pulses={},session,scope='',partner,wasAway=false;
/** A checkbox that stays the way the player left it. */
function remember(id,change=()=>{},key='bcossm.v5.'+id){
  const box=$('#'+id),saved=stored(key);
  if(saved!==null)box.checked=saved==='on';
  box.onchange=()=>{keep(key,box.checked?'on':'off');change(box.checked);};
  return box;
}
function keep(key,value){if(!store(key,value))$('#saveHint').textContent='This browser cannot save changes.';}
function disable(ids,off){for(const id of ids)$('#'+id).disabled=off;}
const INVITE_FIELDS=['invite','who','starPlayer','control','inviteManual','chat','camera','route','page'];
const GUEST_CONTROLS=['guestPlay','guestPattern','guestSensation','guestSurprise','hold'];
const newKey=()=>crypto.randomUUID().replaceAll('-','');
const stopTracks=stream=>stream?.getTracks().forEach(t=>t.stop());
/** The player chosen under Join, with what is shared. */
const chosenShare=()=>shares.get(Number($('#hosts').value));
const knownModes=list=>Array.isArray(list)?Object.keys(MODES).filter(k=>list.includes(k)):[];
let joined=new Map(),toldAt=new Map(),turn=null,sharing=false,shareKey='',told=new Map(),lastTold=0,nextMove=new Map(),shares=new Map(),confirmHome=0,canHome=false;
const seen=t=>$('#seen').textContent=t;
const note=t=>$('#note').textContent=t;
let credentials,game={room:''},heartbeat=0;
const room=()=>now()-heartbeat<1600&&game.room||'';
// A short loss of the game server is not leaving the room: the machine goes on, others wait
const AWAY_MS=60000;
let roomSeen=0;
const away=()=>!room()&&!!scope&&(game.lost===true||now()-heartbeat>=1600)&&now()-roomSeen<AWAY_MS;
const present=id=>game.people?.some(c=>c.MemberNumber===id);
const blocked=id=>game.blocked?.includes(id)||Player?.BlackList?.includes(id)||Player?.GhostList?.includes(id);
const eligible=id=>!!room()&&present(id)&&!blocked(id);
const validSession=s=>session===s&&!!s&&room()===scope&&eligible(s.id)&&now()<s.until;
const storeName='bcossm.v4.connection';
function clearInputs(){
  for(const id of ['secret','pin'])$('#'+id).value='';
  $('#secret').placeholder=credentials?'Saved':'Key or M5 link';$('#pin').placeholder=credentials?'Saved':'6 digits';
}
function configured(data,message){
  credentials=validate(data);clearInputs();
  $('#address').value=credentials.host;$('#settings').open=false;note(message);
}
/** Uses what was typed; empty fields keep what was saved. */
function saveSettings(){
  if(credentials&&$('#address').value.trim().toLowerCase()!==credentials.host&&(!$('#secret').value||!$('#pin').value))throw Error('Enter the key and code for this address.');
  const data=validate({host:$('#address').value,key:$('#secret').value.trim()||credentials?.key,code:$('#pin').value||credentials?.code});
  if($('#remember').checked)localStorage.setItem(storeName,JSON.stringify({host:data.host,key:data.key,code:data.code}));
  else localStorage.removeItem(storeName);
  configured(data,'Configured. Select Connect.');
}
$('#secret').oninput=()=>{
  const text=$('#secret').value.trim();
  if(!/^https?:\/\//i.test(text))return;
  try{
    const url=new URL(text),values=new URLSearchParams(url.hash.slice(1));
    if(!values.has('key'))throw Error();
    $('#address').value=url.host;$('#secret').value=values.get('key');$('#pin').value=values.get('code')||'';
  }catch{note('Check the M5 link.');}
};
localStorage.removeItem('bcossm.v3.encrypted');
try{
  const saved=JSON.parse(localStorage.getItem(storeName));
  if(saved)configured(saved,'');
}catch{localStorage.removeItem(storeName);}
$('#apply').onclick=()=>{
  if(socket)return note('Disconnect first.');
  try{saveSettings();}catch(e){note(e.message);}
};
$('#forget').onclick=()=>{
  if(socket)return note('Disconnect first.');
  credentials=null;clearInputs();$('#address').value='ossm.local';
  localStorage.removeItem(storeName);note('Settings deleted.');
};
const value=id=>Number($('#'+id).value);
const MINUTES='bcossm.v5.minutes';
const hasOption=(select,value)=>[...select.options].some(o=>o.value===value);
if(hasOption($('#minutes'),stored(MINUTES)))$('#minutes').value=stored(MINUTES);
$('#minutes').onchange=()=>{store(MINUTES,$('#minutes').value);};
/** Keeps the reason of the last stop in view, because the note above it changes. */
function lastStop(why){
  $('#lastStop').hidden=false;
  setText($('#lastStop'),'Last stop: '+new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit',second:'2-digit'})+' · '+why);
}
function halt(message,hard=false){
  const running=armed;
  if(running)lastStop(message||'STOP');
  armed=0;pulses={};resetRemote();requested=0;
  if(session?.activeControl)session.refresh=0;
  if(hard&&socket){drive=canHome=false;machineState='Stop requested…';}
  note(hard&&socket?[message,'Stop requested. Check standstill.'].filter(Boolean).join(' · '):message);
  if(running||hard)transmit({type:hard?'stop':'disarm'});
}
/** keepLinks: links for outside the game stay when you go to another room. hard: false while the M5 is in control and nobody asked for a stop. */
function stop(message='',keepLinks=false,hard=true){
  if(retryUntil){cancelRetry();machineState='Offline';}
  halt(message,hard);
  cancelHost();endSharing();revoke();dismiss();leaveRoom(true);extension.stop();
  if(keepLinks)outsideLeaveRoom();else outsideStop();
}
$('#stop').onclick=()=>stop();

// The game uses Escape to close its own windows. Once stops all movement; twice, or holding it, also ends sharing and the demo.
let escapeAt=-Infinity;
window.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return;
  const again=now()-escapeAt<1500;escapeAt=now();
  if(again||!armed&&(report?.moving||/^(Calibrating|Stop requested)/.test(machineState)))return stop('Escape');
  cancelHost();
  if(session?.guest)$('#pause').click();
  if(armed)halt('Paused with Escape. Press it twice for a full stop.');
},true);
// Your own machine goes on in a hidden tab. Commands to someone else's machine end: you no longer see what you do.
document.addEventListener('visibilitychange',()=>{
  if(!document.hidden)return;
  if(hostPlaying&&now()>=hostQuiet)cancelHost();
  // A manual move ends by itself; cancelling it could switch off the whole machine
  hostTarget=null;hostPlaying=false;hostMove.cancel();$('#hostSpot').release();
  const playing=guestPlaying&&now()>=guestQuiet;cancelGuest();
  if(playing)guestSend({stop:true});
});
window.addEventListener('pagehide',()=>{stop('',false,!override);socket?.close();});
$('#units').onchange=()=>transmit({type:'units',units:$('#units').value});
const modeButtons=[...ui.querySelectorAll('[data-mode]')];
function showModes(){for(const b of modeButtons)b.setAttribute('aria-pressed',String(modes.has(b.dataset.mode)));}
showModes();
for(const b of modeButtons){
  b.onclick=()=>{
    const key=b.dataset.mode;
    if(modes.delete(key)){
      // Only what this mode was moving ends
      delete pulses[key];
      for(const [id,p] of remotePulses)if(p.mode===key)remotePulses.delete(id);
    }else modes.add(key);
    if(armed)note(MODES[key]+(modes.has(key)?' on. It can move the machine now.':' off.'));
    showModes();
  };
}
// The units and measures of your own machine; those of others come with what they share
let ownUnits=PERCENT;
const unitsOf=id=>id==='power'?session?.units:id==='hostPower'?shares.get(Number($('#hosts').value))?.units:ownUnits;
/** Writes the value of a slider next to it, in the units chosen in that OSSM. */
function showValue(id){
  const u=unitsOf(id),v=value(id);
  setText($('#'+id).nextElementSibling,id==='duration'?v+' s':['depth','length'].includes(id)?lengthText(v,u):speedText(v,u));
}
let unitsShown='';
/** After a change of units, here or anywhere else, every number follows. */
function showUnits(){
  const host=Number($('#hosts').value),ranges={ownSpot:[ownUnits,live&&ownRange()],hostSpot:[shares.get(host)?.units,trackAt(host)],guestSpot:[session?.units,session?.guest?trackAt(session.id):null]};
  const key=JSON.stringify([ownUnits,Object.values(ranges).map(([u,r])=>u?.travel&&r?[u.travel,r.depth,r.stroke]:0),shares.get(host)?.units,session?.units]);
  if(key===unitsShown)return;
  unitsShown=key;
  for(const id of ['depth','length','speed','ownSpeed','hostPower','power'])showValue(id);
  for(const [id,[u,range]] of Object.entries(ranges))$('#'+id).text=spotText(u,range);
}
for(const input of ui.querySelectorAll('main [type=range],#shared [type=range],#viewer [type=range]')){
  if(/sensation$/i.test(input.id)){input.oninput=()=>{showFeel(input);input.onsensation?.();};continue;}
  const show=()=>showValue(input.id);
  if(['power','hostPower'].includes(input.id)){input.oninput=show;continue;}
  show();input.oninput=()=>{
    show();
    if(input.id==='duration')return;
    // Your own speed never goes past the maximum
    if(value('ownSpeed')>value('speed')){$('#ownSpeed').value=$('#speed').value;showValue('ownSpeed');}
    if(input.id==='ownSpeed')return;
    // The stroke never goes past the depth
    if(value('length')>value('depth')){$('#length').value=$('#depth').value;showValue('length');}
    if(armed)transmit({type:'limits',depth:value('depth'),stroke:value('length'),max:value('speed')});
  };
}
for(const id of ['ownSpot','hostSpot','guestSpot'])stick($('#'+id));
/** Moves a slider as if the player did, within its range. */
function setRange(id,v){
  const input=$('#'+id);input.value=String(Math.round(v));input.oninput();input.dispatchEvent(new Event('change'));
}
const FAVORITES='bcossm.v5.favorites';
const storedList=(key,test,max)=>{const l=storedJson(key);return Array.isArray(l)?l.filter(test).slice(0,max):[];};
const favorites=new Set(storedList(FAVORITES,n=>typeof n==='string',60));
let ownPlaying=false,report=null,machineState='Offline',operator=null,requested=0,patternList=[],canManual=false,live=null;
/** Fills a pattern list, keeping the choice when it is still there. A fresh local choice wins over an older report. */
function fillPatterns(select,list,chosen){
  if(!Array.isArray(list))return;
  const own=select.id==='pattern',key=JSON.stringify([list,own&&[...favorites]]);
  if(select.dataset.list!==key){
    const old=select.value;select.dataset.list=key;
    list=list.filter(p=>Number.isInteger(p?.idx)&&typeof p.name==='string');
    select.patterns=new Map(list.map(p=>[String(p.idx),{name:p.name.slice(0,40),text:typeof p.text==='string'?p.text.slice(0,170):''}]));
    select.replaceChildren(...list.map(p=>new Option((own&&favorites.has(p.name)?'★ ':'')+p.name.slice(0,40),p.idx)));
    if(select.patterns.has(old))select.value=old;
  }
  if(chosen!==undefined&&!picking(select,chosen)&&document.activeElement!==select&&ui.activeElement!==select&&select.patterns.has(String(chosen)))select.value=String(chosen);
}
/** After a local change the other side needs a moment to report it back. */
function pick(el){el.pick={value:el.value,until:now()+2500};}
function picking(el,reported){
  if(el.pick&&(now()>el.pick.until||String(reported)===el.pick.value))el.pick=null;
  return !!el.pick;
}
function showSensation(id,v){
  const input=$('#'+id);
  if(!Number.isInteger(v)||Math.abs(v)>100||picking(input,v)||input.value===String(v))return;
  input.value=String(v);showFeel(input);
}
const previews={pattern:previewer($('#patternPreview')),hostPattern:previewer($('#hostPreview')),guestPattern:previewer($('#guestPreview'))};
/** Explanation and preview under a pattern list. */
function explain(list,info,slider){
  const p=$('#'+list).patterns?.get($('#'+list).value)??{name:'Simple Stroke',text:''},text=sensationText(p.name,p.text);
  setText($('#'+info),text);showFeel($('#'+slider),p.name);
  previews[list].show(p.name,value(slider)/100);
}
function choosePattern(idx){
  if(!patternList.some(p=>p.idx===idx))return;
  $('#pattern').value=String(idx);
}
/** A random approved favorite, another one than now when there is a choice. */
function surprise(list,current){
  const other=list.filter(i=>i!==current);
  return other.length?other[random(other.length)]:list[0];
}
$('#star').onclick=()=>{
  const p=patternList.find(p=>p.idx===Number($('#pattern').value));
  if(!p)return note('Connect to your OSSM first.');
  if(!favorites.delete(p.name))favorites.add(p.name);
  store(FAVORITES,JSON.stringify([...favorites]));
  fillPatterns($('#pattern'),patternList);
};
const favoritePatterns=()=>patternList.filter(p=>favorites.has(p.name)).map(p=>p.idx);
$('#surprise').onclick=()=>{
  const list=favoritePatterns();
  if(!list.length)return note('Mark a favorite first.');
  const idx=surprise(list,chosenPattern());choosePattern(idx);
  seen('🎲 '+patternList.find(p=>p.idx===idx).name+(ownPlaying?'':armed?' · select Start pattern':' · select Activate first'));
};
const chosenPattern=()=>Number.isInteger(Number($('#pattern').value))&&$('#pattern').value!==''?Number($('#pattern').value):undefined;
// Remote pulses are independent of game actions, including when both use the same mode.
const remotePulses=new Map();
let special=null,manualOwner=null,manualUntil=0,activation=0,activatedAt=0,manualSpeed=0;
function resetRemote(){
  ownPlaying=false;manualOwner=null;manualUntil=0;remotePulses.clear();nextMove.clear();$('#ownSpot').release();
}
/** A new choice of the player who set a manual position ends the wait after it. */
function endManual(id){if(manualOwner===id){manualOwner=null;manualUntil=0;}}
function remotePulse(id,kind,factor,ms,mode){
  if(armed<=now())return;
  remotePulses.set(id,{kind,factor,mode,end:now()+ms});
}
function strengthAt(time){
  return time<manualUntil?0:wantedAt(time);
}
/** The highest speed someone chose, in percent, and the highest part of the maximum from game actions and special modes, which have no speed of their own. */
function asked(time){
  const going=list=>list.filter(p=>p.end>time).map(p=>p.factor),{test,...actions}=pulses,machine=modes.has('machine'),mode=game.items?.special;
  return {chosen:Math.max(0,machine&&!mode?game.items.machine*100:0,test?.end>time?value('ownSpeed'):0,...going([...remotePulses.values()]).map(f=>f*100)),
    part:Math.max(0,machine&&mode?special?.level??0:0,...going(Object.values(actions)))};
}
/** The same without looking at a held manual position. Nothing goes past the maximum. */
function wantedAt(time){
  if(armed<=time)return 0;
  const {chosen,part}=asked(time),max=value('speed');
  return Math.min(max,Math.round(Math.max(chosen,part*max)));
}
/** The maximum from which slowing down is felt at once: the chosen speed of now if that is lower. */
function speedNow(){
  const max=value('speed'),time=now();
  if(armed<=time)return max;
  if(time<manualUntil)return Math.min(max,manualSpeed);
  const {chosen,part}=asked(time);
  return chosen&&chosen>=part*max?Math.min(max,Math.round(chosen)):max;
}
function manualMove(position,power,who){
  if(armed<=now()||!socket||!canManual||!Number.isFinite(position)||position<0||position>1||!Number.isInteger(power)||power<1||power>100)return;
  // Whoever holds the position keeps it until it is let go; only the owner goes before
  if(who!==game.me&&manualOwner!==null&&manualOwner!==who&&now()<manualUntil)return;
  if(value('speed')<2){remoteStop(who);return seen('Manual position needs a max speed of '+speedText(2,ownUnits)+'.');}
  // What was playing waits; see strengthAt
  remotePulses.delete(who);
  const speed=Math.max(2,Math.min(power,value('speed'))),accepted=transmit({type:'move',position,speed});
  if(!accepted){
    if(manualOwner===null&&!strengthAt(now()))transmit({type:'cancel'});
    return seen('Wait for standstill and try again.');
  }
  manualOwner=who;manualSpeed=speed;manualUntil=now()+HOLD_MS;
  seen('Manual control by '+(who===game.me?'you':named(who))+' · '+$('#ownSpot').text(Math.round(position*100)));
}
/** gently: someone else's turn or a guest who left. A manual move then ends by itself, because cancelling it halfway switches off the machine. */
function remoteStop(id,gently=false){
  if(id===game.me)ownPlaying=false;
  const hadPulse=remotePulses.delete(id),manual=manualOwner===id;
  nextMove.delete(id);
  if(!manual&&!hadPulse)return;
  if(manual){manualOwner=null;manualUntil=0;}
  // Explicit cancellation must not wait for the manual hold or the next 150 ms tick.
  const other=manualOwner!==null||strengthAt(now())>0;
  if(manual?!gently:!other)transmit({type:'cancel'});
  seen((id===game.me?'Your motion':'Motion by '+named(id))+' stopped.'+(other&&armed?' Something else still moves the machine.':''));
}
/** links: the ones sent to everyone who enters end too. */
function endSharing(links=true){
  if(links)roomLinksEnd();
  if(!sharing)return;
  sharing=false;turn=null;joined.clear();clearSocial();
  // Links for outside the game are separate from sharing with the room
  for(const id of others())if(!outside.has(id))remoteStop(id);
  nextMove.clear();closeViewers();
}
/** Everyone except the owner who has a command running. */
const others=()=>[...new Set([...remotePulses.keys(),manualOwner])].filter(id=>id!==null&&id!==game.me);
function remotePattern(id,idx){
  if(!patternList.some(p=>p.idx===idx))return;
  if(chosenPattern()===idx)return;
  $('#pattern').value=String(idx);
  seen(named(id)+' chose pattern '+patternList.find(p=>p.idx===idx).name);
}
function remoteSensation(id,v){
  if(Math.abs(v)>100||v===value('sensation'))return;
  setRange('sensation',v);seen(named(id)+' set sensation to '+v);
}
const OPERATORS={you:'You',free:'Nobody',m5:'M5 remote',ble:'Bluetooth remote',viewer:'Live viewer (ossm.local)',ost:'OSSM Streaming Tools',app:'Another app',unknown:'Unknown'};
// The M5 took over: nothing here may move the machine until the player takes it back. See remote.js
let override=false,canShare=false;
const MOVING=['arm','home','limits','move'];
const notActive=()=>note(override?'M5 is in control. Take back first.':'Select Activate first.');
function transmit(data){
  if(override&&MOVING.includes(data.type))return;
  if(socket)try{return socket.command({...data,time:Date.now()});}catch{socket?.close();}
}
// Who operates the machine together with this add-on, and whether to come back that way after a lost connection
let otherOne=null,joint=false;
let retryAt=0,retryUntil=0,retries=0;
function cancelRetry(){retryAt=retryUntil=retries=0;}
/** The connection ended. After a loss it comes back by itself, with sharing and guests kept; the machine itself stays inactive. */
function disconnect(lost,busy){
  if(armed)lastStop('Connection interrupted');
  socket=null;override=canShare=false;m5Reset();resetSummary();drive=canHome=false;report=otherOne=null;
  armed=0;pulses={};resetRemote();
  live=null;machineConnected(false);overlay.clear();
  if(session?.activeControl)session.refresh=0;
  if(!busy&&(lost||retryUntil>now())){
    if(!retryUntil)retryUntil=now()+60000;
    retryAt=now()+Math.min(8000,1000*2**retries++);
    machineState='Reconnecting…';note('Connection lost. Reconnecting…');return;
  }
  cancelRetry();machineState='Offline';endSharing();revoke();dismiss();closeViewers();
}
$('#connect').onclick=()=>{
  if(socket){operator=null;stop('',false,!override);socket?.close();return;}
  connect(false);
};
$('#take').onclick=()=>{if(!socket)connect(true);};
$('#together').onclick=()=>{if(!socket)connect('together');};
$('#home').onclick=()=>{
  if(override)return notActive();
  if(!canHome)return;
  if(confirmHome<now()){confirmHome=now()+6000;return note('Full travel. Is the rail clear, without attachment or body contact? Select Calibrate again.');}
  confirmHome=0;note('Calibrating…');transmit({type:'home'});
};
function connect(take){
  $('#take').hidden=$('#together').hidden=true;operator=otherOne=null;joint=take==='together';cancelRetry();
  try{if(!credentials||$('#secret').value||$('#pin').value||$('#address').value.trim().toLowerCase()!==credentials.host)saveSettings();}
  catch(e){$('#settings').open=true;selectPage('shared');return note(e.message);}
  machineState='Connecting…';
  openMachine(take);
}
/** The other one that operates the machine changed something there: the sliders here show it, without sending it back. */
function followOther(m){
  // Its limits are its own now: those of the player stay as they were
  if(override)return false;
  const show=(id,v)=>{const input=$('#'+id);if(!Number.isFinite(v)||value(id)===v)return;input.value=String(v);if(id==='sensation')showFeel(input);else showValue(id);};
  show('depth',m.depth);show('length',m.stroke);show('sensation',m.sensation);
  if(m.pattern!==undefined)choosePattern(m.pattern);
  if(m.depth)showOwn();
  const who=OPERATORS[otherOne]??OPERATORS.app;
  if(m.limited)seen(who+' reached your max speed of '+speedText(value('speed'),ownUnits)+'.');
  // The speed of the game or a guest is theirs: only your own pattern follows
  if(m.speed===undefined||!ownPlaying||now()<manualUntil||m.speed>value('speed'))return false;
  show('ownSpeed',m.speed);remotePulse(game.me,'play',m.speed/100,600);requested=strengthAt(now());
  return requested===m.speed;
}
function openMachine(take){
  retryAt=0;
  const pattern=retryUntil?chosenPattern():null;
  socket=connectMachine(credentials,take,m=>{
    if('units' in m){
      ownUnits=m.units??PERCENT;$('#unitsRow').hidden=!m.units;
      if(m.units)$('#units').value=m.units.mm?'mm':'percent';
      return showUnits();
    }
    if(m.manualDone){manualOwner=null;manualUntil=0;return;}
    if(m.manualAborted){
      drive=canHome=false;armed=requested=0;pulses={};resetRemote();
      machineState='Stop requested…';note('Stop requested. Check standstill.');
      if(session?.activeControl)session.refresh=0;
      return;
    }
    if(m.standstill){note(override?'Stopped. M5 is in control.':'Stopped · standstill reported.');return;}
    if('motion' in m){
      live={manual:m.manual,safety:m.safety,position:m.motion,measured:m.measured,depth:m.depth,stroke:m.stroke,at:now()};
      return showOwn(true);
    }
    if(m.patterns){machineChoice='';patternList=m.patterns;fillPatterns($('#pattern'),m.patterns,pattern??m.pattern);canManual=m.manual;canShare=m.shares;return;}
    if(m.error){operator=m.operator;note(m.error);$('#take').hidden=!m.busy;$('#together').hidden=!m.together;return;}
    if(m.follow)return followOther(m.follow);
    if(m.relay){m5Receive(m.relay);return;}
    if(m.stopped){
      // Whoever had a turn or a pattern running asks again after the next Activate
      halt(m.homed===false?'Stopped on the remote. Calibrate to go on.':m.stopped==='remote'?'Stopped on the remote. Select Activate to go on.':'Paused by '+(OPERATORS[m.stopped]??OPERATORS.app)+'.');
      if(turn)newTurn(null);
      spin=linkTurn=null;for(const g of outsideGuests())g.refresh=0;
      return;
    }
    if(retryUntil&&m.state!=='Connecting…'){cancelRetry();note('Connected again. Select Activate to go on.');}
    report=m.report;machineState=retryUntil?'Reconnecting…':m.state;operator=m.operator;
    if(m.with!==otherOne){
      if(m.with){joint=true;note((OPERATORS[m.with]??OPERATORS.app)+' controls the OSSM together with you, up to your max speed.');}
      // The M5 is gone: nobody is in control, so the takeover ends and this side stays inactive
      const left=override&&otherOne&&!m.with;
      otherOne=m.with;
      if(left){setOverride(false);note('M5 left. Select Activate to go on.');return;}
    }
    drive=m.ready;canHome=m.canHome;
    if(m.ready&&$('#note').textContent==='Calibrating…')note('Calibrated.');
  },disconnect);
}
/** The limits as set here, within the safety limits of the machine. The machine itself still reports older ones until it is activated. */
function ownRange(){
  if(override)return {depth:live.depth,stroke:live.stroke};
  const depth=Math.min(value('depth')/100,live.safety.depth),stroke=Math.min(value('length')/100,live.safety.stroke,depth);
  return {depth,stroke};
}
/** sampled: a new position came in. */
function showOwn(sampled=false){
  if(!live||now()-live.at>1200)return;
  const {depth,stroke}=ownRange();
  if(sampled)machineMotion({position:live.position,depth,stroke});
  overlay.real(live.measured??live.position,depth-stroke,depth,ownLabel(),ownWho(),ownUnits);
}
// Dragging the limits in the overlay is the same as moving both sliders
const sendLimits=paced(100,()=>{if(armed)transmit({type:'limits',depth:value('depth'),stroke:value('length'),max:value('speed')});});
overlay.onlimits=(depth,stroke)=>{
  if(override)return;
  for(const [id,v] of [['depth',depth],['length',stroke]]){$('#'+id).value=String(v);showValue(id);}
  sendLimits();showOwn();
};
const ownLabel=()=>'Your OSSM · live'+(live?.measured!=null?'':' · commanded')+(live?.manual?' · manual':'')+(report?report.moving?' · moving':' · still':' · no report');
$('#arm').onclick=()=>{
  if(override)return notActive();
  if(armed)return halt('Paused.');
  if(!drive||!socket||!room())return note(canHome?'Calibrate first.':'Connect and enter a room first.');
  if(value('length')>value('depth'))return note('Stroke length cannot exceed depth.');
  transmit({type:'arm',depth:value('depth'),stroke:value('length'),max:value('speed'),minutes:value('minutes')});
  if(!socket)return;
  activation++;activatedAt=now();
  if(session?.activeControl)session.refresh=0;
  previous=game.items;armed=value('minutes')?activatedAt+value('minutes')*60000:Infinity;note(modes.size?'Active. Game actions move the machine.':'Active.');
};
function pulse(key,factor,ms=value('duration')*1000,from=null){
  if(armed>now()&&(key==='test'||modes.has(key)))pulses[key]={factor,end:now()+ms,from};
}
function allowed(id){
  if(outside.has(id))return guestOpen(outside.get(id).guest);
  if(!eligible(id))return false;
  if(id===game.me)return true;
  if(session?.id===id&&session.activeControl||extension.allowed(id))return true;
  const who=$('#access').value;
  return who==='room'||who==='friends'&&!!game.friends?.includes(id)||who!=='invited'&&grants.get(id)>now();
}
/** A move from a guest or another player: one of the active modes, or a short one without a mode. */
function remoteMove(id,m){
  if(armed<=now())return;
  if(m.play===true){
    if(!Number.isInteger(m.power)||m.power<1||m.power>100)return;
    if(Number.isInteger(m.pattern)&&String(m.pattern)!==$('#pattern').value)remotePattern(id,m.pattern);
    if(remotePulses.get(id)?.factor!==m.power/100)seen(named(id)+' plays at '+speedText(m.power,ownUnits)+(armed?' · moving':' · not active'));
    if(id!==game.me){ownPlaying=false;remotePulses.delete(game.me);}
    // Someone else's position is not taken over by a pattern
    endManual(id);remotePulse(id,'play',m.power/100,4500);return;
  }
  if(Number.isInteger(m.pattern))return remotePattern(id,m.pattern);
  if(Number.isInteger(m.sensation))return remoteSensation(id,m.sensation);
  if(Number.isFinite(m.move))return manualMove(m.move,m.power,id);
  if(!Number.isInteger(m.power)||m.power<1||m.power>100||m.mode!==undefined&&!modes.has(m.mode))return;
  if(now()<(nextMove.get(id)??0))return;
  nextMove.set(id,now()+400);
  seen('Remote control by '+named(id)+(m.mode?' → '+MODES[m.mode]:'')+(armed?' · moving':' · not active'));
  endManual(id);remotePulse(id,'pulse',m.power/100,m.mode?value('duration')*1000:1000,m.mode);
}
function newTurn(id,length=0){
  // The one whose turn ended stops moving the machine
  if(turn)remoteStop(turn.id,true);
  if(id!==null){for(const other of others())if(other!==id)remoteStop(other,true);leaveQueue(id);}
  turn=id===null?null:{id,ends:now()+length,wall:Date.now()+length};
  if(turn)seen('Turn of '+nameOf(id)+' · '+length/1000+' s');
}
/** Tells one player per turn what is shared, so the game server is not flooded. */
function announce(time){
  for(const id of told.keys())if(!present(id))told.delete(id);
  if(!room()||!sharing&&!told.size)return;
  const rights=roomRights();
  const offer=JSON.stringify({activation,active:!!armed,patterns:patternList,pattern:chosenPattern(),sensation:value('sensation'),fav:favoritePatterns(),
    play:rights.patterns,manual:canManual&&rights.manual,...status(),...socialOffer(),...roomOffer(),...(turn?{turn:{id:turn.id,ends:turn.wall,length:value('turns')}}:{})});
  const work=[];
  for(const {MemberNumber:id} of game.people){
    if(id===game.me)continue;
    const old=told.get(id),want=sharing&&allowed(id);
    if(want?old?.key===shareKey&&old.text===offer:!old)continue;
    // New access and withdrawals before updates; then whoever waited longest, so frequent changes reach everyone
    work.push({id,want,old,rank:want&&old?.key!==shareKey?0:want?2:1,at:toldAt.get(id)??0});
  }
  const next=work.sort((a,b)=>a.rank-b.rank||a.at-b.at)[0];
  if(!next||next.rank===2&&time-lastTold<250)return;
  const {id,want,old}=next;
  if(want)told.set(id,{key:shareKey,text:offer});else told.delete(id);
  lastTold=time;toldAt.set(id,time);
  relay({id,key:want?shareKey:old.key},want?'share':'unshare',want?offer:undefined);
}
/** Who controls, what was asked and what the device reports, for players who share the machine. */
const status=()=>({by:outside.has(controller())?null:controller(),guest:outside.has(controller()),motion:{want:override?report?.speed??0:requested,state:report?.state??null,moving:report?.moving===true,speed:report?.speed??null},...(ownUnits!==PERCENT&&{units:ownUnits})});
function readStatus(o){
  const m=o.motion,n=v=>Number.isInteger(v)&&v>=0&&v<=100?v:0;
  return {by:isMember(o.by)?o.by:null,guest:o.guest===true,want:n(m?.want),report:typeof m?.state==='string'&&/^[a-z_]{1,20}$/.test(m.state)?{state:m.state,moving:m.moving===true,speed:n(m.speed)}:null,units:readUnits(o.units)};
}
function showShares(){
  const list=$('#hosts'),old=list.value;
  $('#shared').hidden=!shares.size;
  if([...list.options].map(o=>o.value).join()!==[...shares.keys()].join()){
    list.replaceChildren(...[...shares.keys()].map(id=>new Option(playerName(id)+' · #'+id,id)));
    if(shares.has(Number(old)))list.value=old;
  }
  const id=Number(list.value),s=shares.get(id);
  if(hostTarget&&!matchesHost(hostTarget))cancelHost();
  if(watching&&(watching.id!==id||watching.key!==s?.key))leaveRoom(true);
  if(!s)return;
  fillPatterns($('#hostPattern'),s.patterns,s.pattern);showSensation('hostSensation',s.sensation);
  $('#hostPattern').parentElement.hidden=$('#hostFine').hidden=!s.play||!s.patterns.length;$('#hostPlay').hidden=!s.play;$('#hostSpot').parentElement.hidden=!s.manual;
  $('#hostSurprise').hidden=!s.fav.length;explain('hostPattern','hostPatternInfo','hostSensation');
  showWho($('#hostWho'),s.by,s.guest?'Controlled by a guest':'Nobody is in control');showMotion($('#hostMotion'),s.want,s.report,s.units);
  const mine=!s.turns||s.turn?.id===game.me,left=s.turn?Math.max(0,Math.ceil((s.turn.ends-Date.now())/1000)):0;
  const whose=s.turn&&!mine?nameOf(s.turn.id):'';
  if(!mine||!s.active)cancelHost();
  disable(['hostPlay','hostPattern','hostSensation','hostSurprise'],!mine||!s.active);
  $('#hostSpot').style.pointerEvents=mine&&s.active?'':'none';$('#hostSpot').style.opacity=mine&&s.active?'':'.4';
  setText($('#hostInfo'),(!s.active?'Not active yet.':mine?'Active.':(whose?'Turn of '+whose+'. ':'')+(s.queue.includes(game.me)?'You are in the queue.':'Join the queue.'))+
    (s.turn&&mine?' · Your turn: '+left+' s left':s.turn?' · '+left+' s left':''));
  const my=myVotes.get(s.key);s.myVote=my&&my.n===s.vote?.n?my.idx:null;
  showSocial(s,left);
}
// Pin every delayed send and keepalive to the player, share and activation that started it.
// Quiet: until then a held position goes before the pattern
let hostTarget=null,hostPlaying=false,hostAlive=0,hostQuiet=0,guestQuiet=0;
let guestPlaying=false,guestAlive=0;
function matchesHost(target){
  const s=shares.get(target.id);
  return !document.hidden&&eligible(target.id)&&Number($('#hosts').value)===target.id&&
    s?.active&&s.key===target.key&&s.activation===target.activation&&
    s.turn?.ends===target.turn&&(!s.turns||s.turn?.id===game.me);
}
function selectHost(){
  const id=Number($('#hosts').value),s=shares.get(id);
  if(!s)return null;
  const target={id,key:s.key,activation:s.activation,turn:s.turn?.ends};
  if(!matchesHost(target))return null;
  if(hostTarget&&!matchesHost(hostTarget))cancelHost();
  return hostTarget??=target;
}
function command(target,body){
  if(target&&hostTarget===target&&matchesHost(target))
    relay(target,'cmd',JSON.stringify({...body,activation:target.activation,turn:target.turn}));
}
function cancelHost(){
  const target=hostTarget;
  hostTarget=null;hostPlaying=false;hostQuiet=0;hostMove.cancel();
  $('#hostSpot').release();
  if(target)relay(target,'cmd',JSON.stringify({stop:true,activation:target.activation}));
}
function cancelGuest(){
  guestPlaying=false;guestQuiet=0;guestMove.cancel();
  $('#guestSpot').release();releaseHold();
}
$('#hosts').onchange=()=>{cancelHost();showShares();};
$('#overlay').checked=overlay.enabled;
// Players who control someone else's machine see its real position, a moment later
let followed=null;
overlay.follow(()=>{
  const host=Number($('#hosts').value);
  if(session?.guest)followed=session.id;
  else if(shares.has(host))followed=host;
  // STOP ends permission to control. The separate room position feed may remain visible.
  if(followed!==null&&!eligible(followed))followed=null;
  const id=followed,v=id&&trackAt(id);
  if(!v)return null;
  return {p:v.p,lo:v.depth-v.stroke,hi:v.depth,label:'OSSM of '+named(id)+' · live',who:session?.guest?session.live?whoLine(session.by,undefined,session.active,session.guestBy):null:shareWho(shares.get(id)),units:session?.guest?session.units:shares.get(id)?.units};
});
$('#overlay').onchange=()=>{
  overlay.enabled=$('#overlay').checked;
  extraOverlays();
  if(!overlay.enabled)return;
  overlay.reset();
  if(!live&&followed===null)note('The overlay appears once an OSSM reports its position.');
};
overlay.ontoggle=on=>{$('#overlay').checked=on;extraOverlays();};
$('#hostStop').onclick=cancelHost;
function hostPlay(){
  if(!hostTarget||!matchesHost(hostTarget))return cancelHost();
  hostAlive=now();
  command(hostTarget,{play:true,power:value('hostPower'),pattern:Number($('#hostPattern').value)||0});
}
function guestPlay(){
  guestAlive=now();guestSend({play:true,power:value('power'),pattern:Number($('#guestPattern').value)||0,stamp:session?.stamp});
}
$('#hostPlay').onclick=()=>{
  if(!selectHost())return;
  hostMove.cancel();hostQuiet=0;hostPlaying=true;hostPlay();
};
$('#guestPlay').onclick=()=>{
  if(!session?.active)return;
  cancelGuest();guestPlaying=true;guestPlay();
};
$('#hostPower').addEventListener('change',()=>{if(hostPlaying&&now()>=hostQuiet)hostPlay();});
$('#power').addEventListener('change',()=>{if(guestPlaying&&now()>=guestQuiet)guestPlay();});
for(const id of ['hostPattern','guestPattern'])$('#'+id).addEventListener('change',()=>pick($('#'+id)));
$('#hostSurprise').onclick=()=>{
  const s=chosenShare();
  if(!s?.fav.length||!selectHost())return;
  $('#hostPattern').value=String(surprise(s.fav,Number($('#hostPattern').value)));$('#hostPattern').dispatchEvent(new Event('change'));
};
$('#guestSurprise').onclick=()=>{
  if(!session?.active||!session.fav?.length)return;
  $('#guestPattern').value=String(surprise(session.fav,Number($('#guestPattern').value)));$('#guestPattern').dispatchEvent(new Event('change'));
};
/** Sends at most a few sensation changes a second, plus the last one. */
function sensationSender(id,ms,target,send){
  const input=$('#'+id),tell=paced(ms,to=>send(to,Number(input.value)));
  input.onsensation=()=>{
    const to=target();
    if(to){pick(input);tell(to);}
  };
}
sensationSender('hostSensation',300,selectHost,(target,sensation)=>command(target,{sensation}));
sensationSender('guestSensation',120,()=>session?.active&&session,(s,sensation)=>{if(session===s)guestSend({sensation,stamp:s.stamp});});
$('#ownPlay').onclick=()=>{
  if(!armed)return notActive();
  manualOwner=null;manualUntil=0;
  ownPlaying=true;remotePulse(game.me,'play',value('ownSpeed')/100,600);seen('Playing.');
};
$('#ownStop').onclick=()=>remoteStop(game.me);
const ownMove=paced(60,started=>{if(armed&&activation===started)manualMove(value('ownSpot')/100,value('ownSpeed'),game.me);});
$('#ownSpot').oninput=()=>{
  ownMove.cancel();
  if(!armed)return notActive();
  ownMove(activation);
};
// Optional parts of the panel and the in-game menu. Hiding saved profiles keeps them.
const showProfiles=on=>{$('#profiles').hidden=!on;};
showProfiles(remember('showProfiles',showProfiles).checked);
remember('showSpecials');
// Saved profiles never start anything: loading always pauses first
const PROFILES='bcossm.v5.profiles',PROFILE_RANGES=['depth','length','speed','ownSpeed','duration','sensation'];
let profiles=storedList(PROFILES,p=>typeof p?.name==='string',20);
function storeProfiles(chosen=''){
  if(!store(PROFILES,JSON.stringify(profiles)))note('This browser cannot save.');
  listProfiles(chosen);
}
function listProfiles(chosen=''){
  $('#profile').replaceChildren(new Option(profiles.length?'Choose a profile':'No profiles',''),...profiles.map(p=>new Option(p.name,p.name)));
  $('#profile').value=chosen;
}
listProfiles();
$('#saveProfile').onclick=()=>{
  const name=$('#profileName').value.trim().slice(0,30)||$('#profile').value;
  if(!name)return note('Enter a name.');
  const old=profiles.findIndex(p=>p.name===name);
  if(old<0&&profiles.length>=20)return note('Full: delete a profile first.');
  const p={name,pattern:patternList.find(p=>p.idx===chosenPattern())?.name??null,minutes:value('minutes'),modes:[...modes]};
  for(const id of PROFILE_RANGES)p[id]=value(id);
  if(old<0)profiles.push(p);else profiles[old]=p;
  $('#profileName').value='';storeProfiles(name);note('Profile “'+name+'” saved.');
};
$('#deleteProfile').onclick=()=>{
  const name=$('#profile').value;
  if(!name)return;
  profiles=profiles.filter(p=>p.name!==name);storeProfiles();note('Profile “'+name+'” deleted.');
};
$('#loadProfile').onclick=()=>{
  const p=profiles.find(p=>p.name===$('#profile').value);
  if(!p)return note('Choose a profile.');
  halt('Profile “'+p.name+'” loaded.');
  for(const id of PROFILE_RANGES){
    const input=$('#'+id);
    // Older profiles played at the maximum
    const v=p[id]??(id==='ownSpeed'?p.speed:undefined);
    if(Number.isFinite(v))setRange(id,Math.min(Number(input.max),Math.max(Number(input.min),v)));
  }
  if(hasOption($('#minutes'),String(p.minutes))){$('#minutes').value=String(p.minutes);$('#minutes').onchange();}
  const known=patternList.find(x=>x.name===p.pattern);
  if(known)choosePattern(known.idx);else if(p.pattern)note('Pattern '+p.pattern.slice?.(0,40)+' is not on this device.');
  modes.clear();for(const k of knownModes(p.modes))modes.add(k);
  showModes();
};
// The panel can be dragged by its header and made larger or smaller
const VIEW='bcossm.v5.panel';
const view={x:null,y:null,scale:1},oldView=storedJson(VIEW);
for(const k of ['x','y'])if(Number.isFinite(oldView?.[k]))view[k]=oldView[k];
if(oldView?.scale>=.7&&oldView.scale<=1.6)view.scale=oldView.scale;
/** The settings page covers the game's own preferences page, next to the character. */
function placePage(el){
  const c=document.getElementById('MainCanvas')?.getBoundingClientRect(),r=c?.width?c:{left:0,top:0,width:innerWidth,height:innerHeight};
  const left=r.left+r.width*(r.width<900?.03:.26),top=r.top+r.height*.09;
  Object.assign(el.style,{zoom:1,position:'fixed',left:left+'px',top:top+'px',width:r.left+r.width*.965-left+'px',maxWidth:'none',
    maxHeight:Math.max(160,Math.min(r.top+r.height*.9,innerHeight-75)-top)+'px'});
  reservePanelSpace();
}
function placePanel(save=false){
  if($('section').classList.contains('page'))return placePage($('section'));
  $('section').style.width='';
  const el=$('section'),free=view.x!==null&&view.y!==null;
  // Keep the header and STOP reachable even on a short or narrow game window.
  const scale=Math.min(view.scale,Math.max(.7,(innerHeight-90)/300),Math.max(.7,(innerWidth-28)/300));
  el.style.zoom=scale;
  el.style.maxWidth=Math.max(1,innerWidth-28)/scale+'px';
  if(free){
    view.x=Math.min(Math.max(0,view.x),Math.max(0,innerWidth-el.offsetWidth*scale));view.y=Math.min(Math.max(0,view.y),Math.max(0,innerHeight-320*scale-85));
  }
  Object.assign(el.style,free?{position:'fixed',left:view.x/scale+'px',top:view.y/scale+'px',maxHeight:Math.max(100,innerHeight-view.y-85)/scale+'px'}:
    {position:'',left:'',top:'',maxHeight:(innerHeight-90)/scale+'px'});
  reservePanelSpace();
  if(save)store(VIEW,JSON.stringify(view));
}
function reservePanelSpace(){
  overlay.reserve($($('section').classList.contains('page')?'nav':'section').getBoundingClientRect(),$('nav').getBoundingClientRect());
}
const panelObserver=new ResizeObserver(reservePanelSpace);
panelObserver.observe($('section'));panelObserver.observe($('nav'));
placePanel();window.addEventListener('resize',()=>placePanel());
$('#head').onpointerdown=e=>{
  if(e.button!==0||e.target.closest('button')||$('section').classList.contains('page'))return;
  const head=$('#head'),r=$('section').getBoundingClientRect(),dx=e.clientX-r.left,dy=e.clientY-r.top;
  head.setPointerCapture(e.pointerId);
  head.onpointermove=m=>{view.x=m.clientX-dx;view.y=m.clientY-dy;placePanel();};
  head.onpointerup=head.onpointercancel=()=>{head.onpointermove=head.onpointerup=head.onpointercancel=null;placePanel(true);};
};
$('#head').ondblclick=e=>{if(!e.target.closest('button')){view.x=view.y=null;view.scale=1;placePanel(true);}};
const zoomBy=d=>()=>{view.scale=Math.round(Math.min(1.6,Math.max(.7,view.scale+d))*10)/10;placePanel(true);};
$('#smaller').onclick=zoomBy(-.1);$('#larger').onclick=zoomBy(.1);
$('#hostPattern').onchange=()=>hostPlaying&&now()>=hostQuiet?hostPlay():command(selectHost(),{pattern:Number($('#hostPattern').value)});
// Over the game server: at most four moves a second, plus the last one
const hostMove=paced(250,(target,v)=>command(target,{move:v/100,power:value('hostPower')}));
$('#hostSpot').oninput=()=>{
  const target=selectHost();
  if(!target)return;
  hostQuiet=now()+HOLD_MS;hostMove(target,value('hostSpot'));
};
$('#guestPattern').onchange=()=>guestPlaying&&now()>=guestQuiet?guestPlay():guestSend({pattern:Number($('#guestPattern').value),stamp:session?.stamp});
const guestMove=paced(60,(s,v)=>{if(validSession(s)&&s.active)guestSend({move:v/100,power:value('power'),stamp:s.stamp});});
$('#guestSpot').oninput=()=>{
  if(!session?.active)return;
  releaseHold();guestQuiet=now()+HOLD_MS;guestMove(session,value('guestSpot'));
};
$('#try').onclick=()=>{endManual(game.me);if(armed)pulse('test',1,1000);else notActive();};
$('#shareRoom').onclick=()=>{
  if(sharing){endSharing();return share('Sharing stopped.');}
  if(!room())return share('Enter a room first.');
  sharing=true;shareKey=newKey();joined.clear();turn=null;
  share('Sharing. Activate to allow movement.');
};
$('#turns').onchange=()=>{queue=[];spin=null;if(turn)newTurn(null);if(sharing)for(const id of others())remoteStop(id);};
$('#order').onchange=()=>{spin=null;};
$('#access').onchange=()=>{
  const invited=$('#access').value==='invited';
  endSharing(false);revoke();
  $('#roomShare').hidden=invited;$('#inviteBox').hidden=!invited;share('');
};
function onGame(m){
  if(!m)return;
  if(m.type==='state'){
    // Without the server the last known room, players and items stay in place
    game=m.lost?{...game,room:'',lost:true}:m;heartbeat=now();
    if(game.room)roomSeen=heartbeat;
    if(game.room!==scope&&!away())tick();
    else checkAccess();
  }else if(m.type==='activity'&&room()&&present(m.other)){
    if(m.other!==game.me){partner=m.other;if(!session&&!$('#sharing').open)players();}
    const problem=!m.key?'no motion':!m.mine&&!allowed(m.other)?'player not allowed':
      !modes.has(m.key)?'turn on '+MODES[m.key]:!armed?'not active':'';
    seen('Detected: '+m.label+(m.key?' → '+MODES[m.key]:'')+(problem?' · '+problem:' · moving'));
    if(!problem)pulse(m.key,m.fast?1:0.6,undefined,m.mine?null:m.other);
  }else if(m.type==='signal'&&room()&&present(m.from)){
    incoming(m.from,m.packet).catch(()=>{});
  }else if(m.type==='blocked'&&session?.id===m.id){
    revoke();share('Whisper not possible.');
  }
}
function checkAccess(){
  if(away())return;
  if(session&&!validSession(session))endSession('Session ended.');
  if(pending&&!eligible(pending.id))dismiss();
  for(const id of shares.keys())if(!eligible(id))shares.delete(id);
  for(const id of joined.keys())if(!allowed(id))joined.delete(id);
  for(const [key,p] of Object.entries(pulses))if(p.from!==null&&!allowed(p.from))delete pulses[key];
  for(const [id,p] of remotePulses){
    if(!allowed(id))remoteStop(id);
    else if(p.end<=now())remotePulses.delete(id);
  }
  if(manualOwner!==null&&!allowed(manualOwner))remoteStop(manualOwner);
  if(sharing){
    const rights=roomRights();
    if(!rights.patterns)for(const id of others())if(id!==manualOwner&&!outside.has(id))remoteStop(id);
    if(!rights.manual&&manualOwner!==null&&manualOwner!==game.me&&!outside.has(manualOwner))remoteStop(manualOwner);
  }
  for(const id of viewers.keys())if(!allowed(id))closeViewer(id);
}
/** A pattern chosen on the in-game fuck machine counts once, and only when that machine may drive the OSSM. */
let machineChoice='';
function followMachinePattern(){
  const wish=game.items?.pattern??'';
  if(wish===machineChoice||wish&&!(socket&&patternList.length&&modes.has('machine')))return;
  machineChoice=wish;
  const p=patternList.find(p=>p.name===wish.slice(0,-2));
  if(p&&p.idx!==chosenPattern()){choosePattern(p.idx);seen('In-game fuck machine · pattern '+p.name);}
}
/** What the page of a guest shows, sent a few times a second. */
const guestState=s=>({stamp:now(),activation,active:!!armed,modes:[...modes],pattern:chosenPattern(),sensation:value('sensation'),fav:favoritePatterns(),play:s.rights.patterns,manual:canManual&&s.rights.manual,you:s.id,...status(),by:controller(),name:outside.has(controller())?'a guest':named(controller())});
function tick(){
  const time=now(),here=room();
  const apart=away();
  if(here!==scope&&!apart){
    if(armed||session||sharing||hostTarget||watching)stop(here?'You entered another room':'You left the room',true,!override);
    if(scope!==here){clearPrivate();m5Reset();resetSummary();told.clear();toldAt.clear();shares.clear();nearby.clear();heard.clear();presenceSent='';partner=followed=null;resetTracks();$('#who').replaceChildren();scope=here;}
  }
  // Back in the same room: the others lost sight of what was shared
  if(wasAway&&!apart){told.clear();toldAt.clear();}
  if(apart&&!wasAway&&socket)note('Game server lost. Your OSSM goes on for up to a minute.');
  wasAway=apart;
  if(pending&&(!here||!present(pending.id)||pending.until<time))dismiss();
  checkAccess();
  if(armed&&armed<=time)halt('Time expired');
  if(!apart){rotate();showShares();viewersTick();socialTick();announce(time);extraOverlays();}
  if(session?.activeControl&&session.dc.readyState==='open'&&time>=session.refresh){
    session.refresh=time+350;
    session.dc.send(JSON.stringify(guestState(session)));
    // The explanations are long and rarely change
    if(session.toldPatterns!==patternList){session.toldPatterns=patternList;session.dc.send(JSON.stringify({patterns:patternList}));}
  }
  if(retryAt&&time>=retryAt&&!socket)openMachine(joint?'together':false);
  extension.tick(time,apart);session?.line?.tick(time);roomLinksTick(time,apart);outsideTick(time);mediaTick();m5Tick(time);
  if(armed){
    const current=game.items;
    for(const k of ['anal','vaginal']){
      if(current[k].some(item=>!previous[k].includes(item)))pulse(k,0.6);
      if(!current[k].length&&previous[k].length)delete pulses[k];
    }
    previous=current;
  }
  if(ownPlaying){if(armed)remotePulse(game.me,'play',value('ownSpeed')/100,600);else ownPlaying=false;}
  followMachinePattern();
  // Starts again after a pause, so Escalate never returns at full speed
  const mode=armed&&modes.has('machine')?game.items?.special:'';
  if(mode&&special?.mode!==mode)seen('In-game fuck machine · '+mode+': '+SPECIALS[mode]);
  special=mode?specialStep(special,mode,time):null;
  requested=strengthAt(time);
  transmit({type:'tick',speed:requested,pattern:chosenPattern(),sensation:value('sensation')});
  clubTick();
  // The red STOP is for the player with the machine; others stop with Stop motion
  $('#own').hidden=$('#arm').hidden=$('#stop').hidden=!socket&&!retryUntil;
  machineConnected(!!socket);
  if(socket&&live&&own.at)showOwn();
  overlay.wake();for(const o of extras.values())o.wake();
  if(hostPlaying&&time>=hostQuiet&&time-hostAlive>2000)hostPlay();
  if(guestPlaying&&!session?.guest)cancelGuest();
  if(guestPlaying&&time>=guestQuiet&&time-guestAlive>1000)guestPlay();
  setText($('#hostPlay'),hostPlaying?time<hostQuiet?'Holding position':'Playing · update':'Start pattern');setText($('#guestPlay'),guestPlaying?time<guestQuiet?'Holding position':'Playing · update':'Start pattern');
  setText($('#hostSpotNote'),holdText($('#hostSpot'),hostQuiet-time,hostPlaying));setText($('#guestSpotNote'),holdText($('#guestSpot'),guestQuiet-time,guestPlaying));
  if(session&&!session.guest&&session.live&&session.dc?.readyState==='open'){const track=takeTrack('guest');if(track)session.dc.send(JSON.stringify({track}));}
  const op=$('#operator');op.hidden=!operator;
  if(operator){setText(op.querySelector('b'),(OPERATORS[operator]??OPERATORS.app)+(otherOne?' + '+(OPERATORS[otherOne]??OPERATORS.app):''));op.classList.toggle('you',operator==='you');op.classList.toggle('other',!['you','free','unknown'].includes(operator));}
  $('#home').hidden=!canHome;setText($('#shareRoom'),sharing?'Stop sharing':'Start sharing');
  setText($('#arm'),armed?'Pause':'Activate');$('#arm').hidden||=override;showOverride();
  if(socket){
    showWho($('#ownWho'),controller(),override?'M5 is in control':armed?'Nobody is in control':'Not active');
    const names=linked();$('#linked').hidden=!names;setText($('#linked'),names);
    showMotion($('#ownMotion'),override?report?.moving?report.speed||1:0:requested,report,ownUnits);explain('pattern','patternInfo','sensation');
    const star=favorites.has(patternList.find(p=>p.idx===chosenPattern())?.name);
    setText($('#star'),star?'★ Favorite':'☆ Favorite');$('#star').setAttribute('aria-pressed',String(star));
    $('#ownSpot').parentElement.hidden=!canManual;setText($('#ownSpotNote'),armed?holdText($('#ownSpot'),manualOwner===game.me?manualUntil-time:0,wantedAt(time)>0):'Not active');setText($('#ownPlay'),ownPlaying?time<manualUntil?'Holding position':'Playing':'Start pattern');
  }
  if(session?.guest&&session.live){
    showWho($('#guestWho'),session.by,session.guestBy?'Controlled by a guest':'Nobody is in control');showMotion($('#guestMotion'),session.want??0,session.report,session.units);
    explain('guestPattern','guestPatternInfo','guestSensation');
  }
  showUnits();
  overlay.controls(compactItems());
  setText($('#state'),machineState+(armed?' · '+(armed===Infinity?'until you stop':Math.ceil((armed-time)/1000)+' s')+' · '+speedText(requested,ownUnits):override?' · M5':' · Not active'));
  updateMenu();
  setText($('#open span'),override?'M5 in control':pending?'Invitation':requests.size?'Control request':onAir()+(sharing?'Sharing · ':'')+'OSSM'+(armed?' · ON':''));
}
function players(){
  if(session)return;
  const sel=$('#who'),old=$('#sharing').open?(Number(sel.value)||partner):partner;
  sel.replaceChildren(new Option('Choose a player',''));
  if(!room())return;
  for(const c of game.people){
    if(c.MemberNumber&&c.MemberNumber!==game.me&&!blocked(c.MemberNumber))sel.add(new Option((clubStars.has(c.MemberNumber)?'★ ':'')+c.Name+' · #'+c.MemberNumber,c.MemberNumber));
  }
  if(present(old))sel.value=String(old);
  starText();
}
$('#sharing').ontoggle=players;
$('#who').onpointerdown=players;
const share=t=>$('#share').textContent=t;
function revoke(){
  const s=session;
  if(!s)return;
  clearPrivate();clearTimeout(s.probe);cancelGuest();resetMini();closeOut(s);session=null;
  if(s.activeControl)remoteStop(s.id);
  $('#exchange').hidden=true;$('#reply').value=$('#ticket').value='';s.line?.close();
  if(!s.external&&!s.remoteEnd&&s.dc?.readyState!=='open')relay(s,'end');
  stopTracks(s.stream);
  s.dc?.close();s.pc?.close();
  $('#watch').srcObject=null;$('#viewer').hidden=$('#remote').hidden=$('#watch').hidden=true;$('main').hidden=false;
  $('#preview').srcObject=null;
  $('#verify').hidden=$('#preview').hidden=$('form').hidden=true;
  $('#code').value=$('#log').textContent=$('form input').value='';
  disable(INVITE_FIELDS,false);
  $('#control').checked=$('#inviteManual').checked=true;$('#chat').checked=$('#camera').checked=$('#mic').checked=$('#back').checked=false;
  $('#revoke').disabled=true;share('Access revoked.');
}
/** Ends the private session. The machine stays active; only what this guest was moving ends. */
function endSession(message,lost=false){
  if(!session)return;
  // Guest gone during a manual move: that move ends by itself at its target
  if(lost&&manualOwner===session.id)manualOwner=null;
  revoke();share(message);note(message);
}
$('#revoke').onclick=()=>revoke();
function log(t){
  const el=$('#log');el.textContent=(el.textContent+'\n'+t).slice(-1800);el.scrollTop=el.scrollHeight;
}
function receive(s,raw){
  if(!validSession(s)||typeof raw!=='string'||raw.length>(s.guest?14000:2000))return;
  let m;try{m=JSON.parse(raw);}catch{return;}
  if(!m)return;
  if(!s.guest&&!s.code&&typeof m.code==='string'&&/^\d{6}$/.test(m.code)){
    s.code=m.code;
    // A player invited in the game is known by member number: no code to whisper back
    if(!s.external){$('#code').value=m.code;$('#allow').onclick();return;}
    $('#verify').hidden=false;showGuestCode(s);return;
  }
  if(s.guest)return viewerMessage(s,m);
  if(!s.live)return;
  if(m.media)return readBack(s,m.media);
  if(s.chat&&typeof m.text==='string'){log('Guest · '+m.text.slice(0,250));privateMessage(s.id,m.text,'directChat');}
  if(typeof m.react==='string')return reaction(s.id,m.react);
  if(s.activeControl)guestCommand(s,m);
}
/** A command from a guest who may control. */
function guestCommand(s,m){
  if(m.stop===true)return remoteStop(s.id);
  if(outside.has(s.id)&&!mayMove(s.id))return;
  if(m.release===true){if(remotePulses.get(s.id)?.kind==='hold')remoteStop(s.id);return;}
  if(armed<=now()||!Number.isFinite(m.stamp)||m.stamp<activatedAt||m.stamp>now()||now()-m.stamp>=900)return;
  if(!(Number.isFinite(m.move)?s.rights.manual:s.rights.patterns))return;
  if(!s.external&&Number.isInteger(m.hold)&&m.hold>0&&m.hold<=100&&now()>=s.next){
    endManual(s.id);remotePulse(s.id,'hold',m.hold/100,420);s.next=now()+100;return;
  }
  if(m.play===true)return remoteMove(s.id,m);
  if(Number.isInteger(m.pattern))return remotePattern(s.id,m.pattern);
  if(Number.isInteger(m.sensation))return remoteSensation(s.id,m.sensation);
  if(Number.isFinite(m.move)&&now()>=s.next){s.next=now()+50;return manualMove(m.move,m.power,s.id);}
  if(now()>=s.next)remoteMove(s.id,m);
}
let pending,lastProbe=-Infinity;
function dismiss(){pending=null;$('#incoming').hidden=true;}
function relay(s,kind,body=''){
  if(!present(s.id)||!room())return;
  sendSignal(s.id,kind,JSON.stringify({kind,key:s.key,body}));
}
function guestInfo(t){$('#guestInfo').textContent=t;}
function wire(s,dc){
  s.dc=dc;
  dc.onmessage=e=>receive(s,e.data);
  dc.onclose=()=>{if(session===s){s.remoteEnd=true;endSession(s.guest?'Session ended.':'Guest disconnected.',true);}};
  if(!s.guest)return;
  const verify=()=>{
    if(!validSession(s)||s.code)return;
    s.code=sixDigits();
    guestInfo('Waiting for access…');
    dc.send(JSON.stringify({code:s.code}));
  };
  if(dc.readyState==='open')verify();else dc.onopen=verify;
}
function peer(s){
  const pc=s.pc=new RTCPeerConnection({...ICE,...(s.external?{bundlePolicy:'max-bundle'}:{})});
  pc.onconnectionstatechange=()=>{
    const failed=()=>{if(session===s)endSession('Direct connection failed.',true);};
    clearTimeout(s.lost);
    if(pc.connectionState==='failed')failed();
    // Often back within a few seconds
    if(pc.connectionState==='disconnected')s.lost=setTimeout(failed,10000);
  };
  if(s.guest){
    takeTracks(s);const keepTrack=pc.ontrack;
    pc.ontrack=e=>{keepTrack(e);if(validSession(s)&&e.track.kind==='video')$('#watch').srcObject=new MediaStream([e.track]);};
    pc.ondatachannel=e=>{if(validSession(s)&&!s.dc)wire(s,e.channel);else e.channel.close();};
  }else{
    // Always there, so the camera can go on and off without a new connection
    // Sound comes first: older versions show the last line they get
    if(!s.external){takeTracks(s);s.audio=pc.addTransceiver('audio',{direction:'sendrecv'}).sender;}
    const video=pc.addTransceiver('video',{direction:s.external?'sendonly':'sendrecv'});
    if(s.external&&video.setCodecPreferences){
      const codecs=RTCRtpSender.getCapabilities('video')?.codecs||[];
      const vp8=codecs.find(c=>c.mimeType==='video/VP8');
      if(vp8)video.setCodecPreferences([vp8]);
    }
    s.video=video.sender;
    wire(s,pc.createDataChannel('guest'));
  }
  return pc;
}
async function describe(s,kind){
  const sdp=await localSdp(s.pc,kind);
  if(s.external)return validSession(s)&&guestOffer(s,sdp);
  const body=await pack(sdp);
  if(validSession(s))relay(s,kind,body);
}
async function pack(sdp){
  const data=new Uint8Array(await new Response(new Blob([sdp]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());
  if(data.length>8000)throw Error();
  return btoa(String.fromCharCode(...data));
}
async function unpack(text){
  if(typeof text!=='string'||text.length>11000)throw Error();
  const data=Uint8Array.from(atob(text),c=>c.charCodeAt(0));
  const reader=new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip')).getReader();
  let sdp='';
  for(;;){
    const {value,done}=await reader.read();
    if(done)return sdp;
    sdp+=new TextDecoder().decode(value);
    if(sdp.length>50000){await reader.cancel();throw Error();}
  }
}
async function incoming(id,raw){
  if(!eligible(id)||id===game.me||typeof raw!=='string'||raw.length>12000)return;
  const {kind,key,body}=JSON.parse(raw);
  if(!/^[a-f0-9]{32}$/.test(key))return;
  if(kind==='probe'){
    if(now()-lastProbe<600)return;
    lastProbe=now();
    relay({id,key},session||pending?'busy':'available');
    return;
  }
  if(kind==='share'&&!game.blocked?.includes(id)){
    const offer=JSON.parse(body);
    if(shares.get(id)?.key!==key)relay({id,key},'here');
    if(!offer||typeof offer!=='object')return;
    shares.set(id,{id,key,activation:offer.activation,camera:offer.camera===true,chat:offer.chat===true,mic:offer.mic===true,back:offer.back===true,turn:offer.turn&&Number.isInteger(offer.turn.id)&&Number.isFinite(offer.turn.ends)?offer.turn:null,active:offer.active===true,
      patterns:Array.isArray(offer.patterns)?offer.patterns.slice(0,40):[],pattern:offer.pattern,sensation:offer.sensation,fav:Array.isArray(offer.fav)?offer.fav.filter(Number.isInteger).slice(0,40):[],play:offer.play!==false,manual:offer.manual===true,
      ...readStatus(offer),...readSocial(id,key,offer)});return showShares();
  }
  if(kind==='here'&&sharing&&key===shareKey&&allowed(id)){if(!joined.has(id))joined.set(id,now());return;}
  if(kind==='unshare'){if(shares.get(id)?.key===key)shares.delete(id);return showShares();}
  if(roomSignal(id,kind,key,body)||socialSignal(id,kind,key,body))return;
  if(kind==='cmd'){
    if(!sharing||key!==shareKey||!allowed(id))return;
    const m=JSON.parse(body);
    if(m.activation!==activation)return;
    if(m.stop===true)return remoteStop(id);
    if(armed<=now()||m.turn!==turn?.wall||value('turns')&&(!turn||turn.id!==id||turn.ends<=now()))return;
    if(!(Number.isFinite(m.move)&&m.play!==true?roomRights().manual:roomRights().patterns))return;
    return remoteMove(id,m);
  }
  if(kind==='invite'&&!session&&!pending){
    pending={id,key,until:now()+90000};
    $('#request').textContent='Control the OSSM of '+nameOf(id)+'? Adults only. They can see your IP address.';
    $('#incoming').hidden=false;showPanel(true);$('#pages').scrollTop=0;
    return;
  }
  if(kind==='end'&&pending?.key===key&&pending.id===id)return dismiss();
  const s=session;
  if(!s||s.external||s.id!==id||s.key!==key)return;
  if(s.probe){
    if(kind==='available')chooseRoute(s,'internal');
    else if(kind==='busy'){s.remoteEnd=true;revoke();share('This player is busy.');}
    return;
  }
  if(kind==='end'){s.remoteEnd=true;endSession('Session ended.',true);return;}
  try{
    if(kind==='accept'&&!s.guest&&!s.pc){
      share('Connecting…');peer(s);await describe(s,'offer');
    }else if(kind==='offer'&&s.guest&&!s.pc){
      const pc=peer(s);
      await pc.setRemoteDescription({type:'offer',sdp:await unpack(body)});prepareBack(s);
      await describe(s,'answer');
    }else if(kind==='answer'&&!s.guest&&s.pc?.signalingState==='have-local-offer'){
      await s.pc.setRemoteDescription({type:'answer',sdp:await unpack(body)});
      share('Connecting…');
    }
  }catch{if(session===s)endSession('Connection failed. Invite again.',true);}
}
$('#invite').onclick=()=>{
  const id=Number($('#who').value);
  if(session||pending||!eligible(id)||id===game.me)return share('Choose a player in the room.');
  const s=session={id,key:newKey(),chat:$('#chat').checked,rights:{patterns:$('#control').checked,manual:$('#inviteManual').checked},control:$('#control').checked||$('#inviteManual').checked,camera:$('#camera').checked,until:now()+90000,next:0};
  disable(INVITE_FIELDS,true);
  $('#revoke').disabled=false;
  const route=$('#route').value;
  if(route!=='auto')return chooseRoute(s,route);
  share('Checking for the add-on…');
  s.probe=setTimeout(()=>chooseRoute(s,'external'),3000);
  relay(s,'probe');
};
function chooseRoute(s,route){
  if(!validSession(s))return;
  clearTimeout(s.probe);s.probe=null;
  if(route!=='internal'){
    s.external=true;
    try{
      s.page=GUEST_PAGE;
      if($('#route').value===route&&$('#page').value.trim()){
        const u=new URL($('#page').value.trim());
        if(u.protocol!=='https:'||u.username||u.password||u.search||u.hash)throw Error();
        s.page=u.href;
      }
      share('Preparing link…');
      (route==='code'?(peer(s),describe(s,'offer')):guestLink(s)).catch(()=>{if(session===s){revoke();share('Link failed.');}});
    }catch{revoke();share('Check the address of your guest page.');}
  }else{
    s.until=now()+90000;
    share('Invited · valid for 90 s.');
    relay(s,'invite');
  }
};
$('#accept').onclick=()=>{
  if(!pending||session||!eligible(pending.id)||now()>pending.until)return dismiss();
  cancelHost();halt('Guest view');
  const s=session={...pending,guest:true};dismiss();
  $('main').hidden=true;$('#viewer').hidden=false;selectPage('guest');
  guestInfo('Connecting to #'+s.id+'…');relay(s,'accept');
};
$('#deny').onclick=()=>{if(pending)relay(pending,'end');dismiss();};
$('#leave').onclick=()=>revoke();
function viewerMessage(s,m){
  if(typeof m.active==='boolean'){
    if(!m.active||s.activation!==m.activation)cancelGuest();
    s.active=m.active;s.activation=m.activation;
    disable(GUEST_CONTROLS,!s.active);
    {const {guest,...now}=readStatus(m);Object.assign(s,now);s.guestBy=guest||m.by<0;}s.pattern=m.pattern;s.play=m.play!==false;s.fav=Array.isArray(m.fav)?m.fav.filter(Number.isInteger).slice(0,40):[];
    showSensation('guestSensation',m.sensation);
  }
  if(Number.isFinite(m.stamp))s.stamp=m.stamp;
  if(m.track)trackAdd(s.id,m.track,250,true);
  if(Array.isArray(m.patterns))s.patterns=m.patterns.slice(0,40);
  if(s.patterns){
    fillPatterns($('#guestPattern'),s.patterns,s.pattern);
    $('#guestPattern').parentElement.hidden=$('#guestFine').hidden=!s.play||!s.patterns.length;
    $('#guestPlay').hidden=$('#hold').hidden=!s.play;$('#guestSurprise').hidden=!s.fav?.length;
  }
  if(m.reaction&&isMember(m.reaction.from)&&Object.hasOwn(REACTIONS,m.reaction.r))showReaction(m.reaction.from,m.reaction.r);
  if(typeof m.manual==='boolean')$('#guestSpot').parentElement.hidden=!m.manual;
  // Again whenever the host changes what is shared
  if(m.ready===true){
    if(!s.live){s.live=true;s.until=now()+1800000;}
    if(m.control!==true){cancelGuest();s.active=false;}
    if(!s.active)disable(GUEST_CONTROLS,true);
    s.chat=m.chat===true;s.control=m.control===true;s.shown=m.camera!==false;readMedia(s,m);
    if(m.camera===false)resetMini();
    $('#watch').hidden=$('#pip').hidden=m.camera===false;
    // Browsers pause a video that was hidden or moved
    if(m.camera!==false)$('#watch').play().catch(()=>{});$('#remote').hidden=!s.control;$('form').hidden=!s.chat;
    guestInfo('Connected to #'+s.id+(s.control?' · Control allowed':' · View only'));
  }
  if(s.chat&&typeof m.text==='string'){log('Host · '+m.text.slice(0,250));privateMessage(s.id,m.text,'directChat');}
}
$('#pause').onclick=()=>{cancelGuest();guestSend({stop:true});};

// What the invited player gets. While connected, every choice can change without a new invitation.
function tellRights(s){
  s.dc.send(JSON.stringify({ready:true,chat:s.chat,control:s.control,camera:!!s.stream,...mediaOffer(s),modes:[...modes]}));
  $('form').hidden=!s.chat;
  const list=[s.stream&&'camera',s.micTrack&&'microphone',s.chat&&'chat',s.rights.patterns&&'patterns and speed',s.rights.manual&&'manual position'].filter(Boolean);
  share('Connected with #'+s.id+' · '+(list.length?list.join(', '):'Nothing shared'));
}
async function openCamera(s){
  const stream=await openVideo(),off=()=>stopTracks(stream);
  if(!validSession(s)||!s.camera||s.stream)return off();
  s.stream=stream;
  const track=stream.getVideoTracks()[0];
  track.onended=()=>{if(session===s&&s.stream===stream){$('#camera').checked=false;$('#camera').onchange();}};
  await s.video.replaceTrack(track);
  if(!validSession(s)||s.stream!==stream)return off();
  $('#preview').srcObject=stream;$('#preview').hidden=false;
}
function closeCamera(s){
  stopTracks(s.stream);s.stream=null;
  s.video.replaceTrack(null).catch(()=>{});
  $('#preview').srcObject=null;$('#preview').hidden=true;
}
$('#camera').onchange=async()=>{
  const s=session;
  if(!validSession(s)||s.guest||!s.live)return;
  s.camera=$('#camera').checked;
  if(!s.camera)closeCamera(s);
  else try{await openCamera(s);}catch{
    if(session!==s)return;
    s.camera=$('#camera').checked=false;closeCamera(s);tellRights(s);return share('Camera unavailable.');
  }
  if(validSession(s)&&s.dc?.readyState==='open')tellRights(s);
};
for(const id of ['chat','control','inviteManual'])$('#'+id).onchange=()=>{
  const s=session;
  if(!validSession(s)||s.guest||!s.live||s.dc?.readyState!=='open')return;
  s.chat=$('#chat').checked;s.rights={patterns:$('#control').checked,manual:$('#inviteManual').checked};
  // A withdrawn right also ends the motion it started
  if(!s.rights.patterns&&remotePulses.has(s.id)||!s.rights.manual&&manualOwner===s.id)remoteStop(s.id);
  s.control=s.activeControl=s.rights.patterns||s.rights.manual;s.refresh=0;
  tellRights(s);
};
$('#allow').onclick=()=>{
  const s=session;
  if(!validSession(s)||s.guest||!s.code||s.pending)return;
  if($('#code').value!==s.code){revoke();return share('Wrong code. Link revoked.');}
  return goLive(s);
};
/** The guest is let in: from now on they get what is checked. */
async function goLive(s){
  s.pending=true;
  try{
    if(s.camera){await openCamera(s);if(!validSession(s))return;}
    s.live=true;
    s.activeControl=s.control;s.refresh=0;s.until=now()+1800000;
    $('#verify').hidden=true;tellRights(s);
    if(s.external)showJoined(s.id);
    disable(['camera','chat','control','inviteManual'],false);
  }catch{if(session===s)endSession('Camera or connection unavailable.');}
}
$('form').onsubmit=e=>{
  e.preventDefault();const input=$('form input');
  if(validSession(session)&&session.chat&&session.dc?.readyState==='open'&&session.live&&input.value.trim()){
    session.dc.send(JSON.stringify({text:input.value}));log('Me · '+input.value);input.value='';
  }
};
for(const type of ['keydown','keyup','keypress','paste','input'])ui.addEventListener(type,e=>e.stopPropagation());
let failures=0;
// One bad moment is no reason to stop; a panel that keeps failing is
every(150,()=>{try{tick();failures=0;}catch{if(++failures===5)stop('Unknown game state');}});
// After the machine item code below has loaded
setTimeout(()=>{try{tick();}catch{}});


// Camera and chat for everyone who may control while sharing with the room or friends: one direct connection per viewer.
const MAX_VIEWERS=10;
const viewers=new Map();
let roomStream=null,roomStreamWait=null,watching=null;
const playerName=id=>outside.get(id)?.name??game.people.find(c=>c.MemberNumber===id)?.Name??'',nameOf=id=>id<0&&!outside.has(id)?'a guest':playerName(id)+(outside.has(id)?'':' #'+id);
/** Only the name, for what is shown over the game. */
const named=id=>playerName(id)||'a player';
const roomOffer=()=>({camera:$('#roomCamera').checked,chat:$('#roomChat').checked,mic:$('#roomMic').checked,back:$('#roomBack').checked});
const anyOffer=o=>o.camera||o.chat||o.mic||o.back;
function roomLog(text,where='#roomLog'){
  const el=$(where);el.hidden=false;el.textContent=(el.textContent+'\n'+text).trim().slice(-1800);el.scrollTop=el.scrollHeight;
}
const packed=async(pc,kind)=>pack(await localSdp(pc,kind));
/** The camera is opened once, for all viewers, and closed when the last one leaves. */
async function cameraTrack(){
  if(roomStream)return roomStream.getVideoTracks()[0];
  roomStreamWait??=openVideo();
  const request=roomStreamWait;
  let stream;
  try{stream=await request;}finally{if(roomStreamWait===request)roomStreamWait=null;}
  if(!sharing||!roomOffer().camera||!viewers.size){stopTracks(stream);return null;}
  roomStream=stream;
  stream.getVideoTracks()[0].onended=()=>{if(roomStream===stream){$('#roomCamera').checked=false;$('#roomCamera').onchange();share('Camera off.');}};
  $('#preview').srcObject=stream;$('#preview').hidden=false;
  return stream.getVideoTracks()[0];
}
function closeRoomCamera(){
  if(!roomStream)return;
  stopTracks(roomStream);roomStream=null;
  if(!session?.stream){$('#preview').srcObject=null;$('#preview').hidden=true;}
}
const tellViewer=v=>v.dc.send(JSON.stringify({hello:true,...roomOffer(),camera:!!roomStream,...mediaOffer(v)}));
function tellViewers(){for(const [id,v] of viewers)if(sharing&&allowed(id)&&v.dc?.readyState==='open')tellViewer(v);}
function closeViewer(id,tell=true){
  const v=viewers.get(id);
  if(!v)return;
  viewers.delete(id);
  if(tell&&present(id))relay({id,key:shareKey},'vend');
  v.dc?.close();v.pc.close();
  if(!viewers.size)closeRoomCamera();
}
function closeViewers(){for(const id of [...viewers.keys()])closeViewer(id);}
/** The host's side: a player asked to watch or chat. */
async function addViewer(id){
  const offer=roomOffer();
  if(viewers.has(id))closeViewer(id,false);
  if(!anyOffer(offer))return;
  if(viewers.size>=MAX_VIEWERS)return relay({id,key:shareKey},'vfull');
  const pc=new RTCPeerConnection(ICE),v={id,pc,dc:null};takeTracks(v);
  viewers.set(id,v);
  pc.onconnectionstatechange=()=>{if(['failed','closed'].includes(pc.connectionState)&&viewers.get(id)===v)closeViewer(id,false);};
  try{
    // Always a video line, so the camera can go on and off without a new connection
    v.audio=pc.addTransceiver('audio',{direction:'sendrecv'}).sender;
    v.video=pc.addTransceiver('video',{direction:'sendrecv'}).sender;
    if(offer.camera){const track=await cameraTrack();if(viewers.get(id)!==v)return;if(!track||!sharing||!allowed(id)||!roomOffer().camera)return closeViewer(id);await v.video.replaceTrack(track);if(viewers.get(id)!==v)return;}
    const dc=v.dc=pc.createDataChannel('room');
    dc.onopen=()=>{if(viewers.get(id)===v&&sharing&&allowed(id))tellViewer(v);};
    dc.onclose=()=>{if(viewers.get(id)===v)closeViewer(id,false);};
    dc.onmessage=e=>{
      if(!sharing||viewers.get(id)!==v||!allowed(id)||typeof e.data!=='string'||e.data.length>600)return;
      let m;try{m=JSON.parse(e.data);}catch{return;}
      if(m?.media)return readBack(v,m.media);
      if(!roomOffer().chat)return;
      if(typeof m?.text!=='string'||!m.text.trim())return;
      const line=nameOf(id)+' · '+m.text.slice(0,250);
      roomLog(line,'#hostLog');privateMessage(id,m.text,'directChat','Room chat · '+named(id));
      for(const [other,o] of viewers)if(other!==id&&allowed(other)&&o.dc?.readyState==='open')o.dc.send(JSON.stringify({text:line}));
    };
    const data=await packed(pc,'offer');
    if(viewers.get(id)===v&&sharing&&allowed(id))relay({id,key:shareKey},'voffer',data);
  }catch{if(viewers.get(id)===v){closeViewer(id);share('Camera unavailable.');}}
}
/** The viewer's side: an offer from the host it asked. */
async function watchOffer(id,body){
  const s=shares.get(id);
  if(!watching||watching.id!==id||!s||watching.pc)return;
  const pc=watching.pc=new RTCPeerConnection(ICE),w=watching;
  takeTracks(w);const keepTrack=pc.ontrack;
  pc.ontrack=e=>{keepTrack(e);if(watching===w&&e.track.kind==='video'){$('#roomVideo').srcObject=new MediaStream([e.track]);$('#roomVideo').hidden=w.camera===false;}};
  pc.ondatachannel=e=>{
    if(watching!==w)return e.channel.close();
    w.dc=e.channel;
    w.dc.onmessage=m=>{
      let d;try{d=JSON.parse(m.data);}catch{return;}
      if(watching!==w||!eligible(id)||!d)return;
      if(d.hello){
        w.chat=d.chat===true;w.camera=d.camera!==false;readMedia(w,d);$('#roomSay').hidden=!w.chat;$('#roomVideo').hidden=!w.camera||!$('#roomVideo').srcObject;
        if(!$('#roomVideo').hidden)$('#roomVideo').play().catch(()=>{});
        roomLog((w.told?'Now shared by ':'Connected to ')+nameOf(id)+' · '+([w.camera&&'camera',w.mic&&'sound',w.chat&&'chat'].filter(Boolean).join(' and ')||'nothing'));w.told=true;
      }
      if(w.chat&&typeof d.text==='string'){
        roomLog(d.text.slice(0,300));
        // The line starts with who wrote it; the number behind the name is not for over the game
        const [,name,text]=d.text.match(/^(.{1,60}?)(?: #\d+)? · ([^]+)$/)??[,named(id),d.text];
        privateMessage(id,text,'directChat','Room chat · '+name);
      }
    };
    w.dc.onclose=()=>{if(watching===w)leaveRoom();};
  };
  pc.onconnectionstatechange=()=>{if(watching===w&&['failed','closed'].includes(pc.connectionState))leaveRoom();};
  try{
    await pc.setRemoteDescription({type:'offer',sdp:await unpack(body)});prepareBack(w);
    const data=await packed(pc,'answer');
    if(watching===w)relay({id,key:s.key},'vanswer',data);
  }catch{if(watching===w)leaveRoom();}
}
function leaveRoom(tell=false){
  const w=watching;
  if(!w)return;
  closeOut(w);watching=null;
  const s=shares.get(w.id);
  if(tell&&s?.key===w.key&&present(w.id))relay(w,'unwatch');
  w.dc?.close();w.pc?.close();
  $('#roomVideo').srcObject=null;$('#roomVideo').hidden=$('#roomSay').hidden=true;
}
/** Signals for room viewers. Returns true when handled. */
function roomSignal(id,kind,key,body){
  if(['watch','unwatch','vanswer'].includes(kind)){
    if(!sharing||key!==shareKey)return true;
    if(kind==='watch'&&allowed(id)&&!game.blocked?.includes(id))void addViewer(id);
    if(kind==='unwatch')closeViewer(id,false);
    if(kind==='vanswer'){
      const v=viewers.get(id);
      if(v?.pc.signalingState==='have-local-offer')unpack(body).then(sdp=>v.pc.setRemoteDescription({type:'answer',sdp})).catch(()=>closeViewer(id));
    }
    return true;
  }
  if(['voffer','vend','vfull'].includes(kind)){
    if(shares.get(id)?.key!==key)return true;
    if(kind==='voffer')void watchOffer(id,body);
    if(kind==='vend'&&watching?.id===id)leaveRoom();
    if(kind==='vfull'&&watching?.id===id){leaveRoom();roomLog('Full: at most '+MAX_VIEWERS+' viewers.');}
    return true;
  }
  return false;
}
function viewersTick(){
  // Only players who may still control keep watching
  for(const id of [...viewers.keys()])if(!sharing||!present(id)||!allowed(id))closeViewer(id,sharing&&present(id));
  if(watching&&!shares.has(watching.id))leaveRoom();
  const s=chosenShare();
  $('#watchRoom').hidden=!s||!(anyOffer(s)||watching?.id===s.id);
  if(s)setText($('#watchRoom'),watching?'Leave camera and chat':s.camera&&s.chat?'Watch camera and chat':s.camera?'Watch camera':s.chat?'Join chat':s.mic?'Listen':'Connect camera');
  $('#hostSay').hidden=!(sharing&&roomOffer().chat&&viewers.size);
  setText($('#viewerCount'),sharing&&viewers.size?viewers.size+' of '+MAX_VIEWERS+' watching':'');
}
$('#watchRoom').onclick=()=>{
  if(watching)return leaveRoom(true);
  const id=Number($('#hosts').value),s=shares.get(id);
  if(!s||!anyOffer(s))return;
  watching={id,key:s.key,chat:false};$('#roomLog').textContent='';roomLog('Connecting to '+nameOf(id)+'…');
  relay({id,key:s.key},'watch');
};
function say(box,send){
  const input=$(box+' input');
  const go=()=>{const text=input.value.trim();if(text&&send(text))input.value='';};
  $(box+' button').onclick=go;input.onkeydown=e=>{if(e.key==='Enter')go();};
}
say('#roomSay',text=>{
  if(!text)return;
  if(!watching?.chat||!eligible(watching.id)||watching.dc?.readyState!=='open')return false;
  watching.dc.send(JSON.stringify({text}));roomLog('Me · '+text.slice(0,250));return true;
});
say('#hostSay',text=>{
  if(!sharing||!roomOffer().chat||!viewers.size)return false;
  const line=nameOf(game.me)+' · '+text.slice(0,250);
  for(const [id,v] of viewers)if(allowed(id)&&v.dc?.readyState==='open')v.dc.send(JSON.stringify({text:line}));
  roomLog(line,'#hostLog');return true;
});
// Camera and chat can change on an open connection.
$('#roomCamera').onchange=async()=>{
  if($('#roomCamera').checked){
    if(!viewers.size)return;
    let track=null;
    try{track=await cameraTrack();}catch{$('#roomCamera').checked=false;share('Camera unavailable.');}
    if(track&&roomOffer().camera)for(const v of viewers.values())v.video?.replaceTrack(track).catch(()=>{});
  }else{
    for(const v of viewers.values())v.video?.replaceTrack(null).catch(()=>{});
    closeRoomCamera();
  }
  tellViewers();
};
$('#roomChat').onchange=tellViewers;

// Large animations over the game: a new guest, hearts and likes. Clicks go through them.
{
  const layer=document.createElement('div');
  layer.id='effects';
  layer.innerHTML=`<style>
#effects{position:fixed;inset:0;z-index:-1;overflow:hidden;pointer-events:none}
#joined{position:absolute;top:14%;left:0;right:0;display:grid;gap:14px;justify-items:center}
.joinCard{position:relative;max-width:min(86vw,760px);padding:22px 46px;text-align:center;color:#fff;background:#111927f2;border:3px solid #80e7cf;border-radius:28px;box-shadow:0 0 70px #80e7cf73,0 18px 60px #000a}
.joinCard i{position:absolute;inset:-3px;border:3px solid #80e7cf;border-radius:28px;opacity:0}
.joinCard span{display:block;font-size:clamp(38px,7vmin,72px);line-height:1.15}
.joinCard b{display:block;font-size:clamp(28px,5vmin,54px);line-height:1.2;overflow-wrap:anywhere}
.joinCard em{display:block;margin-top:4px;font-style:normal;font-size:clamp(17px,2.6vmin,26px);color:#a6f6e2}
#bigReact{position:absolute;z-index:1;top:47%;left:50%;transform:translate(-50%,-50%);width:90vw;text-align:center}
#bigReact span{display:block;font-size:clamp(200px,62vmin,900px);line-height:1.05;filter:drop-shadow(0 10px 30px #000a)}
#bigReact b{display:block;font-size:clamp(34px,7.5vmin,96px);line-height:1.15;color:#fff;-webkit-text-stroke:.14em #000c;paint-order:stroke fill;text-shadow:0 4px 18px #000;overflow-wrap:anywhere}
.floater{position:absolute;bottom:-14vmin;line-height:1;will-change:transform}
</style><div id="joined" role="status" aria-live="polite"></div>`;
  $('#cams').after(layer);
}
const MAX_FLOATERS=60;
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
/** Fades an element in and out, with its own movement unless the player prefers less motion, and removes it. */
function flash(el,ms,frames){
  el.animate(calm()?[{opacity:0},{opacity:1,offset:.1},{opacity:1,offset:.85},{opacity:0}]:frames,{duration:ms,easing:'ease-out',fill:'both'});
  setTimeout(()=>el.remove(),ms);
}
/** Someone opened a link and is connected. */
function showJoined(id){
  const card=make('div','',{className:'joinCard'}),icon=make('span','🔗');
  icon.setAttribute('aria-hidden','true');
  card.append(icon,make('b',nameOf(id)),make('em','connected with your link'));
  const box=$('#joined');box.append(card);while(box.children.length>3)box.firstChild.remove();
  flash(card,5000,[{opacity:0,transform:'scale(.2)'},{opacity:1,transform:'scale(1.12)',offset:.07},{transform:'scale(.96)',offset:.11},{transform:'scale(1)',offset:.15},
    {opacity:1,transform:'scale(1)',offset:.9},{opacity:0,transform:'scale(.9) translateY(-40px)'}]);
  if(!calm())for(const delay of [250,850,1450]){
    const ring=document.createElement('i');card.append(ring);
    ring.animate([{opacity:.9,transform:'scale(1)'},{opacity:0,transform:'scale(1.35,1.9)'}],{duration:1200,delay,easing:'ease-out'});
  }
}
/** A heart or a like: large, without a background, with who sent it. */
function showBigReaction(id,r){
  const [icon]=REACTIONS[r],layer=$('#effects'),big=make('div','',{id:'bigReact'}),picture=make('span',icon);
  // A new one replaces the last one; the small ones keep floating
  $('#bigReact')?.remove();
  big.append(picture,make('b',id===game.me?'You':named(id)));layer.append(big);
  const at='translate(-50%,-50%) ';
  flash(big,2800,[{opacity:0,transform:at+'scale(.1)'},{opacity:1,transform:at+'scale(1.15)',offset:.1},{transform:at+'scale(1)',offset:.17},
    {opacity:1,transform:at+'scale(1)',offset:.78},{opacity:0,transform:at+'translateY(-12vh) scale(1.2)'}]);
  if(calm())return;
  picture.animate(r==='heart'?[{transform:'scale(1)'},{transform:'scale(1.14)',offset:.2},{transform:'scale(1)',offset:.45},{transform:'scale(1)'}]:
    [{transform:'rotate(0)'},{transform:'rotate(-14deg)',offset:.3},{transform:'rotate(8deg)',offset:.65},{transform:'rotate(0)'}],{duration:700,delay:400,iterations:3,easing:'ease-in-out'});
  const room=MAX_FLOATERS-layer.querySelectorAll('.floater').length;
  for(let i=0;i<Math.min(18,room);i++){
    const f=make('span',icon,{className:'floater'}),drift=()=>(Math.random()*16-8)+'vw',turn=()=>(Math.random()*50-25)+'deg';
    f.setAttribute('aria-hidden','true');f.style.left=Math.random()*94+'%';f.style.fontSize=7+Math.random()*12+'vmin';
    layer.append(f);
    const duration=2200+Math.random()*1600,delay=Math.random()*700;
    f.animate([{opacity:0,transform:'none'},{opacity:1,offset:.12},{opacity:1,transform:`translate(${drift()},-70vh) rotate(${turn()})`,offset:.7},{opacity:0,transform:`translate(${drift()},-115vh) rotate(${turn()})`}],{duration,delay,easing:'ease-out',fill:'both'});
    setTimeout(()=>f.remove(),duration+delay);
  }
}

// Turns, wheel, votes, reactions, access requests and who is here. The host decides; players only send requests.
const WHEEL_MS=4500,VOTE_MS=30000,QUEUE_MAX=20;
let queue=[],spin=null,spinCount=0,vote=null,voteCount=0,reacts=[],reactCount=0;
const grants=new Map(),requests=new Map(),declined=new Map(),lastReact=new Map(),nearby=new Map(),heard=new Map();
const roomRights=()=>({patterns:$('#roomPatterns').checked,manual:$('#roomManual').checked});
/** Rebuilds a list only when it changed, so buttons keep focus and clicks. */
function render(el,key,build){
  key=JSON.stringify(key);
  if(el.dataset.key===key)return;
  el.dataset.key=key;el.replaceChildren(...build());
}
function make(tag,text,props={}){
  const el=document.createElement(tag);el.textContent=text;Object.assign(el,props);return el;
}
const isMember=n=>Number.isInteger(n)&&n>0;
const memberList=list=>Array.isArray(list)?list.filter(isMember).slice(0,QUEUE_MAX):[];

// --- Who controls the machine, with a portrait cut from the character in the room
function controller(){
  const time=now();
  if(armed<=time)return null;
  if(manualOwner!==null&&time<manualUntil)return manualOwner;
  const playing=[...remotePulses].filter(([,p])=>p.end>time).at(-1);
  if(playing)return playing[0];
  const strongest=Object.values(pulses).filter(p=>p.end>time).sort((a,b)=>b.factor-a.factor)[0];
  if(strongest)return strongest.from??game.me;
  return strengthAt(time)>0?game.me:null;
}
/** The line in the overlay: who moves the machine, else whose turn it is. */
function whoLine(by,holder,active,guest=false){
  const name=id=>id===game.me?'you':named(id);
  if(guest)return {text:'🎮 Controlled by a guest',busy:true};
  if(isMember(by)||outside.has(by))return {text:'🎮 Controlled by '+name(by),busy:true};
  if(!active)return {text:'⏸ Paused',busy:false};
  if(isMember(holder)||outside.has(holder))return {text:holder===game.me?'Your turn':'Turn of '+name(holder),busy:false};
  return {text:'Nobody is controlling',busy:false};
}
/** Who is connected to your machine through a private link or invitation right now, or '' when there is nothing to tell. */
function linked(){
  const demo=extension.links(),list=[...(demo??[]),...outsideGuests(),...(session&&!session.guest&&session.live?[{id:session.id,pc:session.pc}]:[])];
  if(!list.length)return demo||outside.size?'🔗 Nobody connected':'';
  return '🔗 Connected: '+list.map(({id,pc})=>named(id)+(pc?.connectionState==='disconnected'?' (connection lost?)':'')).join(', ');
}
const ownWho=()=>({...(override?{text:'🎮 M5 is in control',busy:true}:whoLine(controller(),extension.holder()??turn?.id??linkTurn?.id,!!armed)),links:linked()});
const shareWho=s=>s?whoLine(s.by,s.turn?.id,s.active,s.guest):null;
function portrait(canvas,id){
  const c=canvas.getContext('2d'),S=canvas.width;
  c.clearRect(0,0,S,S);
  const C=ChatRoomCharacter?.find(c=>c.MemberNumber===id);
  if(!C)return;
  try{
    const top=typeof CanvasUpperOverflow==='number'?CanvasUpperOverflow:0;
    if(C.Canvas?.width&&!C.MustDraw){c.drawImage(C.Canvas,150,top+40,200,200,0,0,S,S);return;}
  }catch{}
  c.fillStyle='#6b32d6';c.fillRect(0,0,S,S);c.fillStyle='#fff';c.font='600 '+S*.55+'px system-ui';c.textAlign='center';c.textBaseline='middle';
  c.fillText((CharacterNickname(C)||'?').slice(0,1).toUpperCase(),S/2,S*.54);
}
function showWho(el,id,idle){
  const text=id===null||id===undefined?idle:'Controlled by '+(id===game.me?'you':named(id)),span=el.querySelector('span'),time=now();
  setText(span,text);
  const canvas=el.querySelector('canvas');
  canvas.hidden=!isMember(id);
  // Nobody sees the portrait while the panel is closed
  if(!canvas.hidden&&!$('section').hidden&&(canvas.dataset.id!==String(id)||time-(canvas.drawnAt??-9999)>2000)){canvas.dataset.id=id;canvas.drawnAt=time;portrait(canvas,id);}
}
/** Requested here and reported by the device are different things; say so when they disagree. */
function showMotion(el,want,report,u){
  const wrong=!!report&&(want>0)!==!!report.moving;
  const text='Requested: '+(want?speedText(want,u):'no motion')+'\nReported: '+motionText(report,u)+(wrong?report.moving?'\n⚠ Still moving':'\nNot moving yet':'');
  setText(el,text);
  el.classList.toggle('mismatch',wrong);
}

// --- Turns: volunteers in a queue, in order or picked by the wheel
function queueCommand(id,m){
  if(!value('turns')||!m)return;
  if(m.join===true&&!queue.includes(id)&&turn?.id!==id&&queue.length<QUEUE_MAX)queue.push(id);
  if(m.leave===true)leaveQueue(id);
  if(turn?.id!==id)return;
  if(m.end===true){seen(nameOf(id)+' ended the turn.');newTurn(null);}
  else if(isMember(m.pass)&&queue.includes(m.pass)&&allowed(m.pass)&&armed){
    // The rest of the turn goes to another volunteer
    const left=Math.max(5000,turn.ends-now());
    newTurn(m.pass,left);
  }
}
function leaveQueue(id){
  queue=queue.filter(q=>q!==id);
  if(spin?.winner===id)spin=null;
}
function rotate(){
  const length=value('turns')*1000,time=now();
  queue=queue.filter(id=>allowed(id)&&(id>0||linkQueue()));
  if(!sharing||!length){queue=[];spin=null;if(turn)newTurn(null);return;}
  if(turn&&allowed(turn.id)&&time<turn.ends)return;
  // Someone with a link who is alone goes on
  if(turn&&outside.has(turn.id)&&allowed(turn.id)&&!queue.length&&armed){turn.ends=time+length;turn.wall=Date.now()+length;return;}
  if(turn)newTurn(null);
  // A turn starts only when the machine may move; after it the player joins again when they want another
  if(!armed)return;
  if(spin){
    if(time<spin.ends)return;
    const {winner}=spin;spin=null;
    if(queue.includes(winner))newTurn(winner,length);
    return;
  }
  if($('#order').value==='line'&&queue.length)newTurn(queue[0],length);
}
const random=n=>crypto.getRandomValues(new Uint32Array(1))[0]%n;
function spinWheel(){
  if(!armed)return share('Activate first.');
  if(spin||turn||!queue.length)return;
  spin={n:++spinCount,ids:[...queue],winner:queue[random(queue.length)],ends:now()+WHEEL_MS};
  drawWheel($('#ownWheel'),spin);
}
const COLORS=['#6b32d6','#1f7a6c','#a3416b','#2d5fa8','#8a5a1c','#4b7a2b'];
/** Spins once per wheel number. Everyone sees the winner the host picked. */
function drawWheel(el,w){
  const key=w.key+'|'+w.n;
  if(!w.ids.length||el.dataset.wheel===key)return;
  el.dataset.wheel=key;el.hidden=false;clearTimeout(el.timer);
  const NS='http://www.w3.org/2000/svg',svg=(tag,a,text)=>{const n=document.createElementNS(NS,tag);for(const k in a)n.setAttribute(k,a[k]);if(text)n.textContent=text;return n;};
  const step=360/w.ids.length,at=(deg,r)=>{const a=(deg-90)*Math.PI/180;return (100+r*Math.cos(a)).toFixed(2)+' '+(100+r*Math.sin(a)).toFixed(2);};
  const root=svg('svg',{viewBox:'0 0 200 208',role:'img','aria-label':'Wheel of fortune'}),disc=svg('g',{});
  w.ids.forEach((id,i)=>{
    const from=i*step,color=COLORS[(i===w.ids.length-1&&i%COLORS.length===0&&i?i+1:i)%COLORS.length];
    disc.append(w.ids.length===1?svg('circle',{cx:100,cy:100,r:92,fill:color}):
      svg('path',{d:`M100 100L${at(from,92)}A92 92 0 ${step>180?1:0} 1 ${at(from+step,92)}Z`,fill:color,stroke:'#111927','stroke-width':1.5}));
    const name=(playerName(id)||(id<0?'a guest':'#'+id)).slice(0,14);
    disc.append(svg('text',{x:186,y:100,fill:'#fff','font-size':w.ids.length>10?8:11,'font-family':'system-ui','font-weight':600,'text-anchor':'end','dominant-baseline':'middle',transform:`rotate(${from+step/2-90} 100 100)`},name));
  });
  disc.style.transformOrigin='100px 100px';
  root.append(disc,svg('circle',{cx:100,cy:100,r:11,fill:'#e8eefb'}),svg('path',{d:'M90 0H110L100 20Z',fill:'#80e7cf',stroke:'#111927'}));
  const result=make('p','The wheel is turning…');result.setAttribute('role','status');
  el.replaceChildren(root,result);
  const stop=360*6-(w.ids.indexOf(w.winner)+.5)*step,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  disc.style.transform=`rotate(${stop}deg)`;
  if(!still)disc.animate([{transform:'rotate(0deg)'},{transform:`rotate(${stop}deg)`}],{duration:WHEEL_MS-400,easing:'cubic-bezier(.12,.7,.1,1)'});
  el.timer=setTimeout(()=>{
    result.textContent='🎡 '+(w.winner===game.me?'You are':nameOf(w.winner)+' is')+' next!';
    el.timer=setTimeout(()=>{el.hidden=true;},5000);
  },still?0:WHEEL_MS-400);
}

// --- Votes: players choose, the owner confirms
const votePatterns=()=>{
  const fav=patternList.filter(p=>favorites.has(p.name));
  return (fav.length>1?fav:patternList).slice(0,16).map(p=>p.idx);
};
function startVote(){
  if(!sharing)return share('Start sharing first.');
  const options=votePatterns();
  if(options.length<2)return share('Connect your OSSM first.');
  vote={n:++voteCount,options,ends:now()+VOTE_MS,wall:Date.now()+VOTE_MS,closed:false,votes:new Map()};
}
function voteTally(){
  const counts=vote.options.map(()=>0);
  for(const [id,idx] of vote.votes)if(allowed(id))counts[vote.options.indexOf(idx)]++;
  return counts;
}
function voteTick(){
  if(vote&&!vote.closed&&now()>=vote.ends)vote.closed=true;
  const el=$('#voteBox');el.hidden=!vote;
  setText($('#startVote'),!vote?'Start a vote':vote.closed?'Discard vote':'Close vote now');
  if(!vote)return;
  const counts=voteTally(),left=vote.closed?0:Math.ceil((vote.ends-now())/1000);
  setText($('#voteInfo'),vote.closed?'Vote closed. Choose a pattern.':'Voting · '+left+' s left · '+vote.votes.size+' voted');
  const rows=vote.options.map((idx,i)=>({idx,n:counts[i]})).sort((a,b)=>b.n-a.n).filter(r=>r.n||!vote.closed);
  render($('#voteList'),[vote.n,vote.closed,rows],()=>rows.length?rows.map((r,i)=>make('button',(vote.closed?'Use ':'')+(patternList.find(p=>p.idx===r.idx)?.name??r.idx)+' · '+r.n,{
    disabled:!vote.closed,className:vote.closed&&!i?'primary':'',onclick(){choosePattern(r.idx);vote=null;share('Pattern changed.');}})):[make('small','Nobody voted.')]);
}

// --- Reactions
function addReaction(from,r){
  if(!Object.hasOwn(REACTIONS,r))return;
  reacts=[...reacts,{n:++reactCount,from,r}].slice(-4);
  if(from!==game.me&&['heart','thumb'].includes(r))m5Tell('like',from,r);
  showReaction(from,r);
  if(session&&!session.guest&&session.live&&session.dc?.readyState==='open')session.dc.send(JSON.stringify({reaction:{from,r}}));
}
/** From the speed of now, which can be far below the maximum. */
function slower(){if(speedNow()>2)setRange('speed',Math.max(2,Math.floor(speedNow()*.8)));}
/** From a player with access. Slower, Pause and Stop work at once, also outside their turn: they only reduce motion. */
function reaction(id,r){
  if(typeof r!=='string'||!Object.hasOwn(REACTIONS,r))return;
  const braking=['slower','pause','stop'].includes(r),key=id+(braking?r:'');
  if(now()-(lastReact.get(key)??-9999)<600)return;
  lastReact.set(key,now());addReaction(id,r);
  if(override&&r==='stop')halt('Stopped by '+nameOf(id),true);
  if(!armed)return;
  if(r==='slower')slower();
  if(r==='pause')halt('Paused by '+nameOf(id)+'.');
  if(r==='stop')halt('Stopped by '+nameOf(id),true);
}
function showReaction(from,r){
  if(['heart','thumb'].includes(r))return showBigReaction(from,r);
  const [icon,text]=REACTIONS[r],line=make('p',icon+' '+(from===game.me?'You':nameOf(from))+' · '+text),box=$('#toasts');
  box.append(line);while(box.children.length>4)box.firstChild.remove();
  setTimeout(()=>line.remove(),4000);
}
function reactionButtons(el,send,own=false){
  el.replaceChildren(...Object.entries(REACTIONS).filter(([k])=>!own||['heart','thumb'].includes(k)).map(([key,[icon,text]])=>{
    const b=make('button',['heart','thumb'].includes(key)?icon:icon+' '+text,{title:text,onclick:()=>send(key)});
    b.dataset.react=key;b.setAttribute('aria-label',text);return b;
  }));
}
reactionButtons($('#ownReact'),r=>addReaction(game.me,r),true);
reactionButtons($('#hostReact'),r=>{const s=chosenShare();if(s)relay(s,'react',JSON.stringify({r}));});
reactionButtons($('#guestReact'),r=>{if(session?.guest&&session.live&&session.dc?.readyState==='open')session.dc.send(JSON.stringify({react:r}));});

// --- Temporary access, asked for or given
function grant(id,minutes){
  if(!sharing||!eligible(id)||id===game.me||!hasOption($('#grantTime'),String(minutes)))return;
  requests.delete(id);grants.set(id,now()+minutes*60000);
  share(nameOf(id)+' has access for '+minutes+' min.');
}
function decline(id){requests.delete(id);declined.set(id,now());relay({id,key:shareKey},'declined');}
function clearSocial(){
  queue=[];spin=vote=null;reacts=[];grants.clear();requests.clear();declined.clear();
}
function socialTick(){
  const time=now();
  for(const [id,until] of grants)if(until<=time||!eligible(id))grants.delete(id);
  for(const [id,at] of requests)if(time-at>120000||!eligible(id)||!sharing||allowed(id))requests.delete(id);
  for(const map of [nearby,heard])for(const id of map.keys())if(!present(id))map.delete(id);
  const asks=[...requests.keys()];
  $('#asks').hidden=!asks.length;
  render($('#asks'),asks.map(id=>[id,nameOf(id),clubStars.has(id)]),()=>asks.map(id=>{
    const box=document.createElement('div'),row=make('div','',{className:'row'});
    row.append(make('button','Allow for '+$('#grantTime').selectedOptions[0].text,{className:'primary',onclick:()=>grant(id,value('grantTime'))}),
      make('button','Decline',{onclick:()=>decline(id)}));
    box.append(make('p',(clubStars.has(id)?'★ ':'')+nameOf(id)+' asks for control.'),row);return box;
  }));
  const limited=$('#access').value!=='room';
  $('#grantBox').hidden=!sharing||!limited;
  render($('#grantList'),[...grants].map(([id,u])=>[id,nameOf(id),Math.ceil((u-time)/60000)]),()=>[...grants].map(([id,u])=>
    make('button',nameOf(id)+' · '+Math.ceil((u-time)/60000)+' min · Remove',{onclick(){grants.delete(id);share('Access removed.');}})));
  // The host's view of the queue
  const turns=!!value('turns');
  $('#queueBox').hidden=!sharing||!turns;
  const line=(turn?'Now: '+nameOf(turn.id)+' · '+Math.max(0,Math.ceil((turn.ends-time)/1000))+' s\n':'')+
    (queue.length?'Queue: '+queue.map((id,i)=>i+1+'. '+nameOf(id)).join('  '):turn?'Nobody waits.':'The queue is empty.');
  setText($('#queueInfo'),line);
  $('#skipTurn').disabled=!turn;$('#spin').hidden=$('#order').value!=='wheel';$('#spin').disabled=!!spin||!!turn||!queue.length||!armed;
  voteTick();presenceTick(time);nearbyList();
}
$('#grant').onclick=()=>grant(value('grantWho'),value('grantTime'));
$('#grantWho').onpointerdown=$('#grantWho').onfocus=()=>{
  const list=$('#grantWho'),old=list.value;
  list.replaceChildren(new Option('Choose a player',''),...game.people?.filter(c=>c.MemberNumber!==game.me&&!allowed(c.MemberNumber)&&!blocked(c.MemberNumber)).map(c=>new Option(c.Name+' · #'+c.MemberNumber,c.MemberNumber))??[]);
  list.value=old;if(list.selectedIndex<0)list.value='';
};
$('#skipTurn').onclick=()=>{if(turn){seen('Turn skipped.');newTurn(null);}};
$('#spin').onclick=spinWheel;
$('#startVote').onclick=()=>{if(!vote)startVote();else if(vote.closed)vote=null;else vote.closed=true;};
for(const id of ['roomPatterns','roomManual'])$('#'+id).onchange=()=>checkAccess();

// --- Who else has the add-on. Nothing is sent unless this player chose to be visible.
let presenceSent='',presenceAt=0;
remember('presence');
const acceptsRequests=()=>sharing&&!!socket&&$('#requests').checked&&$('#access').value!=='room';
const visibleHere=()=>$('#presence').checked||acceptsRequests();
function presenceTick(time){
  if(!room()||time-presenceAt<1500)return;
  const open=acceptsRequests(),on=visibleHere();
  // Also again when someone enters, so they can see it too
  const people=game.people.map(c=>c.MemberNumber).filter(id=>id!==game.me).sort().join(),key=on?JSON.stringify([scope,open,people]):'';
  if(key===presenceSent)return;
  if(!on||people)sendRoom(JSON.stringify({kind:'presence',key:'0'.repeat(32),body:JSON.stringify({on,open})}));
  presenceSent=key;presenceAt=time;
}
function nearbyList(){
  const list=[...nearby].filter(([id])=>eligible(id)).map(([id,p])=>({id,open:p.open&&!shares.has(id),asked:p.asked&&now()-p.asked<120000,no:p.no}));
  $('#nearby').hidden=!list.length;setText($('#nearby summary'),'Also here with BC OSSM ('+list.length+')');
  render($('#nearbyRows'),list.map(p=>[p,nameOf(p.id)]),()=>list.map(p=>{
    const row=make('div','',{className:'row'});row.append(make('span',nameOf(p.id)));
    if(p.open)row.append(make('button',p.no?'Declined':p.asked?'Asked…':'Ask for control',{disabled:!!p.asked||!!p.no,onclick(){
      const n=nearby.get(p.id);if(!n||!eligible(p.id))return;
      n.asked=now();relay({id:p.id,key:newKey()},'request');
    }}));
    return row;
  }));
}
/** Signals for this module. Returns true when handled. */
function socialSignal(id,kind,key,body){
  if(kind==='presence'){
    const m=JSON.parse(body);
    if(m?.on===true)nearby.set(id,{...nearby.get(id),open:m.open===true});else nearby.delete(id);
    return true;
  }
  if(kind==='request'){
    if(sharing&&$('#requests').checked&&$('#access').value!=='room'&&!allowed(id)&&!requests.has(id)&&requests.size<10&&now()-(declined.get(id)??-1e9)>60000)
      requests.set(id,now());
    return true;
  }
  if(kind==='declined'){
    const n=nearby.get(id);
    if(n?.asked){n.asked=0;n.no=true;setTimeout(()=>{n.no=false;},60000);}
    return true;
  }
  if(!['queue','vote','react'].includes(kind))return false;
  if(!sharing||key!==shareKey||!allowed(id))return true;
  const m=JSON.parse(body);
  if(kind==='queue')queueCommand(id,m);
  if(kind==='react')reaction(id,m?.r);
  if(kind==='vote'&&vote&&!vote.closed&&m?.n===vote.n&&vote.options.includes(m.idx))vote.votes.set(id,m.idx);
  return true;
}
/** What the host tells players about turns, votes and reactions. */
function socialOffer(){
  return {
    turns:value('turns'),order:$('#order').value,queue,
    ...(spin?{wheel:{n:spin.n,ids:spin.ids,winner:spin.winner}}:{}),
    ...(vote?{vote:{n:vote.n,options:vote.options,counts:voteTally(),closed:vote.closed,ends:vote.wall}}:{}),
    reacts,
  };
}
/** The same, read from another player's message: only what has the right shape. */
function readSocial(id,key,o){
  const list=memberList(o.queue),out={turns:Number.isInteger(o.turns)&&o.turns>0?o.turns:0,order:o.order==='wheel'?'wheel':'line',queue:list};
  const w=o.wheel;
  if(w&&Number.isInteger(w.n)){const ids=memberList(w.ids);if(ids.includes(w.winner))out.wheel={n:w.n,ids,winner:w.winner,key};}
  const v=o.vote;
  if(v&&Number.isInteger(v.n)&&Array.isArray(v.options)&&v.options.length<=16&&v.options.every(Number.isInteger)&&Array.isArray(v.counts)&&v.counts.length===v.options.length&&v.counts.every(Number.isInteger))
    out.vote={n:v.n,options:v.options,counts:v.counts,closed:v.closed===true,ends:Number(v.ends)||0};
  const rs=Array.isArray(o.reacts)?o.reacts.slice(-4).filter(r=>r&&Number.isInteger(r.n)&&isMember(r.from)&&Object.hasOwn(REACTIONS,r.r)):[];
  // Reactions from before this player got access are not shown again
  const last=heard.get(id),top=Math.max(last?.key===key?last.n:0,...rs.map(r=>r.n));
  if(last?.key===key)for(const r of rs)if(r.n>last.n)showReaction(r.from,r.r);
  heard.set(id,{key,n:top});
  return out;
}
/** The player's view of the host's queue, wheel and vote. */
function showSocial(s,left){
  const mine=s.turn?.id===game.me,waiting=s.queue.indexOf(game.me);
  $('#hostQueue').hidden=!s.turns;
  if(s.turns){
    const text=(s.turn?'Now: '+(mine?'you':nameOf(s.turn.id))+' · '+left+' s left\n':'')+
      (s.queue.length?'Queue: '+s.queue.map((id,i)=>i+1+'. '+(id===game.me?'you':nameOf(id))).join('  '):'The queue is empty.')+(s.order==='wheel'?'\nThe wheel picks who is next.':'');
    setText($('#hostQueueInfo'),text);
    $('#joinQueue').hidden=mine;setText($('#joinQueue'),waiting>=0?'Leave queue':'Join queue');
    $('#endTurn').hidden=!mine;
    const others=s.queue.filter(id=>id!==game.me);
    $('#passBox').hidden=!mine||!others.length;
    if(!$('#passBox').hidden)render($('#passTo'),others.map(id=>[id,nameOf(id)]),()=>others.map(id=>new Option(nameOf(id),id)));
  }
  if(s.wheel)drawWheel($('#hostWheel'),s.wheel);
  const v=s.vote;$('#hostVote').hidden=!v;
  if(v){
    const seconds=Math.max(0,Math.ceil((v.ends-Date.now())/1000));
    setText($('#hostVoteInfo'),v.closed?'Vote closed. The owner decides.':'Vote for the next pattern · '+seconds+' s');
    render($('#hostVoteList'),[s.key,v.n,v.options,v.counts,v.closed,s.myVote],()=>v.options.map((idx,i)=>{
      const b=make('button',(s.patterns.find(p=>p.idx===idx)?.name??'#'+idx)+' · '+v.counts[i],{disabled:v.closed,onclick(){
        relay(s,'vote',JSON.stringify({n:v.n,idx}));myVotes.set(s.key,{n:v.n,idx});}});
      b.setAttribute('aria-pressed',String(s.myVote===idx));return b;
    }));
  }
}
const myVotes=new Map();
function tellQueue(body){
  const s=chosenShare();
  if(s)relay(s,'queue',JSON.stringify(body));
}
$('#joinQueue').onclick=()=>{
  const s=chosenShare();
  if(s)tellQueue(s.queue.includes(game.me)?{leave:true}:{join:true});
};
$('#endTurn').onclick=()=>{cancelHost();tellQueue({end:true});};
$('#passTurn').onclick=()=>{const id=value('passTo');if(id){cancelHost();tellQueue({pass:id});}};

// --- Several machines at once: one small overlay per other machine in the room
const extras=new Map(),hiddenExtras=new Set();
remember('multi',()=>hiddenExtras.clear(),'bcossm.v5.overlays');
function extraOverlays(){
  const on=overlay.enabled&&$('#multi').checked&&!!room();
  for(const id of hiddenExtras)if(!present(id))hiddenExtras.delete(id);
  const ids=on?[...tracks.keys()].filter(id=>eligible(id)&&trackAt(id)&&!hiddenExtras.has(id)&&(own.connected&&own.at||id!==followed)).slice(0,8):[];
  for(const [id,o] of extras)if(!ids.includes(id)){o.remove();extras.delete(id);}
  for(const id of ids){
    if(extras.has(id))continue;
    let slot=0;while([...extras.values()].some(o=>o.slot===slot))slot++;
    const o=createOverlay(id,slot);o.slot=slot;extras.set(id,o);applyAppearance(o);
    o.follow(()=>{const v=eligible(id)&&trackAt(id);return v?{p:v.p,lo:v.depth-v.stroke,hi:v.depth,label:named(id)+' · live',who:shareWho(shares.get(id)),units:shares.get(id)?.units}:null;});
    o.ontoggle=()=>{hiddenExtras.add(id);};
  }
}

// --- Compact controls under the overlay
remember('compactOn',undefined,'bcossm.v5.compact');
overlay.onmore=()=>{$('#compactOn').checked=!$('#compactOn').checked;$('#compactOn').onchange();tick();};
function compactItems(){
  if(!$('#compactOn').checked)return [];
  const press=id=>()=>$('#'+id).click(),nudge=(id,d)=>()=>setRange(id,value(id)+d),five=u=>speedText(5,u);
  if(override)return [
    {text:'Take back',title:'Stop the machine and take control back from the M5',kind:'main',run:press('takeBack')},
    {text:'STOP',title:'Stop the machine and end sharing',kind:'stop',run:()=>stop()}];
  if(socket)return [
    {text:armed?'⏸ Pause':'▶ Activate',title:armed?'Pause the machine':'Activate: allow the machine to move',kind:'main',run:press('arm')},
    {text:ownPlaying?'Stop motion':'Start pattern',title:ownPlaying?'Stop your own pattern':'Start the chosen pattern',disabled:!armed,run:press(ownPlaying?'ownStop':'ownPlay')},
    ...(ownPlaying?[{text:'−',title:'Lower your speed by '+five(ownUnits),run:nudge('ownSpeed',-5)},{text:'+',title:'Raise your speed by '+five(ownUnits)+', up to the maximum',run:nudge('ownSpeed',5)}]:
      [{text:'−',title:'Slow down: maximum '+five(ownUnits)+' below the speed of now',run:()=>setRange('speed',speedNow()-5)},{text:'+',title:'Raise maximum speed by '+five(ownUnits),run:nudge('speed',5)}]),
    {text:'🎲',title:'Surprise me: random favorite pattern',run:press('surprise')},
    {text:'STOP',title:'Stop the machine and end sharing',kind:'stop',run:()=>stop()}];
  const s=chosenShare();
  if(session?.guest)return !session.control?[]:[
    ...(session.play?[{text:guestPlaying?'Playing':'Start pattern',title:'Start the chosen pattern',kind:'main',disabled:!session.active,run:press('guestPlay')}]:[]),
    {text:'Stop motion',title:'Stop your commands',kind:'stop',run:press('pause')},
    {text:'−',title:'Lower your speed by '+five(session.units),run:nudge('power',-5)},{text:'+',title:'Raise your speed by '+five(session.units),run:nudge('power',5)}];
  if(!s)return [];
  const off=!s.active||s.turns&&s.turn?.id!==game.me;
  return [
    ...(s.play?[{text:hostPlaying?'Playing':'Start pattern',title:'Start the chosen pattern on their machine',kind:'main',disabled:off,run:press('hostPlay')}]:[]),
    {text:'Stop motion',title:'Stop your commands',kind:'stop',run:press('hostStop')},
    {text:'−',title:'Lower your speed by '+five(s.units),run:nudge('hostPower',-5)},{text:'+',title:'Raise your speed by '+five(s.units),run:nudge('hostPower',5)}];
}

/** A short link for one player in the room. Only they get it, so opening it is enough to be let in. */
async function guestLink(s){
  const token=newToken(),parts=await linkParts(token);
  if(!validSession(s))return;
  s.until=now()+300000;s.line=linkLine(parts,m=>void guestCall(s,m));
  sendInvite(s,s.page+'#'+token);
}
async function guestCall(s,m){
  if(!validSession(s)||s.busy||s.pc)return;
  s.busy=true;
  const g={};
  await answerCall(()=>s.line?.socket(),m,g,{
    fail(){s.busy=false;},
    open(){
      s.busy=false;
      if(!validSession(s))return g.pc.close();
      Object.assign(s,{pc:g.pc,dc:g.dc,video:g.video});
      s.line.close();$('#exchange').hidden=true;$('#ticket').value='';
      void goLive(s);
    },
    receive(_,raw){receive(s,raw);},
    drop(){if(session===s){s.remoteEnd=true;endSession('Guest disconnected.',true);}},
  });
}
function guestOffer(s,sdp){
  s.sent=readSdp(sdp);
  const token='2.'+shortSdp(sdp),invite=s.page?s.page+'#'+token:token;
  s.until=now()+300000;$('#replyBox').hidden=false;
  sendInvite(s,invite);
}
/** Whispers the invitation and shows it for copying. */
function sendInvite(s,invite){
  $('#ticket').value=invite;$('#exchange').hidden=false;
  const limit=typeof ServerChatMessageMaxLength==='number'?ServerChatMessageMaxLength:2000;
  const target=ChatRoomCharacter.find(c=>c.MemberNumber===s.id);
  if(!target||ChatRoomOwnerPresenceRule('BlockWhisper',target)){revoke();return share('Whispers are blocked.');}
  // The brackets keep it readable when someone is gagged or deaf
  const text='(BC OSSM · 18+ · private link: '+invite+' )',msg=text.length<=limit?text:'(BC OSSM · I’ll send the link privately. )';
  const sent=ChatRoomSendWhisper(s.id,msg)===true&&msg===text;
  share((sent?'Link sent by whisper.':'Copy the link and share it privately.')+' Valid for 5 min.');
}
const GUEST_REPLY=/BCA2\.([\w-]+\.[\w-]+\.[\w-]+)/;
async function guestAnswer(s,text){
  if(!validSession(s)||!s.external||s.pc?.signalingState!=='have-local-offer'||s.busy)return;
  s.busy=true;
  try{
    const sdp=longSdp(text.match(GUEST_REPLY)[1],s.sent);
    await s.pc.setRemoteDescription({type:'answer',sdp});
    $('#exchange').hidden=true;$('#ticket').value=$('#reply').value='';
    share('Wait for the code from #'+s.id+'.');
  }catch{share('Check the reply: it must be complete.');}
  finally{s.busy=false;}
}
/** The six digits an invited guest whispers. They are only filled in: the host still allows access. */
function guestCode(s,text){
  if(!validSession(s)||s.guest||s.live||s.pending)return;
  const found=text.match(/(?<!\d)\d{3}[ -]?\d{3}(?!\d)/);
  if(found)s.whispered=found[0].replace(/\D/g,'');
  showGuestCode(s);
}
function showGuestCode(s){
  if(!s.whispered||!s.code)return;
  $('#code').value=s.whispered;s.whispered='';
  share('Code from #'+s.id+' filled in. Allow access?');
}
$('#copyTicket').onclick=async()=>{
  $('#ticket').select();
  try{await navigator.clipboard.writeText($('#ticket').value);share('Link copied.');}
  catch{share('Press Ctrl+C or ⌘C.');}
};
$('#submitReply').onclick=()=>{
  const text=$('#reply').value;$('#reply').value='';
  if(session?.external)guestAnswer(session,text);
};
$('#route').onchange=()=>$('#webAddress').hidden=!['external','code'].includes($('#route').value);
function resetMini(){
  $('#watch').classList.remove('mini');$('#pip').before($('#watch'));
  $('#pip').hidden=true;
  if(document.pictureInPictureElement===$('#watch'))document.exitPictureInPicture().catch(()=>{});
}
$('#pip').onclick=async()=>{
  const video=$('#watch');
  if(video.classList.contains('mini')){video.classList.remove('mini');$('#pip').before(video);return;}
  try{
    if(document.pictureInPictureElement===video)return await document.exitPictureInPicture();
    if(video.requestPictureInPicture)await video.requestPictureInPicture();
    else if(video.webkitSupportsPresentationMode?.('picture-in-picture'))video.webkitSetPresentationMode('picture-in-picture');
    else throw Error();
  }catch{ui.append(video);video.classList.add('mini');}
};
function guestSend(msg){
  const s=session;
  if(s?.guest&&s.control&&s.dc?.readyState==='open'&&
     (msg.stop||msg.release||s.active&&validSession(s)))s.dc.send(JSON.stringify(msg));
}
let held;
function releaseHold(){
  if(!held)return;
  clearInterval(held);held=null;guestSend({release:true});
}
$('#hold').onpointerdown=e=>{
  if(held||!session?.active||!e.isPrimary||e.button!==0)return;
  cancelGuest();
  e.currentTarget.setPointerCapture(e.pointerId);
  const step=()=>guestSend({hold:value('power'),stamp:session?.stamp});
  step();held=setInterval(step,160);
};
for(const name of ['pointerup','pointercancel','lostpointercapture'])$('#hold').addEventListener(name,releaseHold);
window.addEventListener('blur',releaseHold);

// Links for people outside the game. Whoever opens one controls the machine from a browser, within the limits of the owner.
// A guest page calls through a PeerJS server, which only passes on the offer and the answer. Room links and the demo use the same calls.
const validOffer=m=>m.payload?.sdp?.type==='offer'&&typeof m.payload.sdp.sdp==='string'&&m.payload.sdp.sdp.length<=20000&&typeof m.src==='string';
/** Answers a guest page. g gets pc, dc and video. Either open(g) or fail() is called once; drop(g) when an open connection is lost. */
async function answerCall(line,m,g,{open,drop,receive,fail}){
  const p=m.payload,pc=g.pc=new RTCPeerConnection(ICE);let settled=false;
  const failed=()=>{if(settled)return;settled=true;clearTimeout(timer);pc.close();fail();},timer=setTimeout(failed,25000);
  const lost=()=>settled?drop(g):failed();
  pc.onconnectionstatechange=()=>{
    clearTimeout(g.lost);
    if(pc.connectionState==='failed')lost();
    if(pc.connectionState==='disconnected')g.lost=setTimeout(lost,10000);
  };
  pc.ondatachannel=e=>{
    if(g.dc)return e.channel.close();
    g.dc=e.channel;
    const opened=()=>{if(settled)return pc.close();settled=true;clearTimeout(timer);open(g);};
    g.dc.onclose=lost;
    g.dc.onmessage=e=>receive(g,e.data);
    if(g.dc.readyState==='open')opened();else g.dc.onopen=opened;
  };
  try{
    await pc.setRemoteDescription({type:'offer',sdp:p.sdp.sdp});
    const video=pc.getTransceivers().find(t=>t.receiver.track.kind==='video');
    if(video){video.direction='sendonly';g.video=video.sender;}
    const sdp=await localSdp(pc,'answer');
    if(line()?.readyState!==1)throw Error();
    line().send(JSON.stringify({type:'ANSWER',dst:m.src,payload:{sdp:{type:'answer',sdp},type:'data',connectionId:p.connectionId}}));
  }catch{failed();}
}
const guestOpen=g=>g?.dc?.readyState==='open';

/** Keeps one link reachable: each has its own line to the server, under the number made from its token. */
function linkLine(parts,called,server=PEER_SERVER){
  const secret=newKey();let ws=null,retry=-Infinity,fails=0,beat=0,closed=false;
  const line={
    socket:()=>ws,
    tick(time){
      if(closed)return;
      if(!ws&&time>=retry){
        retry=time+Math.min(30000,5000*++fails);
        try{
          const own=ws=peerServer(server,parts.id,secret,m=>{
            if(ws!==own)return;
            if(m.type==='OPEN')fails=0;
            if(m.type==='OFFER'&&m.payload?.metadata?.ticket===parts.ticket&&validOffer(m))called(m);
          });
          own.onclose=()=>{if(ws===own)ws=null;};
        }catch{ws=null;}
      }
      if(time-beat>5000){beat=time;ws?.beat();}
    },
    close(){closed=true;const own=ws;ws=null;own?.close();},
  };
  line.tick(now());
  return line;
}

const MAX_LINKS=5;
let outsideCount=0,outsideStream=null,outsideOpening=null,outsideCameraRetry=0;
const ownLinks=()=>[...outside.values()].filter(l=>!l.member);
const outsideRights=()=>({patterns:$('#linkPatterns').checked,manual:$('#linkManual').checked});
const outsideGuests=()=>[...outside.values()].map(l=>l.guest).filter(guestOpen);
for(const id of ['linkPatterns','linkManual'])remember(id,()=>{
  const rights=outsideRights();
  // A withdrawn right also ends the motion it started
  for(const l of outside.values()){
    if(!rights.patterns&&remotePulses.has(l.id)||!rights.manual&&manualOwner===l.id)remoteStop(l.id);
    if(l.guest){l.guest.refresh=0;outsideReady(l.guest);}
  }
});
/** A new link, or an ended one that works again. member: the player in the room it was made for. */
async function outsideOpen(l){
  outside.set(l.id,l);
  l.parts??=await linkParts(l.token);
  if(outside.get(l.id)!==l)return false;
  l.line=linkLine(l.parts,m=>void outsideCall(l,m));
  return true;
}
async function outsideNew(name,until,member=null){
  // Negative numbers never belong to a player
  const token=newToken(),l={id:-++outsideCount,token,url:GUEST_PAGE+'#'+token,name:name||'Guest '+outsideCount,until,member,guest:null,busy:false,line:null};
  return await outsideOpen(l)?l:null;
}
$('#makeLink').onclick=async()=>{
  if(ownLinks().length>=MAX_LINKS)return outsideTell('At most '+MAX_LINKS+' links. Revoke one first.');
  const minutes=value('linkTime'),name=$('#linkName').value.trim().slice(0,30);
  $('#linkName').value='';
  const l=await outsideNew(name,minutes?now()+minutes*60000:Infinity);
  if(l){outsideList();await outsideCopy(l);}
};
function outsideTell(text){setText($('#linkInfo'),text);}
async function outsideCopy(l){
  $('#linkUrl').hidden=false;$('#linkUrl').value=l.url;$('#linkUrl').select();
  try{await navigator.clipboard.writeText(l.url);outsideTell('Link for '+l.name+' copied.');}
  catch{outsideTell('Link for '+l.name+': press Ctrl+C or ⌘C.');}
}
async function outsideCall(l,m){
  // One person at a time; the same link works again after a reload of the page
  if(outside.get(l.id)!==l||l.busy||guestOpen(l.guest)&&l.guest.pc.connectionState==='connected'||l.member&&!roomLinkFree(l))return;
  l.busy=true;
  const g={id:l.id,next:0,refresh:0,external:true,get rights(){return outsideRights();}};
  await answerCall(()=>l.line?.socket(),m,g,{
    fail(){l.busy=false;},
    drop:outsideDrop,receive:outsideReceive,
    open(){
      l.busy=false;
      if(outside.get(l.id)!==l)return g.pc.close();
      const old=l.guest;l.guest=g;
      if(old){old.dc?.close();old.pc.close();}
      seen(l.name+' connected with a link');showJoined(l.id);m5Tell('joined',l.id);outsideReady(g);
      if(outsideStream)g.video?.replaceTrack(outsideStream.getVideoTracks()[0]).catch(()=>{});
    },
  });
}
function outsideDrop(g){
  const l=outside.get(g.id);
  clearTimeout(g.lost);
  if(l?.guest===g){l.guest=null;remoteStop(g.id,true);seen(l.name+' left');}
  g.dc?.close();g.pc.close();
}
function outsideRevoke(id){
  const l=outside.get(id);
  if(!l)return;
  remoteStop(id);
  outside.delete(id);
  const g=l.guest;
  if(g){clearTimeout(g.lost);g.dc?.close();g.pc.close();}
  if($('#linkUrl').value===l.url){$('#linkUrl').value='';$('#linkUrl').hidden=true;outsideTell('');}
  l.line?.close();l.line=l.guest=null;l.busy=false;
  if(!outside.size)outsideCameraClose();
}
function outsideStop(){for(const id of [...outside.keys()])outsideRevoke(id);}
$('#revokeLinks').onclick=()=>{roomLinksEnd();outsideStop();outsideTell('All links revoked.');outsideList();};
function outsideReady(g){
  if(!guestOpen(g))return;
  const rights=outsideRights();
  g.dc.send(JSON.stringify({ready:true,chat:$('#directChat').checked,control:rights.patterns||rights.manual,camera:!!outsideStream}));
}
function outsideReceive(g,raw){
  if(outside.get(g.id)?.guest!==g||typeof raw!=='string'||raw.length>2000)return;
  let m;try{m=JSON.parse(raw);}catch{return;}
  if(!m)return;
  if(typeof m.react==='string')return reaction(g.id,m.react);
  if(typeof m.text==='string'){
    if(now()-(g.wrote??-9999)<300)return;
    g.wrote=now();return privateMessage(g.id,m.text,'directChat','Message · '+named(g.id));
  }
  guestCommand(g,m);
}
async function outsideCameraOpen(){
  const request=outsideOpening=openVideo();
  try{
    const stream=await request;
    if(outsideOpening!==request||!$('#linkCamera').checked||!outsideGuests().length)return stopTracks(stream);
    outsideStream=stream;const track=stream.getVideoTracks()[0];
    track.addEventListener('ended',()=>{if(outsideStream===stream){outsideCameraClose();outsideCameraRetry=now()+5000;}});
    for(const g of outsideGuests()){g.video?.replaceTrack(track).catch(()=>{});outsideReady(g);}
  }catch{if(outsideOpening===request){outsideCameraRetry=now()+15000;outsideTell('Camera unavailable.');}}
  finally{if(outsideOpening===request)outsideOpening=null;}
}
function outsideCameraClose(){
  outsideOpening=null;outsideCameraRetry=0;
  if(!outsideStream)return;
  stopTracks(outsideStream);outsideStream=null;
  for(const g of outsideGuests()){g.video?.replaceTrack(null).catch(()=>{});outsideReady(g);}
}
// Never remembered: the camera only goes on after a choice in this session
$('#linkCamera').onchange=()=>{if(!$('#linkCamera').checked)outsideCameraClose();};
/** Leaving the room keeps the links, but not the camera. */
function outsideLeaveRoom(){$('#linkCamera').checked=false;outsideCameraClose();}
function outsideList(){
  const time=now(),rows=[...outside.values()].filter(l=>!l.member||guestOpen(l.guest)).map(l=>[l.id,l.name,guestOpen(l.guest)?l.guest.pc.connectionState==='disconnected'?'connection lost?':'connected':'not connected',l.until===Infinity?'until revoked':Math.max(1,Math.ceil((l.until-time)/60000))+' min left']);
  render($('#linkList'),rows,()=>rows.map(([id,name,where,left])=>{
    const box=document.createElement('div'),row=make('div','',{className:'row'});
    row.append(make('button','Copy link',{onclick(){const l=outside.get(id);if(l)void outsideCopy(l);}}),make('button','Revoke',{onclick(){const l=outside.get(id);if(l?.member)roomLinkBlock(l.member);outsideRevoke(id);outsideList();}}));
    box.append(make('p',(where==='connected'?'🟢 ':'⚪ ')+name+' · '+where+' · '+left),row);return box;
  }));
  $('#revokeLinks').hidden=!outside.size&&!roomLinks;
}
function outsideTick(time){
  outbox.links??=[];
  const track=takeTrack('links');
  if(outside.size){
    for(const l of [...outside.values()])if(l.until<=time)outsideRevoke(l.id);
    for(const l of outside.values())l.line?.tick(time);
    linkTurns(time);
    const guests=outsideGuests(),camera=$('#linkCamera').checked&&guests.length&&socket;
    if(camera&&!outsideStream&&!outsideOpening&&time>=outsideCameraRetry)void outsideCameraOpen();
    if(!camera&&outsideStream)outsideCameraClose();
    for(const g of guests){
      if(track)g.dc.send(JSON.stringify({track}));
      if(time<g.refresh)continue;
      g.refresh=time+350;
      g.dc.send(JSON.stringify({...guestState(g),...linkWait(g.id,time)}));
      if(g.told!==patternList){g.told=patternList;g.dc.send(JSON.stringify({patterns:patternList}));}
    }
  }
  if(!$('section').hidden)outsideList();
}

// Links for everyone who enters: each player gets one personal link by whisper. Off by default and never remembered.
const ROOM_LINKS=20,ROOM_GUESTS=8,ROOM_LINK_AWAY=300000,ROOM_LINK_PACE=1500,LINK_TURN=60000;
/** While on: {room, here, queue, sent: member → {link,away,revoked}, at}. */
let roomLinks=null;
const roomLinkCount=()=>[...outside.values()].filter(l=>l.member).length;
const roomLinkGuests=()=>[...outside.values()].filter(l=>l.member&&guestOpen(l.guest)).length;
const roomLinkFree=l=>!!roomLinks&&!blocked(l.member)&&(guestOpen(l.guest)||roomLinkGuests()<ROOM_GUESTS);
$('#roomLinks').onchange=()=>{
  if(!$('#roomLinks').checked)return roomLinksEnd();
  if(!socket||!room()){$('#roomLinks').checked=false;return outsideTell('Connect and enter a room first.');}
  // Players who are already here get one only with the button
  roomLinks={room:room(),here:new Set(game.people.map(c=>c.MemberNumber)),queue:[],sent:new Map(),at:0,busy:false,skipped:0};
  outsideTell('');roomLinksShow();
};
$('#roomLinksNow').onclick=()=>{if(roomLinks)for(const c of game.people)roomLinkWant(c.MemberNumber);roomLinksShow();};
function roomLinksEnd(){
  $('#roomLinks').checked=false;
  if(!roomLinks)return;
  roomLinks=null;linkTurn=null;
  for(const l of [...outside.values()])if(l.member)outsideRevoke(l.id);
  roomLinksShow();
}
function roomLinkWant(id){
  if(id!==game.me&&!blocked(id)&&!roomLinks.sent.has(id)&&!roomLinks.queue.includes(id))roomLinks.queue.push(id);
}
/** Revoked by the owner: this player gets no other link and the old one stays closed. */
function roomLinkBlock(id){const r=roomLinks?.sent.get(id);if(r)r.revoked=true;}
/** The game does not deliver a whisper across a map room. */
const inEarshot=target=>typeof ChatRoomMapViewIsActive!=='function'||!ChatRoomMapViewIsActive()||ChatRoomMapViewCharacterOnWhisperRange(target)||ChatRoomMapViewHasSuperPowers();
async function roomLinkSend(){
  const r=roomLinks,id=r.queue.find(id=>member(id)&&inEarshot(member(id)));
  if(id===undefined||roomLinkCount()>=ROOM_LINKS)return;
  r.queue=r.queue.filter(q=>q!==id);
  // Asked once per player: the game reports the rule in the chat every time
  if(ChatRoomOwnerPresenceRule('BlockWhisper',member(id))){r.skipped++;r.sent.set(id,{revoked:true});return;}
  r.busy=true;
  try{
    const link=await outsideNew(playerName(id),Infinity,id);
    if(!link)return;
    if(roomLinks!==r||room()!==r.room||!eligible(id))return outsideRevoke(link.id);
    r.sent.set(id,{link,away:0,revoked:false});r.at=now()+ROOM_LINK_PACE;
    // Sent directly: the game's own function changes the text while you are gagged. The brackets keep it readable when someone is gagged or deaf.
    ServerSend('ChatRoomChat',{Content:'(Control my OSSM machine with this private link. 18+, shows us each other’s IP address: '+link.url+' )',Type:'Whisper',Target:id,Dictionary:[{SourceCharacter:game.me}]});
  }finally{r.busy=false;}
}
function roomLinksTick(time,apart){
  if(!roomLinks)return;
  if(!apart){
    if(room()!==roomLinks.room)return roomLinksEnd();
    const people=new Set(game.people.map(c=>c.MemberNumber)),{here,sent}=roomLinks;
    for(const id of people)if(!here.has(id)){here.add(id);roomLinkWant(id);}
    for(const id of here)if(!people.has(id))here.delete(id);
    roomLinks.queue=roomLinks.queue.filter(id=>people.has(id)&&!blocked(id));
    for(const [id,r] of sent){
      if(r.revoked)continue;
      if(blocked(id)){r.revoked=true;outsideRevoke(r.link.id);continue;}
      if(!people.has(id)){
        r.away||=time;
        if(time-r.away>ROOM_LINK_AWAY)outsideRevoke(r.link.id);
      }else if(r.away){
        // Back again: the same link works, without another whisper
        const open=outside.has(r.link.id);
        if(open||roomLinkCount()<ROOM_LINKS)r.away=0;
        if(!open&&!r.away)void outsideOpen(r.link);
      }
    }
    if(socket&&!roomLinks.busy&&roomLinks.queue.length&&time>=roomLinks.at)void roomLinkSend();
  }
  if(!$('section').hidden)roomLinksShow();
}
function roomLinksShow(){
  $('#roomLinksBox').hidden=!roomLinks;
  if(!roomLinks)return;
  const sent=[...roomLinks.sent.values()].filter(r=>r.link).length;
  setText($('#roomLinksInfo'),['Sent '+sent,roomLinkGuests()+' connected',roomLinks.queue.length&&roomLinks.queue.length+' waiting',roomLinks.skipped&&roomLinks.skipped+' cannot get whispers'].filter(Boolean).join(' · '));
}

// --- Turns between people with a link. With turns on for the room they join that queue; otherwise they take turns among themselves.
let linkTurn=null,linkTurnAt=0;
/** Only while links went out to the room: links the owner made for someone keep working as they did. */
const linkQueue=()=>!!roomLinks&&sharing&&!!value('turns');
const mayMove=id=>!roomLinks||(linkQueue()?turn?.id===id:linkTurn?.id===id);
function linkTurns(time){
  if(!roomLinks){linkTurn=null;return;}
  const ids=[...outside.values()].filter(l=>guestOpen(l.guest)).map(l=>l.id).sort((a,b)=>b-a);
  if(linkQueue()){
    linkTurn=null;
    for(const id of ids)if(!queue.includes(id)&&turn?.id!==id&&queue.length<QUEUE_MAX)queue.push(id);
  }else{
    // The clock stands still while nobody may move
    if(linkTurn&&!armed)linkTurn.ends+=time-linkTurnAt;
    const at=linkTurn?ids.indexOf(linkTurn.id):-1,length=value('turns')*1000||LINK_TURN;
    if(!ids.length)linkTurn=null;
    else if(at<0||time>=linkTurn.ends){
      // In the order of their numbers, starting after the last one
      const next=ids.find(id=>linkTurn&&id<linkTurn.id)??ids[0];
      if(next!==linkTurn?.id)for(const g of outsideGuests())g.refresh=0;
      linkTurn={id:next,ends:time+length};
    }else if(ids.length===1)linkTurn.ends=time+length;
  }
  linkTurnAt=time;
  for(const id of ids)if(!mayMove(id))remoteStop(id,true);
}
/** What a guest page tells someone who has to wait. */
function linkWait(id,time){
  if(override)return {wait:'The owner controls the machine with a remote.'};
  if(!armed)return {wait:'The owner has paused the machine.'};
  const holder=linkQueue()?turn:linkTurn,left=holder?Math.max(0,Math.ceil((holder.ends-time)/1000)):0;
  if(!mayMove(id))return {active:false,wait:holder?'Someone else’s turn · '+left+' s left':'Wait for your turn.'};
  return {wait:roomLinks&&(linkQueue()?queue.length:outsideGuests().length>1)?'Your turn · '+left+' s left':''};
}

// The add-on for BC OSSM on an M5 remote, see m5-addon/README.md. The OSSM passes these messages on.
// BC owns the limits. A paired M5 can edit them, or take over as a whole, unless the player turned that off. No message can activate or start motion.
const M5_BYTES=200,M5_REPEAT=4000;
let m5Events=[],m5StateAt=-Infinity,m5Asked=new Map();
const m5Name=(id,length)=>id===game.me?'You':[...named(id)].slice(0,length).join('');
/** make(length) builds the message with names of at most that many characters. */
function m5Send(make){
  for(let length=24;length>=0;length-=4){
    const data=make(length);
    if(new TextEncoder().encode(JSON.stringify(data)).length<=M5_BYTES)return transmit({type:'relay',data});
  }
}
/** Something that happened. Likes are not worth waiting for. */
function m5Tell(t,id,kind){
  if(t==='like'&&socket){
    if(kind==='heart')m5Hearts=Math.min(9999,m5Hearts+1);
    else m5Likes=Math.min(9999,m5Likes+1);
  }
  if(!socket||m5Events.length>=(t==='like'?3:8))return;
  m5Events.push(length=>({t,name:m5Name(id,length),kind}));
}
const m5Sharing=()=>sharing||!!roomLinks||!!session&&!session.guest||outside.size>0;
// After a STOP it takes a moment before this side may operate again: the M5 can still set limits meanwhile
const M5_SETTLE=4000;
let m5DriveAt=-Infinity;
let m5Session,m5Revision,m5Key,m5Likes,m5Hearts,m5LiveAt,m5Acks=[],m5Override=null;
function m5Reset(){
  m5Session=crypto.getRandomValues(new Uint32Array(1))[0].toString(36);
  m5Revision=0;m5Key='';m5Likes=m5Hearts=0;m5LiveAt=m5StateAt=-Infinity;
  m5Events=[];m5Asked.clear();m5Acks=[];m5Override=null;m5DriveAt=-Infinity;
}
m5Reset();
function m5Limits(){
  const d=value('depth'),l=value('length'),s=value('speed');
  // Only what the M5 shows: Activate or STOP must not refuse a turn that is on its way
  const key=[d,l,s,$('#remoteLimits').checked].join();
  if(key!==m5Key){m5Key=key;m5Revision++;}
  return {d,l,s};
}
function m5Live(time){
  m5LiveAt=time;
  if(drive)m5DriveAt=time;
  const fresh=live&&time-live.at<600;
  const limits=m5Limits();
  m5Send(()=>({t:'live',sid:m5Session,v:m5Revision,...limits,
    edit:$('#remoteLimits').checked&&!!room()&&time-m5DriveAt<M5_SETTLE,
    ...(fresh&&{p:Math.round((live.measured??live.position)*100),m:live.measured!==null}),
    ...(report&&{r:report.moving?report.speed:0}),
    h:m5Hearts,k:m5Likes,u:$('#privateM5').checked?privateCount:0}));
}
const m5Known=m=>typeof m.id==='string'&&/^[a-z0-9-]{1,24}$/.test(m.id)&&m.sid===m5Session;
function m5Reply(id,why){if(m5Acks.length<8)m5Acks.push({t:'ack',id,sid:m5Session,v:m5Revision,why});}
/** The M5 takes over, or gives it back. A repeated message is only answered again: it must not undo a later choice here. */
function m5Takes(m){
  if(!m5Known(m)||typeof m.on!=='boolean')return;
  if(m5Override?.id!==m.id){
    m5Override={id:m.id,why:setOverride(m.on)?'ok':'locked'};
    m5StateAt=-Infinity;
  }
  m5Limits();m5Reply(m.id,m5Override.why);
}
/** Taking over ends everything that moves here and moves nothing itself. Giving back stops the machine first and leaves it inactive. */
function setOverride(on){
  if(on===override)return true;
  if(on){
    if(!$('#remoteLimits').checked||!socket||!canShare||retryUntil||/^(Connecting|Calibrating)/.test(machineState))return false;
    halt('M5 took control');
    if(transmit({type:'yield',on:true})!==true)return false;
    override=true;spin=null;linkTurn=null;
    if(turn)newTurn(null);
  }else{
    override=false;halt('Stopped. Select Activate to go on.');
    if(transmit({type:'yield',on:false})!==true)transmit({type:'stop'});
  }
  drive=canHome=false;m5StateAt=-Infinity;
  if(session?.activeControl)session.refresh=0;
  for(const g of outsideGuests())g.refresh=0;
  return true;
}
$('#takeBack').onclick=()=>{setOverride(false);tick();};
function showOverride(){
  $('#m5Banner').hidden=!override;
  if(override)setText($('#m5Doing'),motionText(report,ownUnits));
}
function m5Edit(m){
  if(!m5Known(m))return;
  const old=m5Limits();
  const reply=why=>{
    m5Reply(m.id,why);m5LiveAt=-Infinity;
  };
  if(m.v!==m5Revision)return reply('changed');
  if(!$('#remoteLimits').checked||!room()||!report||!socket)return reply('locked');
  if(!drive&&now()-m5DriveAt>=M5_SETTLE)return reply('locked');
  const {s,d,l}=m;
  if(![s,d,l].every(n=>Number.isInteger(n)&&n>=1&&n<=100)||l>d)return reply('invalid');
  if((s>old.s||d>old.d||d-l<old.d-old.l)&&m.confirm!==true)return reply('confirm');
  if(armed&&s<2&&live?.manual)return reply('pause');
  // The same as moving the sliders here: while active the machine follows without stopping, and nothing starts
  $('#depth').value=d;$('#length').value=l;showValue('depth');showValue('length');
  setRange('speed',s);showOwn();m5Limits();
  seen('Limits set by M5.');reply('ok');
}
/** A pattern chosen on the M5: the same as choosing it here. It starts nothing. */
function m5Pattern(m){
  if(!m5Known(m))return;
  if(!$('#remoteLimits').checked||!room()||!socket||override||!drive&&now()-m5DriveAt>=M5_SETTLE)return m5Reply(m.id,'locked');
  const p=patternList.find(p=>p.name===m.name);
  if(!p)return m5Reply(m.id,'invalid');
  if(p.idx!==chosenPattern()){choosePattern(p.idx);seen('Pattern set by M5: '+p.name);}
  m5Reply(m.id,'ok');
}
function m5State(time){
  m5StateAt=time;
  const by=controller()??turn?.id??null,next=$('#order').value==='line'?queue[0]:undefined;
  m5Send(length=>({t:'state',club:2,on:!!armed,...(override&&{ov:true}),share:m5Sharing(),...(by!==null&&{by:m5Name(by,length)}),
    ...(turn&&{turn:true,left:Math.max(0,Math.ceil((turn.ends-time)/1000))}),...(next!==undefined&&{next:m5Name(next,length)}),
    queue:queue.length,want:Math.round(requested),max:value('speed')}));
}
/** One message at a time, so the OSSM can send each of them on by radio. */
function m5Tick(time){
  if(!socket){m5Events=[];m5Asked.clear();m5StateAt=-Infinity;return;}
  for(const id of m5Asked.keys())if(!requests.has(id)){m5Asked.delete(id);m5Events.push(()=>({t:'ask_end',id}));}
  // Repeated: one that was lost comes again, and the remote knows it by its number
  for(const id of requests.keys())if(time-(m5Asked.get(id)??-Infinity)>=M5_REPEAT){
    m5Asked.set(id,time);m5Events.push(length=>({t:'ask',id,name:m5Name(id,length)}));
  }
  if(m5Acks.length){const ack=m5Acks.shift();m5Send(()=>ack);}
  else if(time-m5StateAt>=1000)m5State(time);
  else if(time-m5LiveAt>=750)m5Live(time);
  else if(m5Events.length)m5Send(m5Events.shift());
  else if(time-m5LiveAt>=250)m5Live(time);
}
function m5Receive(m){
  if(!m||typeof m!=='object')return;
  if(m.t==='limits')return m5Edit(m);
  if(m.t==='override')return m5Takes(m);
  if(m.t==='pattern')return m5Pattern(m);
  if(m.t==='hello'){m5LiveAt=-Infinity;m5StateAt=-Infinity;for(const id of m5Asked.keys())m5Asked.set(id,-Infinity);}
  if(m.t==='slower'&&armed){slower();seen('Slower, by M5.');}
  if(m.t==='skip'&&turn){newTurn(null);seen('Turn skipped by M5.');}
  if(m.t==='unshare'&&m5Sharing()){endSharing();if(session&&!session.guest)revoke();outsideStop();share('Sharing stopped by M5.');}
  // Only while the player still asks
  if(!requests.has(m.id))return;
  if(m.t==='allow')grant(m.id,value('grantTime'));
  if(m.t==='deny')decline(m.id);
}

// Pictures over the game, and picture and sound back from players with the add-on. Everything is off until someone turns on their own device.
let micStream=null,micOpening=null;
const openAudio=()=>navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true},video:false});
/** Keeps incoming tracks by kind on a connection c. */
function takeTracks(c){c.in={};c.pc.ontrack=e=>{c.in[e.track.kind]=e.track;};}
/** The answering side: the same lines can carry its own picture and sound later. */
function prepareBack(c){
  c.tx={};
  for(const t of c.pc.getTransceivers()){t.direction='sendrecv';c.tx[t.receiver.track.kind]=t.sender;}
}
const backAllowed=c=>c===session?!c.external&&$('#back').checked:$('#roomBack').checked;
/** What a host tells about sound; added to what is told about the camera and chat. */
const mediaOffer=c=>({mic:!!c.micTrack,back:backAllowed(c)});
/** What a host tells, received by the player on the other side. */
function readMedia(c,m){
  c.mic=m.mic===true;c.back=m.back===true;
  if(!c.back)closeOut(c);
}
/** What a player says about their own picture and sound. */
function readBack(c,m){if(m&&typeof m==='object')c.remote={camera:m.camera===true,mic:m.mic===true};}
function tellBack(c){if(guestOpen(c))c.dc.send(JSON.stringify({media:{camera:!!c.out?.camera,mic:!!c.out?.mic}}));}
function closeOut(c,kinds=['camera','mic']){
  let changed=false;
  for(const kind of kinds)if(c.out?.[kind]){
    stopTracks(c.out[kind]);c.out[kind]=null;changed=true;
    c.tx?.[kind==='camera'?'video':'audio']?.replaceTrack(null).catch(()=>{});
  }
  if(changed)tellBack(c);
}
async function toggleOut(c,kind,info){
  c.out??={};
  if(c.out[kind])return closeOut(c,[kind]);
  if(c.opening)return;
  c.opening=true;info.textContent='';
  try{
    const stream=await(kind==='camera'?openVideo():openAudio()),track=stream.getTracks()[0];
    if(session!==c&&watching!==c||!c.back||!guestOpen(c))return stopTracks(stream);
    c.out[kind]=stream;
    track.addEventListener('ended',()=>{if(c.out[kind]===stream)closeOut(c,[kind]);});
    await c.tx[kind==='camera'?'video':'audio'].replaceTrack(track);tellBack(c);
  }catch{closeOut(c,[kind]);info.textContent=(kind==='camera'?'Camera':'Microphone')+' unavailable.';}
  finally{c.opening=false;}
}

// --- Buttons for the player who watches
const soundOn=new Set(),sounds=new Map(),hiddenCams=new Set();
const flipSound=key=>{if(!soundOn.delete(key))soundOn.add(key);mediaTick();};
const mediaRows=[['roomMedia','room',()=>watching],['guestMedia','guest',()=>session?.guest?session:null]].map(([id,key,conn])=>{
  const box=$('#'+id),info=make('p','',{className:'mediaInfo'}),row=make('div','',{className:'row'});
  const sound=make('button','',{onclick:()=>flipSound(key)}),camera=make('button','',{onclick(){const c=conn();if(c)void toggleOut(c,'camera',info);}}),mic=make('button','',{onclick(){const c=conn();if(c)void toggleOut(c,'mic',info);}});
  sound.dataset.media='sound';camera.dataset.media='camera';mic.dataset.media='mic';
  row.append(sound,camera,mic);box.append(row,info);
  return ()=>{
    const c=conn(),on=guestOpen(c);
    box.hidden=!on||!c.mic&&!c.back;
    if(box.hidden){info.textContent='';return;}
    sound.hidden=!c.mic;camera.hidden=mic.hidden=!c.back;
    setText(sound,soundOn.has(key)?'🔊 Sound on':'🔇 Sound off');setText(camera,c.out?.camera?'📷 Stop my camera':'📷 My camera');setText(mic,c.out?.mic?'🎤 Mute me':'🎤 My microphone');
    for(const [b,v] of [[sound,soundOn.has(key)],[camera,!!c.out?.camera],[mic,!!c.out?.mic]])b.setAttribute('aria-pressed',String(v));
  };
});

// --- Pictures over the game
const CAMS='bcossm.v5.cams',cams=new Map(),savedCams=storedJson(CAMS);
const camPlaces=savedCams&&typeof savedCams==='object'&&!Array.isArray(savedCams)?savedCams:{};
remember('camFloat',()=>{hiddenCams.clear();mediaTick();});
$('#camsBack').onclick=()=>{hiddenCams.clear();$('#camFloat').checked=true;$('#camFloat').onchange();};
function cameras(){
  const list=[],float=$('#camFloat').checked,add=(key,name,video,audio)=>{if(video||audio)list.push({key,name,video:video||null,audio:audio||null});};
  const s=session,w=watching;
  if(float&&guestOpen(w)&&w.told)add('room',named(w.id),w.camera!==false&&w.in?.video,w.mic&&w.in?.audio);
  if(float&&s?.guest&&s.live&&guestOpen(s))add('guest',named(s.id),s.shown&&s.in?.video,s.mic&&s.in?.audio);
  // Whoever sends something back has no other place to be seen
  const incoming=c=>{if(c.remote&&backAllowed(c)&&guestOpen(c))add('from'+c.id,named(c.id),c.remote.camera&&c.in?.video,c.remote.mic&&c.in?.audio);};
  if(s&&!s.guest&&s.live)incoming(s);
  if(sharing)for(const v of viewers.values())incoming(v);
  const own=w?.out?.camera??(s?.guest?s.out?.camera:null)??(float?roomStream??(s&&!s.guest?s.stream:null):null);
  if(own)add('self','You',own.getVideoTracks()[0],null);
  return list;
}
function makeCam(key,order){
  const box=make('div','',{className:'cam'}),video=document.createElement('video'),bar=document.createElement('header'),name=make('span',''),still=make('p','Sound only');
  const small=make('button','−',{title:'Smaller'}),large=make('button','+',{title:'Larger'}),sound=make('button',''),hide=make('button','×',{title:'Hide this picture'});
  for(const b of [small,large,hide])b.setAttribute('aria-label',b.title);
  video.muted=video.autoplay=video.playsInline=true;
  bar.append(name,sound,small,large,hide);box.append(video,still,bar);box.dataset.cam=key;
  // Players who send something share the places of the first, second, third
  const kind=key.startsWith('from')?'from'+[...cams.keys()].filter(k=>k.startsWith('from')).length:key,old=camPlaces[kind],at={
    x:Number.isFinite(old?.x)?old.x:12+(order%4)*24,y:Number.isFinite(old?.y)?old.y:12+order*230,w:Number.isFinite(old?.w)?old.w:key==='self'?160:280};
  const place=()=>{
    at.w=Math.min(Math.max(120,at.w),innerWidth);box.style.width=at.w+'px';
    const h=box.offsetHeight||at.w*.75;
    box.style.left=Math.max(0,Math.min(at.x,innerWidth-at.w))+'px';box.style.top=Math.max(0,Math.min(at.y,innerHeight-h))+'px';
  };
  const save=()=>{at.x=parseFloat(box.style.left);at.y=parseFloat(box.style.top);camPlaces[kind]={...at};store(CAMS,JSON.stringify(camPlaces));};
  const size=f=>()=>{at.w=Math.round(at.w*f);place();save();};
  small.onclick=size(1/1.2);large.onclick=size(1.2);
  sound.onclick=()=>flipSound(key);
  hide.onclick=()=>{hiddenCams.add(key);soundOn.delete(key);mediaTick();};
  box.onpointerdown=e=>{
    if(e.target.closest('button'))return;
    e.preventDefault();box.setPointerCapture(e.pointerId);
    const dx=e.clientX-box.offsetLeft,dy=e.clientY-box.offsetTop;
    box.onpointermove=m=>{at.x=m.clientX-dx;at.y=m.clientY-dy;place();};
    box.onlostpointercapture=box.onpointerup=()=>{box.onpointermove=box.onpointerup=box.onlostpointercapture=null;save();};
  };
  const observer=new ResizeObserver(place);observer.observe(box);window.addEventListener('resize',place);
  $('#cams').append(box);place();
  let shown=null;
  return {
    show(c){
      setText(name,c.name);
      if(shown!==c.video){shown=c.video;video.srcObject=c.video?new MediaStream([c.video]):null;if(c.video)video.play().catch(()=>{});}
      video.hidden=!c.video;still.hidden=!!c.video;sound.hidden=!c.audio;
      const on=soundOn.has(key);setText(sound,on?'🔊':'🔇');sound.title=on?'Turn sound off':'Turn sound on';sound.setAttribute('aria-label',sound.title);
    },
    remove(){observer.disconnect();window.removeEventListener('resize',place);video.srcObject=null;box.remove();},
  };
}
function playSounds(){
  const s=session,w=watching,list=new Map(cameras().filter(c=>c.audio).map(c=>[c.key,c.audio]));
  // Also without a picture over the game
  if(guestOpen(w)&&w.mic&&w.in?.audio)list.set('room',w.in.audio);
  if(s?.guest&&guestOpen(s)&&s.mic&&s.in?.audio)list.set('guest',s.in.audio);
  for(const key of soundOn)if(!list.has(key))soundOn.delete(key);
  for(const [key,el] of sounds)if(!soundOn.has(key)){el.srcObject=null;sounds.delete(key);}
  for(const key of soundOn){
    const track=list.get(key),el=sounds.get(key);
    if(el?.track===track)continue;
    const next=el??new Audio();next.track=track;next.srcObject=new MediaStream([track]);sounds.set(key,next);
    next.play().catch(()=>{soundOn.delete(key);});
  }
}

// --- The microphone of a host: opened once for everyone, closed when nobody hears it
async function openMic(){
  const request=micOpening=openAudio();
  try{
    const stream=await request;
    if(micOpening!==request)return stopTracks(stream);
    micStream=stream;
    stream.getAudioTracks()[0].addEventListener('ended',()=>{if(micStream===stream){closeMic();$('#mic').checked=$('#roomMic').checked=false;}});
  }catch{if(micOpening===request){$('#mic').checked=$('#roomMic').checked=false;share('Microphone unavailable.');}}
  finally{if(micOpening===request)micOpening=null;}
}
function closeMic(){micOpening=null;if(micStream){stopTracks(micStream);micStream=null;}}
function mediaTick(){
  const s=session,hosted=[];
  if(s&&!s.guest&&!s.external&&s.live&&guestOpen(s))hosted.push([s,$('#mic').checked,()=>tellRights(s)]);
  if(sharing)for(const [id,v] of viewers)if(guestOpen(v)&&allowed(id))hosted.push([v,$('#roomMic').checked,()=>tellViewer(v)]);
  const wanted=hosted.some(([,on])=>on);
  if(wanted&&!micStream&&!micOpening)void openMic();
  if(!wanted)closeMic();
  for(const [c,on,tell] of hosted){
    const track=on&&micStream?micStream.getAudioTracks()[0]:null,offer=!!track+'|'+backAllowed(c);
    if((c.micTrack??null)!==track){c.micTrack=track;c.audio?.replaceTrack(track).catch(()=>{});}
    if(c.offered!==offer){c.offered=offer;tell();}
  }
  for(const row of mediaRows)row();
  playSounds();
  const list=cameras();
  for(const key of hiddenCams)if(!list.some(c=>c.key===key))hiddenCams.delete(key);
  const visible=list.filter(c=>!hiddenCams.has(c.key));
  for(const [key,cam] of cams)if(!visible.some(c=>c.key===key)){cam.remove();cams.delete(key);}
  visible.forEach((c,i)=>{if(!cams.has(c.key))cams.set(c.key,makeCam(c.key,i));cams.get(c.key).show(c);});
  $('#camsBack').hidden=!hiddenCams.size;
}
/** For the button of the add-on: nobody should forget that a device is on. */
const onAir=()=>((session?.stream||roomStream||outsideStream||session?.out?.camera||watching?.out?.camera)?'● CAM · ':'')+(micStream||session?.out?.mic||watching?.out?.mic?'● MIC · ':'');

// Also in the wardrobe, a profile, the room settings or preferences: the game keeps the room data until you leave
const inside=()=>ServerSocket?.connected&&CurrentScreen!=='Relog'&&ChatRoomData&&Player?.MemberNumber;
let cut=-Infinity;
const member=id=>ChatRoomCharacter.find(c=>c.MemberNumber===id);
function update(){
  if(!ServerSocket?.connected||CurrentScreen==='Relog')cut=now();
  // Lost: no longer connected to the game server, or just back and not in the room yet
  if(!inside())return onGame({type:'state',room:'',lost:now()-cut<8000});
  onGame({type:'state',room:JSON.stringify([Player.MemberNumber,ChatRoomData.Name,ChatRoomData.Space]),
    me:Player.MemberNumber,people:ChatRoomCharacter.filter(c=>c.MemberNumber).map(c=>({MemberNumber:c.MemberNumber,Name:CharacterNickname(c)})),
    friends:Player.FriendList??[],blocked:[...Player.BlackList??[],...Player.GhostList??[]],
    items:equipment(Player.Appearance)});
}
every(200,update);
ChatRoomRegisterMessageHandler({Description:'BC OSSM',Priority:215,Callback(data,sender,msg,m){
  if(data.Type==='Activity'&&m&&inside()){
    const me=Player.MemberNumber;
    // The game leaves the target out when it cannot find that character yet: read it from the message itself.
    if(!Number.isInteger(m.TargetMemberNumber)){
      const e=data.Dictionary?.find(e=>Number.isInteger(e?.TargetCharacter)||e?.Tag==='TargetCharacter'&&Number.isInteger(e.MemberNumber));
      if(e)m={...m,TargetMemberNumber:e.TargetCharacter??e.MemberNumber};
    }
    const other=sender.MemberNumber===me?m.TargetMemberNumber:m.TargetMemberNumber===me?sender.MemberNumber:null;
    if(other&&member(other))onGame({type:'activity',other,mine:sender.MemberNumber===me,label:CharacterNickname(sender)+' · '+m.ActivityName,key:activity(me,sender.MemberNumber,m,Player.HasPenis()),fast:m.ActivityName==='PenetrateFast'});
  }
  return false;
}});
ChatRoomRegisterMessageHandler({Description:'BC OSSM WebRTC',Priority:-2,Callback(data,sender){
  if(data.Type==='Whisper'&&session?.external&&session.id===sender.MemberNumber&&GUEST_REPLY.test(data.Content)){
    guestAnswer(session,data.Content).catch(()=>{});return false;
  }
  if(data.Type==='Whisper'&&typeof data.Content==='string'&&session?.external&&session.id===sender.MemberNumber)guestCode(session,data.Content);
  if(data.Type!=='Hidden'||data.Content!=='BCOSSM2'||!inside())return false;
  const packet=data.Dictionary?.[0]?.Text;
  if(sender.MemberNumber!==Player.MemberNumber&&typeof packet==='string'&&packet.length<=12000)
    onGame({type:'signal',from:sender.MemberNumber,packet});
  return true;
}});
function sendSignal(id,kind,packet){
  if(!inside())return;
  const target=member(id);
  if(!target||target===Player||typeof packet!=='string'||packet.length>12000)return;
  const silent=ChatRoomOwnerPresenceRule('BlockWhisper',target);
  if(silent&&['available','busy'].includes(kind))return;
  if(silent||
    (kind==='invite'&&ChatRoomSendWhisper(id,'OSSM · 18+ · Private invitation. Open OSSM to accept.')!==true)){
    onGame({type:'blocked',id});return;
  }
  ServerSend('ChatRoomChat',{Type:'Hidden',Target:id,Content:'BCOSSM2',Dictionary:[{Tag:'BCOSSM2',Text:packet}]});
}
/** One message to the whole room, only for what the player chose to show. */
function sendRoom(packet){
  if(inside())ServerSend('ChatRoomChat',{Type:'Hidden',Content:'BCOSSM2',Dictionary:[{Tag:'BCOSSM2',Text:packet}]});
}

// Look only at the first public frame. Discovery never sends credentials, requests control or starts a session.
let localSeenUntil=0,localProbe=null;
function localHost(){
  return $('#address').value.trim().toLowerCase()==='ossm.local';
}
function connectionButtons(){
  const local=localHost(),found=localSeenUntil>now();
  $('#discover').hidden=!!socket||!local||found;
  $('#found').hidden=!!socket||!local||!found||!!credentials;
  $('#connect').hidden=!socket&&local&&!found;
  setText($('#connect'),socket?'Disconnect':local?'Connect locally':'Connect');
  if(socket||!local||(!found&&!localProbe&&$('#discovery').dataset.found))setText($('#discovery'),'');
}
function findLocal(){
  if(socket||localProbe||!localHost())return;
  const status=$('#discovery'),button=$('#discover');
  status.textContent='Searching…';delete status.dataset.found;button.disabled=true;
  let ws,done=false;
  const finish=(found,blocked=false)=>{
    if(done)return;
    done=true;clearTimeout(timer);ws?.close();localProbe=null;button.disabled=false;
    localSeenUntil=found?now()+30000:0;
    status.textContent=found?'OSSM found at ossm.local':blocked?'Local access blocked by the browser.':'Not found. Enter an address or M5 link.';
    if(found){status.dataset.found='1';if(!credentials)$('#settings').open=true;}
    connectionButtons();
  };
  const timer=setTimeout(()=>finish(false),2500);
  localProbe=()=>finish(false);
  try{
    ws=new WebSocket('ws://ossm.local/ws');
    ws.onerror=ws.onclose=()=>finish(false);
    ws.onmessage=e=>{
      try{
        const h=JSON.parse(e.data);
        finish(h?.type==='handshake'&&h.protocol===2&&h.cipher==='chacha20-poly1305'&&typeof h.salt==='string'&&fromBase64(h.salt)?.length===16);
      }catch{finish(false);}
    };
  }catch{finish(false,true);}
}
$('#discover').onclick=findLocal;
$('#address').oninput=()=>{localProbe?.();connectionButtons();};
connectionButtons();

// A private layer outside the public motion and camera overlays. Do not retain a chat history.
let privateCount=0,privateTimer,privateSender=null,privateAudio;
const privateCard=$('#privateCard');
function hidePrivate(){
  clearTimeout(privateTimer);privateCard.hidden=true;
  $('#privateFrom').textContent=$('#privateText').textContent='';
}
function clearPrivate(){
  privateCount=0;privateSender=null;hidePrivate();
  $('#privateClear').hidden=true;
}
/** Someone with a link may be outside the room. */
const canWrite=id=>outside.has(id)||eligible(id)&&room()===scope;
/** Shows a message over the game, with `title` above it. */
function privateMessage(from,raw,source,title='Private · '+named(from)){
  if(!$('#'+source).checked||!canWrite(from)||from===game.me||typeof raw!=='string')return;
  const text=raw.replace(/[\x00-\x1f\x7f]/g,' ').trim();
  if(!text||/(?:\b2\.[\w-]{15,}|BCA2\.|BCOSSM2|BC OSSM|https?:\/\/|(?:^|\D)\d(?:[ -]?\d){5}(?!\d)|[?&#](?:key|code)=|^\/?ossm-)/i.test(text))return;
  privateCount=Math.min(99,privateCount+1);privateSender=from;
  $('#privateClear').hidden=false;setText($('#privateClear'),'Mark read ('+privateCount+')');
  if($('#streamMode').checked||document.hidden)return;
  $('#privateFrom').textContent=[...title].slice(0,60).join('');
  $('#privateText').textContent=[...text].slice(0,250).join('');
  privateCard.hidden=false;clearTimeout(privateTimer);privateTimer=setTimeout(hidePrivate,9000);
  if($('#privateAudio').checked&&privateAudio?.state==='running'){
    const osc=privateAudio.createOscillator(),gain=privateAudio.createGain(),t=privateAudio.currentTime;
    osc.frequency.value=740;gain.gain.setValueAtTime(.035,t);gain.gain.exponentialRampToValueAtTime(.0001,t+.12);
    osc.connect(gain);gain.connect(privateAudio.destination);osc.start(t);osc.stop(t+.13);
  }
}
function enablePrivateAudio(){
  if(!$('#privateAudio').checked||!window.AudioContext||privateAudio?.state==='running')return;
  try{privateAudio??=new AudioContext();privateAudio.resume().catch(()=>{});}catch{}
}
ui.addEventListener('click',enablePrivateAudio);
document.addEventListener('visibilitychange',()=>{if(document.hidden)hidePrivate();});
$('#privateRead').onclick=$('#privateClear').onclick=clearPrivate;
$('#privateHide').onclick=hidePrivate;
for(const id of ['whispers','streamMode'])remember(id,clearPrivate);
// Guests with a link can write as long as this is on
remember('directChat',()=>{clearPrivate();for(const g of outsideGuests())outsideReady(g);});
remember('privateAudio',enablePrivateAudio);
remember('privateM5');
// A new name: what an older version stored was off by default, not a choice
remember('remoteLimits',on=>{m5Key='';m5LiveAt=-Infinity;if(!on)setOverride(false);},'bcossm.v6.remoteLimits');
function clubTick(){
  sessionSummary();
  connectionButtons();
  if(privateSender!==null&&!canWrite(privateSender))clearPrivate();
}
// Mirror rendered whispers only. Never read unfiltered network content or re-display old history.
let chatLog=null;
const chatObserver=new MutationObserver(records=>{
  if(!$('#whispers').checked||!inside())return;
  for(const record of records)for(const el of record.addedNodes){
    if(el.nodeType!==1||!el.matches('.ChatMessageWhisper')||!el.isConnected||!el.getClientRects().length)continue;
    const id=Number(el.dataset.sender);
    if(!Number.isSafeInteger(id)||!member(id)||ChatRoomOwnerPresenceRule('BlockWhisper',member(id)))continue;
    const copy=el.cloneNode(true);
    copy.querySelectorAll('time,.ChatMessageTime,.ChatMessageName,.chat-room-message-reply,.chat-room-message-original,button,script,style,[hidden]').forEach(n=>n.remove());
    privateMessage(id,copy.textContent.replace(/^\s*(?:whisper from)\s*:?\s*/i,''),'whispers','Whisper · '+named(id));
  }
});
function followChat(){
  const log=$('#whispers').checked&&inside()?document.getElementById('TextAreaChatLog'):null;
  if(log===chatLog)return;
  chatObserver.disconnect();chatLog=log;
  if(log)chatObserver.observe(log,{childList:true});
}
every(250,followChat);

// A favourite is only a local marker. It grants no permissions and never bypasses a request.
const clubStars=new Set(storedList('bcossm.v5.clubStars',isMember,100));
function starText(){
  const id=value('who');
  $('#starPlayer').hidden=!id||!eligible(id);
  setText($('#starPlayer'),clubStars.has(id)?'★ Remove favorite':'☆ Favorite player');
}
$('#who').addEventListener('change',starText);
$('#starPlayer').onclick=()=>{
  const id=value('who');
  if(!id||session||!eligible(id)||id===game.me)return;
  if(clubStars.has(id))clubStars.delete(id);
  else if(clubStars.size<100)clubStars.add(id);
  else return share('Remove a favorite first.');
  keep('bcossm.v5.clubStars',JSON.stringify([...clubStars]));
  players();
};
let clubStarted=null;
const clubPeople=new Set(),clubPatterns=new Set();
function resetSummary(){
  clubStarted=null;clubPeople.clear();clubPatterns.clear();
}
function sessionSummary(){
  if(!socket)return;
  if(!clubStarted&&report)clubStarted=now();
  if(!clubStarted)return;
  const by=controller();
  if(by!==null&&by!==game.me&&clubPeople.size<1000)clubPeople.add(by);
  if(report?.moving&&!live?.manual&&$('#pattern').selectedOptions[0])clubPatterns.add($('#pattern').selectedOptions[0].textContent);
  if(!$('#sessionSummary').open)return;
  const seconds=Math.floor((now()-clubStarted)/1000);
  setText($('#sessionStats'),Math.floor(seconds/60)+' min '+seconds%60+' s connected · '+clubPeople.size+' controllers · ♥ '+m5Hearts+' · 👍 '+m5Likes);
  setText($('#sessionPatterns'),clubPatterns.size?'Patterns: '+[...clubPatterns].join(', '):'No patterns yet.');
}

// Demo variant: shows the add-on to a room. Players ask for a personal link by whisper or in the chat; the link always comes back as a
// whisper and connects without a code. Nothing here runs until the owner starts the demo, and it ends when they leave the room or press STOP.
const DEMO_SITE='https://github.com/kinkyGameIndustry/bc-ossm',DEMO_INSTALL='https://kinkygameindustry.github.io/bc-ossm/BCOSSM.user.js';
const DEMO_GUESTS=8,DEMO_TICKET_MS=300000,DEMO_SESSION_MS=1800000,DEMO_GREET_AGAIN=12*3600000,DEMO_GREETED='bcossm.v5.demoGreeted';
const DEMO_WELCOME='Hi! 👋 You can control a real OSSM machine in this room. Type ossm-link (no / in front) in the chat or whisper it to me for a private link. More: ossm-link-help · ossm-addon-help · ossm-install. Adults only.';
const DEMO_TEXTS={
  'ossm-link-help':'The link opens a page in your browser, no add-on or account needed. Select Connect, choose a pattern and select Start, or drag Manual position. STOP ends your movement. With more people you take turns. The owner sets the limits and can see your IP address, and you theirs. Whisper ossm-link to get one.',
  'ossm-addon-help':'BC OSSM is a free add-on for Bondage Club. Activities in the game move your own OSSM Next Gen machine, within your limits, and you can share the controls. More: '+DEMO_SITE+' · whisper ossm-install to install it.',
  'ossm-install':'1. Install Violentmonkey ( https://violentmonkey.github.io/ ) or Tampermonkey. 2. Open '+DEMO_INSTALL+' and confirm. 3. Reload Bondage Club: the OSSM button is at the bottom right. Tampermonkey in Chrome or Edge also needs Allow User Scripts. Your machine needs OSSM Next Gen with WebSocket v2.',
};
{
  const page=document.createElement('div');
  page.id='demoPage';page.dataset.pages='demo';page.className='offPage';
  page.innerHTML=`<style>#demoPage{padding-top:12px}#demoPage textarea{font:inherit;font-size:13px;color:inherit;background:#28364c;border:0;border-radius:9px;padding:9px;width:100%;resize:vertical}#demoPage input[type=text]{width:100%;max-width:none!important;margin:4px 0}#demoPage .box b{display:block}</style>
<p>Players type or whisper <b>ossm-link</b> and get a private link.</p>
<button id="demoStart" class="primary">Start demo</button><p id="demoInfo" role="status"></p><div id="demoGuests" class="list"></div>
<div class="box"><b>Messages</b><label>Answer in the room chat too<input id="demoChat" type="checkbox" checked></label>
<label title="Once per player per 12 hours">Whisper to newcomers<input id="demoGreet" type="checkbox" checked></label>
<textarea id="demoWelcome" rows="4" maxlength="900" aria-label="Introduction"></textarea><button id="demoReset">Standard text</button></div>
<div class="box"><b>Guests get</b><label>Patterns and speed<input id="demoPatterns" type="checkbox" checked></label>
<label>Manual position<input id="demoManual" type="checkbox" checked></label>
<label>Camera (no sound)<input id="demoCamera" type="checkbox"></label>
<label>Turn when others wait<select id="demoTurn"><option value="15">15 s</option><option value="30">30 s</option><option value="45">45 s</option><option value="60" selected>1 min</option><option value="90">1½ min</option><option value="120">2 min</option><option value="180">3 min</option><option value="300">5 min</option><option value="600">10 min</option><option value="900">15 min</option></select></label></div>
<div class="box"><b>Camera</b><label>Source<select id="videoSource"><option value="webcam">Webcam</option><option value="bridge">Network camera (RTSP)</option></select></label>
<div id="bridgeBox" hidden><input id="bridge" type="text" value="http://127.0.0.1:8889/ossm/whep" spellcheck="false" aria-label="Address of the camera helper"><small>Start OSSM-camera.command on this computer first. H.264 only.</small></div>
<button id="demoTest">Test camera</button><p id="demoTestInfo" role="status"></p><video id="demoVideo" autoplay muted playsinline hidden></video></div>
<details><summary>Connection server</summary><input id="demoServer" type="text" value="${PEER_SERVER}" spellcheck="false" aria-label="PeerJS server"><small>Sees both IP addresses, never the video or controls.</small></details>`;
  $('#addonSettings').before(page);
  const tab=document.createElement('button');tab.dataset.tab='demo';tab.textContent='Demo';$('#tabs').append(tab);
}
for(const id of ['demoChat','demoGreet','demoPatterns','demoManual'])remember(id,()=>demoRefresh());
for(const id of ['demoTurn','videoSource','bridge','demoServer','demoWelcome']){
  const field=$('#'+id),key='bcossm.v5.'+id,saved=stored(key);
  if(id==='demoWelcome')field.value=DEMO_WELCOME;
  if(saved&&(field.tagName!=='SELECT'||hasOption(field,saved)))field.value=saved;
  field.onchange=()=>{keep(key,field.value);if(id==='videoSource')demoSource();};
}
$('#demoReset').onclick=()=>{$('#demoWelcome').value=DEMO_WELCOME;$('#demoWelcome').onchange();};

// --- Camera: a webcam, or a network camera through a small program on this computer that turns RTSP into WebRTC (WHEP)
const webcam=openVideo;
openVideo=()=>$('#videoSource').value==='bridge'?bridgeVideo():webcam();
async function bridgeVideo(){
  const url=new URL($('#bridge').value.trim());
  if(!['http:','https:'].includes(url.protocol))throw Error('Enter the http address of the camera helper.');
  const pc=new RTCPeerConnection();
  try{
    pc.addTransceiver('video',{direction:'recvonly'});
    const arrived=new Promise(r=>{pc.ontrack=e=>r(e.track);});
    const answer=await fetch(url,{method:'POST',headers:{'Content-Type':'application/sdp'},body:await localSdp(pc,'offer'),signal:AbortSignal.timeout(15000)});
    if(!answer.ok)throw Error('The camera helper has no picture ('+answer.status+').');
    await pc.setRemoteDescription({type:'answer',sdp:await answer.text()});
    const track=await arrived;
    await new Promise((resolve,reject)=>{
      const check=()=>{if(pc.connectionState==='connected')resolve();if(['failed','closed'].includes(pc.connectionState))reject(Error('No connection with the camera helper.'));};
      pc.onconnectionstatechange=check;check();setTimeout(()=>reject(Error('No connection with the camera helper.')),15000);
    });
    // Stopping the track also ends the connection behind it, and losing the connection ends the track
    const stopTrack=track.stop.bind(track);
    track.stop=()=>{stopTrack();pc.onconnectionstatechange=null;pc.close();};
    pc.onconnectionstatechange=()=>{if(pc.connectionState==='failed'){track.stop();track.dispatchEvent(new Event('ended'));}};
    return new MediaStream([track]);
  }catch(e){pc.close();throw e;}
}
let demoTestStream=null;
function demoTestStop(){stopTracks(demoTestStream);demoTestStream=null;$('#demoVideo').srcObject=null;$('#demoVideo').hidden=true;$('#demoTest').textContent='Test camera';}
$('#demoTest').onclick=async()=>{
  if(demoTestStream)return demoTestStop();
  $('#demoTest').disabled=true;$('#demoTestInfo').textContent='Opening camera…';
  try{
    demoTestStream=await openVideo();$('#demoVideo').srcObject=demoTestStream;$('#demoVideo').hidden=false;
    $('#demoTest').textContent='Stop test';$('#demoTestInfo').textContent='Only you see this.';
  }catch(e){
    $('#demoTestInfo').textContent=$('#videoSource').value==='bridge'?'No picture. Is the camera helper running? ('+e.message+')':'Camera unavailable.';
  }finally{$('#demoTest').disabled=false;}
};
function demoSource(){
  $('#bridgeBox').hidden=$('#videoSource').value!=='bridge';
  if(demoTestStream)demoTestStop();
  demoCameraClose();
}

// --- The demo itself. tickets: links that were sent, by player; guests: who is connected, in the order of their turns
let demoOn=false,demoRoom='',demoStream=null,demoOpening=null,demoCameraRetry=0,demoTurnEnds=0;
const demoTickets=new Map(),demoGuests=new Map(),demoSeen=new Set(),demoOutbox=[],demoAsked=new Map(),demoCalls=new Set();
let demoSentAt=0;
const demoHolder=()=>demoGuests.keys().next().value;
extension.allowed=id=>demoOn&&demoGuests.size>0&&demoHolder()===id;
extension.holder=()=>demoOn?demoHolder():undefined;
/** Everyone with an open link, in the order of their turns. */
extension.links=()=>demoOn?[...demoGuests.values()]:null;
extension.pages=list=>session?.guest?list:[...list,'demo'];
extension.stop=()=>demoStop('Demo stopped.');

/** Whispers are sent one by one, so a busy room is not flooded. The brackets keep them readable when someone is gagged or deaf. */
function demoWhisper(id,text,greeting=false){
  if(greeting&&demoOutbox.length>=40)return;
  // Answers go before introductions: someone is waiting for them
  const at=greeting?-1:demoOutbox.findIndex(m=>m.greeting);
  demoOutbox.splice(at<0?demoOutbox.length:at,0,{id,text:'('+text+' )',greeting});
  if(!greeting)demoSend(now());
}
function demoSend(time){
  if(!demoOutbox.length||time-demoSentAt<900)return;
  const {id,text,greeting}=demoOutbox.shift(),target=member(id);
  if(!target||blocked(id))return;
  if(ChatRoomOwnerPresenceRule('BlockWhisper',target))return demoTell('A rule of your owner blocks whispers.');
  demoSentAt=time;
  // Sent directly: the game's own function would change the text while you are gagged and use up a reply you are writing
  ServerSend('ChatRoomChat',{Content:text,Type:'Whisper',Target:id,Dictionary:[{SourceCharacter:game.me}]});
  // The game does not show you this whisper, so say that it went out
  if(!greeting&&id!==game.me)ChatRoomSendLocal('OSSM demo: answer sent by whisper to '+named(id)+'.',10000);
}
function demoStart(){
  if(!room())return demoTell('Enter a room first.');
  demoOn=true;demoHinted='';demoRoom=scope;
  // Players who are already here are not greeted
  demoSeen.clear();for(const c of game.people)demoSeen.add(c.MemberNumber);
  demoTell('');
}
/** Ends the link of a player. */
function demoVoid(id){const t=demoTickets.get(id);demoTickets.delete(id);t?.line?.close();}
function demoStop(text){
  if(!demoOn)return;
  demoOn=false;
  for(const id of [...demoGuests.keys()])demoEnd(id);
  for(const g of demoCalls)g.pc.close();
  demoCalls.clear();for(const id of [...demoTickets.keys()])demoVoid(id);demoOutbox.length=0;demoAsked.clear();
  demoCameraClose();demoTell(text);
}
let demoNote='';
function demoTell(text){demoNote=text;}
$('#demoStart').onclick=()=>demoOn?demoStop('Demo stopped.'):demoStart();

// --- Commands
// Phones turn - into a longer dash or leave a space
const DEMO_COMMAND=/^[\s(（"'“‘*\u200b]*[/!.\\]*ossm[\s_\u2010-\u2015-]?(link[\s_\u2010-\u2015-]?help|addon[\s_\u2010-\u2015-]?help|install|link)(?:\s+(?:please|pls))?[\s)）"'”’*.!?]*$/i;
const demoName=text=>{const m=typeof text==='string'&&DEMO_COMMAND.exec(text);return m?'ossm-'+m[1].toLowerCase().replace(/[^a-z]/g,'').replace(/help$/,'-help'):'';};
let demoHinted='';
/** Says once why nobody gets an answer, instead of staying silent. */
function demoHint(why){if(demoHinted!==why){demoHinted=why;ChatRoomSendLocal('OSSM demo: someone asked for a command, but '+why);}}
/** Answers a command. Always by whisper, also when it was asked in the room chat. */
async function demoCommand(id,text){
  const name=demoName(text);
  if(!name||!demoOn||!eligible(id))return;
  const key=id+name;
  if(now()-(demoAsked.get(key)??-Infinity)<10000)return;
  demoAsked.set(key,now());
  if(name!=='ossm-link')return demoWhisper(id,DEMO_TEXTS[name]);
  if(demoGuests.has(id))return demoWhisper(id,'You are already connected in your browser.');
  // One link per player: a new one replaces the old one
  const token=newToken(),server=$('#demoServer').value.trim(),ticket={id,until:now()+DEMO_TICKET_MS};
  demoVoid(id);demoTickets.set(id,ticket);
  const parts=await linkParts(token);
  if(demoTickets.get(id)!==ticket)return;
  ticket.line=linkLine(parts,m=>void demoCall(ticket,m),server);
  demoWhisper(id,'Your private link, valid for 5 minutes: '+GUEST_PAGE+'#'+token+(server===PEER_SERVER?'':'.'+server)+' · We can see each other’s IP address. Adults only. Help: ossm-link-help');
  seen('Demo · link for '+nameOf(id));
}
ChatRoomRegisterMessageHandler({Description:'BC OSSM demo',Priority:-1,Callback(data,sender){
  // Your own chat message counts too, so you can try it yourself
  if(sender&&(data.Type==='Chat'||data.Type==='Emote'||data.Type==='Whisper'&&sender.MemberNumber!==Player.MemberNumber)){
    // A gagged player sends the readable text along
    const original=data.Dictionary?.find?.(e=>typeof e?.Original==='string')?.Original;
    const text=original??data.Content;
    if(!demoName(text)||!inside())return false;
    if(!demoOn)demoHint('the demo is off. Start it under OSSM → Demo.');
    else if(data.Type!=='Whisper'&&!$('#demoChat').checked)demoHint('answers to the room chat are off. Turn them on under OSSM → Demo.');
    else void demoCommand(sender.MemberNumber,text);
  }
  return false;
}});
// The owner can use the same commands with a slash, for example to try the page
CommandCombine(['ossm-link','ossm-link-help','ossm-addon-help','ossm-install'].map(Tag=>({Tag,
  Description:Tag==='ossm-link'?': whispers you a demo link to try yourself':': shows what players get for this command',
  Action(){
    if(Tag!=='ossm-link')return ChatRoomSendLocal(DEMO_TEXTS[Tag]);
    if(!demoOn)return ChatRoomSendLocal('Start the demo first: OSSM → Demo.');
    void demoCommand(game.me,Tag);
  }})));

// --- Newcomers
function demoWelcome(){
  const here=new Set(game.people.map(c=>c.MemberNumber)),fresh=[...here].filter(id=>id!==game.me&&!demoSeen.has(id));
  for(const id of demoSeen)if(!here.has(id))demoSeen.delete(id);
  if(!fresh.length)return;
  const old=storedJson(DEMO_GREETED),greeted=new Map(Array.isArray(old)?old.filter(e=>Array.isArray(e)&&Date.now()-e[1]<DEMO_GREET_AGAIN):[]);
  for(const id of fresh){
    demoSeen.add(id);
    if(!$('#demoGreet').checked||!$('#demoWelcome').value.trim()||greeted.has(id)||blocked(id))continue;
    greeted.set(id,Date.now());demoWhisper(id,$('#demoWelcome').value.trim(),true);
  }
  store(DEMO_GREETED,JSON.stringify([...greeted].slice(-500)));
}

// --- Connections
async function demoCall(ticket,m){
  const {id}=ticket;
  if(!demoOn||demoTickets.get(id)!==ticket||ticket.until<now()||!eligible(id))return;
  if(ticket.busy||!demoGuests.has(id)&&demoGuests.size+demoCalls.size>=DEMO_GUESTS)return;
  ticket.busy=true;
  const g={id,next:0,refresh:0,external:true,until:now()+DEMO_SESSION_MS,
    get rights(){return {patterns:$('#demoPatterns').checked,manual:$('#demoManual').checked};}};
  const done=()=>{demoCalls.delete(g);ticket.busy=false;};
  demoCalls.add(g);
  await answerCall(()=>demoOn?ticket.line?.socket():null,m,g,{
    fail:done,drop:demoDrop,receive:demoReceive,
    open(){
      done();
      if(!demoOn||!eligible(id)||demoTickets.get(id)!==ticket)return g.pc.close();
      if(demoGuests.has(id))demoEnd(id);
      // The same link keeps working after a reload of the page
      ticket.until=g.until;demoGuests.set(id,g);
      if(demoGuests.size===1)demoTurnEnds=0;
      seen('Demo · '+nameOf(id)+' connected');showJoined(id);demoReady(g);
      if(demoStream)g.video?.replaceTrack(demoStream.getVideoTracks()[0]).catch(()=>{});
    },
  });
}
function demoDrop(g){if(demoGuests.get(g.id)===g){seen('Demo · '+nameOf(g.id)+' left');demoEnd(g.id,true);}else g.pc.close();}
function demoEnd(id,gently=false){
  const g=demoGuests.get(id);
  if(!g)return;
  const held=demoHolder()===id;
  demoGuests.delete(id);clearTimeout(g.lost);
  if(held){remoteStop(id,gently);demoTurnEnds=0;}
  g.dc?.close();g.pc.close();
  if(!demoGuests.size)demoCameraClose();
}
function demoReady(g){
  if(guestOpen(g))g.dc.send(JSON.stringify({ready:true,chat:false,control:g.rights.patterns||g.rights.manual,camera:!!demoStream,modes:[...modes],reactions:['heart','thumb']}));
}
function demoRefresh(){
  const id=demoHolder(),rights={patterns:$('#demoPatterns').checked,manual:$('#demoManual').checked};
  if(id!==undefined&&(!rights.patterns&&remotePulses.has(id)||!rights.manual&&manualOwner===id))remoteStop(id);
  for(const g of demoGuests.values()){g.refresh=0;demoReady(g);}
}
function demoReceive(g,raw){
  if(demoGuests.get(g.id)!==g||!eligible(g.id)||typeof raw!=='string'||raw.length>2000)return;
  let m;try{m=JSON.parse(raw);}catch{return;}
  if(!m)return;
  // Strangers cannot pause or slow down your machine for everyone; STOP on their page ends their own movement
  if(typeof m.react==='string')return ['heart','thumb'].includes(m.react)?reaction(g.id,m.react):undefined;
  if(m.stop===true)return demoHolder()===g.id?remoteStop(g.id):undefined;
  if(demoHolder()===g.id)guestCommand(g,m);
}

// --- Camera for the guests: opened when the first one connects, closed after the last one
async function demoCameraOpen(){
  const request=demoOpening=openVideo();
  try{
    const stream=await request;
    if(demoOpening!==request||!demoOn||!demoGuests.size||!$('#demoCamera').checked)return stopTracks(stream);
    demoStream=stream;const track=stream.getVideoTracks()[0];
    track.addEventListener('ended',()=>{if(demoStream===stream){demoCameraClose();demoCameraRetry=now()+5000;}});
    for(const g of demoGuests.values()){g.video?.replaceTrack(track).catch(()=>{});demoReady(g);}
  }catch{if(demoOpening===request){demoCameraRetry=now()+15000;demoTell('Camera unavailable.');}}
  finally{if(demoOpening===request)demoOpening=null;}
}
function demoCameraClose(){
  demoOpening=null;demoCameraRetry=0;
  if(!demoStream)return;
  stopTracks(demoStream);demoStream=null;
  for(const g of demoGuests.values()){g.video?.replaceTrack(null).catch(()=>{});demoReady(g);}
}
// Never remembered: the camera only goes on after a choice in this session
$('#demoCamera').onchange=()=>{if(!$('#demoCamera').checked)demoCameraClose();};

extension.tick=(time,apart)=>{
  outbox.demo??=[];
  const track=takeTrack('demo');
  if(demoOn&&!apart){
    if(room()!==demoRoom)demoStop('You left the room. Demo stopped.');
    else{
      for(const id of [...demoGuests.keys()])if(!eligible(id)||demoGuests.get(id).until<time)demoEnd(id);
      for(const [id,t] of demoTickets)if(t.until<time||!eligible(id))demoVoid(id);else t.line?.tick(time);
      demoWelcome();demoSend(time);
      if($('#demoCamera').checked&&demoGuests.size&&!demoStream&&!demoOpening&&time>=demoCameraRetry)void demoCameraOpen();
      // Whoever is alone keeps the controls; the clock starts when someone else arrives
      const length=value('demoTurn')*1000;
      if(demoGuests.size<2||!demoTurnEnds||!armed)demoTurnEnds=time+length;
      else if(time>=demoTurnEnds){
        const [id,g]=demoGuests.entries().next().value;
        remoteStop(id,true);demoGuests.delete(id);demoGuests.set(id,g);demoTurnEnds=time+length;
        for(const other of demoGuests.values())other.refresh=0;
      }
      const left=Math.max(0,Math.ceil((demoTurnEnds-time)/1000));
      [...demoGuests.values()].forEach((g,i)=>{
        if(!guestOpen(g))return;
        if(track)g.dc.send(JSON.stringify({track}));
        if(time<g.refresh)return;
        g.refresh=time+350;
        const wait=!armed?override?'The owner controls the machine with a remote.':'The owner has paused the machine.':i?(i===1?'You are next, in at most '+left+' s.':'You are number '+i+' in line.'):demoGuests.size>1?'Your turn · '+left+' s left':'';
        g.dc.send(JSON.stringify({...guestState(g),active:!!armed&&!i,wait}));
        if(g.told!==patternList){g.told=patternList;g.dc.send(JSON.stringify({patterns:patternList}));}
      });
    }
  }
  if($('section').hidden||$('#demoPage').classList.contains('offPage'))return;
  setText($('#demoStart'),demoOn?'Stop demo':'Start demo');
  setText($('#demoInfo'),!demoOn?demoNote:[[...demoTickets.values()].every(t=>t.line?.socket()?.readyState===1)?'Demo is on.':'Connecting to the server…',!socket?'Connect your OSSM first.':override||armed?'':'Activate under Control.',demoGuests.size+' connected.',demoNote].filter(Boolean).join(' '));
  const lost=g=>g.pc.connectionState==='disconnected'?' · connection lost?':'';
  render($('#demoGuests'),[...demoGuests].map(([id,g])=>[id,nameOf(id),lost(g)]),()=>[...demoGuests].map(([id,g],i)=>
    make('button',(i?i+'. ':'▶ ')+nameOf(id)+lost(g)+' · Disconnect',{onclick(){demoVoid(id);demoEnd(id);}})));
};
demoSource();

const displayFields=[$('#overlayStyle'),$('#overlayWidth'),$('#overlayShade')];
function applyAppearance(target){
  const [style,width,shade]=displayFields;
  target.appearance(width.value,shade.value,target!==overlay||style.value==='bar');
}
function refreshAppearance(){
  $('#widthValue').textContent=$('#overlayWidth').value+'px';
  $('#shadeValue').textContent=$('#overlayShade').value+'%';
  applyAppearance(overlay);
  extras.forEach(applyAppearance);
}
for(const field of displayFields){
  const key='bcossm.v5.'+field.id,saved=stored(key);
  if(field.type==='range'?saved!==null&&Number(saved)>=Number(field.min)&&Number(saved)<=Number(field.max):hasOption(field,saved))field.value=saved;
  field.oninput=()=>{refreshAppearance();keep(key,field.value);};
}
refreshAppearance();
$('#centerOverlay').onclick=()=>overlay.reset();

// Only pages that are useful right now. Page visibility never changes motion, permissions or sessions.
const menuTabs=[...ui.querySelectorAll('#tabs button')],gear=$('#displayLink');
const menuGroups=[...ui.querySelectorAll('[data-pages]')].map(el=>[el,el.dataset.pages.split(' ')]);
let preferences=false,menuPage='shared',menuState='';
const availablePages=()=>extension.pages(normalPages());
function normalPages(){
  if(session?.guest)return shares.size?['guest','shared']:['guest'];
  if(!socket)return ['shared'];
  return ['controls','patterns','sharing',...(shares.size||!$('#nearby').hidden?['shared']:[])];
}
const toggle=(el,name,on)=>{if(el.classList.contains(name)!==on)el.classList.toggle(name,on);};
function updateMenu(){
  if($('section').hidden)return;
  const pages=availablePages(),guest=!!session?.guest,classic=$('section').classList.contains('classic'),state=!!socket+' '+guest;
  // Connecting, disconnecting and guest sessions open the page that belongs to them
  if(state!==menuState||menuPage!=='settings'&&!pages.includes(menuPage)){
    const changed=state!==menuState;menuState=state;
    return selectPage(menuPage==='settings'||!changed&&pages.includes(menuPage)?menuPage:pages[0]);
  }
  const offline=!socket&&!guest,hidden=pages.length<2;
  if($('#tabs').hidden!==hidden)$('#tabs').hidden=hidden;
  toggle($('section'),'simple',hidden);
  const live={shared:shares.size,guest,sharing:requests.size||sharing||session,controls:armed};
  for(const button of menuTabs){
    button.hidden=!pages.includes(button.dataset.tab);
    button.toggleAttribute('data-live',!!live[button.dataset.tab]);
  }
  const hint=offline&&menuPage==='shared'&&!pending&&!shares.size?'Nobody is sharing yet.':'';
  $('#pageHint').hidden=classic||!hint;
  setText($('#pageHint'),hint);
  toggle($('#state'),'offPage',!classic&&(!socket||menuPage==='settings'));
  // Saved connection details belong to the settings; without them they are the way to start
  toggle($('#settings'),'offPage',!classic&&menuPage!=='settings'&&!(offline&&menuPage==='shared'&&!credentials));
  toggle($('#connect'),'offPage',!classic&&offline&&!credentials&&!$('#settings').open&&localSeenUntil<=now());
  setText($('#settings summary'),credentials?'Connection':'Address or M5 link');
  // Choices that do nothing yet stay out of sight
  $('#order').parentElement.hidden=!value('turns');
  $('#requestsBox').hidden=$('#access').value==='room';
  $('#ownReact').hidden=!sharing;$('#startVote').hidden=!sharing&&!vote;
  setText($('#selectedPattern'),'Pattern · '+($('#pattern').selectedOptions[0]?.textContent||'—'));
}
function selectPage(page){
  const classic=$('#classic').checked,asPage=preferences&&page==='settings',el=$('section');
  menuPage=page;
  el.classList.toggle('classic',classic&&!asPage);el.classList.toggle('page',asPage);
  $('#title').textContent=asPage?'BC OSSM · Settings':'OSSM · Next Gen';
  const offline=page==='shared'&&!socket;
  for(const [group,pages] of menuGroups)group.classList.toggle('offPage',(!classic||asPage)&&!pages.includes(page)&&!(offline&&pages.includes('offline')));
  for(const button of [...menuTabs,gear])button.setAttribute('aria-pressed',String(button.dataset.tab===page));
  if(!classic&&page==='sharing'){$('#sharing').open=true;players();}
  $('#pages').scrollTop=0;
  updateMenu();placePanel();
  if(classic&&!asPage&&page==='settings')$('#addonSettings').scrollIntoView({block:'start'});
}
for(const button of menuTabs)button.onclick=()=>selectPage(button.dataset.tab);
gear.onclick=()=>selectPage(menuPage==='settings'?availablePages()[0]:'settings');
$('#settings').ontoggle=updateMenu;
remember('classic',()=>selectPage('settings'));
remember('showMenu',on=>{$('#open').hidden=!on;});
$('#open').hidden=!$('#showMenu').checked;
$('#settings').open=$('#classic').checked&&!credentials;
selectPage(menuPage);
function showPanel(visible){
  $('section').hidden=!visible;
  $('#open').setAttribute('aria-expanded',String(visible));
  if(visible)placePanel();
}
function closePanel(){
  showPanel(false);
  if(preferences){preferences=false;void PreferenceSubscreenExtensionsClear();}
}
$('#close').onclick=closePanel;
$('#open').onclick=()=>{
  if(!$('section').hidden)return closePanel();
  showPanel(true);players();
  selectPage(requests.size&&socket?'sharing':menuPage==='settings'?availablePages()[0]:menuPage);
};
PreferenceRegisterExtensionSetting({
  Identifier:'BCOSSM',ButtonText:'BC OSSM',Image:ICON,
  load(){
    preferences=true;
    showPanel(true);
    selectPage('settings');
  },
  run(){DrawCharacter(Player,50,50,0.9);},
  click(){},
  exit(){return true;},
  resize(){placePanel();},
  unload(){preferences=false;$('#settings').open=$('#classic').checked&&!credentials;showPanel(false);selectPage(availablePages()[0]);}
});

// The in-game Fuck Machine item only fits a vagina. With the add-on it can also be placed anally, on every body.
const FUCK_MACHINE='AssetsItemDevicesFuckMachineBeforeDraw';
const ANAL_NEEDS=['AccessButt','ButtEmpty','CanBaseLower','NotKneeling'];
const SELECTOR=[1385,900,475,64];
mod.hookFunction('InventoryDisallow',0,(args,next)=>{
  const [C,asset,needs]=args;
  if(asset?.Name!=='FuckMachine'||needs&&needs!==asset.Prerequisite)return next(args);
  const worn=C.Appearance?.find(i=>i.Asset?.Name==='FuckMachine');
  if(vagina(C.Appearance??[])&&worn?.Property?.BCOSSM!=='anal')return next(args);
  return next([C,asset,ANAL_NEEDS,...args.slice(3)]);
});
// The item is female only, which hides it in rooms for men only.
mod.hookFunction('CharacterAppearanceGenderAllowed',0,(args,next)=>args[0]?.Name==='FuckMachine'&&args[0].Group?.Name==='ItemDevices'||next(args));
// The game only sends properties it knows. Others without the add-on ignore this one.
mod.hookFunction('ItemPropertiesCompress',0,(args,next)=>{
  const sent=next(args),item=args[0],p=item?.Property;
  if(item?.Asset?.Name!=='FuckMachine'||!p)return sent;
  const extra={};
  if(p.BCOSSM==='anal')extra.BCOSSM='anal';
  if(machineSpeed(p)&&machineSpeed(p)===p.BCOSSMSpeed)extra.BCOSSMSpeed=p.BCOSSMSpeed;
  if(machinePattern(p))extra.BCOSSMPattern=p.BCOSSMPattern;
  return Object.keys(extra).length?{...sent,...extra}:sent;
});
// This layer draws a vulva over the body.
mod.hookFunction(FUCK_MACHINE,0,(args,next)=>{
  const {L,CA,C,Y}=args[0],offset=['Dildo','Pole'].includes(L)?machineOffset(C):null;
  if(offset!==null){
    const data=args[0].PersistentData?.();
    if(data)data.DildoState=offset;
    return {Y:Y+offset};
  }
  const drawn=next(args);
  return L==='Pussy'&&analMachine(CA,C.Appearance)?{...drawn,Opacity:0}:drawn;
});
// The game's own animation, but driven by a real OSSM. 32 is pulled out, -32 pushed in.
// The deepest point (depth) is fully in; the stroke is how far it comes out, as a part of the depth.
const FUCK_LENGTH=32,ROOM_MS=700,own={};
const inGame=(position,depth)=>Math.min(FUCK_LENGTH,Math.max(-FUCK_LENGTH,-FUCK_LENGTH+2*FUCK_LENGTH*(depth-position)/Math.max(.01,depth)));
function machineOffset(C){
  const id=C?.MemberNumber,t=performance.now();
  if(id===undefined)return null;
  if(id===Player?.MemberNumber)return own.at&&own.connected?inGame(own.p,own.depth):null;
  const v=trackAt(id);
  return v?inGame(v.p,v.depth):null;
}
// Real positions of other players' machines
const tracks=new Map();
function trackAdd(id,m,delay,direct=false){
  if(!validTrack(m))return;
  const t=performance.now(),track=tracks.get(id)??newTrack();
  // A guest gets the same machine directly and through the room: only the direct feed counts then
  if(direct)track.direct=t;else if(t-(track.direct??-Infinity)<3000)return;
  trackPush(track,m,delay);tracks.set(id,track);
}
function trackAt(id){
  const track=tracks.get(id),t=performance.now();
  if(!track)return null;
  if(t-track.seen>8000){tracks.delete(id);return null;}
  return {p:trackPoint(track,t),depth:track.depth,stroke:track.stroke};
}
mod.hookFunction('AssetsItemDevicesFuckMachineScriptDraw',0,(args,next)=>{
  const C=args[0]?.C;
  if(machineOffset(C)!==null){AnimationRequestRefreshRate(C,30);AnimationRequestDraw(C);}
  return next(args);
});
/** The player's own machine: a real sample, position, depth and stroke as rail fractions. */
function machineConnected(on){
  if(!on){own.at=0;clearOutbox();}
  // The timers only run while there is a machine to follow
  if(on&&!samplers.length)samplers=[every(SAMPLE_MS,sample),every(ROOM_MS,sendMotion)];
  if(!on)for(const end of samplers.splice(0))end();
  own.connected=on;
}
function machineMotion(m){
  Object.assign(own,{p:m.position,depth:m.depth,stroke:m.stroke,at:performance.now()});
}
// Samples at a steady pace, sent to the room in small batches and to a guest more often
const outbox={room:[],guest:[]};
function clearOutbox(){for(const list of Object.values(outbox))list.length=0;}
let roomSent={text:'',at:0},samplers=[];
function resetTracks(){
  tracks.clear();clearOutbox();
  roomSent={text:'',at:0};
}
function sample(){
  // Also while it stands still and sends nothing: viewers keep its position
  if(!own.at||!own.connected)return;
  const n=Math.round(own.p*1000);
  for(const list of Object.values(outbox)){list.push(n);if(list.length>40)list.shift();}
}
/** The samples since the last call, for a guest. */
function takeTrack(name){
  const list=outbox[name];
  if(!list.length)return null;
  return {p:list.splice(0),d:Math.round(own.depth*1000),s:Math.round(own.stroke*1000),dt:SAMPLE_MS};
}
function sendMotion(){
  const track=takeTrack('room'),t=performance.now();
  if(!track||!own.connected||!room()||!ServerSocket?.connected||!(ChatRoomCharacter?.length>1))return;
  // A machine standing still is told once, then every few seconds
  const text=JSON.stringify(track),still=track.p.every(n=>n===track.p[0]);
  const same=still&&JSON.stringify({...track,p:[track.p[0]]})===roomSent.text;
  if(same&&t-roomSent.at<4000)return;
  roomSent={text:JSON.stringify({...track,p:[track.p.at(-1)]}),at:t};
  ServerSend('ChatRoomChat',{Type:'Hidden',Content:'BCOSSM3',Dictionary:[{Tag:'BCOSSM3',Text:still?roomSent.text:text}]});
}
ChatRoomRegisterMessageHandler({Description:'BC OSSM motion',Priority:-3,Callback(data,sender){
  if(data.Type!=='Hidden'||data.Content!=='BCOSSM3')return false;
  try{
    const m=JSON.parse(data.Dictionary?.[0]?.Text);
    if(sender?.MemberNumber!==Player.MemberNumber&&eligible(sender.MemberNumber))trackAdd(sender.MemberNumber,m,ROOM_MS+400);
  }catch{}
  return true;
}});
/** Sets the fuck machine of a character to anal or vaginal and tells the room. */
function setMachineZone(C,item,anal){
  if(!anal&&!vagina(C.Appearance))return;
  item.Property={...item.Property,BCOSSM:anal?'anal':undefined};
  if(!anal)delete item.Property.BCOSSM;
  syncMachine(C);
}
function syncMachine(C){
  CharacterRefresh(C,false);
  if(CurrentScreen==='ChatRoom'&&ServerSocket?.connected)ChatRoomCharacterItemUpdate(C,'ItemDevices');
}
// A left and right selector in the item menu, like the game's own selectors.
const machineItem=()=>DialogFocusItem?.Asset?.Name==='FuckMachine'&&!ExtendedItemSubscreen&&!ExtendedItemPermissionMode?DialogFocusItem:null;
// Two tabs: speed with position, and the patterns of the OSSM. The game itself still checks permissions, locks and limits.
const STEPS=[[0,'Off'],[13,'Very low'],[25,'Low'],[38,'Low +'],[50,'Medium'],[63,'Medium +'],[75,'High'],[88,'High +'],[100,'Maximum']];
const TABS=[['speed','Speed & position',[1135,412,360,54]],['patterns','Patterns',[1515,412,345,54]]];
const PER_PAGE=18,cell=(i,step=65)=>[1135+i%3*250,490+Math.floor(i/3)*step,225,50];
let machineTab='speed',patternPage=0;
const machineData=()=>VibratorModeDataLookup.ItemDevicesFuckMachine;
const machineOption=item=>machineData().options[item.Property?.TypeRecord?.[machineData().name]??0]??machineData().options[0];
/** Hides some of the game's own buttons while it draws or handles a click. */
function hiding(test,run){
  const list=machineData().drawData.elementData,old=list.map(e=>e.hidden);
  list.forEach((e,i)=>{if(test(i))e.hidden=true;});
  try{return run();}finally{list.forEach((e,i)=>{e.hidden=old[i];});}
}
// A special mode that is already on stays visible, so it is clear why the machine moves
const hiddenButton=i=>machineTab==='patterns'||!machineData().options[i].Advanced||!$('#showSpecials').checked&&!machineOption(DialogFocusItem).Advanced;
function mayChange(C,item,option){
  if(!C.IsPlayer()&&ServerChatRoomGetAllowItem(Player,C)===false)return false;
  const why=ExtendedItemRequirementCheckMessage(machineData(),C,item,option,machineOption(item),true);
  if(why)DialogExtendedMessage=why;
  return !why;
}
function setMachineSpeed(C,item,speed,label){
  const option=machineData().options[machineBase(speed)],old={BCOSSMSpeed:item.Property?.BCOSSMSpeed,Intensity:item.Property?.Intensity};
  if(!mayChange(C,item,option))return;
  // First the exact speed, so the game sends both in one update. The game keeps the highest Intensity it finds.
  item.Property={...item.Property,BCOSSMSpeed:speed,Intensity:-1};
  if(machineOption(item)!==option){
    TypedItemHandleOptionClick(machineData(),C,option);
    if(machineOption(item)!==option){Object.assign(item.Property,old);return;}
  }else{
    item.Property.Intensity=option.Property.Intensity;
    if(old.BCOSSMSpeed!==speed)syncMachine(C);
  }
  DialogExtendedMessage='Speed: '+label+(speed?' ('+speedText(speed,C.IsPlayer()?ownUnits:shares.get(C.MemberNumber)?.units)+')':'');
}
/** The patterns of the real OSSM when they are known, otherwise those of the standard firmware. */
function machinePatterns(C,item){
  const mine=C.IsPlayer(),share=mine?null:shares.get(C.MemberNumber);
  const list=mine?(socket?patternList:[]):(share?.patterns??[]).filter(p=>typeof p?.name==='string'),real=list.length>0;
  const current=real?list.find(p=>p.idx===(mine?chosenPattern():share.pattern))?.name:undefined;
  return {real,names:real?list.map(p=>p.name).filter(n=>/^[^#]{1,40}$/.test(n)):Object.keys(SENSATION),texts:real?list:[],current:current??machinePattern(item.Property).slice(0,-2)};
}
function setMachinePattern(C,item,name){
  if(!mayChange(C,item,machineOption(item)))return;
  const n=Number(machinePattern(item.Property).slice(-1)||0);
  item.Property={...item.Property,BCOSSMPattern:name+'#'+(n+1)%10};
  syncMachine(C);DialogExtendedMessage='Pattern: '+name;
}
const chosenColor=on=>on?'#888888':'White';
mod.hookFunction('InventoryItemDevicesFuckMachineDraw',0,(args,next)=>{
  const item=machineItem(),C=CharacterGetCurrent?.();
  if(!item||!C)return next(args);
  const result=hiding(hiddenButton,()=>next(args));
  for(const [id,label,at] of TABS)DrawButton(...at,label,machineTab===id?'#b18cff':'White',null,null,machineTab===id);
  if(machineTab==='speed'){
    const option=machineOption(item),speed=option.Advanced?-1:machineSpeed(item.Property);
    STEPS.forEach(([v,label],i)=>DrawButton(...cell(i),label,chosenColor(v===speed),null,null,v===speed));
    if(option.Advanced)DrawTextFit(SPECIALS[option.Name]??'',1500,700,720,'White','Gray');
    DrawText('Position:',1255,SELECTOR[1]+SELECTOR[3]/2,'White','Gray');
    DrawBackNextButton(...SELECTOR,analMachine(item,C.Appearance)?'Anal':'Vaginal','White','',()=>'Vaginal',()=>'Anal',!vagina(C.Appearance));
    return result;
  }
  const {names,real,texts,current}=machinePatterns(C,item),pages=Math.ceil(names.length/PER_PAGE);
  patternPage%=pages;
  names.slice(patternPage*PER_PAGE,(patternPage+1)*PER_PAGE).forEach((name,i)=>DrawButton(...cell(i,60),name,chosenColor(name===current),null,null,name===current));
  const hint=C.IsPlayer()&&!modes.has('machine')?'Turn on Fuck machine in the OSSM panel to use your real OSSM.':
    !real?'Used once a real OSSM is connected.':'Plays on the real OSSM.';
  const text=current?sensationText('',texts.find(p=>p.name===current)?.text):'';
  if(text)DrawTextFit(text,1500,868,720,'White','Gray');
  DrawTextFit(hint,1500,text?905:880,720,'White','Gray');
  if(pages>1)DrawButton(...PAGER,'More patterns ('+(patternPage+1)+'/'+pages+')','White');
  return result;
});
const PAGER=[1385,930,225,50];
mod.hookFunction('InventoryItemDevicesFuckMachineClick',0,(args,next)=>{
  const item=machineItem(),C=CharacterGetCurrent?.();
  if(!item||!C)return next(args);
  const tab=TABS.find(t=>MouseIn(...t[2]));
  if(tab){machineTab=tab[0];return;}
  if(machineTab==='speed'){
    if(MouseIn(...SELECTOR)){
      if(vagina(C.Appearance)&&(C.IsPlayer()||ServerChatRoomGetAllowItem?.(Player,C)!==false))setMachineZone(C,item,!analMachine(item,C.Appearance));
      return;
    }
    const step=STEPS.find((_,i)=>MouseIn(...cell(i)));
    if(step)return setMachineSpeed(C,item,...step);
  }else{
    const {names}=machinePatterns(C,item);
    if(names.length>PER_PAGE&&MouseIn(...PAGER)){patternPage=(patternPage+1)%Math.ceil(names.length/PER_PAGE);return;}
    const name=names.slice(patternPage*PER_PAGE,(patternPage+1)*PER_PAGE).find((_,i)=>MouseIn(...cell(i,60)));
    if(name)return setMachinePattern(C,item,name);
  }
  return hiding(hiddenButton,()=>next(args));
});
// An icon above characters with the add-on: always your own, faded while only you can see it, and players who chose to show theirs.
mod.hookFunction('ChatRoomDrawCharacterStatusIcons',0,(args,next)=>{
  const result=next(args),[C,x,y,zoom]=args,mine=C.IsPlayer();
  if(mine||nearby.has(C.MemberNumber)&&eligible(C.MemberNumber))
    DrawImageEx(ICON,MainCanvas,x+190*zoom,y,{Width:40*zoom,Height:40*zoom,Alpha:mine&&!visibleHere()?.4:1});
  return result;
});

})();
