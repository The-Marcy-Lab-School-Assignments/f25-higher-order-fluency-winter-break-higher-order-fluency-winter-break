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

const pluralize = (array) => {
  return array.map((element) => element += "s")
}

const uppercase = (array) => {
  return array.map((element) => {
    let properUppercase = element[0].toUpperCase()
    let newWord = properUppercase
    for (let i = 1; i < element.length; i++) {
      newWord += element[i]
    }
    return newWord
})
}

const longWords = (array) => {
  return array.filter((element) => element.length > 3)
}

const oddLength = (array) => {
  return array.filter((element) => element.length % 2 != 0)
}

const longToShort = (array) => {
  return array.sort((a, b) => {
  if (a.length < b.length) {
    // put a to the left of b
    return 1;
  }
  if (a.length > b.length) {
    // put a to the right of b
    return -1;
  }
  // they are the same, order doesn't matter
  return 0;
  }) 
}

const noVowel = (array) => {
  return array.map((element) => {
    let newWord = ""
    for(let i = 0; i < element.length; i++) {
      if (element[i] == `a` || element[i] == `e` || element[i] == `i` || element[i] == `o` || element[i] == `u`) {
        newWord += "x"
      } else {
        newWord += element[i]
      }
    }

    return newWord
  })
}

const allFour = (array) => {
  const fourCheck = array.filter((element) => element.length != 4)
  if (fourCheck.length === 0) {
    return true
  }

  return false
}

// Questions 8-9 (using numbers array)
const sum = (array) => {
  return array.reduce((acc, curr) => acc += curr, 0,)
}

const evenNumbers = (array) => {
  return array.filter((element) => element % 2 === 0)
}


// Questions 10-15 (using alumni array)
const oddJob = (array) => {
  return array.filter((element) => element.job.length % 2 != 0)
}

const updateLanguage = (array) => {
  return array.map((element) => {
    if (element.language = "JavaScript") {element.language = "ES6"}
    return element
})
}

const orderedAlumni = (array) => {
  return array.sort((a, b) => {
  if (a.age < b.age) {
    // put a to the left of b
    return 1;
  }
  if (a.age > b.age) {
    // put a to the right of b
    return -1;
  }
  // they are the same, order doesn't matter
  return 0;
  }) 
}

const averageAge = (array) => {
  const max = array.reduce((acc, curr) => acc.age += curr.age, 0,)

  return Math.round(max / array.length)
}

const ninetiesBabies = (array) => {
  return array.filter((element) => element.age > 25)
}

const allUseJavaScript = (array) => {
  return array.map((element) => {
    if (element.language = "JavaScript") {return true}
  })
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
