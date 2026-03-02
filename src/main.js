import {vigenereEncrypt,vigenereDecrypt} from './vigenere.js';
import {affineEncrypt,affineDecrypt} from './affine.js';
import {playfairEncrypt,playfairDecrypt} from './playfair.js';
import {hillEncrypt,hillDecrypt} from './hill.js';
import {makeEnigma,enigmaProcess} from './enigma.js';

const cipherEl = document.getElementById('cipher');
const keyArea = document.getElementById('key-area');
const inputEl = document.getElementById('input');
const outputEl = document.getElementById('output');
const goBtn = document.getElementById('go');

function showKeyFields(){
  const c = cipherEl.value; 
  keyArea.innerHTML='';

  if(c==='vigenere'){
    keyArea.innerHTML = '<label>Key (kata)</label><input id="key" placeholder="KUNCI" />';
  } 
  else if(c==='affine'){
    keyArea.innerHTML = '<label>Key a,b (misal 5,8)</label><input id="key" placeholder="a,b" />';
  } 
  else if(c==='playfair'){
    keyArea.innerHTML = '<label>Key (kata)</label><input id="key" placeholder="KUNCI" />';
  } 
  else if(c==='hill'){
    keyArea.innerHTML = '<label>Key matrix 2x2 [[a, b], [c, d]]</label><input id="key" placeholder="3,3,2,5" />';
  } 
  else if(c==='enigma'){
    keyArea.innerHTML = `
      <div class="enigma-grid">
        <p><b>Rotor tersedia: I(1) – V(5)</b></p>

        <div class="enigma-row">
          <label>Rotor 1 (Kiri)</label>
          <input id="r0_idx" placeholder="1-5" />
          <input id="r0_ring" placeholder="Ring (0-25 atau A-Z)" />
          <input id="r0_pos" placeholder="Pos (A-Z)" />
        </div>

        <div class="enigma-row">
          <label>Rotor 2 (Tengah)</label>
          <input id="r1_idx" placeholder="1-5" />
          <input id="r1_ring" placeholder="Ring (0-25 atau A-Z)" />
          <input id="r1_pos" placeholder="Pos (A-Z)" />
        </div>

        <div class="enigma-row">
          <label>Rotor 3 (Kanan)</label>
          <input id="r2_idx" placeholder="1-5" />
          <input id="r2_ring" placeholder="Ring (0-25 atau A-Z)" />
          <input id="r2_pos" placeholder="Pos (A-Z)" />
        </div>
      </div>
    `;
  }
}

cipherEl.addEventListener('change', showKeyFields);
showKeyFields();

goBtn.addEventListener('click', ()=>{

  const mode = document.querySelector('input[name=mode]:checked').value;
  const cipher = cipherEl.value;
  const text = inputEl.value || '';

  try{
    let res='';

    if(cipher==='vigenere'){
      const key = document.getElementById('key').value.trim();
      if(!key) throw new Error("Key tidak boleh kosong");
      res = (mode==='encrypt')? vigenereEncrypt(text,key) : vigenereDecrypt(text,key);
    }

    else if(cipher==='affine'){
      const key = document.getElementById('key').value.trim();
      let [a,b] = key.split(',').map(s=>parseInt(s.trim()));
      if(isNaN(a) || isNaN(b)) throw new Error("Key a,b tidak valid");
      res = (mode==='encrypt')? affineEncrypt(text,a,b) : affineDecrypt(text,a,b);
    }

    else if(cipher==='playfair'){
      const key = document.getElementById('key').value.trim();
      if(!key) throw new Error("Key tidak boleh kosong");
      res = (mode==='encrypt')? playfairEncrypt(text,key) : playfairDecrypt(text,key);
    }

    else if(cipher==='hill'){
      const key = document.getElementById('key').value.trim();
      let arr = key.split(',').map(s=>parseInt(s.trim()));
      if(arr.length!==4 || arr.some(isNaN)) throw new Error("Matrix harus 4 angka");
      res = (mode==='encrypt')? hillEncrypt(text,arr) : hillDecrypt(text,arr);
    }

    else if(cipher==='enigma'){

      const readVal = id => (document.getElementById(id) || {value:''}).value.trim();

      let rotorIdx = [];
      let pos = [];
      let rings = [];

      for(let i=0;i<3;i++){

        let idx = parseInt(readVal(`r${i}_idx`));
        if(isNaN(idx) || idx < 1 || idx > 5)
          throw new Error("Rotor harus angka 1-5");

        rotorIdx.push(idx-1);

        let ring = readVal(`r${i}_ring`);
        if(!ring) rings.push(0);
        else if(/^\d+$/.test(ring)) rings.push(parseInt(ring)%26);
        else rings.push((ring.toUpperCase().charCodeAt(0)-65)%26);

        let p = readVal(`r${i}_pos`);
        if(!p) pos.push('A');
        else pos.push(p.toUpperCase()[0]);
      }

      let machine = makeEnigma(rotorIdx,pos,rings);

      // Enigma simetris → encrypt & decrypt sama
      res = enigmaProcess(text,machine);
    }

    outputEl.value = res;

  } catch(e){
    outputEl.value = "Error: " + e.message;
  }

});