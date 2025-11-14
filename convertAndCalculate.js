  const upperCase = {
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
  
  const lowerCase = {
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
  
  function convertToNumbers(sentence) {
    const result = [];
    
    for (let i = 0; i < sentence.length; i++) {
      const char = sentence[i];
      
      if (upperCase.hasOwnProperty(char)) {
        result.push(upperCase[char]);
      }
      else if (lowerCase.hasOwnProperty(char)) {
        result.push(lowerCase[char]);
      }
    }
    
    return result;
  }
  
  function calculation(numbers) {
    if (numbers.length === 0) return 0;
    
    let result = numbers[0]; 
    
    for (let i = 1; i < numbers.length; i++) {
      if (i % 2 === 1) {
        result += numbers[i];
      } else {
        result -= numbers[i];
      }
    }
    
    return result;
  }

  function getCalculationProcess(numbers) {
    let process = `${numbers[0]}`;
    
    for (let i = 1; i < numbers.length; i++) {
      if (i % 2 === 1) {
        process += ` + ${numbers[i]}`;
      } else {
        process += ` - ${numbers[i]}`;
      }
    }
    
    return process;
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

      const numbers = convertToNumbers(input);
      const result = calculation(numbers);
      const process = getCalculationProcess(numbers);

      console.log('\n1. Conversion Results I\n');
      console.log('Input  :', input);
      console.log('Output :', numbers.join(' '));
      
      console.log('\n2. Calculation Results\n');
      console.log('Calculation :', process);
      console.log('Total       :', result);
      
      readline.close();
    });
  }

  if (require.main === module) {
    main();
  }
  
  module.exports = { 
    convertToNumbers, 
    calculation,
    getCalculationProcess,
    upperCase, 
    lowerCase 
  };