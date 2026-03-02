const A = 'A'.charCodeAt(0);
export function normalizeText(s){return s.toUpperCase();}
export function vigenereEncrypt(plaintext, key){
  plaintext = normalizeText(plaintext);
  key = normalizeText(key).replace(/[^A-Z]/g,'');
  if(!key) return plaintext;
  let out=''; let ki=0;
  for(let ch of plaintext){
    if(/[A-Z]/.test(ch)){
      let p = ch.charCodeAt(0)-A;
      let k = key[ki%key.length].charCodeAt(0)-A;
      out += String.fromCharCode(((p+k)%26)+A);
      ki++;
    } else out += ch;
  }
  return out;
}

export function vigenereDecrypt(ciphertext, key){
  ciphertext = normalizeText(ciphertext);
  key = normalizeText(key).replace(/[^A-Z]/g,'');
  if(!key) return ciphertext;
  let out=''; let ki=0;
  for(let ch of ciphertext){
    if(/[A-Z]/.test(ch)){
      let c = ch.charCodeAt(0)-A;
      let k = key[ki%key.length].charCodeAt(0)-A;
      out += String.fromCharCode(((c - k + 26)%26)+A);
      ki++;
    } else out += ch;
  }
  return out;
}
