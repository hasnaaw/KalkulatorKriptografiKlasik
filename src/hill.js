const A='A'.charCodeAt(0);
function mod(n,m){return ((n%m)+m)%m}
function det2(mat){return mod(mat[0]*mat[3]-mat[1]*mat[2],26)}
function inv2(mat){let d = det2(mat);
  // modular inverse of det
  function egcd(a,b){if(b===0) return [a,1,0]; let [g,x1,y1]=egcd(b,a%b); return [g,y1,x1-Math.floor(a/b)*y1];}
  let [g,x]=egcd(d,26); if(g!==1) return null; let invd = mod(x,26);
  // inverse matrix = invd * [d11, -d01; -d10, d00]
  return [mod(invd*mat[3],26), mod(-invd*mat[1],26), mod(-invd*mat[2],26), mod(invd*mat[0],26)];
}

export function hillEncrypt(plaintext, keyArray){
  // keyArray: [a,b,c,d] 2x2
  plaintext = plaintext.toUpperCase().replace(/[^A-Z]/g,'');
  if(keyArray.length!==4) throw new Error('Key harus 4 angka untuk matriks 2x2');
  let out='';
  for(let i=0;i<plaintext.length;i+=2){
    let x = plaintext.charCodeAt(i)-A;
    let y = (i+1<plaintext.length)? plaintext.charCodeAt(i+1)-A : ('X'.charCodeAt(0)-A);
    let c1 = mod(keyArray[0]*x + keyArray[1]*y,26);
    let c2 = mod(keyArray[2]*x + keyArray[3]*y,26);
    out += String.fromCharCode(c1 + A) + String.fromCharCode(c2 + A);
  }
  return out;
}

export function hillDecrypt(ciphertext, keyArray){
  ciphertext = ciphertext.toUpperCase().replace(/[^A-Z]/g,'');
  if(keyArray.length!==4) throw new Error('Key harus 4 angka untuk matriks 2x2');
  let inv = inv2(keyArray);
  if(!inv) throw new Error('Matriks key tidak invertible mod26');
  let out='';
  for(let i=0;i<ciphertext.length;i+=2){
    let x = ciphertext.charCodeAt(i)-A;
    let y = (i+1<ciphertext.length)? ciphertext.charCodeAt(i+1)-A : ('X'.charCodeAt(0)-A);
    let p1 = mod(inv[0]*x + inv[1]*y,26);
    let p2 = mod(inv[2]*x + inv[3]*y,26);
    out += String.fromCharCode(p1 + A) + String.fromCharCode(p2 + A);
  }
  return out;
}
