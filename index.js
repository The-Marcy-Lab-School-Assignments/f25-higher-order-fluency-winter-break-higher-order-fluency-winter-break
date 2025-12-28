// Test data
const animals = ['cheetah', 'dog', 'cat', 'dodobird', 'bear', 'dolphin'];
const numbers = [22, 15, 1114, 416, 37, 4];
const alumni = [
  { name: 'Ana', job: 'UBS', language: 'JavaScript', age: 24 },
  { name: 'Stephanie', job: 'JPMorgan', language: 'JavaScript', age: 25 },
  { name: 'Devonte', job: 'SqaureSpace', language: 'JavaScript', age: 27 },
  { name: 'Cielo', job: 'NYT', language: 'JavaScript', age: 25 },
  { name: 'Randy', job: 'Palo Alto', language: 'JavaScript', age: 23 },
  { name: 'Azim', job: ' UBS', language: 'JavaScript', age: 25 },
  { name: 'Melissa', job: 'NYT', language: 'JavaScript', age: 27 },
];

// Questions 1-7 (using animals array)

const pluralize = (arr) => {
  const newArr = arr.map((x) => x + "s");
  return newArr
}

const uppercase = (arr) => {
  const newArr = arr.map((x) => x[0].toUpperCase() + x.slice(1));
  return newArr;
}

const longWords = (arr) => {
  const newArr = arr.filter((x) => x.length > 3);
  return newArr;
}

const oddLength = (arr) => {
  const newArr = arr.filter((x) => x.length % 2 === 1);
  return newArr;
}

const longToShort = (arr) => {
  const newArr = [...arr];
  newArr.sort((a, b) => b.length - a.length);
  return newArr;
}

const noVowel = (arr) => {
  const vowel = ["a", "e", "i", "o", "u", "A", "E", "I", "O", "U"];
  const newArr = arr.map((x) => {
    let word = x;
    for (let i of vowel) {
      word = word.replaceAll(i, "x");
    }
    return word
  });
  return newArr
}

const allFour = (arr) => {
  const newArr = arr.every((x) => x.length === 4);
  return newArr
}

// Questions 8-9 (using numbers array)
const sum = (arr) => {
  if (arr.length === 0) {
    return 0
  }
  const sum = arr.reduce((acc, curr) => acc + curr);
  return sum
}

const evenNumbers = (arr) => {
  const even = arr.filter((x) => x % 2 === 0);
  return even
}

// Questions 10-15 (using alumni array)

const oddJob = (arr) => {
  const odd = arr.filter((x) => x.job.length % 2 === 1);
  return odd;
}

const updateLanguage = (arr) => {
  return arr.map(alum => {
    if (alum.language === "JavaScript") {
      return { ...alum, language: "ES6" };
    }
    return alum
  })
}

const orderedAlumni = (arr) => {
  const newArr = [...arr];
  newArr.sort((a, b) => b.age - a.age);
  return newArr;
}

const averageAge = (arr) => {
  const sum = arr.reduce((acc, curr) => {
    return acc + curr.age
  }, 0);
  return Math.round(sum / arr.length);
}

const ninetiesBabies = (arr) => {
  const newArr = arr.filter((x) => x.age > 25);

  return newArr;
}

const allUseJavaScript = (arr) => {
  const test = (x) => x.language === "JavaScript"
  return arr.every(test)
}

// Test the functions
console.log('=== Testing with animals array (Questions 1-7) ===');
console.log('1. pluralize:', pluralize(animals));
console.log('2. uppercase:', uppercase(animals));
console.log('3. longWords:', longWords(animals));
console.log('4. oddLength:', oddLength(animals));
console.log('5. longToShort:', longToShort(animals));
console.log('6. noVowel:', noVowel(animals));
console.log('7. allFour:', allFour(animals));

console.log('\n=== Testing with numbers array (Questions 8-9) ===');
console.log('8. sum:', sum(numbers));
console.log('9. evenNumbers:', evenNumbers(numbers));

console.log('\n=== Testing with alumni array (Questions 10-15) ===');
console.log('10. oddJob:', oddJob(alumni));
console.log('11. updateLanguage:', updateLanguage(alumni));
console.log('12. orderedAlumni:', orderedAlumni(alumni));
console.log('13. averageAge:', averageAge(alumni));
console.log('14. ninetiesBabies:', ninetiesBabies(alumni));
console.log('15. allUseJavaScript:', allUseJavaScript(alumni));

// Export functions for testing
module.exports = {
  pluralize,
  uppercase,
  longWords,
  oddLength,
  longToShort,
  noVowel,
  allFour,
  sum,
  evenNumbers,
  oddJob,
  updateLanguage,
  orderedAlumni,
  averageAge,
  ninetiesBabies,
  allUseJavaScript,
};
