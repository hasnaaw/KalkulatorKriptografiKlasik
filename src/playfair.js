const ALPH = 'ABCDEFGHIKLMNOPQRSTUVWXYZ'; // J removed

function buildTable(key){
  key = (key || '')
    .toUpperCase()
    .replace(/[^A-Z]/g,'')
    .replace(/J/g,'I');

  let seen = new Set();
  let arr = [];

  for(let ch of (key + ALPH)){
    if(!seen.has(ch) && ALPH.includes(ch)){
      seen.add(ch);
      arr.push(ch);
    }
  }

  return {grid:arr};
}

function findPos(tbl,ch){
  ch = ch === 'J' ? 'I' : ch;
  let i = tbl.grid.indexOf(ch);
  return {r:Math.floor(i/5), c:i%5};
}

function preprocessPlain(pt){
  pt = pt.toUpperCase()
    .replace(/[^A-Z]/g,'')
    .replace(/J/g,'I');

  let res = '';
  let i = 0;

  while(i < pt.length){
    let a = pt[i];
    let b = pt[i+1];

    if(!b){
      res += a + 'X';
      i += 1;
    }
    else if(a === b){
      res += a + 'X';
      i += 1;
    }
    else{
      res += a + b;
      i += 2;
    }
  }

  return res;
}

// 🔥 Tambahan: ubah I jadi I/J saat ditampilkan
function formatOutput(text){
  return text.split('').map(ch => ch === 'I' ? 'I/J' : ch).join('');
}

export function playfairEncrypt(plaintext,key){
  let tbl = buildTable(key);
  let pts = preprocessPlain(plaintext);
  let out='';

  for(let i=0;i<pts.length;i+=2){
    let a = pts[i], b = pts[i+1];
    let pa = findPos(tbl,a), pb = findPos(tbl,b);

    if(pa.r===pb.r){
      out += tbl.grid[pa.r*5 + ((pa.c+1)%5)];
      out += tbl.grid[pb.r*5 + ((pb.c+1)%5)];
    }
    else if(pa.c===pb.c){
      out += tbl.grid[((pa.r+1)%5)*5 + pa.c];
      out += tbl.grid[((pb.r+1)%5)*5 + pb.c];
    }
    else{
      out += tbl.grid[pa.r*5 + pb.c];
      out += tbl.grid[pb.r*5 + pa.c];
    }
  }

  return formatOutput(out);
}

export function playfairDecrypt(ciphertext,key){
  let tbl = buildTable(key);

  let ct = ciphertext
    .toUpperCase()
    .replace(/I\/J/g,'I') // balik lagi jadi I
    .replace(/[^A-Z]/g,'');

  let out='';

  for(let i=0;i<ct.length;i+=2){
    let a = ct[i], b = ct[i+1];
    let pa = findPos(tbl,a), pb = findPos(tbl,b);

    if(pa.r===pb.r){
      out += tbl.grid[pa.r*5 + ((pa.c-1+5)%5)];
      out += tbl.grid[pb.r*5 + ((pb.c-1+5)%5)];
    }
    else if(pa.c===pb.c){
      out += tbl.grid[((pa.r-1+5)%5)*5 + pa.c];
      out += tbl.grid[((pb.r-1+5)%5)*5 + pb.c];
    }
    else{
      out += tbl.grid[pa.r*5 + pb.c];
      out += tbl.grid[pb.r*5 + pa.c];
    }
  }

  return formatOutput(out);
}