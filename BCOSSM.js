(async function BCOSSM(){
'use strict';
if(!['https://bondage-europe.com','https://www.bondage-europe.com'].includes(location.origin)||!location.pathname.startsWith('/R135/BondageClub/'))return;
if(typeof GameReadyState==='undefined')return alert('Open Bondage Club R135 first.');
await GameReadyState.load;
if(document.getElementById('bcossm'))return;
const mod=bcModSdk.registerMod({name:'BCOSSM',fullName:'BC OSSM · Next Gen',version:'0.3-beta'});
const ICON='data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22128%22%20height%3D%22128%22%20viewBox%3D%220%200%20128%20128%22%3E%3Cg%20stroke%3D%22%2310131c%22%20stroke-width%3D%223%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M18%2063h92v10H18z%22%20fill%3D%22%23aab4c3%22%2F%3E%3Cpath%20d%3D%22M3%2060l13-5v26L3%2076z%22%20fill%3D%22%2377839a%22%2F%3E%3Crect%20x%3D%2216%22%20y%3D%2250%22%20width%3D%228%22%20height%3D%2236%22%20rx%3D%222%22%20fill%3D%22%23aab4c3%22%2F%3E%3Crect%20x%3D%22104%22%20y%3D%2250%22%20width%3D%228%22%20height%3D%2236%22%20rx%3D%222%22%20fill%3D%22%23aab4c3%22%2F%3E%3Cpath%20d%3D%22M112%2058h13v20h-13z%22%20fill%3D%22%2377839a%22%2F%3E%3Cpath%20d%3D%22M116.500%2058v20M121%2058v20%22%20stroke-width%3D%222%22%2F%3E%3Cpath%20d%3D%22M43%209h42q6%200%207%206l7%2053q2%2019-13%2030L76%20117q-2%203-6%203H58q-4%200-6-3L42%2098Q27%2087%2029%2068l7-53q1-6%207-6z%22%20fill%3D%22%237c3aed%22%2F%3E%3Cpath%20d%3D%22M34%2090h60q-3%205-8%208L76%20117q-2%203-6%203H58q-4%200-6-3L42%2098q-5-3-8-8z%22%20fill%3D%22%234c1d95%22%2F%3E%3C%2Fg%3E%3Cpath%20d%3D%22M44%2017h40%22%20stroke%3D%22%23c4b5fd%22%20stroke-width%3D%224%22%20stroke-linecap%3D%22round%22%2F%3E%3Ccircle%20cx%3D%2264%22%20cy%3D%22103%22%20r%3D%226%22%20fill%3D%22%23a78bfa%22%2F%3E%3Cpath%20d%3D%22M60.500%20103h7%22%20stroke%3D%22%2310131c%22%20stroke-width%3D%222%22%2F%3E%3Cpath%20d%3D%22M50%2053h28m-6-7%207%207-7%207M78%2053H50m6-7-7%207%207%207%22%20fill%3D%22none%22%20stroke%3D%22%2380e7cf%22%20stroke-width%3D%225%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E';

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

function toHex(bytes) {
  let out = '';
  for (const b of bytes) out += b.toString(16).padStart(2, '0');
  return out;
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

const toBase64Url = (bytes) => toBase64(bytes).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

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

/** Compares two strings in time that does not depend on where they differ. */
function sameText(a, b) {
  const x = utf8(String(a));
  const y = utf8(String(b));
  if (x.length !== y.length) return false;
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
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
function equipment(items){
  const result={machine:0,zone:'vaginal',anal:[],vaginal:[]};
  for(const item of items){
    const {Asset:a,Property:p}=item;
    if(a.Name==='FuckMachine'&&a.Group.Name==='ItemDevices'){
      const i=p?.Intensity;
      if(Number.isInteger(i)&&i>=0&&i<=3)result.machine=(i+1)/4;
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

function connectMachine({url,key,code},take,tell,onClose){
    let ws,crypto,auth=false,machine,seen=0,pattern,deadline=0,speed=0,limits,started=false,none,home=0,homing=false,rail=null,patterns=[],current=null,manual=0,canMove=false,pace=0;
    // What the machine really does: its safety limits (fractions of the rail) and the pattern state it reports
    let target=null;
    let safety={depth:1,stroke:1,speed:1},reported=null;
    const opened=Date.now();
    let last=opened,ping=0,closed=false,stopping=false;
    const send=m=>{if(crypto&&ws.readyState===1)ws.send(crypto.encrypt(JSON.stringify(m)));};
    function clearMotion(){
      speed=pace=manual=0;started=false;current=target=null;
    }
    function halt(){
      if(auth)send({type:'stop'});
      deadline=home=0;clearMotion();
    }
    function stopManual(){
      // Firmware pause can finish the last target. An explicit cancellation must abort it.
      stopping=true;halt();tell({manualAborted:true});
    }
    function finish(error,busy=false){
      if(closed)return;
      closed=true;clearInterval(timer);
      try{halt();}catch{}
      if(stopping||auth)error=(error?error+' · ':'')+'Standstill unknown. Verify on the device.';
      if(error)tell({error,busy,operator:busy&&machine&&!machine.you?machine.operator:null});
      ws?.close();onClose();
    }
    function still(){
      return auth&&!stopping&&machine&&machine.moving===false&&Date.now()-seen<2500&&(machine.you||machine.operator==='free')&&
        (['paused','ready'].includes(machine.state)||machine.fault==='homing_failed');
    }
    const ready=()=>still()&&machine.homed===true&&!machine.fault;
    // Activating needs control of a calibrated machine; the first movement still waits for a standstill
    const armable=()=>auth&&!stopping&&machine&&Date.now()-seen<2500&&(machine.you||machine.operator==='free')&&machine.homed===true&&!machine.fault;
    const canHome=()=>still()&&!machine.homed&&!home&&Number.isInteger(none);
    const timer=setInterval(()=>{
      const now=Date.now();
      if(!auth&&now-opened>8000)return finish('OSSM is not responding');
      if(now-last>850||deadline&&now>=deadline||auth&&now-seen>2500)return finish('Connection or session timed out');
      if(home&&now>=home)return finish('Calibration timed out');
      if(auth&&now-ping>=450){send({type:'ping'});ping=now;}
      tell({operator:!machine||now-seen>3000?'unknown':machine.you?'you':machine.operator,ready:!!armable(),canHome:!!canHome(),state:!auth?'Connecting…':stopping?'Stop requested…':home?'Calibrating…':machine?.homed?machine.state:'Not calibrated'});
    },150);
    function command(m){
      if(closed)return;
      try{
        const now=Date.now();
        if(m.type==='stop'){
          if(!auth)return finish('Control not established.');
          stopping=true;halt();return;
        }
        if(manual&&(m.type==='cancel'||m.type==='disarm'))return stopManual();
        if(m.type==='cancel'){
          if(auth&&deadline&&speed)send({type:'pause'});
          clearMotion();return;
        }
        if(m.type==='disarm'){
          if(auth&&deadline)send({type:'pause'});
          clearMotion();deadline=0;return;
        }
        if(Math.abs(now-m.time)>600||!Number.isFinite(m.time)||now-last>850)return finish('Expired command');
        last=now;
        if(m.type==='home'){
          // The firmware homes before it plays. Pattern None then holds still.
          if(!canHome()||deadline)return;
          home=now+60000;homing=false;
          send({type:'set',speed:0});send({type:'play',pattern:none});return;
        }
        if(m.type==='arm'){
          if(!armable()||deadline||![m.depth,m.stroke,m.max].every(n=>Number.isInteger(n)&&n>=1&&n<=100)||m.stroke>m.depth||![1,5,15,30].includes(m.minutes))
            return finish('Check calibration, standstill, depth and stroke.');
          limits=m;deadline=now+m.minutes*60000+500;return;
        }
        if(m.type==='limits'){
          // New limits while active: the machine follows them without stopping
          if(!deadline||![m.depth,m.stroke,m.max].every(n=>Number.isInteger(n)&&n>=1&&n<=100)||m.stroke>m.depth)return;
          if(manual&&m.max<2)return stopManual();
          const retarget=manual&&(pace>m.max||limits.depth!==m.depth||limits.stroke!==m.stroke);
          limits={...limits,depth:m.depth,stroke:m.stroke,max:m.max};
          speed=Math.min(speed,m.max);pace=Math.min(pace,m.max);
          if(speed||manual)send({type:'set',depth:m.depth/100,stroke:m.stroke/100,speed:(manual?pace:speed)/100});
          // Manual velocity is sampled when the target is submitted.
          if(retarget){
            target=Math.max((m.depth-m.stroke)/100,Math.min(m.depth/100,target));
            send({type:'move',position:target});manual=now;
          }
          return;
        }
        if(m.type==='move'){
          // A manual position, as a fraction of the stroke: 0 shallowest, 1 deepest. The firmware keeps it within the stroke too.
          if(!deadline||now>=deadline||!canMove||limits.max<2||!Number.isFinite(m.position)||m.position<0||m.position>1||!Number.isInteger(m.speed)||m.speed<1||m.speed>limits.max)return;
          if(!manual&&!speed&&!ready())return;
          if(!manual||m.speed!==pace)send({type:'set',depth:limits.depth/100,stroke:limits.stroke/100,speed:m.speed/100,sensation:0});
          const shallow=(limits.depth-limits.stroke)/100;
          target=Math.round((shallow+m.position*limits.stroke/100)*1000)/1000;
          send({type:'move',position:target});
          manual=now;pace=m.speed;speed=0;started=false;current=null;return true;
        }
        if(m.type!=='tick'||!deadline)return;
        if(now>=deadline||!Number.isInteger(m.speed)||m.speed<0||m.speed>limits.max)return finish('Invalid speed');
        const want=Number.isInteger(m.pattern)&&patterns.some(p=>p.idx===m.pattern)?m.pattern:pattern;
        // Manual moves hold their position for a moment before a pause
        if(manual&&!m.speed&&(now-manual<1500||seen<manual||machine?.moving!==false))return;
        if(speed===m.speed&&(!m.speed||want===current)&&!manual)return;
        if(!m.speed){send({type:'pause'});if(manual)tell({manualDone:true});clearMotion();}
        else if(!speed&&!manual){
          if(!ready())return;
          send({type:'set',depth:limits.depth/100,stroke:limits.stroke/100,speed:m.speed/100,sensation:0});
          // Some v2 engines ignore play for the already selected paused pattern.
          send(machine.state==='paused'&&machine.pattern===want?{type:'resume'}:{type:'play',pattern:want});
          current=want;
        }else if(manual||want!==current){
          send({type:'set',depth:limits.depth/100,stroke:limits.stroke/100,speed:m.speed/100});
          send({type:'play',pattern:want});current=want;manual=pace=0;target=null;tell({manualDone:true});
        }else send({type:'set',speed:m.speed/100});
        speed=m.speed;
      }catch{finish('Invalid command');}
    }
    try{ws=new WebSocket(url);}catch{return finish('WebSocket blocked. Check local network access and the OSSM address.');}
    ws.binaryType='arraybuffer';
    ws.onclose=ws.onerror=()=>finish('Connection failed. Check Wi-Fi, local network access and the device address.');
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
          canMove=msg.manual===true||msg.features.includes('manual');
          patterns=msg.patterns.filter(p=>Number.isInteger(p.idx)&&typeof p.name==='string'&&p.name!=='None').map(p=>({idx:p.idx,name:p.name.slice(0,40)}));
          tell({patterns,pattern,manual:canMove});
          if(!Number.isInteger(pattern)||!msg.features.includes('machine'))return finish('Unsupported firmware');
          send({type:'auth',code,take});
        }
        if(msg.type==='auth'){
          if(!msg.ok&&['busy','taken','moving'].includes(msg.reason))return finish('The M5 or another app controls the machine. Select Take over to pause it and control it here.',true);
          if(!msg.ok)return finish('Control unavailable: '+msg.reason);
          auth=true;seen=Date.now();
        }
        // After homing the status carries the measured rail, which replaces the one from hello
        if(msg.type==='status'&&Number.isFinite(msg.minPosition)&&msg.maxPosition>msg.minPosition)rail=[msg.minPosition,msg.maxPosition];
        if(msg.type==='limits'&&[msg.depth,msg.stroke].every(Number.isFinite))safety={depth:msg.depth,stroke:msg.stroke,speed:msg.speed??1};
        if(msg.type==='state'&&[msg.depth,msg.stroke].every(Number.isFinite))reported=msg;
        if(msg.type==='motion'&&rail&&Number.isFinite(msg.position)){
          // The same sums as the firmware: the depth and stroke it really uses, within its safety limits
          const depth=Math.min(reported?.depth??(limits?limits.depth/100:1),safety.depth,1);
          const stroke=Math.min(reported?.stroke??(limits?limits.stroke/100:1),safety.stroke,depth);
          tell({motion:Math.min(1,Math.max(0,(msg.position-rail[0])/(rail[1]-rail[0]))),depth,stroke,manual:!!manual});
        }
        if(msg.type==='machine'){
          if(Number.isInteger(machine?.seq)&&Number.isInteger(msg.seq)&&msg.seq<=machine.seq)return;
          machine=msg;seen=Date.now();
          if(stopping&&msg.moving===false&&!msg.fault&&['paused','ready'].includes(msg.state)){
            stopping=false;tell({standstill:true});
          }
          if(home){
            if(!msg.you&&msg.operator!=='free')return finish('Someone else took control');
            if(msg.state==='homing')homing=true;
            if(msg.fault&&(homing||msg.fault!=='homing_failed'))return finish('Calibration failed: '+msg.fault);
            if(msg.homed&&msg.state==='active')send({type:'pause'});
            if(msg.homed&&msg.state==='paused'&&!msg.moving)home=0;
          }
          if(deadline&&(msg.fault||!msg.homed||(!msg.you&&msg.operator!=='free')))return finish('Machine unavailable');
          if(speed&&msg.state==='active')started=true;
          if(started&&speed&&['paused','ready'].includes(msg.state))return finish('Stopped externally');
        }
        if(msg.type==='control')auth=false;
        if(msg.type==='control'||msg.type==='error')finish('Control stopped: '+(msg.code||msg.state));
      }catch{finish('Check the OSSM key and protocol version');}
    };
      return {command,close:()=>finish()};
}

/** Transparent overlay over the game that shows the OSSM rail and where the rod is right now. */
const overlay=(()=>{
  const KEY='bcossm.v4.overlay';
  const box=document.createElement('div');
  box.id='bcossm-overlay';document.body.append(box);
  const root=box.attachShadow({mode:'closed'});
  root.innerHTML=`<style>
:host{all:initial;position:fixed;left:50%;bottom:18px;transform:translateX(-50%);width:min(560px,70vw);z-index:2147483646;pointer-events:none;font:12px system-ui}
svg{width:100%;height:auto;display:block;filter:drop-shadow(0 4px 10px #0009)}
p{margin:0;text-align:center;color:#e9ddff;text-shadow:0 1px 3px #000}
nav{position:absolute;top:0;left:0;display:flex;gap:4px;pointer-events:auto;opacity:.35;transition:opacity .2s}:host(:hover) nav,nav:hover{opacity:1}
button{all:unset;cursor:pointer;background:#1c1530cc;color:#e9ddff;border:1px solid #9b6bff;border-radius:6px;width:24px;height:24px;text-align:center;line-height:22px;font:14px system-ui}
#grip{cursor:grab;touch-action:none}#grip:active{cursor:grabbing}
[hidden]{display:none!important}
</style>
<svg viewBox="0 0 1000 220" aria-hidden="true">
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
<g transform="translate(840 0)"><rect x="-10" y="68" width="30" height="46" rx="6" fill="#3c3c4a"/>
<rect x="0" y="30" width="125" height="122" rx="22" fill="url(#body)" stroke="#c7a8ff" stroke-width="2"/>
<rect x="25" y="22" width="80" height="138" rx="18" fill="url(#body)" stroke="#d4bcff" stroke-width="2"/>
<rect x="55" y="36" width="20" height="6" rx="3" fill="#5ef0c6"/>
<path d="M50 70v45M60 70v45M70 70v45M80 70v45" stroke="#3a1680" stroke-width="5" stroke-linecap="round"/>
<circle cx="15" cy="48" r="5" fill="#ddd"/><circle cx="110" cy="48" r="5" fill="#ddd"/><circle cx="15" cy="135" r="5" fill="#ddd"/><circle cx="110" cy="135" r="5" fill="#ddd"/></g>
</svg><p id="label"></p><nav><button id="grip" title="Drag to move" aria-label="Move overlay">✥</button><button id="hide" title="Hide overlay" aria-label="Hide overlay">×</button></nav>`;
  const $=q=>root.getElementById(q);
  const START=820,END=90,LEN=START-END;
  $('ticks').innerHTML=Array.from({length:21},(_,i)=>{const x=END+LEN*i/20;return `<line x1="${x}" x2="${x}" y1="170" y2="${i%5?182:188}"/>`;}).join('');
  const PLACE='bcossm.v4.overlayPlace';
  try{const at=JSON.parse(localStorage.getItem(PLACE));if(Number.isFinite(at?.x)&&Number.isFinite(at?.y))place(at.x,at.y);}catch{}
  function place(left,top){
    left=Math.min(Math.max(0,left),innerWidth-40);top=Math.min(Math.max(0,top),innerHeight-40);
    Object.assign(box.style,{left:left+'px',top:top+'px',bottom:'auto',transform:'none'});
    return {x:left,y:top};
  }
  $('grip').onpointerdown=e=>{
    e.preventDefault();$('grip').setPointerCapture(e.pointerId);
    const r=box.getBoundingClientRect(),dx=e.clientX-r.left,dy=e.clientY-r.top;
    let at=null;
    $('grip').onpointermove=m=>{at=place(m.clientX-dx,m.clientY-dy);};
    $('grip').onpointerup=()=>{$('grip').onpointermove=$('grip').onpointerup=null;if(at)try{localStorage.setItem(PLACE,JSON.stringify(at));}catch{}};
  };
  $('hide').onclick=()=>{api.enabled=false;onToggle?.(false);};
  let onToggle=null;
  const x=p=>START-LEN*Math.min(1,Math.max(0,p));
  let follow=null,enabled=true;try{enabled=localStorage.getItem(KEY)!=='off';}catch{}
  let real=null,label='';
  function frame(time){
    let p=null,lo=0,hi=0;
    if(real&&time-real.at<1500){p=real.position;lo=real.lo;hi=real.hi;}
    else{const v=follow?.();if(v){p=v.p;lo=v.lo;hi=v.hi;label=v.label||'';}}
    box.hidden=!enabled||p===null;
    if(!box.hidden){
      $('tip').setAttribute('transform',`translate(${x(p)} 0)`);
      $('rodBar').setAttribute('x',x(p));$('rodBar').setAttribute('width',START+20-x(p));
      // The box fits the whole tip at both ends; the line under it marks the limits exactly
      $('zone').setAttribute('x',x(hi)-26);$('zone').setAttribute('width',Math.max(0,x(lo)-x(hi)+44));
      $('zoneLine').setAttribute('x',x(hi));$('zoneLine').setAttribute('width',Math.max(2,x(lo)-x(hi)));
      $('label').textContent=label;$('label').hidden=!label;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  const api={
    /** Called when the overlay hides itself, so the panel can follow. */
    set ontoggle(f){onToggle=f;},
    /** A real sample from the machine: position and limits as fractions of the rail. */
    real(position,lo,hi,text){real={position,lo,hi,at:performance.now()};label=text||'';},
    /** Another machine to show while this player has none: a function that returns {p,lo,hi,label} or null. */
    follow(f){follow=f;},
    clear(){real=null;},
    get enabled(){return enabled;},
    set enabled(on){enabled=on;try{localStorage.setItem(KEY,on?'on':'off');}catch{}},
  };
  return api;
})();

const isIPv4=s=>s.split('.').length===4&&s.split('.').every(x=>Number(x)<=255&&String(Number(x))===x&&Number(x)>=0);
function validate(data){
  const host=String(data.host||'').trim().toLowerCase();
  const [name,port,extra]=host.split(':');
  const local=isIPv4(name)?/^(10\.|127\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|169\.254\.)/.test(name):
    /^[a-z0-9][a-z0-9-]*(?:\.local)?$/.test(name)&&/[a-z]/.test(name);
  if(!local||extra!==undefined||port!==undefined&&(!/^\d{1,5}$/.test(port)||+port<1||+port>65535))
    throw Error('Enter a local hostname or IP address.');
  if(typeof data.key!=='string'||!/^[-_A-Za-z0-9]{43}$/.test(data.key))throw Error('The key must contain 43 characters.');
  if(typeof data.code!=='string'||!/^\d{6}$/.test(data.code))throw Error('Enter six digits.');
  return {host,url:'ws://'+host+'/ws',key:data.key,code:data.code};
}

const host=document.createElement('div');
host.id='bcossm';document.body.append(host);
const ui=host.attachShadow({mode:'closed'});
ui.innerHTML=`
<style>
:host{all:initial;position:fixed;right:14px;bottom:14px;z-index:2147483647;font:14px/1.45 system-ui;color:#e8eefb}
*{box-sizing:border-box}section{width:min(360px,94vw);max-height:calc(100dvh - 90px);overflow:auto;background:#111927;border:1px solid #42506a;border-radius:18px;padding:16px;box-shadow:0 12px 50px #0007;margin-bottom:8px}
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
video{width:100%;max-height:160px;border-radius:10px}select{width:100%}label select{width:60%}#log,.log{white-space:pre-wrap;overflow-wrap:anywhere;max-height:130px;overflow:auto}
[hidden]{display:none!important}#operator{display:flex;align-items:center;gap:6px;margin:0 0 6px;font-size:13px}#operator svg{width:12px;height:12px}#operator.you{color:#86e4cd}#operator.other{color:#ffb86b}.row>*{flex:1}#state{color:#86e4cd}
#watch.mini{position:fixed;left:16px;bottom:20px;width:min(34vw,340px);max-height:38vh;background:#101622;border:2px solid #80e7cf;border-radius:12px}
#hold{touch-action:none;user-select:none}#hold:active{background:#80e7cf;color:#101622}
#exchange input,#webAddress input{width:100%;margin:6px 0}
.spot{margin:10px 0}.stick{margin-top:4px;touch-action:none;user-select:none;cursor:grab;border-radius:10px;background:#1a2333;outline-offset:2px}.stick:active{cursor:grabbing}.stick svg{display:block;width:100%;height:auto}
</style>
<section hidden>
<header><h3><img src="${ICON}" alt="">OSSM · Next Gen</h3><button id="close" aria-label="Close">×</button></header>
<div id="incoming" hidden><p id="request"></p><div class="row"><button id="accept" class="primary">Accept</button><button id="deny">Decline</button></div></div>
<div id="shared" hidden><b>Controls shared with you</b><select id="hosts" aria-label="Player"></select>
<label>Speed<input id="hostPower" type="range" min="1" max="100" value="25"><output>25%</output></label>
<label>Pattern<select id="hostPattern"></select></label>
<div class="row"><button id="hostPlay" class="primary">Start pattern</button><button id="hostStop">Stop motion</button></div>
<div class="spot"><b>Manual position</b><div id="hostSpot" class="stick"></div></div><p id="hostInfo"></p>
<button id="watchRoom" hidden>Watch camera</button><video id="roomVideo" autoplay muted playsinline hidden></video>
<p id="roomLog" class="log" hidden></p><div id="roomSay" class="row" hidden><input maxlength="250" placeholder="Message"><button>Send</button></div></div>
<div id="viewer" hidden><p id="guestInfo"></p><video id="watch" hidden autoplay muted playsinline></video>
<button id="pip" hidden>Picture-in-picture</button>
<div id="remote" hidden><label>Speed<input id="power" type="range" min="1" max="100" value="25"><output>25%</output></label>
<label>Pattern<select id="guestPattern"></select></label>
<div class="row"><button id="guestPlay" class="primary">Start pattern</button><button id="pause">Stop motion</button></div>
<div class="spot"><b>Manual position</b><div id="guestSpot" class="stick"></div></div>
<button id="hold">Hold to move</button></div>
<button id="leave">Leave</button></div><main><p id="state"></p><p id="operator" role="status" hidden><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 6a2.6 2.6 0 1 0 0-5.2A2.6 2.6 0 0 0 6 6Zm-5 5.4a5 4.4 0 0 1 10 0Z" fill="currentColor"/></svg>Operated by <b></b></p>
<details id="settings" open><summary>Connection settings</summary>
<div id="fields">
<label>Host or IP<input id="address" value="ossm.local" autocomplete="off"></label>
<label>Key<input id="secret" type="password" placeholder="Key or M5 link" autocomplete="new-password"></label>
<label>Code<input id="pin" type="password" placeholder="6 digits" maxlength="6" autocomplete="new-password"></label>
<label>Remember on this device<input id="remember" type="checkbox" checked></label>
<small>Saved unencrypted in this browser. Other add-ons on this site can read it.</small>
<div class="row"><button id="apply">Save</button><button id="forget">Forget</button></div>
</div>
</details><div class="row"><button id="connect">Connect</button><button id="arm" class="primary">Activate</button></div>
<div class="row"><button id="take" hidden>Take over</button><button id="home" hidden>Calibrate</button></div>
<p id="note">Test unloaded first. Keep the hardware emergency stop within reach.</p>
<div id="own" hidden><div class="grid"><button data-mode="machine">Fuck machine</button><button data-mode="anal">Anal</button><button data-mode="vaginal">Vaginal</button><button data-mode="dick">Dick stroke</button></div>
<p id="seen">No game action detected yet.</p>
<label>Pattern<select id="pattern"><option value="">Simple Stroke</option></select></label>
<label>Depth<input id="depth" type="range" min="1" max="100" value="10"><output></output></label>
<label>Stroke length<input id="length" type="range" min="1" max="100" value="10"><output></output></label>
<label>Max speed<input id="speed" type="range" min="1" max="100" value="10"><output></output></label>
<label>Duration<input id="duration" type="range" min="1" max="10" value="2"><output></output></label>
<label>Stay active for<select id="minutes"><option value="1">1 minute</option><option value="5" selected>5 minutes</option><option value="15">15 minutes</option><option value="30">30 minutes</option></select></label>
<button id="try">Test movement for 1 second</button>
<details id="sharing"><summary>Share controls</summary>
<label>Who can control<select id="access"><option value="room">Everyone in the room</option><option value="friends">Friends only</option><option value="invited">Only the player I invite</option></select></label>
<small>Applies to game actions and shared controls. Toys and the in-game fuck machine follow your item permissions in the game. Blocked players never have access.</small>
<div id="roomShare"><p>Players with BC OSSM get your modes and a speed slider, within your limits.</p><label>Include camera (no audio)<input id="roomCamera" type="checkbox"></label>
<label>Allow chat<input id="roomChat" type="checkbox"></label>
<label>Take turns<select id="turns"><option value="0" selected>Off · everyone at once</option><option value="30">30 seconds each</option><option value="60">1 minute each</option><option value="120">2 minutes each</option><option value="300">5 minutes each</option></select></label>
<button id="shareRoom" class="primary">Start sharing</button><p id="viewerCount"></p>
<p id="hostLog" class="log" hidden></p><div id="hostSay" class="row" hidden><input maxlength="250" placeholder="Message to viewers"><button>Send</button></div></div>
<div id="inviteBox" hidden><p>Select a player. If their add-on does not reply in three seconds, they get a private link containing network details. The guest can see your IP address and record video.</p>
<select id="who"></select>
<select id="route" aria-label="Guest access"><option value="auto" selected>Detect automatically</option><option value="internal">In game · with add-on</option><option value="external">Guest page · without add-on</option></select>
<div id="webAddress" hidden><input id="page" placeholder="Optional · https://…/Gast.html"><small>Leave blank for the default guest page. The code exchanges network details. Only use a trusted page.</small></div>
<div id="exchange" hidden><input id="ticket" readonly aria-label="Guest invitation"><button id="copyTicket">Copy invitation</button>
<p>The guest replies by whisper. You can also paste the reply here, one part at a time.</p>
<input id="reply" placeholder="BCA1.…"><button id="submitReply">Apply reply</button></div>
<label>Include camera (no audio)<input id="camera" type="checkbox"></label>
<label>Allow chat<input id="chat" type="checkbox"></label>
<label>Allow control<input id="control" type="checkbox" checked></label>
<div class="row"><button id="invite">Invite</button><button id="revoke" disabled>Revoke</button></div>
<div id="verify" hidden><p>Ask the player to whisper the code back. Verify their member number.</p><div class="row"><input id="code" inputmode="numeric" maxlength="6" placeholder="6 digits"><button id="allow">Allow access</button></div></div>
<video id="preview" autoplay muted playsinline hidden></video></div>
<p id="share"></p></details></div></main>
<label>Show OSSM overlay in the game<input id="overlay" type="checkbox"></label>
<form hidden><p id="log"></p><div class="row"><input maxlength="250" placeholder="Message"><button>Send</button></div></form>
</section>
<nav><button id="open" aria-expanded="false"><img src="${ICON}" alt=""><span>OSSM</span></button><button id="stop">STOP</button></nav>`;
const $=q=>ui.querySelector(q), modes=new Set(), now=()=>performance.now();
let socket,drive,armed=0,previous,pulses={},session,scope='',partner,lastTick=now();
const MODES={machine:'Fuck machine',anal:'Anal',vaginal:'Vaginal',dick:'Dick stroke'};
const knownModes=list=>Array.isArray(list)?Object.keys(MODES).filter(k=>list.includes(k)):[];
let joined=new Map(),turn=null,sharing=false,shareKey='',told=new Map(),lastTold=0,nextMove=new Map(),shares=new Map(),confirmHome=0,canHome=false;
const seen=t=>$('#seen').textContent=t;
const note=t=>$('#note').textContent=t;
let credentials,game={room:''},heartbeat=0;
const room=()=>now()-heartbeat<850&&game.room||'';
const present=id=>game.people?.some(c=>c.MemberNumber===id);
const blocked=id=>game.blocked?.includes(id)||Player?.BlackList?.includes(id)||Player?.GhostList?.includes(id);
const eligible=id=>!!room()&&present(id)&&!blocked(id);
const validSession=s=>session===s&&!!s&&!document.hidden&&room()===scope&&eligible(s.id)&&now()<s.until;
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
  const data=validate({host:$('#address').value,key:$('#secret').value.trim()||credentials?.key,code:$('#pin').value||credentials?.code});
  if($('#remember').checked)localStorage.setItem(storeName,JSON.stringify({host:data.host,key:data.key,code:data.code}));
  else localStorage.removeItem(storeName);
  configured(data,'Configured for '+data.host+'. Click Connect.');
}
$('#secret').oninput=()=>{
  const text=$('#secret').value.trim();
  if(!/^https?:\/\//i.test(text))return;
  try{
    const url=new URL(text),values=new URLSearchParams(url.hash.slice(1));
    if(!values.has('key'))throw Error();
    $('#address').value=url.host;$('#secret').value=values.get('key');$('#pin').value=values.get('code')||'';
  }catch{note('Check the viewer link.');}
};
localStorage.removeItem('bcossm.v3.encrypted');
try{
  const saved=JSON.parse(localStorage.getItem(storeName));
  if(saved)configured(saved,'Saved connection loaded. Click Connect.');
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
function halt(message,hard=false){
  const running=armed;
  armed=0;pulses={};resetRemote();requested=0;
  if(session?.activeControl)session.refresh=0;
  if(hard&&socket){drive=canHome=false;machineState='Stop requested…';}
  note(hard&&socket?[message,'Stop requested. Verify standstill.'].filter(Boolean).join(' · '):message);
  if(running||hard)transmit({type:hard?'stop':'disarm'});
}
function stop(message=''){
  halt(message,true);
  cancelHost();endSharing();revoke();dismiss();leaveRoom(true);
}
$('#stop').onclick=()=>stop();

window.addEventListener('keydown',e=>{if(e.key==='Escape')stop();},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop('Tab hidden');});
window.addEventListener('pagehide',()=>{stop();socket?.close();});
for(const b of ui.querySelectorAll('[data-mode]')){
  b.setAttribute('aria-pressed','false');
  b.onclick=()=>{
    halt('Modes changed. Activate again.');
    const key=b.dataset.mode;
    if(modes.has(key))modes.delete(key);else modes.add(key);
    b.setAttribute('aria-pressed',String(modes.has(key)));
  };
}
for(const input of ui.querySelectorAll('[type=range]')){
  if(['power','hostPower'].includes(input.id)){input.oninput=()=>input.nextElementSibling.textContent=input.value+'%';continue;}
  const show=()=>input.nextElementSibling.textContent=input.value+(input.id==='duration'?' s':'%');
  show();input.oninput=()=>{
    show();
    if(input.id==='duration')return;
    // The stroke never goes past the depth
    if(value('length')>value('depth')){$('#length').value=$('#depth').value;$('#length').nextElementSibling.textContent=$('#length').value+'%';}
    if(armed)transmit({type:'limits',depth:value('depth'),stroke:value('length'),max:value('speed')});
  };
}
/** A dildo to drag between out (left) and deep (right). Has value 0-100 and calls oninput while it moves. */
function stick(el){
  el.tabIndex=0;el.setAttribute('role','slider');el.setAttribute('aria-valuemin','0');el.setAttribute('aria-valuemax','100');
  el.innerHTML=`<svg viewBox="0 0 320 64" aria-hidden="true">
<text x="10" y="14" fill="#b4c3d9" font-size="11" font-family="system-ui">◀ OUT</text>
<text x="310" y="14" fill="#b4c3d9" font-size="11" font-family="system-ui" text-anchor="end">DEEP ▶</text>
<rect x="20" y="38" width="280" height="4" rx="2" fill="#34415a"/><rect class="fill" x="20" y="38" height="4" rx="2" fill="#80e7cf"/>
<g class="toy"><rect x="-84" y="28" width="12" height="24" rx="4" fill="#6b32d6"/><rect x="-74" y="33" width="64" height="14" rx="7" fill="#b18cff"/>
<ellipse cx="-8" cy="40" rx="12" ry="9" fill="#c9a8ff"/><path d="M-60 36c8 3 16 3 24 0M-44 44c8 3 16 3 24 0" stroke="#8f5cf0" stroke-width="2" fill="none"/></g>
<text class="pct" x="160" y="62" fill="#e8eefb" font-size="10" font-family="system-ui" text-anchor="middle"></text></svg>`;
  let current=0;
  const draw=()=>{
    const x=20+280*current/100;
    el.querySelector('.toy').setAttribute('transform',`translate(${Math.max(x,96)} 0)`);
    el.querySelector('.fill').setAttribute('width',x-20);
    el.querySelector('.pct').textContent=current+'% deep';el.setAttribute('aria-valuenow',current);
  };
  Object.defineProperty(el,'value',{get:()=>String(current),set:v=>{current=Math.min(100,Math.max(0,Math.round(Number(v)||0)));draw();}});
  const at=e=>{const r=el.getBoundingClientRect();el.value=((e.clientX-r.left)/r.width*320-20)/280*100;el.oninput?.();};
  el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);at(e);el.onpointermove=at;};
  el.onpointerup=el.onpointercancel=el.onlostpointercapture=()=>{el.onpointermove=null;};
  el.onkeydown=e=>{const step={ArrowLeft:-5,ArrowDown:-5,ArrowRight:5,ArrowUp:5}[e.key];if(step){e.preventDefault();el.value=current+step;el.oninput?.();}};
  draw();
}
stick($('#hostSpot'));stick($('#guestSpot'));
let machineState='Offline',operator=null,requested=0,patternList=[],canManual=false,live=null;
/** Fills a pattern list, keeping the choice when it is still there. */
function fillPatterns(select,list,chosen){
  if(!Array.isArray(list))return;
  const key=JSON.stringify(list);
  if(select.dataset.list!==key){
    const old=select.value;select.dataset.list=key;
    select.replaceChildren(...list.filter(p=>Number.isInteger(p?.idx)&&typeof p.name==='string').map(p=>new Option(p.name.slice(0,40),p.idx)));
    if(list.some(p=>String(p.idx)===old))select.value=old;
  }
  if(chosen!==undefined&&document.activeElement!==select&&ui.activeElement!==select&&list.some(p=>p.idx===chosen))select.value=String(chosen);
}
const chosenPattern=()=>Number.isInteger(Number($('#pattern').value))&&$('#pattern').value!==''?Number($('#pattern').value):undefined;
// Remote pulses are independent of game actions, including when both use the same mode.
const remotePulses=new Map();
let manualOwner=null,manualUntil=0,activation=0,activatedAt=0;
function resetRemote(){
  manualOwner=null;manualUntil=0;remotePulses.clear();nextMove.clear();
}
function remotePulse(id,kind,factor,ms){
  if(armed<=now())return;
  remotePulses.set(id,{kind,factor,end:now()+ms});
}
function strengthAt(time){
  if(armed<=time||time<manualUntil)return 0;
  let strength=modes.has('machine')?game.items.machine:0;
  for(const p of Object.values(pulses))if(p.end>time)strength=Math.max(strength,p.factor);
  for(const p of remotePulses.values())if(p.end>time)strength=Math.max(strength,p.factor);
  return strength;
}
function manualMove(position,power,who){
  if(armed<=now()||!socket||!canManual||!Number.isFinite(position)||position<0||position>1||!Number.isInteger(power)||power<1||power>100)return;
  if(value('speed')<2){remoteStop(who);return seen('Manual movement requires a maximum speed of at least 2%.');}
  remotePulses.delete(who);
  const accepted=transmit({type:'move',position,speed:Math.max(2,Math.round(power/100*value('speed')))});
  if(!accepted){
    if(manualOwner===null&&!strengthAt(now()))transmit({type:'cancel'});
    return seen('Manual command skipped. Wait for standstill and try again.');
  }
  manualOwner=who;manualUntil=now()+1500;
  seen('Manual control by #'+who+' · '+Math.round(position*100)+'%');
}
function remoteStop(id){
  const hadPulse=remotePulses.delete(id),manual=manualOwner===id;
  nextMove.delete(id);
  if(!manual&&!hadPulse)return;
  if(manual){manualOwner=null;manualUntil=0;}
  // Explicit cancellation must not wait for the manual hold or the next 150 ms tick.
  const other=manualOwner!==null||strengthAt(now())>0;
  if(manual||!other)transmit({type:'cancel'});
  seen('Commands from #'+id+' cancelled.'+(other&&armed?' Another motion source remains active.':''));
}
function endSharing(){
  if(!sharing)return;
  sharing=false;turn=null;joined.clear();
  const manual=manualOwner!==null,active=remotePulses.size>0;
  resetRemote();
  if(manual||active&&!strengthAt(now()))transmit({type:'cancel'});
  closeViewers();
}
function remotePattern(id,idx){
  if(!patternList.some(p=>p.idx===idx))return;
  $('#pattern').value=String(idx);
  seen('#'+id+' chose pattern '+patternList.find(p=>p.idx===idx).name);
}
const OPERATORS={you:'You',free:'Nobody',m5:'M5 remote',ble:'Bluetooth remote',viewer:'Live viewer (ossm.local)',ost:'OSSM Streaming Tools',app:'Another app',unknown:'Unknown'};
function transmit(data){
  if(socket)try{return socket.command({...data,time:Date.now()});}catch{socket?.close();}
}
function disconnect(){
  socket=null;drive=canHome=false;sharing=false;machineState='Offline';
  armed=0;pulses={};resetRemote();revoke();dismiss();closeViewers();
  live=null;machineConnected(false);overlay.clear();
}
$('#connect').onclick=()=>{
  if(socket){operator=null;stop();socket?.close();return;}
  connect(false);
};
$('#take').onclick=()=>{if(!socket)connect(true);};
$('#home').onclick=()=>{
  if(!canHome)return;
  if(confirmHome<now()){confirmHome=now()+6000;return note('The rail moves over its full length. Is it clear, without attachment or body contact? Click again to start.');}
  confirmHome=0;note('Calibrating. STOP or Escape stops it.');transmit({type:'home'});
};
function connect(take){
  $('#take').hidden=true;operator=null;
  try{if(!credentials||$('#secret').value||$('#pin').value)saveSettings();}
  catch(e){$('#settings').open=true;return note(e.message);}
  machineState='Connecting…';
  socket=connectMachine(credentials,take,m=>{
    if(m.manualDone){manualOwner=null;manualUntil=0;return;}
    if(m.manualAborted){
      drive=canHome=false;armed=requested=0;pulses={};resetRemote();
      machineState='Stop requested…';note('Manual stop requested. Verify standstill before recalibrating.');
      if(session?.activeControl)session.refresh=0;
      return;
    }
    if(m.standstill){note('Stopped · standstill reported by device.');return;}
    if('motion' in m){
      live={depth:m.depth,stroke:m.stroke};
      machineMotion({position:m.motion,depth:m.depth,stroke:m.stroke});
      return overlay.real(m.motion,m.depth-m.stroke,m.depth,'Your OSSM · live'+(m.manual?' · manual':''));
    }
    if(m.patterns){patternList=m.patterns;fillPatterns($('#pattern'),m.patterns,m.pattern);canManual=m.manual;return;}
    if(m.error){operator=m.operator;note(m.error);$('#take').hidden=!m.busy;return;}
    machineState=m.state;operator=m.operator;drive=m.ready;canHome=m.canHome;
  },disconnect);
}
$('#arm').onclick=()=>{
  if(armed)return halt('Pause requested');
  if(!drive||!socket||!room()||document.hidden||(!modes.size&&!session?.activeControl&&!sharing))return note(canHome?'Calibrate first.':'Connect, enter a room and select a mode or share your controls.');
  if(value('length')>value('depth'))return note('Stroke length cannot exceed depth.');
  transmit({type:'arm',depth:value('depth'),stroke:value('length'),max:value('speed'),minutes:value('minutes')});
  if(!socket)return;
  activation++;activatedAt=now();
  if(session?.activeControl)session.refresh=0;
  previous=game.items;armed=activatedAt+value('minutes')*60000;note('Active. Game actions can now trigger movement.');
};
function pulse(key,factor,ms=value('duration')*1000,from=null){
  if(armed>now()&&(key==='test'||modes.has(key)))pulses[key]={factor,end:now()+ms,from};
}
function allowed(id){
  if(!eligible(id))return false;
  if(session?.id===id&&session.activeControl)return true;
  const who=$('#access').value;
  return who==='room'||who==='friends'&&!!game.friends?.includes(id);
}
/** A move from a guest or another player: one of the active modes, or a short one without a mode. */
function remoteMove(id,m){
  if(armed<=now())return;
  if(m.play===true){
    if(!Number.isInteger(m.power)||m.power<1||m.power>100)return;
    if(Number.isInteger(m.pattern)&&String(m.pattern)!==$('#pattern').value)remotePattern(id,m.pattern);
    if(remotePulses.get(id)?.factor!==m.power/100)seen('#'+id+' plays at '+m.power+'%'+(armed?' · moving':' · click Activate first'));
    manualOwner=null;manualUntil=0;remotePulse(id,'play',m.power/100,4500);return;
  }
  if(Number.isInteger(m.pattern))return remotePattern(id,m.pattern);
  if(Number.isFinite(m.move))return manualMove(m.move,m.power,id);
  if(!Number.isInteger(m.power)||m.power<1||m.power>100||m.mode!==undefined&&!modes.has(m.mode))return;
  if(now()<(nextMove.get(id)??0))return;
  nextMove.set(id,now()+400);
  seen('Remote control by #'+id+(m.mode?' → '+MODES[m.mode]:'')+(armed?' · moving':' · click Activate first'));
  remotePulse(id,'pulse',m.power/100,m.mode?value('duration')*1000:1000);
}
/** With turns on, players with the add-on control one after another, in the order they joined. */
function rotate(){
  const length=value('turns')*1000;
  const queue=[...joined.entries()].filter(([id])=>present(id)&&allowed(id)).sort((a,b)=>a[1]-b[1]).map(([id])=>id);
  if(!sharing||!length||!queue.length){if(turn)newTurn(null);return;}
  if(turn&&queue.includes(turn.id)&&now()<turn.ends)return;
  const next=turn&&queue.includes(turn.id)?queue[(queue.indexOf(turn.id)+1)%queue.length]:queue[0];
  newTurn(next,length);
}
function newTurn(id,length=0){
  // The one whose turn ended stops moving the machine
  if(turn)remoteStop(turn.id);
  if(id!==null)for(const other of [...remotePulses.keys(),manualOwner])if(other!==null&&other!==id)remoteStop(other);
  turn=id===null?null:{id,ends:now()+length,wall:Date.now()+length};
  if(turn)seen('Turn of '+(game.people.find(c=>c.MemberNumber===id)?.Name??'')+' #'+id+' · '+length/1000+' s');
}
/** Tells one player per turn what is shared, so the game server is not flooded. */
function announce(time){
  for(const id of told.keys())if(!present(id))told.delete(id);
  if(time-lastTold<250||!room())return;
  const offer=JSON.stringify({activation,modes:[...modes],active:!!armed,limits:limitsFor(),patterns:patternList,pattern:chosenPattern(),manual:canManual,...roomOffer(),...(turn?{turn:{id:turn.id,ends:turn.wall,length:value('turns')}}:{})});
  for(const {MemberNumber:id} of game.people){
    if(id===game.me)continue;
    const want=sharing&&allowed(id)?offer:undefined;
    if(told.get(id)===want)continue;
    if(want)told.set(id,want);else told.delete(id);
    lastTold=time;relay({id,key:shareKey},want?'share':'unshare',want);
    return;
  }
}
function limitsFor(speed){
  // What the machine really uses, once it reports that
  const depth=live?Math.round(live.depth*100):value('depth'),stroke=live?Math.round(live.stroke*100):value('length');
  return {depth,stroke,max:value('speed'),duration:value('duration'),...(speed===undefined?{}:{speed})};
}
function showShares(){
  const list=$('#hosts'),old=list.value;
  $('#shared').hidden=!shares.size;
  if([...list.options].map(o=>o.value).join()!==[...shares.keys()].join()){
    list.replaceChildren(...[...shares.keys()].map(id=>new Option((game.people.find(c=>c.MemberNumber===id)?.Name??'')+' · #'+id,id)));
    if(shares.has(Number(old)))list.value=old;
  }
  const id=Number(list.value),s=shares.get(id);
  if(hostTarget&&!matchesHost(hostTarget))cancelHost();
  if(watching&&(watching.id!==id||watching.key!==s?.key))leaveRoom(true);
  if(!s)return;
  fillPatterns($('#hostPattern'),s.patterns,s.pattern);
  $('#hostPattern').parentElement.hidden=!s.patterns.length;$('#hostSpot').parentElement.hidden=!s.manual;
  const mine=!s.turn||s.turn.id===game.me,left=s.turn?Math.max(0,Math.ceil((s.turn.ends-Date.now())/1000)):0;
  const whose=s.turn&&!mine?(game.people.find(c=>c.MemberNumber===s.turn.id)?.Name??'')+' #'+s.turn.id:'';
  if(!mine||!s.active)cancelHost();
  for(const id of ['hostPlay','hostPattern'])$('#'+id).disabled=!mine||!s.active;
  $('#hostSpot').style.pointerEvents=mine&&s.active?'':'none';$('#hostSpot').style.opacity=mine&&s.active?'':'.4';
  $('#hostInfo').textContent=(!s.active?'Waiting for this player to select Activate.':mine?'Active. Your clicks move their machine.':'Turn of '+whose+'. Wait for your turn.')+
    (s.turn&&mine?' · Your turn: '+left+' s left':s.turn?' · '+left+' s left':'');
}
// Pin every delayed send and keepalive to the player, share and activation that started it.
let hostTarget=null,hostPlaying=false,hostAlive=0,hostSent=0,hostLater=null;
let guestPlaying=false,guestAlive=0,guestSent=0,guestLater=null;
function matchesHost(target){
  const s=shares.get(target.id);
  return !document.hidden&&eligible(target.id)&&Number($('#hosts').value)===target.id&&
    s?.active&&s.key===target.key&&s.activation===target.activation&&
    (s.turn?.ends===target.turn&&(!s.turn||s.turn.id===game.me));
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
  hostTarget=null;hostPlaying=false;clearTimeout(hostLater);hostLater=null;
  $('#hostSpot').onpointermove=null;
  if(target)relay(target,'cmd',JSON.stringify({stop:true,activation:target.activation}));
}
function cancelGuest(){
  guestPlaying=false;clearTimeout(guestLater);guestLater=null;
  $('#guestSpot').onpointermove=null;releaseHold();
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
  return v?{p:v.p,lo:v.depth-v.stroke,hi:v.depth,label:'OSSM of #'+id+' · live'}:null;
});
$('#overlay').onchange=()=>overlay.enabled=$('#overlay').checked;
overlay.ontoggle=on=>$('#overlay').checked=on;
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
  clearTimeout(hostLater);hostPlaying=true;hostPlay();
};
$('#guestPlay').onclick=()=>{
  if(!session?.active)return;
  cancelGuest();guestPlaying=true;guestPlay();
};
$('#hostPower').addEventListener('change',()=>{if(hostPlaying)hostPlay();});
$('#power').addEventListener('change',()=>{if(guestPlaying)guestPlay();});
$('#hostPattern').onchange=()=>hostPlaying?hostPlay():command(selectHost(),{pattern:Number($('#hostPattern').value)});
// Over the game server: at most four moves a second, plus the last one
$('#hostSpot').oninput=()=>{
  const v=value('hostSpot'),target=selectHost();
  if(!target)return;
  clearTimeout(hostLater);hostPlaying=false;
  const go=()=>{hostSent=now();command(target,{move:v/100,power:value('hostPower')});};
  if(now()-hostSent>=250)go();else hostLater=setTimeout(go,250-(now()-hostSent));
};
$('#guestPattern').onchange=()=>guestPlaying?guestPlay():guestSend({pattern:Number($('#guestPattern').value),stamp:session?.stamp});
$('#guestSpot').oninput=()=>{
  const v=value('guestSpot'),s=session;
  if(!s?.active)return;
  clearTimeout(guestLater);releaseHold();guestPlaying=false;
  const go=()=>{
    if(!validSession(s)||!s.active)return;
    guestSent=now();guestSend({move:v/100,power:value('power'),stamp:s.stamp});
  };
  if(now()-guestSent>=60)go();else guestLater=setTimeout(go,60-(now()-guestSent));
};
$('#try').onclick=()=>{if(armed)pulse('test',1,1000);else note('Click Activate first.');};
$('#shareRoom').onclick=()=>{
  if(sharing){endSharing();return share('Sharing stopped.');}
  if(!room())return share('Enter a room first.');
  sharing=true;shareKey=crypto.randomUUID().replaceAll('-','');told.clear();joined.clear();turn=null;
  share('Sharing. Select your modes and Activate to allow movement.');
};
$('#turns').onchange=()=>{if(turn)newTurn(null);};
$('#access').onchange=()=>{
  const invited=$('#access').value==='invited';
  halt('Access changed. Activate again.');endSharing();revoke();
  $('#roomShare').hidden=invited;$('#inviteBox').hidden=!invited;share('');
};
function onGame(m){
  if(!m)return;
  if(m.type==='state'){
    game=m;heartbeat=now();
    if(game.room!==scope)tick();
    else checkAccess();
  }else if(m.type==='activity'&&room()&&present(m.other)){
    if(m.other!==game.me){partner=m.other;if(!session&&!$('#sharing').open)players();}
    const problem=!m.key?'no matching motion':!m.mine&&!allowed(m.other)?'player not allowed under Share controls':
      !modes.has(m.key)?'turn on '+MODES[m.key]:!armed?'click Activate first':'';
    seen('Detected: '+m.label+(m.key?' → '+MODES[m.key]:'')+(problem?' · '+problem:' · moving'));
    if(!problem)pulse(m.key,m.fast?1:0.6,undefined,m.mine?null:m.other);
  }else if(m.type==='signal'&&room()&&present(m.from)){
    incoming(m.from,m.packet).catch(()=>{});
  }else if(m.type==='blocked'&&session?.id===m.id){
    revoke();share('Whispers blocked or player out of range.');
  }
}
function checkAccess(){
  if(session&&!validSession(session)){
    stop('Guest access ended');share('Session expired, blocked or guest left.');
  }
  if(pending&&!eligible(pending.id))dismiss();
  for(const id of shares.keys())if(!eligible(id))shares.delete(id);
  for(const id of joined.keys())if(!allowed(id))joined.delete(id);
  for(const [key,p] of Object.entries(pulses))if(p.from!==null&&!allowed(p.from))delete pulses[key];
  for(const [id,p] of remotePulses){
    if(!allowed(id))remoteStop(id);
    else if(p.end<=now())remotePulses.delete(id);
  }
  if(manualOwner!==null&&!allowed(manualOwner))remoteStop(manualOwner);
  for(const id of viewers.keys())if(!allowed(id))closeViewer(id);
}
function tick(){
  const time=now(),here=room();
  if(here!==scope||time-lastTick>1500||document.hidden){
    if(armed||session||sharing||hostTarget||watching)stop('Session stopped');
    if(scope!==here){told.clear();shares.clear();partner=followed=null;resetTracks();$('#who').replaceChildren();scope=here;}
  }
  lastTick=time;
  if(pending&&(!here||!present(pending.id)||pending.until<time||document.hidden))dismiss();
  
  checkAccess();
  if(armed&&armed<=time)halt('Time expired');
  rotate();showShares();viewersTick();announce(time);
  if(session?.activeControl&&session.dc.readyState==='open'&&time>=session.refresh){
    session.refresh=time+350;
    session.dc.send(JSON.stringify({stamp:time,activation,active:!!armed,modes:[...modes],limits:limitsFor(requested),patterns:patternList,pattern:chosenPattern(),manual:canManual}));
  }

  if(armed){
    const current=game.items;
    for(const k of ['anal','vaginal']){
      if(current[k].some(item=>!previous[k].includes(item)))pulse(k,0.6);
      if(!current[k].length&&previous[k].length)delete pulses[k];
    }
    previous=current;
  }
  const strength=strengthAt(time);
  requested=Math.round(strength*value('speed'));
  transmit({type:'tick',speed:requested,pattern:chosenPattern()});
  $('#connect').textContent=socket?'Disconnect':'Connect';
  // The red STOP is for the player with the machine; others stop with Stop motion
  $('#own').hidden=$('#arm').hidden=$('#stop').hidden=!socket;
  machineConnected(!!socket);
  if(socket&&live&&own.at)overlay.real(own.p,live.depth-live.stroke,live.depth,'Your OSSM · live');
  if(hostPlaying&&time-hostAlive>2000)hostPlay();
  if(guestPlaying&&!session?.guest)cancelGuest();
  if(guestPlaying&&time-guestAlive>1000)guestPlay();
  $('#hostPlay').textContent=hostPlaying?'Playing · update':'Start pattern';$('#guestPlay').textContent=guestPlaying?'Playing · update':'Start pattern';
  if(session&&!session.guest&&session.live&&session.dc?.readyState==='open'){const track=takeTrack('guest');if(track)session.dc.send(JSON.stringify({track}));}
  const op=$('#operator');op.hidden=!operator;
  if(operator){op.querySelector('b').textContent=OPERATORS[operator]??OPERATORS.app;op.className=operator==='you'?'you':['free','unknown'].includes(operator)?'':'other';}
  $('#home').hidden=!canHome;$('#shareRoom').textContent=sharing?'Stop sharing':'Start sharing';
  $('#arm').textContent=armed?'Pause':'Activate';
  $('#state').textContent=machineState+(armed?' · '+Math.ceil((armed-time)/1000)+' s · requested '+requested+'%':' · Inactive');
  $('#open span').textContent=pending?'Invitation':(session?.stream?'● CAM · ':'')+(sharing?'Sharing · ':'')+'OSSM'+(armed?' · ON':'');
}
function players(){
  if(session)return;
  const sel=$('#who'),old=$('#sharing').open?(Number(sel.value)||partner):partner;
  sel.replaceChildren(new Option('Choose a player',''));
  if(!room())return;
  for(const c of game.people){
    if(c.MemberNumber&&c.MemberNumber!==game.me&&!blocked(c.MemberNumber))sel.add(new Option(c.Name+' · #'+c.MemberNumber,c.MemberNumber));
  }
  if(present(old))sel.value=String(old);
}
$('#sharing').ontoggle=players;
$('#who').onpointerdown=players;
const share=t=>$('#share').textContent=t;
function revoke(){
  const s=session;
  if(!s)return;
  clearTimeout(s.probe);cancelGuest();resetMini();session=null;
  if(s.activeControl)remoteStop(s.id);
  $('#exchange').hidden=true;$('#reply').value=$('#ticket').value='';
  if(!s.external&&!s.remoteEnd&&s.dc?.readyState!=='open')relay(s,'end');
  s.stream?.getTracks().forEach(t=>t.stop());
  s.dc?.close();s.pc?.close();
  $('#watch').srcObject=null;$('#viewer').hidden=$('#remote').hidden=$('#watch').hidden=true;$('main').hidden=false;
  $('#preview').srcObject=null;
  $('#verify').hidden=$('#preview').hidden=$('form').hidden=true;
  $('#code').value=$('#log').textContent=$('form input').value='';
  for(const id of ['invite','who','control','chat','camera','route','page'])$('#'+id).disabled=false;
  $('#control').checked=true;$('#chat').checked=$('#camera').checked=false;
  $('#revoke').disabled=true;share('Access revoked.');
}
$('#revoke').onclick=()=>stop();
function log(t){
  const el=$('#log');el.textContent=(el.textContent+'\n'+t).slice(-1800);el.scrollTop=el.scrollHeight;
}
function receive(s,raw){
  if(!validSession(s)||typeof raw!=='string'||raw.length>2000)return;
  let m;try{m=JSON.parse(raw);}catch{return;}
  if(!m)return;
  if(!s.guest&&!s.code&&typeof m.code==='string'&&/^\d{6}$/.test(m.code)){
    s.code=m.code;
    // A player invited in the game is known by member number: no code to whisper back
    if(!s.external){$('#code').value=m.code;$('#allow').onclick();return;}
    $('#verify').hidden=false;return;
  }
  if(s.guest)return viewerMessage(s,m);
  if(!s.live)return;
  if(s.chat&&typeof m.text==='string')log('Guest · '+m.text.slice(0,250));
  if(!s.activeControl)return;
  if(m.stop===true)return remoteStop(s.id);
  if(m.release===true){if(remotePulses.get(s.id)?.kind==='hold')remoteStop(s.id);return;}
  if(armed<=now()||!Number.isFinite(m.stamp)||m.stamp<activatedAt||m.stamp>now()||now()-m.stamp>=900)return;
  if(!s.external&&Number.isInteger(m.hold)&&m.hold>0&&m.hold<=100&&now()>=s.next){
    remotePulse(s.id,'hold',m.hold/100,420);s.next=now()+100;return;
  }
  if(m.play===true)return remoteMove(s.id,m);
  if(Number.isInteger(m.pattern))return remotePattern(s.id,m.pattern);
  if(Number.isFinite(m.move)&&now()>=s.next){s.next=now()+50;return manualMove(m.move,m.power,s.id);}
  if(now()>=s.next)remoteMove(s.id,m);
}
let pending,lastProbe=-Infinity;
function dismiss(){pending=null;$('#incoming').hidden=true;}
function relay(s,kind,body=''){
  if(!present(s.id)||!room())return;
  sendSignal(s.id,JSON.stringify({kind,key:s.key,body}));
}
function guestInfo(t){$('#guestInfo').textContent=t;}
function wire(s,dc){
  s.dc=dc;
  dc.onmessage=e=>receive(s,e.data);
  dc.onclose=()=>{if(session===s){s.remoteEnd=true;stop('Guest disconnected');}};
  if(!s.guest)return;
  const verify=()=>{
    if(!validSession(s)||s.code)return;
    s.code=String(crypto.getRandomValues(new Uint32Array(1))[0]%900000+100000);
    guestInfo('Connected to #'+s.id+' · waiting for access…');
    dc.send(JSON.stringify({code:s.code}));
  };
  if(dc.readyState==='open')verify();else dc.onopen=verify;
}
function peer(s){
  const pc=s.pc=new RTCPeerConnection({iceServers:[{urls:'stun:stun.cloudflare.com:3478'}]});
  pc.onconnectionstatechange=()=>{
    if(session===s&&['failed','disconnected'].includes(pc.connectionState))stop('Direct connection failed. Check your network.');
  };
  if(s.guest){
    pc.ontrack=e=>{if(validSession(s))$('#watch').srcObject=new MediaStream([e.track]);};
    pc.ondatachannel=e=>{if(validSession(s)&&!s.dc)wire(s,e.channel);else e.channel.close();};
  }else{
    const video=s.camera?pc.addTransceiver('video',{direction:'sendonly'}):null;
    if(s.external&&video?.setCodecPreferences){
      const codecs=RTCRtpSender.getCapabilities('video')?.codecs||[];
      const shortList=[codecs.find(c=>c.mimeType==='video/VP8'),codecs.find(c=>c.mimeType==='video/H264'&&c.sdpFmtpLine?.includes('packetization-mode=1'))].filter(Boolean);
      if(shortList.length)video.setCodecPreferences(shortList);
    }
    s.video=video?.sender;
    wire(s,pc.createDataChannel('guest'));
  }
  return pc;
}
async function describe(s,kind){
  const pc=s.pc;
  await pc.setLocalDescription(kind==='offer'?await pc.createOffer():await pc.createAnswer());
  if(pc.iceGatheringState!=='complete')await new Promise(r=>{
    pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete')r();};
    setTimeout(r,5000);
  });
  const compressed=new Blob([pc.localDescription.sdp]).stream().pipeThrough(new CompressionStream('gzip'));
  const packed=new Uint8Array(await new Response(compressed).arrayBuffer());
  if(packed.length>8000)throw Error();
  if(!validSession(s))return;
  const data=btoa(String.fromCharCode(...packed));
  if(s.external)return guestOffer(s,data);
  relay(s,kind,data);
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
    shares.set(id,{key,activation:offer.activation,camera:offer.camera===true,chat:offer.chat===true,turn:offer.turn&&Number.isInteger(offer.turn.id)&&Number.isFinite(offer.turn.ends)?offer.turn:null,modes:knownModes(offer.modes),active:offer.active===true,limits:offer.limits,patterns:Array.isArray(offer.patterns)?offer.patterns.slice(0,40):[],pattern:offer.pattern,manual:offer.manual===true});return showShares();
  }
  if(kind==='here'&&sharing&&key===shareKey&&allowed(id)){if(!joined.has(id))joined.set(id,now());return;}
  if(kind==='unshare'){if(shares.get(id)?.key===key)shares.delete(id);return showShares();}
  if(document.hidden)return;
  if(roomSignal(id,kind,key,body))return;
  if(kind==='cmd'){
    if(!sharing||key!==shareKey||!allowed(id))return;
    const m=JSON.parse(body);
    if(m.activation!==activation)return;
    if(m.stop===true)return remoteStop(id);
    if(armed<=now()||m.turn!==turn?.wall||value('turns')&&(!turn||turn.id!==id||turn.ends<=now()))return;
    return remoteMove(id,m);
  }
  if(kind==='invite'&&!session&&!pending){
    pending={id,key,until:now()+90000};
    $('#request').textContent='Invitation to control the OSSM of #'+id+'. Adults only. Your IP address may be visible to the other player. Your camera and microphone stay off.';
    $('#incoming').hidden=false;showPanel(true);$('section').scrollTop=0;
    note('Invitation from #'+id+'. Accept or Decline at the top.');return;
  }
  if(kind==='end'&&pending?.key===key&&pending.id===id)return dismiss();
  const s=session;
  if(!s||s.external||s.id!==id||s.key!==key)return;
  if(s.probe){
    if(kind==='available')chooseRoute(s,'internal');
    else if(kind==='busy'){s.remoteEnd=true;revoke();share('This player is busy.');}
    return;
  }
  if(kind==='end'){s.remoteEnd=true;stop('Invitation or session ended');return;}
  try{
    if(kind==='accept'&&!s.guest&&!s.pc){
      share('Accepted. Connecting…');peer(s);await describe(s,'offer');
    }else if(kind==='offer'&&s.guest&&!s.pc){
      const pc=peer(s);
      await pc.setRemoteDescription({type:'offer',sdp:await unpack(body)});
      await describe(s,'answer');
    }else if(kind==='answer'&&!s.guest&&s.pc?.signalingState==='have-local-offer'){
      await s.pc.setRemoteDescription({type:'answer',sdp:await unpack(body)});
      share('Waiting for the verification code from #'+id+'.');
    }
  }catch{if(session===s)stop('WebRTC failed. Invite again.');}
}
$('#invite').onclick=()=>{
  const id=Number($('#who').value);
  if(session||pending||!eligible(id)||id===game.me)return share('Choose a player in the room and close other invitations.');
  const s=session={id,key:crypto.randomUUID().replaceAll('-',''),chat:$('#chat').checked,control:$('#control').checked,camera:$('#camera').checked,until:now()+90000,next:0};
  for(const name of ['invite','who','control','chat','camera','route','page'])$('#'+name).disabled=true;
  $('#revoke').disabled=false;
  const route=$('#route').value;
  if(route!=='auto')return chooseRoute(s,route);
  share('Checking for BC OSSM on #'+id+'…');
  s.probe=setTimeout(()=>chooseRoute(s,'external'),3000);
  relay(s,'probe');
};
function chooseRoute(s,route){
  if(!validSession(s))return;
  clearTimeout(s.probe);s.probe=null;
  if(route==='external'){
    s.external=true;
    try{
      s.page='https://kinkygameindustry.github.io/bc-ossm/Gast.html';
      if($('#route').value==='external'&&$('#page').value.trim()){
        const u=new URL($('#page').value.trim());
        if(u.protocol!=='https:'||u.username||u.password||u.search||u.hash)throw Error();
        s.page=u.href;
      }
      peer(s);share('Preparing guest invitation…');
      describe(s,'offer').catch(()=>{if(session===s){revoke();share('Guest invitation failed.');}});
    }catch{revoke();share('Check the HTTPS address or leave it blank.');}
  }else{
    s.until=now()+90000;
    share('Invited in game · #'+s.id+' · Valid for 90 seconds.');
    relay(s,'invite');
  }
};
$('#accept').onclick=()=>{
  if(!pending||session||document.hidden||!eligible(pending.id)||now()>pending.until)return dismiss();
  cancelHost();halt('Guest view');
  const s=session={...pending,guest:true};dismiss();
  $('main').hidden=true;$('#viewer').hidden=false;
  guestInfo('Connecting to #'+s.id+'…');relay(s,'accept');
};
$('#deny').onclick=()=>{if(pending)relay(pending,'end');dismiss();};
$('#leave').onclick=()=>stop();
function viewerMessage(s,m){
  if(typeof m.active==='boolean'){
    if(!m.active||s.activation!==m.activation)cancelGuest();
    s.active=m.active;s.activation=m.activation;
    for(const id of ['guestPlay','guestPattern','hold'])$('#'+id).disabled=!s.active;
  }
  if(Number.isFinite(m.stamp))s.stamp=m.stamp;
  if(m.track)trackAdd(s.id,m.track,250,true);
  if(Array.isArray(m.patterns)){fillPatterns($('#guestPattern'),m.patterns.slice(0,40),m.pattern);$('#guestPattern').parentElement.hidden=!m.patterns.length;}
  if(typeof m.manual==='boolean')$('#guestSpot').parentElement.hidden=!m.manual;
  if(m.ready===true&&!s.live){
    if(!s.active)for(const id of ['guestPlay','guestPattern','hold'])$('#'+id).disabled=true;
    s.live=true;s.until=now()+1800000;s.chat=m.chat===true;s.control=m.control===true;
    $('#watch').hidden=$('#pip').hidden=m.camera===false;$('#remote').hidden=!s.control;$('form').hidden=!s.chat;
    guestInfo('Connected to #'+s.id+(s.control?' · Control allowed':' · View only'));
  }
  if(s.chat&&typeof m.text==='string')log('Host · '+m.text.slice(0,250));
}
$('#pause').onclick=()=>{cancelGuest();guestSend({stop:true});};

$('#allow').onclick=async()=>{
  const s=session;
  if(!validSession(s)||s.guest||!s.code||s.pending)return;
  if($('#code').value!==s.code){revoke();return share('Wrong code. Link revoked.');}
  s.pending=true;
  try{
    if(s.camera){
      const stream=await navigator.mediaDevices.getUserMedia({video:true,audio:false});
      if(!validSession(s)){stream.getTracks().forEach(t=>t.stop());return;}
      s.stream=stream;
      const track=stream.getVideoTracks()[0];
      track.onended=()=>{if(session===s)stop('Camera off');};
      await s.video.replaceTrack(track);
      if(!validSession(s)){stream.getTracks().forEach(t=>t.stop());return;}
      $('#preview').srcObject=stream;$('#preview').hidden=false;
    }
    s.live=true;
    if(s.control)halt('Activate again to allow guest control.');
    s.activeControl=s.control;s.refresh=0;s.until=now()+1800000;
    s.dc.send(JSON.stringify({ready:true,chat:s.chat,control:s.control,camera:s.camera,modes:[...modes]}));
    $('#verify').hidden=true;
    $('form').hidden=!s.chat;share('Sharing '+(s.control?'controls':'')+(s.control&&s.camera?' and ':'')+(s.camera?'camera':'')+' with #'+s.id+' · Up to 30 minutes.');
  }catch{if(session===s){stop();share('Camera or connection unavailable.');}}
};
$('form').onsubmit=e=>{
  e.preventDefault();const input=$('form input');
  if(validSession(session)&&session.chat&&session.dc?.readyState==='open'&&session.live&&input.value.trim()){
    session.dc.send(JSON.stringify({text:input.value}));log('Me · '+input.value);input.value='';
  }
};
for(const type of ['keydown','keyup','keypress','paste','input'])ui.addEventListener(type,e=>e.stopPropagation());
setInterval(()=>{try{tick();}catch{stop('Unknown game state');}},150);
// After the machine item code below has loaded
setTimeout(()=>{try{tick();}catch{}});


// Camera and chat for everyone who may control while sharing with the room or friends: one direct connection per viewer.
const MAX_VIEWERS=10;
const viewers=new Map();
let roomStream=null,roomStreamWait=null,watching=null;
const nameOf=id=>(game.people.find(c=>c.MemberNumber===id)?.Name??'')+' #'+id;
const roomOffer=()=>({camera:$('#roomCamera').checked,chat:$('#roomChat').checked});
function roomLog(text,where='#roomLog'){
  const el=$(where);el.hidden=false;el.textContent=(el.textContent+'\n'+text).trim().slice(-1800);el.scrollTop=el.scrollHeight;
}
async function packed(pc,kind){
  await pc.setLocalDescription(kind==='offer'?await pc.createOffer():await pc.createAnswer());
  if(pc.iceGatheringState!=='complete')await new Promise(r=>{
    pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete')r();};
    setTimeout(r,5000);
  });
  const data=new Uint8Array(await new Response(new Blob([pc.localDescription.sdp]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());
  if(data.length>8000)throw Error();
  return btoa(String.fromCharCode(...data));
}
/** The camera is opened once, for all viewers, and closed when the last one leaves. */
async function cameraTrack(){
  if(roomStream)return roomStream.getVideoTracks()[0];
  roomStreamWait??=navigator.mediaDevices.getUserMedia({video:true,audio:false});
  const request=roomStreamWait;
  let stream;
  try{stream=await request;}finally{if(roomStreamWait===request)roomStreamWait=null;}
  if(!sharing||!roomOffer().camera||!viewers.size){stream.getTracks().forEach(t=>t.stop());return null;}
  roomStream=stream;
  stream.getVideoTracks()[0].onended=()=>{closeViewers();share('Camera off.');};
  $('#preview').srcObject=stream;$('#preview').hidden=false;
  return stream.getVideoTracks()[0];
}
function closeViewer(id,tell=true){
  const v=viewers.get(id);
  if(!v)return;
  viewers.delete(id);
  if(tell&&present(id))relay({id,key:shareKey},'vend');
  v.dc?.close();v.pc.close();
  if(!viewers.size&&roomStream){roomStream.getTracks().forEach(t=>t.stop());roomStream=null;if(!session?.stream){$('#preview').srcObject=null;$('#preview').hidden=true;}}
}
function closeViewers(){for(const id of [...viewers.keys()])closeViewer(id);}
/** The host's side: a player asked to watch or chat. */
async function addViewer(id){
  const offer=roomOffer();
  if(viewers.has(id))closeViewer(id,false);
  if(!offer.camera&&!offer.chat)return;
  if(viewers.size>=MAX_VIEWERS)return relay({id,key:shareKey},'vfull');
  const pc=new RTCPeerConnection({iceServers:[{urls:'stun:stun.cloudflare.com:3478'}]}),v={pc,dc:null};
  viewers.set(id,v);
  pc.onconnectionstatechange=()=>{if(['failed','closed'].includes(pc.connectionState)&&viewers.get(id)===v)closeViewer(id,false);};
  try{
    if(offer.camera){const track=await cameraTrack();if(viewers.get(id)!==v)return;if(!track||!sharing||!allowed(id)||!roomOffer().camera)return closeViewer(id);pc.addTrack(track,roomStream);}
    const dc=v.dc=pc.createDataChannel('room');
    dc.onopen=()=>{if(viewers.get(id)===v&&sharing&&allowed(id))dc.send(JSON.stringify({hello:true,chat:roomOffer().chat}));};
    dc.onclose=()=>{if(viewers.get(id)===v)closeViewer(id,false);};
    dc.onmessage=e=>{
      if(!sharing||viewers.get(id)!==v||!allowed(id)||!roomOffer().chat||typeof e.data!=='string'||e.data.length>600)return;
      let m;try{m=JSON.parse(e.data);}catch{return;}
      if(typeof m?.text!=='string'||!m.text.trim())return;
      const line=nameOf(id)+' · '+m.text.slice(0,250);
      roomLog(line,'#hostLog');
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
  const pc=watching.pc=new RTCPeerConnection({iceServers:[{urls:'stun:stun.cloudflare.com:3478'}]}),w=watching;
  pc.ontrack=e=>{if(watching===w){$('#roomVideo').srcObject=new MediaStream([e.track]);$('#roomVideo').hidden=false;}};
  pc.ondatachannel=e=>{
    if(watching!==w)return e.channel.close();
    w.dc=e.channel;
    w.dc.onmessage=m=>{
      let d;try{d=JSON.parse(m.data);}catch{return;}
      if(watching!==w||!eligible(id)||!d)return;
      if(d.hello){w.chat=d.chat===true;$('#roomSay').hidden=!w.chat;roomLog('Connected to '+nameOf(id)+(d.chat?' · chat open':''));}
      if(w.chat&&typeof d.text==='string')roomLog(d.text.slice(0,300));
    };
    w.dc.onclose=()=>{if(watching===w)leaveRoom();};
  };
  pc.onconnectionstatechange=()=>{if(watching===w&&['failed','closed'].includes(pc.connectionState))leaveRoom();};
  try{
    await pc.setRemoteDescription({type:'offer',sdp:await unpack(body)});
    const data=await packed(pc,'answer');
    if(watching===w)relay({id,key:s.key},'vanswer',data);
  }catch{if(watching===w)leaveRoom();}
}
function leaveRoom(tell=false){
  const w=watching;
  if(!w)return;
  watching=null;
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
    if(kind==='vfull'&&watching?.id===id){leaveRoom();roomLog('This room is full: at most '+MAX_VIEWERS+' viewers.');}
    return true;
  }
  return false;
}
function viewersTick(){
  // Only players who may still control keep watching
  for(const id of [...viewers.keys()])if(!sharing||!present(id)||!allowed(id)||!roomOffer().camera&&!roomOffer().chat)closeViewer(id,sharing&&present(id));
  if(watching&&!shares.has(watching.id))leaveRoom();
  const s=shares.get(Number($('#hosts').value));
  $('#watchRoom').hidden=!s||!(s.camera||s.chat);
  if(s)$('#watchRoom').textContent=watching?'Leave camera and chat':s.camera&&s.chat?'Watch camera and chat':s.camera?'Watch camera':'Join chat';
  $('#hostSay').hidden=!(sharing&&roomOffer().chat&&viewers.size);
  $('#viewerCount').textContent=sharing&&viewers.size?viewers.size+' of '+MAX_VIEWERS+' watching':'';
}
$('#watchRoom').onclick=()=>{
  if(watching)return leaveRoom(true);
  const id=Number($('#hosts').value),s=shares.get(id);
  if(!s||!(s.camera||s.chat))return;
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
// Camera changes require fresh media negotiation. Chat can change on an open channel.
$('#roomCamera').onchange=closeViewers;
$('#roomChat').onchange=()=>{
  const {chat,camera}=roomOffer();
  if(!camera&&!chat)return closeViewers();
  for(const [id,v] of viewers)if(sharing&&allowed(id)&&v.dc?.readyState==='open')
    v.dc.send(JSON.stringify({hello:true,chat}));
};

function guestOffer(s,body){
  const token='BCO1.'+s.key+'.'+body.replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
  const invite=s.page?s.page+'#'+token:token;
  $('#ticket').value=invite;$('#exchange').hidden=false;
  s.until=now()+300000;
  const limit=typeof ServerChatMessageMaxLength==='number'?ServerChatMessageMaxLength:2000;
  const target=ChatRoomCharacter.find(c=>c.MemberNumber===s.id);
  if(!target||ChatRoomOwnerPresenceRule('BlockWhisper',target)){revoke();return share('Whispers are blocked.');}
  const msg=invite.length<=limit?invite:s.page+' · BC OSSM · I’ll send the code privately.';
  const sent=ChatRoomSendWhisper(s.id,msg)===true&&msg===invite;
  if(!sent&&invite.length>limit){share('Too long for one message. Share the full link privately.');return;}
  share((sent?'Invitation sent by whisper.':'Copy the invitation and share it privately.')+(s.page?'':' The guest opens Gast.html and pastes the code.')+' Valid for 5 minutes.');
}
async function guestAnswer(s,text){
  if(!validSession(s)||!s.external||s.pc?.signalingState!=='have-local-offer'||s.busy)return;
  const [type,key,part,total,body]=text.trim().split('.');
  if(type!=='BCA1'||key!==s.key||!/^([1-9]|10)$/.test(total)||!/^([1-9]|10)$/.test(part)||+part>+total||!body||!/^[a-zA-Z0-9_-]{1,1400}$/.test(body))return share('Check that this is the correct reply.');
  s.parts??=new Map();
  s.parts.set(+part,body);
  if(s.parts.size!==+total)return share('Reply received · '+s.parts.size+' of '+total);
  s.busy=true;
  try{
    const packed=Array.from({length:+total},(_,i)=>s.parts.get(i+1)).join('').replaceAll('-','+').replaceAll('_','/');
    const sdp=await unpack(packed);
    if(!validSession(s))return;
    await s.pc.setRemoteDescription({type:'answer',sdp});
    $('#exchange').hidden=true;$('#ticket').value=$('#reply').value='';
    share('Wait for the six-digit guest code from #'+s.id+'.');
  }catch{s.parts.clear();share('Invalid reply. Ask the guest to resend all parts.');}
  finally{s.busy=false;}
}
$('#copyTicket').onclick=async()=>{
  $('#ticket').select();
  try{await navigator.clipboard.writeText($('#ticket').value);share('Invitation copied. Share privately.');}
  catch{share('Press ⌘C or Ctrl+C to copy the selection.');}
};
$('#submitReply').onclick=()=>{
  const text=$('#reply').value;$('#reply').value='';
  if(session?.external)guestAnswer(session,text);
};
$('#route').onchange=()=>$('#webAddress').hidden=$('#route').value!=='external';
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

  const emit=onGame;
  const inside=()=>CurrentScreen==='ChatRoom'&&ServerSocket?.connected&&ChatRoomData&&Player?.MemberNumber;
  const member=id=>ChatRoomCharacter.find(c=>c.MemberNumber===id);
  function update(){
    if(!inside())return emit({type:'state',room:''});
    emit({type:'state',room:JSON.stringify([Player.MemberNumber,ChatRoomData.Name,ChatRoomData.Space]),
      me:Player.MemberNumber,people:ChatRoomCharacter.filter(c=>c.MemberNumber).map(c=>({MemberNumber:c.MemberNumber,Name:CharacterNickname(c)})),
      friends:Player.FriendList??[],blocked:[...Player.BlackList??[],...Player.GhostList??[]],
      items:equipment(Player.Appearance)});
  }
  setInterval(update,200);
  ChatRoomRegisterMessageHandler({Description:'BC OSSM',Priority:215,Callback(data,sender,msg,m){
    if(data.Type==='Activity'&&m&&inside()){
      const me=Player.MemberNumber;
      // The game leaves the target out when it cannot find that character yet: read it from the message itself.
      if(!Number.isInteger(m.TargetMemberNumber)){
        const e=data.Dictionary?.find(e=>Number.isInteger(e?.TargetCharacter)||e?.Tag==='TargetCharacter'&&Number.isInteger(e.MemberNumber));
        if(e)m={...m,TargetMemberNumber:e.TargetCharacter??e.MemberNumber};
      }
      const other=sender.MemberNumber===me?m.TargetMemberNumber:m.TargetMemberNumber===me?sender.MemberNumber:null;
      if(other&&member(other))emit({type:'activity',other,mine:sender.MemberNumber===me,label:CharacterNickname(sender)+' · '+m.ActivityName,key:activity(me,sender.MemberNumber,m,Player.HasPenis()),fast:m.ActivityName==='PenetrateFast'});
    }
    return false;
  }});
  ChatRoomRegisterMessageHandler({Description:'BC OSSM WebRTC',Priority:-2,Callback(data,sender){
    if(data.Type==='Whisper'&&session?.external&&session.id===sender.MemberNumber&&data.Content?.startsWith('BCA1.')){
      guestAnswer(session,data.Content).catch(()=>{});return false;
    }
    if(data.Type!=='Hidden'||data.Content!=='BCOSSM2'||!inside())return false;
    const packet=data.Dictionary?.[0]?.Text;
    if(sender.MemberNumber!==Player.MemberNumber&&typeof packet==='string'&&packet.length<=12000)
      emit({type:'signal',from:sender.MemberNumber,packet});
    return true;
  }});
  function sendSignal(id,packet){
    if(!inside())return;

    const target=member(id);
    if(!target||target===Player||typeof packet!=='string'||packet.length>12000)return;
    const {kind}=JSON.parse(packet);
    if(ChatRoomOwnerPresenceRule('BlockWhisper',target)&&['available','busy'].includes(kind))return;
    if(ChatRoomOwnerPresenceRule('BlockWhisper',target)||
      (kind==='invite'&&ChatRoomSendWhisper(id,'OSSM · 18+ · Private invitation. Open OSSM → Invitation in this room (BC OSSM required).')!==true)){
      emit({type:'blocked',id});return;
    }
    ServerSend('ChatRoomChat',{Type:'Hidden',Target:id,Content:'BCOSSM2',Dictionary:[{Tag:'BCOSSM2',Text:packet}]});
  }

let preferences=false;
function showPanel(visible){
  $('section').hidden=!visible;
  $('#open').setAttribute('aria-expanded',String(visible));
}
function closePanel(){
  showPanel(false);
  if(preferences){preferences=false;void PreferenceSubscreenExtensionsClear();}
}
$('#close').onclick=closePanel;
$('#open').onclick=()=>{
  if(!$('section').hidden)return closePanel();
  showPanel(true);players();
};
PreferenceRegisterExtensionSetting({
  Identifier:'BCOSSM',ButtonText:'BC OSSM',Image:ICON,
  load(){
    preferences=true;
    showPanel(true);
    $('#settings').open=!credentials;
    $('section').scrollTop=0;
  },
  run(){DrawCharacter(Player,50,50,0.9);},
  click(){},
  exit(){return true;},
  unload(){preferences=false;showPanel(false);}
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
  const sent=next(args),item=args[0];
  return item?.Asset?.Name==='FuckMachine'&&item.Property?.BCOSSM==='anal'?{...sent,BCOSSM:'anal'}:sent;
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
const FUCK_LENGTH=32,SAMPLE_MS=50,ROOM_MS=700,own={};
const inGame=(position,depth)=>Math.min(FUCK_LENGTH,Math.max(-FUCK_LENGTH,-FUCK_LENGTH+2*FUCK_LENGTH*(depth-position)/Math.max(.01,depth)));
function machineOffset(C){
  const id=C?.MemberNumber,t=performance.now();
  if(id===undefined)return null;
  if(id===Player?.MemberNumber)return own.at&&own.connected?inGame(own.p,own.depth):null;
  const v=trackAt(id);
  return v?inGame(v.p,v.depth):null;
}
// Real positions of other players' machines, played back a moment later at the pace they were taken
const tracks=new Map();
const thousandth=n=>Number.isInteger(n)&&n>=0&&n<=1000?n/1000:undefined;
function trackAdd(id,m,delay,direct=false){
  if(!m||!Array.isArray(m.p)||!m.p.length||m.p.length>40||!m.p.every(n=>thousandth(n)!==undefined))return;
  const t=performance.now(),dt=Number.isInteger(m.dt)&&m.dt>=20&&m.dt<=200?m.dt:SAMPLE_MS,length=m.p.length*dt;
  const track=tracks.get(id)??{q:[],end:0};
  // A guest gets the same machine directly and through the room: only the direct feed counts then
  if(direct)track.direct=t;else if(t-(track.direct??-Infinity)<3000)return;
  let start=Math.max(track.end,t+delay-length);
  if(start>t+delay+1000)start=t+delay-length;
  track.q=track.q.filter(x=>x.t>t-1000);
  m.p.forEach((n,i)=>track.q.push({t:start+i*dt,p:n/1000}));
  track.end=start+length;track.seen=t;
  track.depth=thousandth(m.d)??track.depth??1;track.stroke=Math.min(thousandth(m.s)??track.stroke??1,track.depth);
  tracks.set(id,track);
}
function trackAt(id){
  const track=tracks.get(id),t=performance.now();
  if(!track?.q.length)return null;
  if(t-track.seen>8000){tracks.delete(id);return null;}
  const q=track.q;let p=q.at(-1).p;
  if(t<=q[0].t)p=q[0].p;
  else for(let i=1;i<q.length;i++)if(q[i].t>=t){const a=q[i-1],b=q[i];p=a.p+(b.p-a.p)*(t-a.t)/Math.max(1,b.t-a.t);break;}
  return {p,depth:track.depth,stroke:track.stroke};
}
mod.hookFunction('AssetsItemDevicesFuckMachineScriptDraw',0,(args,next)=>{
  const C=args[0]?.C;
  if(machineOffset(C)!==null){AnimationRequestRefreshRate(C,30);AnimationRequestDraw(C);}
  return next(args);
});
/** The player's own machine: a real sample, position, depth and stroke as rail fractions. */
function machineConnected(on){
  if(!on){own.at=0;outbox.room.length=outbox.guest.length=0;}
  own.connected=on;
}
function machineMotion(m){
  Object.assign(own,{p:m.position,depth:m.depth,stroke:m.stroke,at:performance.now()});
}
// Samples at a steady pace, sent to the room in small batches and to a guest more often
const outbox={room:[],guest:[]};
let roomSent={text:'',at:0};
function resetTracks(){
  tracks.clear();outbox.room.length=outbox.guest.length=0;
  roomSent={text:'',at:0};
}
setInterval(()=>{
  // Also while it stands still and sends nothing: viewers keep its position
  if(!own.at||!own.connected)return;
  const n=Math.round(own.p*1000);
  for(const list of Object.values(outbox)){list.push(n);if(list.length>40)list.shift();}
},SAMPLE_MS);
/** The samples since the last call, for a guest. */
function takeTrack(name){
  const list=outbox[name];
  if(!list.length)return null;
  const track={p:list.splice(0),d:Math.round(own.depth*1000),s:Math.round(own.stroke*1000),dt:SAMPLE_MS};
  return track;
}
setInterval(()=>{
  const track=takeTrack('room'),t=performance.now();
  if(!track||!own.connected||!room()||CurrentScreen!=='ChatRoom'||!ServerSocket?.connected||!(ChatRoomCharacter?.length>1))return;
  // A machine standing still is told once, then every few seconds
  const text=JSON.stringify(track),still=track.p.every(n=>n===track.p[0]);
  const same=still&&JSON.stringify({...track,p:[track.p[0]]})===roomSent.text;
  if(same&&t-roomSent.at<4000)return;
  roomSent={text:JSON.stringify({...track,p:[track.p.at(-1)]}),at:t};
  ServerSend('ChatRoomChat',{Type:'Hidden',Content:'BCOSSM3',Dictionary:[{Tag:'BCOSSM3',Text:still?roomSent.text:text}]});
},ROOM_MS);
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
  CharacterRefresh(C,false);
  if(CurrentScreen==='ChatRoom'&&ServerSocket?.connected)ChatRoomCharacterItemUpdate(C,'ItemDevices');
}
// A left and right selector in the item menu, like the game's own selectors.
const machineItem=()=>DialogFocusItem?.Asset?.Name==='FuckMachine'&&!ExtendedItemSubscreen&&!ExtendedItemPermissionMode?DialogFocusItem:null;
mod.hookFunction('InventoryItemDevicesFuckMachineDraw',0,(args,next)=>{
  const result=next(args),item=machineItem(),C=CharacterGetCurrent?.();
  if(item&&C){
    DrawText('Position:',1255,SELECTOR[1]+SELECTOR[3]/2,'White','Gray');
    DrawBackNextButton(...SELECTOR,analMachine(item,C.Appearance)?'Anal':'Vaginal','White','',()=>'Vaginal',()=>'Anal',!vagina(C.Appearance));
  }
  return result;
});
mod.hookFunction('InventoryItemDevicesFuckMachineClick',0,(args,next)=>{
  const item=machineItem(),C=CharacterGetCurrent?.();
  if(item&&C&&MouseIn(...SELECTOR)){
    if(vagina(C.Appearance)&&(C.IsPlayer()||ServerChatRoomGetAllowItem?.(Player,C)!==false))setMachineZone(C,item,!analMachine(item,C.Appearance));
    return;
  }
  return next(args);
});

})();
