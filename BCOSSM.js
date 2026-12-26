(async function BCOSSM(){
'use strict';
if(!['https://bondage-europe.com','https://www.bondage-europe.com'].includes(location.origin)||!location.pathname.startsWith('/R135/BondageClub/'))return;
if(typeof GameReadyState==='undefined')return alert('Open eerst Bondage Club R135.');
await GameReadyState.load;
if(document.getElementById('bcossm'))return;
bcModSdk.registerMod({name:'BCOSSM',fullName:'BC OSSM · Next Gen',version:'3.2.0'});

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

function activity(me,sender,m,penis){
  const name=m.ActivityName, group=m.FocusGroup?.Name;
  const target=m.TargetMemberNumber??m.TargetCharacter?.MemberNumber;
  const penetration=['PenetrateSlow','PenetrateFast'].includes(name);
  if(!Number.isInteger(target)||!Number.isInteger(sender))return;
  if(sender===me&&penis&&penetration&&m.ActivityAsset?.Name==='Penis'&&['ItemMouth','ItemVulva','ItemButt'].includes(group))return 'dick';
  if(target!==me)return;
  if(penis&&['ItemVulva','ItemPenis','ItemGlans','ItemVulvaPiercings'].includes(group)
    &&['MasturbateHand','MasturbateTongue','SuckPenetrateItem','DeepThroat','Suck','Lick'].includes(name))return 'dick';
  if(penetration||['MasturbateFist','MasturbateHand','MasturbateItem'].includes(name)){
    if(group==='ItemButt')return 'anal';
    if(!penis&&group==='ItemVulva')return 'vaginal';
  }
}
function equipment(items){
  const result={machine:0,anal:[],vaginal:[]};
  for(const {Asset:a,Property:p} of items){
    if(a.Name==='FuckMachine'&&a.Group.Name==='ItemDevices'){
      const i=p?.Intensity;
      if(Number.isInteger(i)&&i>=0&&i<=3)result.machine=(i+1)/4;
      continue;
    }
    const effects=p?.Effect??a.Effect??[];
    for(const [key,effect] of [['anal','IsPlugged'],['vaginal','FillVulva']]){
      if(effects.includes(effect))result[key].push(a.Group.Name+'/'+a.Name);
    }
  }
  return result;
}

function connectMachine({url,key,code},tell,onClose){
    let ws,crypto,auth=false,machine,seen=0,pattern,deadline=0,speed=0,limits,started=false;
    const opened=Date.now();
    let last=opened,ping=0,closed=false;
    const send=m=>{if(crypto&&ws.readyState===1)ws.send(crypto.encrypt(JSON.stringify(m)));};
    function halt(){
      if(auth)send({type:'stop'});
      deadline=0;speed=0;started=false;
    }
    function finish(error){
      if(closed)return;
      closed=true;clearInterval(timer);
      try{halt();}catch{}
      if(error)tell({error});
      ws?.close();onClose();
    }
    function ready(){
      return auth&&machine?.homed===true&&!machine.fault&&Date.now()-seen<2500&&
        ['paused','ready'].includes(machine.state)&&!machine.moving&&(machine.you||machine.operator==='free');
    }
    const timer=setInterval(()=>{
      const now=Date.now();
      if(!auth&&now-opened>8000)return finish('OSSM antwoordt niet');
      if(now-last>850||deadline&&now>=deadline||auth&&now-seen>2500)return finish('Verbinding of actietijd verlopen');
      if(auth&&now-ping>=450){send({type:'ping'});ping=now;}
      tell({ready:!!ready(),state:auth?(machine?.homed?machine.state:'Kalibreer eerst met de M5'):'Verbinden…'});
    },150);
    function command(m){
      if(closed)return;
      try{
        const now=Date.now();
        if(m.type==='stop'){halt();return;}
        if(m.type==='disarm'){
          if(auth&&deadline)send({type:'pause'});
          speed=0;started=false;deadline=0;return;
        }
        if(Math.abs(now-m.time)>600||!Number.isFinite(m.time)||now-last>850)return finish('Verouderde opdracht');
        last=now;
        if(m.type==='arm'){
          if(!ready()||deadline||![m.depth,m.stroke,m.max].every(n=>Number.isInteger(n)&&n>=1&&n<=100)||m.stroke>m.depth)
            return finish('Controleer kalibratie, stilstand, diepte en slag.');
          limits=m;deadline=now+60500;return;
        }
        if(m.type!=='tick'||!deadline)return;
        if(now>=deadline||!Number.isInteger(m.speed)||m.speed<0||m.speed>limits.max)return finish('Ongeldige snelheid');
        if(speed===m.speed)return;
        if(!m.speed){send({type:'pause'});started=false;}
        else if(!speed){
          if(!ready())return;
          send({type:'set',depth:limits.depth/100,stroke:limits.stroke/100,speed:m.speed/100,sensation:0});
          send({type:'play',pattern});
        }else send({type:'set',speed:m.speed/100});
        speed=m.speed;
      }catch{finish('Ongeldige opdracht');}
    }
    try{ws=new WebSocket(url);}catch{return finish('WebSocket geblokkeerd. Controleer lokale netwerktoegang en het OSSM-adres.');}
    ws.binaryType='arraybuffer';
    ws.onclose=ws.onerror=()=>finish('Geen verbinding. Controleer wifi, lokale netwerktoegang en het apparaatadres.');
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
          if(!Number.isInteger(pattern)||!msg.features.includes('machine'))return finish('Firmware niet ondersteund');
          send({type:'auth',code,take:false});
        }
        if(msg.type==='auth'){
          if(!msg.ok)return finish('Geen bediening: '+msg.reason);
          auth=true;seen=Date.now();
        }
        if(msg.type==='machine'){
          machine=msg;seen=Date.now();
          if(deadline&&(msg.fault||!msg.homed||(!msg.you&&msg.operator!=='free')))return finish('Machine niet meer beschikbaar');
          if(speed&&msg.state==='active')started=true;
          if(started&&speed&&['paused','ready'].includes(msg.state))return finish('Extern gestopt');
        }
        if(msg.type==='control')auth=false;
        if(msg.type==='control'||msg.type==='error')finish('Bediening gestopt: '+(msg.code||msg.state));
      }catch{finish('Controleer de OSSM-sleutel en protocolversie');}
    };
      return {command,close:()=>finish()};
}

