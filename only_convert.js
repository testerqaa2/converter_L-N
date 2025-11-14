  const upperCaseMap = {
    'A': 0,
    'B': 1, 'C': 1, 'D': 1,
    'E': 2,
    'F': 3, 'G': 3, 'H': 3,
    'I': 4,
    'J': 5, 'K': 5, 'L': 5, 'M': 5, 'N': 5,
    'O': 6,
    'P': 7, 'Q': 7, 'R': 7, 'S': 7, 'T': 7,
    'U': 8,
    'V': 9, 'W': 9, 'X': 9, 'Y': 9, 'Z': 9
  };

  const lowerCaseMap = {
    'a': 9,
    'b': 8, 'c': 8, 'd': 8,
    'e': 7,
    'f': 6, 'g': 6, 'h': 6,
    'i': 5,
    'j': 4, 'k': 4, 'l': 4, 'm': 4, 'n': 4,
    'o': 3,
    'p': 2, 'q': 2, 'r': 2, 's': 2, 't': 2,
    'u': 1,
    'v': 0, 'w': 0, 'x': 0, 'y': 0, 'z': 0,
    ' ': 0
  };
  
  function convertSentenceToNumbers(sentence) {
    const result = [];
    
    for (let i = 0; i < sentence.length; i++) {
      const char = sentence[i];
      
      if (upperCaseMap.hasOwnProperty(char)) {
        result.push(upperCaseMap[char]);
      }

      else if (lowerCaseMap.hasOwnProperty(char)) {
        result.push(lowerCaseMap[char]);
      }

      else {
        console.warn(`Karakter '${char}' tidak dikenali, diabaikan`);
      }
    }
    
    return result;
  }
  
  function main() {
    const readline = require('readline').createInterface({
      input: process.stdin,
      output: process.stdout
    });
  
    console.log('----------------------- Convert to Number ------------------------');
    console.log('Guide  :');
    console.log('A=0, B-D=1, E=2, F-H=3, I=4, J-N=5, O=6, P-T=7, U=8, V-Z=9');
    console.log('a=9, b-d=8, e=7, f-h=6, i=5, j-n=4, o=3, p-t=2, u=1, v-z=0, Spasi=0');
    console.log('---------------------------------------------------------------------');

    readline.question('Enter a sentence : ', (input) => {
      if (!input || input.trim() === '') {
        console.log('Input cannot be empty!');
        readline.close();
        return;
      }
      
      const numbers = convertSentenceToNumbers(input);

      console.log('\n1. Conversion Results I\n');
      console.log('Input  :', input);
      console.log('Output :', numbers.join(' '));
      
      readline.close();
    });
  }
  
  if (require.main === module) {
    main();
  }
  
  module.exports = { 
    convertSentenceToNumbers, 
    upperCaseMap, 
    lowerCaseMap 
  };