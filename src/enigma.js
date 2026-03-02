const A = 'A'.charCodeAt(0);

function wiringFromString(s){
  return s.split('').map(ch => ch.charCodeAt(0) - A);
}

function revWiring(w){
  let r = new Array(26);
  for(let i=0;i<26;i++) r[w[i]] = i;
  return r;
}

const ROTORS = [
  wiringFromString('EKMFLGDQVZNTOWYHXUSPAIBRCJ'), // I
  wiringFromString('AJDKSIRUXBLHWTMCQGZNPYFVOE'), // II
  wiringFromString('BDFHJLCPRTXVZNYEIWGAKMUSQO'), // III
  wiringFromString('ESOVPZJAYQUIRHXLNFTGKDCMWB'), // IV
  wiringFromString('VZBRGITYUPSDNHLXAWMJQOFECK')  // V
];

const NOTCH = ['Q','E','V','J','Z'];

const REFLECTOR = wiringFromString('YRUHQSLDPXNGOKMIEBFZCWVJAT');

class Rotor{
  constructor(wiring, pos=0, notch='Q', ring=0){
    this.w = wiring;
    this.rw = revWiring(wiring);
    this.pos = pos % 26;
    this.notch = notch.charCodeAt(0) - A;
    this.ring = ring % 26;
  }

  step(){
    this.pos = (this.pos + 1) % 26;
  }

  atNotch(){
    return this.pos === this.notch;
  }

  forward(c){
    return (this.w[(c + this.pos - this.ring + 26) % 26] - this.pos + this.ring + 26) % 26;
  }

  backward(c){
    return (this.rw[(c + this.pos - this.ring + 26) % 26] - this.pos + this.ring + 26) % 26;
  }
}

export function makeEnigma(rotorIndexes=[0,1,2], positions=['A','A','A'], rings=[0,0,0]){

  let rotorList = [];

  for(let i=0;i<rotorIndexes.length;i++){
    rotorList.push(
      new Rotor(
        ROTORS[rotorIndexes[i]],
        positions[i].charCodeAt(0) - A,
        NOTCH[rotorIndexes[i]],
        rings[i]
      )
    );
  }

  return { r: rotorList };
}

export function enigmaProcess(text, machine){

  text = text.toUpperCase();
  let out = '';

  for(let ch of text){

    if(!/[A-Z]/.test(ch)){
      out += ch;
      continue;
    }

    // === STEPPING SYSTEM (Odometer Style) ===
    let rotateNext = true;

    for(let i = machine.r.length - 1; i >= 0; i--){
      if(rotateNext){
        machine.r[i].step();
        rotateNext = machine.r[i].atNotch();
      } else {
        break;
      }
    }

    let c = ch.charCodeAt(0) - A;

    // Forward through rotors (right -> left)
    for(let i = machine.r.length - 1; i >= 0; i--){
      c = machine.r[i].forward(c);
    }

    // Reflector
    c = REFLECTOR[c];

    // Backward through rotors (left -> right)
    for(let i = 0; i < machine.r.length; i++){
      c = machine.r[i].backward(c);
    }

    out += String.fromCharCode(c + A);
  }

  return out;
}