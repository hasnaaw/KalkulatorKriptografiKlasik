const A='A'.charCodeAt(0);
function egcd(a,b){if(b===0) return [a,1,0]; let [g,x1,y1]=egcd(b,a%b); return [g,y1,x1-Math.floor(a/b)*y1];}
function modInv(a,m){let [g,x]=egcd(a,m); if(g!==1) return null; return ((x % m)+m)%m;}
export function affineEncrypt(plaintext,a,b){
  plaintext = plaintext.toUpperCase();
  let out='';
  for(let ch of plaintext){
    if(/[A-Z]/.test(ch)){
      let x = ch.charCodeAt(0)-A;
      out += String.fromCharCode(((a*x + b)%26)+A);
    } else out += ch;
  }
  return out;
}
export function affineDecrypt(ciphertext,a,b){
  ciphertext = ciphertext.toUpperCase();
  let inv = modInv(a,26);
  if(inv===null) throw new Error('a tidak invertible mod26');
  let out='';
  for(let ch of ciphertext){
    if(/[A-Z]/.test(ch)){
      let y = ch.charCodeAt(0)-A;
      out += String.fromCharCode(((inv*(y - b + 26))%26)+A);
    } else out += ch;
  }
  return out;
}
