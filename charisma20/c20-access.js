import * as A from "./c20-auth.js";

export const MEMBERS = [
   "dd13f5cee364b4742948442f0e6af9801454a5cb293afefb38f0d9363de32a10",
   "448dc132aaaec834ddb8d5ec8457fc52a94b078fb852d5e5d7723da85e6dd826",
   "4880caa30c427fdb2a5a5c6074ba9652e2cb0ff09c663b0bb5072d9244faba78",
   "223067d346516a96fb08ae71ba0adeb61f020e563127fc36c24f31c73f0c7ab0",
   "6faf48be47a9b20f01fe336ec7662505f9cd4f472e3e341697d2b7ad65ffe645",
   "18b5405fca3eee8fd88aae3fc5543fbc8a5eafc903a38d853d4c6840de6a248a",
   "ba0a480ef6fd7b7dfdb379b1e0ca02e2e1e15132216b615b005b5ea33a9aa2b7",
   "67aab3bebf31bcc1a8a4a334f25e558a1b26650621eecd2beffc3b9c0dca63f8",
   "0f05d9e1e8ab2eb785a7f790db48ef2a9ca0a5f23dc1669ba99335bf363b56b1",
   "45e827567d8e3f112ca886de0679eef9ed0a76d37357bbefe9cb619a3cf0f3ac",
   "fff6d0718f770e431f45570f6813477111f3a562647da9e173de11e39bbf9532",
   "97800c838336b069aab5ce03ab01104f058fcbfa956ae4837c2510a11b2da47f",
   "023a77ea85d634fa2b4fa5b94ac269b0dcf4ba5ecebfb1801490c4c24428a879",
];

const sha = async s => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)))]
  .map(x => x.toString(16).padStart(2, "0")).join("");

// Swap this function out if you later keep the group in Firebase (a custom claim or a database record).
export async function isMember(user) {
  if (!A.isReal(user) || !user.email) return false;
  return MEMBERS.includes(await sha(user.email.trim().toLowerCase()));
}

export function watchAccess(cb) {
  A.onAuthStateChanged(A.auth, async u => cb(await isMember(u), u));
}