const isIPv4=s=>s.split('.').length===4&&s.split('.').every(x=>Number(x)<=255&&String(Number(x))===x&&Number(x)>=0);
function validate(data){
  const host=String(data.host||'').trim().toLowerCase();
  const [name,port,extra]=host.split(':');
  const local=isIPv4(name)?/^(10\.|127\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|169\.254\.)/.test(name):
    /^[a-z0-9][a-z0-9-]*(?:\.local)?$/.test(name)&&/[a-z]/.test(name);
  if(!local||extra!==undefined||port!==undefined&&(!/^\d{1,5}$/.test(port)||+port<1||+port>65535))
    throw Error('Vul een lokale hostnaam of lokaal IP in.');
  if(typeof data.key!=='string'||!/^[-_A-Za-z0-9]{43}$/.test(data.key))throw Error('De sleutel moet 43 tekens bevatten.');
  if(typeof data.code!=='string'||!/^\d{6}$/.test(data.code))throw Error('Vul zes cijfers in.');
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
h3{margin:0;font-size:18px}small,p{color:#b4c3d9}p{margin:7px 0;overflow-wrap:anywhere}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:10px 0}
input[type=range]{width:49%;accent-color:#80e7cf;padding:0}output{width:42px;text-align:right}
input[type=checkbox]{accent-color:#80e7cf}label{margin:8px 0}
details{border-top:1px solid #34415a;margin-top:12px;padding-top:10px}summary{cursor:pointer;font-weight:bold}
video{width:100%;max-height:160px;border-radius:10px}select{width:100%}#log{white-space:pre-wrap;overflow-wrap:anywhere;max-height:130px;overflow:auto}
[hidden]{display:none!important}.row>*{flex:1}#state{color:#86e4cd}
#watch.mini{position:fixed;left:16px;bottom:20px;width:min(34vw,340px);max-height:38vh;background:#101622;border:2px solid #80e7cf;border-radius:12px}
#hold{touch-action:none;user-select:none}#hold:active{background:#80e7cf;color:#101622}
#exchange input,#webAddress input{width:100%;margin:6px 0}
</style>
<section hidden>
<header><h3>OSSM · Next Gen</h3><button id="close">×</button></header>
<div id="incoming" hidden><p id="request"></p><div class="row"><button id="accept" class="primary">Accepteren</button><button id="deny">Weigeren</button></div></div>
<div id="viewer" hidden><p id="guestInfo"></p><video id="watch" hidden autoplay muted playsinline></video>
<button id="pip" hidden>Beeld-in-beeld</button>
<div id="remote" hidden><label>Tempo<input id="power" type="range" min="1" max="100" value="25"><output>25%</output></label>
<div class="row"><button id="pulse">Beweeg 1 seconde</button><button id="hold">Ingedrukt houden</button><button id="pause">Gaststop</button></div></div>
<button id="leave">Verlaten</button></div><main><p id="state"></p>
<details id="settings" open><summary>Verbinding instellen</summary>
<div id="fields">
<label>Host of IP<input id="address" value="ossm.local" autocomplete="off"></label>
<label>Sleutel<input id="secret" type="password" placeholder="Sleutel of M5-link" autocomplete="new-password"></label>
<label>Code<input id="pin" type="password" placeholder="6 cijfers" maxlength="6" autocomplete="new-password"></label>
<label>Versleuteld bewaren<input id="remember" type="checkbox"></label>
<label id="password" hidden>Wachtwoord<input id="pass" type="password" autocomplete="new-password" placeholder="Min. 10 tekens"></label>
<div class="row"><button id="unlock" class="primary" hidden>Ontgrendelen</button><button id="apply">Toepassen</button><button id="forget">Vergeten</button></div>
</div>
</details><div class="row"><button id="connect">Verbinden</button><button id="arm" class="primary">Activeren</button></div>
<p id="note">Test eerst onbelast. Houd de fysieke noodstop bereikbaar.</p>
<div class="grid"><button data-mode="machine">Fuck machine</button><button data-mode="anal">Anaal</button><button data-mode="vaginal">Vaginaal</button><button data-mode="dick">Dick stroke</button></div>
<label>Diepte<input id="depth" type="range" min="1" max="100" value="10"><output></output></label>
<label>Slaglengte<input id="length" type="range" min="1" max="100" value="10"><output></output></label>
<label>Max. snelheid<input id="speed" type="range" min="1" max="100" value="10"><output></output></label>
<label>Actieduur<input id="duration" type="range" min="1" max="10" value="2"><output></output></label>
<small>Actief tot 60 s. Escape stopt beweging en delen.</small>
<details id="sharing"><summary>Webcam delen</summary>
<p>Kies de speler. Zonder antwoord van de add-on krijgt die na drie seconden een privégastlink met netwerkgegevens. De camera start pas na jouw goedkeuring. Geen geluid. De gast kan beelden opnemen en je IP-adres zien.</p>
<select id="who"></select>
<select id="route" aria-label="Gasttoegang"><option value="auto" selected>Automatisch herkennen</option><option value="internal">In het spel · met add-on</option><option value="external">Gastpagina · zonder add-on</option></select>
<div id="webAddress" hidden><input id="page" placeholder="Optioneel · https://…/Gast.html"><small>Leeg laten voor de standaard gastpagina. Via de code wissel je netwerkgegevens uit. Gebruik alleen een vertrouwde gastpagina.</small></div>
<div id="exchange" hidden><input id="ticket" readonly aria-label="Gastuitnodiging"><button id="copyTicket">Kopieer uitnodiging</button>
<p>De gast fluistert het antwoord terug. Je kunt het ook hier plakken, één deel per keer.</p>
<input id="reply" placeholder="BCA1.…"><button id="submitReply">Antwoord verwerken</button></div>
<label>Chat toestaan<input id="chat" type="checkbox"></label>
<label>Bediening toestaan<input id="control" type="checkbox"></label>
<div class="row"><button id="invite">Uitnodigen</button><button id="revoke" disabled>Intrekken</button></div>
<p id="share"></p>
<div id="verify" hidden><p>Vraag deze speler de code terug te fluisteren. Controleer het lidnummer.</p><div class="row"><input id="code" inputmode="numeric" maxlength="6" placeholder="6 cijfers"><button id="allow">Camera aan</button></div></div>
<video id="preview" autoplay muted playsinline hidden></video></details></main>
<form hidden><p id="log"></p><div class="row"><input maxlength="250" placeholder="Bericht"><button>Verstuur</button></div></form>
</section>
<nav><button id="open">OSSM</button><button id="stop">STOP</button></nav>`;
const $=q=>ui.querySelector(q), modes=new Set(), now=()=>performance.now();
let socket,drive,armed=0,previous,pulses={},session,scope='',partner,connecting=false,lastTick=now();
const note=t=>$('#note').textContent=t;
let credentials,game={room:''},heartbeat=0;
const room=()=>now()-heartbeat<850&&game.room||'';
const present=id=>game.people?.some(c=>c.MemberNumber===id);
const bytes=new TextEncoder();
async function vault(pass,salt){
  const base=await crypto.subtle.importKey('raw',bytes.encode(pass),'PBKDF2',false,['deriveKey']);
  return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
}
function clearInputs(){
  for(const id of ['secret','pin','pass'])$('#'+id).value='';
}
function configured(data){
  credentials=validate(data);clearInputs();
  $('#address').value=credentials.host;$('#settings').open=false;
  note('Ingesteld voor '+credentials.host+'. Klik op Verbinden.');
}
$('#secret').oninput=()=>{
  const text=$('#secret').value.trim();
  if(!/^https?:\/\//i.test(text))return;
  try{
    const url=new URL(text),values=new URLSearchParams(url.hash.slice(1));
    if(!values.has('key'))throw Error();
    $('#address').value=url.host;$('#secret').value=values.get('key');$('#pin').value=values.get('code')||'';
  }catch{note('Controleer de viewerlink.');}
};
$('#remember').onchange=()=>$('#password').hidden=!$('#remember').checked&&$('#unlock').hidden;
const vaultName='bcossm.v3.encrypted';
function readVault(){
  try{return JSON.parse(localStorage.getItem(vaultName));}catch{return null;}
}
{
  const machine=readVault();
  if(machine){$('#unlock').hidden=$('#password').hidden=false;note('Voer je eigen wachtwoord in en kies Ontgrendelen.');}
}
$('#apply').onclick=async()=>{
  if(socket)return note('Ontkoppel eerst.');
  try{
    const data=validate({host:$('#address').value,key:$('#secret').value.trim(),code:$('#pin').value});
    if($('#remember').checked){
      const pass=$('#pass').value;
      if(pass.length<10)return note('Kies voor bewaren een apart wachtwoord van minimaal 10 tekens.');
      const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
      const key=await vault(pass,salt);
      const cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,bytes.encode(JSON.stringify(data)));
      localStorage.setItem(vaultName,JSON.stringify({salt:[...salt],iv:[...iv],data:[...new Uint8Array(cipher)]}));
      $('#unlock').hidden=false;
    }else{
      localStorage.removeItem(vaultName);$('#unlock').hidden=$('#password').hidden=true;
    }
    configured(data);
  }catch(e){note(e.message);}
};
$('#unlock').onclick=async()=>{
  if(socket)return note('Ontkoppel eerst.');
  try{
    const m=readVault();
    const key=await vault($('#pass').value,new Uint8Array(m.salt));
    const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:new Uint8Array(m.iv)},key,new Uint8Array(m.data));
    configured(JSON.parse(new TextDecoder().decode(plain)));
  }catch{note('Ontgrendelen mislukt. Controleer je wachtwoord.');}
};
$('#forget').onclick=async()=>{
  if(socket)return note('Ontkoppel eerst.');
  credentials=null;clearInputs();$('#address').value='ossm.local';
  localStorage.removeItem(vaultName);$('#remember').checked=false;$('#unlock').hidden=$('#password').hidden=true;
  note('Gegevens gewist.');
};
const value=id=>Number($('#'+id).value);
function halt(message,hard=false){
  const running=armed;armed=0;pulses={};if(running||hard)transmit({type:hard?'stop':'disarm'});note(message);
}
function stop(message='Gestopt'){
  halt(message,true);revoke();dismiss();
}
$('#stop').onclick=()=>stop();

window.addEventListener('keydown',e=>{if(e.key==='Escape')stop();},true);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop('Tabblad verborgen');});
window.addEventListener('pagehide',()=>{stop();socket?.close();});
for(const b of ui.querySelectorAll('[data-mode]')){
  b.setAttribute('aria-pressed','false');
  b.onclick=()=>{
    halt('Modi gewijzigd. Activeer opnieuw.');
    const key=b.dataset.mode;
    if(modes.has(key))modes.delete(key);else modes.add(key);
    b.setAttribute('aria-pressed',String(modes.has(key)));
  };
}
for(const input of ui.querySelectorAll('[type=range]')){
  if(input.id==='power')continue;
  const show=()=>input.nextElementSibling.textContent=input.value+(input.id==='duration'?' s':'%');
  show();input.oninput=()=>{show();halt('Grenzen gewijzigd. Activeer opnieuw.');};
}
let machineState='Offline';
function transmit(data){
  if(socket)try{socket.command({...data,time:Date.now()});}catch{socket.close();}
}
function disconnect(){
  socket=null;connecting=false;drive=false;machineState='Offline';
  if(armed||session){armed=0;pulses={};revoke();dismiss();}
}
$('#connect').onclick=()=>{
  if(socket){stop();socket?.close();return;}
  if(!credentials){$('#settings').open=true;return note('Vul de gegevens in of ontgrendel je opgeslagen verbinding.');}
  connecting=true;
  socket=connectMachine(credentials,m=>{
    if(m.error){note(m.error);$('#settings').open=true;return;}
    connecting=false;machineState=m.state;drive=m.ready;
  },disconnect);
};
$('#arm').onclick=()=>{
  if(armed)return halt('Gepauzeerd');
  if(!drive||!socket||!room()||document.hidden||(!modes.size&&!session?.activeControl))return note('Verbind, ga naar een kamer en kies een modus of gastbediening.');
  if(value('length')>value('depth'))return note('Slaglengte mag niet groter zijn dan diepte.');
  transmit({type:'arm',depth:value('depth'),stroke:value('length'),max:value('speed')});
  previous=game.items;armed=now()+60000;note('Actief. Spelacties kunnen nu beweging starten.');
};
function pulse(key,factor,ms=value('duration')*1000){
  if(armed>now()&&(key==='guest'||key==='manual'||modes.has(key)))pulses[key]={factor,end:now()+ms};
}
function onGame(m){
  if(!m)return;
  if(m.type==='state'){
    game=m;heartbeat=now();
    if(game.room!==scope)tick();
  }else if(m.type==='activity'&&room()&&present(m.other)){
    if(m.other!==game.me){partner=m.other;if(!session&&!$('#sharing').open)players();}
    if(['anal','vaginal','dick'].includes(m.key))pulse(m.key,m.fast?1:0.6);
  }else if(m.type==='signal'&&room()&&present(m.from)){
    incoming(m.from,m.packet).catch(()=>{});
  }else if(m.type==='blocked'&&session?.id===m.id){
    revoke();share('Fluisteren geblokkeerd of speler buiten bereik.');
  }
}
function tick(){
  const time=now(),here=room();
  if(here!==scope||time-lastTick>1500||document.hidden){
    if(armed||session)stop('Sessie gestopt');
    if(scope!==here){partner=null;$('#who').replaceChildren();scope=here;}
  }
  lastTick=time;
  if(pending&&(!here||!present(pending.id)||pending.until<time||document.hidden))dismiss();
  
  if(session?.activeControl&&session.dc.readyState==='open'&&time>=session.refresh){
    session.refresh=time+350;
    session.dc.send(JSON.stringify({stamp:time}));
  }
  if(session&&(!present(session.id)||time>=session.until)){stop('Gast vertrokken of tijd verstreken');share('Sessie verlopen of gast vertrokken.');}
  if(armed&&armed<=time)halt('Tijd verstreken');
  let strength=0;
  if(armed){
    const current=game.items;
    for(const k of ['anal','vaginal']){
      if(current[k].some(item=>!previous[k].includes(item)))pulse(k,0.6);
      if(!current[k].length&&previous[k].length)delete pulses[k];
    }
    previous=current;
    if(modes.has('machine'))strength=current.machine;
    for(const p of Object.values(pulses))if(p.end>time)strength=Math.max(strength,p.factor);

  }
  transmit({type:'tick',speed:Math.round(strength*value('speed'))});
  $('#connect').textContent=socket?'Ontkoppel':connecting?'Verbinden…':'Verbinden';
  $('#arm').textContent=armed?'Pauzeren':'Activeren';
  $('#state').textContent=machineState+(armed?' · '+Math.ceil((armed-time)/1000)+' s · gevraagd '+Math.round(strength*value('speed'))+'%':' · Inactief');
  $('#open').textContent=pending?'Uitnodiging':(session?.stream?'● CAM · ':'')+'OSSM'+(armed?' · AAN':'');
}
function players(){
  if(session)return;
  const sel=$('#who'),old=$('#sharing').open?(Number(sel.value)||partner):partner;
  sel.replaceChildren(new Option('Kies een speler',''));
  if(!room())return;
  for(const c of game.people){
    if(c.MemberNumber&&c.MemberNumber!==game.me)sel.add(new Option(c.Name+' · #'+c.MemberNumber,c.MemberNumber));
  }
  if(present(old))sel.value=String(old);
}
$('#sharing').ontoggle=players;
$('#who').onpointerdown=players;
const share=t=>$('#share').textContent=t;
function revoke(){
  const s=session;
  if(!s)return;
  clearTimeout(s.probe);releaseHold();resetMini();session=null;
  $('#exchange').hidden=true;$('#reply').value=$('#ticket').value='';
  if(!s.external&&!s.remoteEnd&&!s.dc)relay(s,'end');
  s.stream?.getTracks().forEach(t=>t.stop());
  s.dc?.close();s.pc?.close();
  $('#watch').srcObject=null;$('#viewer').hidden=$('#remote').hidden=$('#watch').hidden=true;$('main').hidden=false;
  $('#preview').srcObject=null;
  $('#verify').hidden=$('#preview').hidden=$('form').hidden=true;
  $('#code').value=$('#log').textContent=$('form input').value='';
  for(const id of ['invite','who','control','chat','route','page'])$('#'+id).disabled=false;
  $('#control').checked=$('#chat').checked=false;
  $('#revoke').disabled=true;share('Toegang ingetrokken.');
}
$('#revoke').onclick=()=>stop();
function log(t){
  const el=$('#log');el.textContent=(el.textContent+'\n'+t).slice(-1800);el.scrollTop=el.scrollHeight;
}
function receive(s,raw){
  if(session!==s||typeof raw!=='string'||raw.length>2000)return;
  let m;try{m=JSON.parse(raw);}catch{return;}
  if(!m)return;
  if(!s.guest&&!s.code&&typeof m.code==='string'&&/^\d{6}$/.test(m.code)){
    s.code=m.code;$('#verify').hidden=false;return;
  }
  if(s.guest)return viewerMessage(s,m);
  if(!s.stream)return;
  if(s.chat&&typeof m.text==='string')log('Gast · '+m.text.slice(0,250));
  if(!s.activeControl)return;
  if(m.stop===true)return halt('Gast heeft gestopt',true);
  if(m.release===true){delete pulses.manual;return;}
  if(!s.external&&Number.isFinite(m.stamp)&&m.stamp<=now()&&now()-m.stamp<900&&Number.isInteger(m.hold)&&m.hold>0&&m.hold<=100&&now()>=s.next){
    pulse('manual',m.hold/100,420);s.next=now()+100;return;
  }
  if(Number.isFinite(m.stamp)&&m.stamp<=now()&&now()-m.stamp<900&&Number.isInteger(m.power)&&m.power>=1&&m.power<=100&&now()>=s.next){
    pulse('guest',m.power/100,1000);s.next=now()+1250;
  }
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
  dc.onclose=()=>{if(session===s)stop('Gastverbinding gesloten');};
  if(!s.guest)return;
  const verify=()=>{
    if(session!==s||s.code)return;
    s.code=String(crypto.getRandomValues(new Uint32Array(1))[0]%900000+100000);
    guestInfo('Fluister deze code naar #'+s.id+' in het spel: '+s.code);
    dc.send(JSON.stringify({code:s.code}));
  };
  if(dc.readyState==='open')verify();else dc.onopen=verify;
}
function peer(s){
  const pc=s.pc=new RTCPeerConnection({iceServers:[{urls:'stun:stun.cloudflare.com:3478'}]});
  pc.onconnectionstatechange=()=>{
    if(session===s&&['failed','disconnected'].includes(pc.connectionState))stop('Geen directe verbinding. Controleer het netwerk.');
  };
  if(s.guest){
    pc.ontrack=e=>{if(session===s)$('#watch').srcObject=new MediaStream([e.track]);};
    pc.ondatachannel=e=>{if(session===s&&!s.dc)wire(s,e.channel);else e.channel.close();};
  }else{
    const video=pc.addTransceiver('video',{direction:'sendonly'});
    if(s.external&&video.setCodecPreferences){
      const codecs=RTCRtpSender.getCapabilities('video')?.codecs||[];
      const shortList=[codecs.find(c=>c.mimeType==='video/VP8'),codecs.find(c=>c.mimeType==='video/H264'&&c.sdpFmtpLine?.includes('packetization-mode=1'))].filter(Boolean);
      if(shortList.length)video.setCodecPreferences(shortList);
    }
    s.video=video.sender;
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
  if(session!==s)return;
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
  if(document.hidden||id===game.me||typeof raw!=='string'||raw.length>12000)return;
  const {kind,key,body}=JSON.parse(raw);
  if(!/^[a-f0-9]{32}$/.test(key))return;
  if(kind==='probe'){
    if(now()-lastProbe<600)return;
    lastProbe=now();
    relay({id,key},session||pending||armed?'busy':'available');
    return;
  }
  if(kind==='invite'&&!session&&!pending&&!armed){
    pending={id,key,until:now()+90000};
    $('#request').textContent='Webcamuitnodiging van #'+id+'. Alleen voor volwassenen. De ander kan je IP-adres zien. Je camera en microfoon blijven uit.';
    $('#incoming').hidden=false;return;
  }
  if(kind==='end'&&pending?.key===key&&pending.id===id)return dismiss();
  const s=session;
  if(!s||s.external||s.id!==id||s.key!==key)return;
  if(s.probe){
    if(kind==='available')chooseRoute(s,'internal');
    else if(kind==='busy'){s.remoteEnd=true;revoke();share('Deze speler is momenteel bezet.');}
    return;
  }
  if(kind==='end'){s.remoteEnd=true;stop('Uitnodiging of sessie beëindigd');return;}
  try{
    if(kind==='accept'&&!s.guest&&!s.pc){
      share('Geaccepteerd. Verbinding opzetten…');peer(s);await describe(s,'offer');
    }else if(kind==='offer'&&s.guest&&!s.pc){
      const pc=peer(s);
      await pc.setRemoteDescription({type:'offer',sdp:await unpack(body)});
      await describe(s,'answer');
    }else if(kind==='answer'&&!s.guest&&s.pc?.signalingState==='have-local-offer'){
      await s.pc.setRemoteDescription({type:'answer',sdp:await unpack(body)});
      share('Wachten op de controlecode van #'+id+'.');
    }
  }catch{if(session===s)stop('WebRTC mislukt. Nodig opnieuw uit.');}
}
$('#invite').onclick=()=>{
  const id=Number($('#who').value);
  if(session||pending||!room()||!present(id)||id===game.me)return share('Kies een aanwezige speler en sluit andere uitnodigingen.');
  const s=session={id,key:crypto.randomUUID().replaceAll('-',''),chat:$('#chat').checked,control:$('#control').checked,until:now()+90000,next:0};
  for(const name of ['invite','who','control','chat','route','page'])$('#'+name).disabled=true;
  $('#revoke').disabled=false;
  const route=$('#route').value;
  if(route!=='auto')return chooseRoute(s,route);
  share('BC OSSM controleren bij #'+id+'…');
  s.probe=setTimeout(()=>chooseRoute(s,'external'),3000);
  relay(s,'probe');
};
function chooseRoute(s,route){
  if(session!==s||document.hidden||!room()||room()!==scope||!present(s.id))return;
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
      peer(s);share('Gastuitnodiging voorbereiden…');
      describe(s,'offer').catch(()=>{if(session===s){revoke();share('Gastuitnodiging mislukt.');}});
    }catch{revoke();share('Controleer het HTTPS-adres of laat het leeg.');}
  }else{
    s.until=now()+90000;
    share('In het spel uitgenodigd · #'+s.id+' · 90 seconden geldig.');
    relay(s,'invite');
  }
};
$('#accept').onclick=()=>{
  if(!pending||session||!room()||!present(pending.id)||now()>pending.until)return dismiss();
  halt('Gastweergave');
  const s=session={...pending,guest:true};dismiss();
  $('main').hidden=true;$('#viewer').hidden=false;
  guestInfo('Verbinding met #'+s.id+' opzetten…');relay(s,'accept');
};
$('#deny').onclick=()=>{if(pending)relay(pending,'end');dismiss();};
$('#leave').onclick=()=>stop();
function viewerMessage(s,m){
  if(Number.isFinite(m.stamp))s.stamp=m.stamp;
  if(m.ready===true&&!s.live){
    s.live=true;s.until=now()+600000;s.chat=m.chat===true;s.control=m.control===true;
    $('#watch').hidden=$('#pip').hidden=false;$('#remote').hidden=!s.control;$('form').hidden=!s.chat;
    guestInfo('Verbonden met #'+s.id+(s.control?' · Bediening toegestaan':' · Kijken'));
  }
  if(s.chat&&typeof m.text==='string')log('Host · '+m.text.slice(0,250));
}
$('#power').oninput=()=>$('#power').nextElementSibling.textContent=$('#power').value+'%';
$('#pulse').onclick=()=>{if(session?.guest&&session.control)session.dc.send(JSON.stringify({power:value('power'),stamp:session.stamp}));};
$('#pause').onclick=()=>{if(session?.guest&&session.control)session.dc.send(JSON.stringify({stop:true}));};

$('#allow').onclick=async()=>{
  const s=session;
  if(!s||s.guest||!s.code||s.pending)return;
  if($('#code').value!==s.code){revoke();return share('Code klopt niet. Link ingetrokken.');}
  s.pending=true;
  try{
    const stream=await navigator.mediaDevices.getUserMedia({video:true,audio:false});
    if(session!==s||!present(s.id)||room()!==scope||document.hidden){stream.getTracks().forEach(t=>t.stop());return;}
    s.stream=stream;
    const track=stream.getVideoTracks()[0];
    track.onended=()=>{if(session===s)stop('Camera uit');};
    await s.video.replaceTrack(track);
    if(session!==s)return;
    if(s.control)halt('Gastbediening vereist opnieuw activeren.');
    s.activeControl=s.control;s.refresh=0;s.until=now()+600000;
    s.dc.send(JSON.stringify({ready:true,chat:s.chat,control:s.control}));
    $('#preview').srcObject=stream;$('#preview').hidden=false;$('#verify').hidden=true;
    $('form').hidden=!s.chat;share('Camera gedeeld met #'+s.id+' · maximaal 10 minuten.');
  }catch{if(session===s){stop();share('Geen cameratoegang of verbinding.');}}
};
$('form').onsubmit=e=>{
  e.preventDefault();const input=$('form input');
  if(session?.chat&&(session.stream||session.guest)&&input.value.trim()){
    session.dc.send(JSON.stringify({text:input.value}));log('Ik · '+input.value);input.value='';
  }
};
for(const type of ['keydown','keyup','keypress','paste','input'])ui.addEventListener(type,e=>e.stopPropagation());
setInterval(()=>{try{tick();}catch{stop('Spelstatus onbekend');}},150);
tick();


function guestOffer(s,body){
  const token='BCO1.'+s.key+'.'+body.replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
  const invite=s.page?s.page+'#'+token:token;
  $('#ticket').value=invite;$('#exchange').hidden=false;
  s.until=now()+300000;
  const limit=typeof ServerChatMessageMaxLength==='number'?ServerChatMessageMaxLength:2000;
  const target=ChatRoomCharacter.find(c=>c.MemberNumber===s.id);
  if(!target||ChatRoomOwnerPresenceRule('BlockWhisper',target)){revoke();return share('Fluisteren geblokkeerd.');}
  const msg=invite.length<=limit?invite:s.page+' · BC OSSM · De code volgt in een privébericht.';
  const sent=ChatRoomSendWhisper(s.id,msg)===true&&msg===invite;
  if(!sent&&invite.length>limit){share('Te lang voor één bericht. Deel de volledige link via een privékanaal.');return;}
  share((sent?'Uitnodiging gefluisterd.':'Kopieer en deel de uitnodiging privé.')+(s.page?'':' De gast opent Gast.html en plakt de code.')+' Geldig gedurende 5 minuten.');
}
async function guestAnswer(s,text){
  if(session!==s||!s?.external||s.pc?.signalingState!=='have-local-offer'||s.busy)return;
  const [type,key,part,total,body]=text.trim().split('.');
  if(type!=='BCA1'||key!==s.key||!/^([1-9]|10)$/.test(total)||!/^([1-9]|10)$/.test(part)||+part>+total||!body||!/^[a-zA-Z0-9_-]{1,1400}$/.test(body))return share('Controleer of dit het juiste antwoord is.');
  s.parts??=new Map();
  s.parts.set(+part,body);
  if(s.parts.size!==+total)return share('Antwoord ontvangen · '+s.parts.size+' van '+total);
  s.busy=true;
  try{
    const packed=Array.from({length:+total},(_,i)=>s.parts.get(i+1)).join('').replaceAll('-','+').replaceAll('_','/');
    const sdp=await unpack(packed);
    if(session!==s)return;
    await s.pc.setRemoteDescription({type:'answer',sdp});
    $('#exchange').hidden=true;$('#ticket').value=$('#reply').value='';
    share('Wacht op de zescijferige gastcode van #'+s.id+'.');
  }catch{s.parts.clear();share('Antwoord onleesbaar. Laat de gast alle delen opnieuw sturen.');}
  finally{s.busy=false;}
}
$('#copyTicket').onclick=async()=>{
  $('#ticket').select();
  try{await navigator.clipboard.writeText($('#ticket').value);share('Uitnodiging gekopieerd. Deel alleen privé.');}
  catch{share('Gebruik ⌘C of Ctrl+C om de selectie te kopiëren.');}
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
  if(s?.guest&&s.control&&s.dc?.readyState==='open')s.dc.send(JSON.stringify(msg));
}
let held;
function releaseHold(){
  if(!held)return;
  clearInterval(held);held=null;guestSend({release:true});
}
$('#hold').onpointerdown=e=>{
  if(held||!e.isPrimary||e.button!==0)return;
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
      me:Player.MemberNumber,people:ChatRoomCharacter.filter(c=>c.MemberNumber).map(c=>({MemberNumber:c.MemberNumber,Name:c.Name})),
      items:equipment(Player.Appearance)});
  }
  setInterval(update,200);
  ChatRoomRegisterMessageHandler({Description:'BC OSSM',Priority:215,Callback(data,sender,msg,m){
    if(data.Type==='Activity'&&m&&inside()){
      const me=Player.MemberNumber;
      const other=sender.MemberNumber===me?m.TargetMemberNumber:m.TargetMemberNumber===me?sender.MemberNumber:null;
      if(other&&member(other))emit({type:'activity',other,key:activity(me,sender.MemberNumber,m,Player.HasPenis()),fast:m.ActivityName==='PenetrateFast'});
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
      (kind==='invite'&&ChatRoomSendWhisper(id,'OSSM · 18+ · Webcamuitnodiging. Open OSSM → Uitnodiging in deze kamer (BC OSSM-add-on nodig).')!==true)){
      emit({type:'blocked',id});return;
    }
    ServerSend('ChatRoomChat',{Type:'Hidden',Target:id,Content:'BCOSSM2',Dictionary:[{Tag:'BCOSSM2',Text:packet}]});
  }

let preferences=false;
function closePanel(){
  $('section').hidden=true;
  if(preferences){preferences=false;void PreferenceSubscreenExtensionsClear();}
}
$('#close').onclick=closePanel;
$('#open').onclick=()=>{
  if(!$('section').hidden)return closePanel();
  $('section').hidden=false;players();
};
PreferenceRegisterExtensionSetting({
  Identifier:'BCOSSM',ButtonText:'BC OSSM',Image:'Icons/Settings.png',
  load(){
    preferences=true;
    $('section').hidden=false;
    $('#settings').open=true;
    $('section').scrollTop=0;
  },
  run(){DrawCharacter(Player,50,50,0.9);},
  click(){},
  exit(){return true;},
  unload(){preferences=false;$('section').hidden=true;}
});

})();
