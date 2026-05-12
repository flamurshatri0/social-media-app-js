//1.
const people = [
  { id: 1, name: "Arta" },
  { id: 2, name: "Blerim" },
  { id: 3, name: "Doni" },
  { id: 4, name: "Elira" }
];

const returnOnlyOddPeople = (people) =>
  people.filter(person => person.id % 2 !== 0);

console.log(returnOnlyOddPeople(people));


//2

const maxNr = (a, b) => {
  if (a > b) {
    return a;
  } else if (b > a) {
    return b;
  } else {
    return "Numrat jane te barabart!";
  }
};

console.log(maxNr(20, 20));


//3

const isLandscape = (width, height) => width > height;

console.log(
  "Fotoja eshte ne pozicion landscape!",
  isLandscape(1920, 1080)
);


//4

const fizzBuzz = (input) => {
  if (input % 3 === 0 && input % 5 === 0) {
    return "FizzBuzz";
  }

  if (input % 3 === 0) {
    return "Fizz";
  }

  if (input % 5 === 0) {
    return "Buzz";
  }

  return "not a number";
};

console.log(fizzBuzz(40));


//5

const checkSpeed = (speed) => {
  const shpejtesiaELejuar = 70;
  const kmh = 5;

  if (speed <= shpejtesiaELejuar) {
    console.log("Ok");
    return;
  }

  const piket = Math.floor(
    (speed - shpejtesiaELejuar) / kmh
  );

  if (piket >= 12) {
    console.log("License suspended");
  } else {
    console.log("Piket:", piket);
  }
};

checkSpeed(80);


//6

const numbers1 = [0, null, undefined, 2, 3];

const countTruthy = (array) => {
  let count = 0;

  for (let i = 0; i < array.length; i++) {
    if (array[i]) {
      count++;
    }
  }

  return count;
};

console.log(countTruthy(numbers1));


//7

const numbers = [1, 3, 5, 6, 7, 9, 10];

const sum = (numbers) => {
  let shuma = 0;

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 3 === 0 || numbers[i] % 5 === 0) {
      shuma += numbers[i];
    }
  }

  return shuma;
};

console.log(sum(numbers));


//8

const notat = [9, 8, 5, 10];

let shuma = 0;

notat.forEach((nota) => {
  shuma += nota;
});

const mesatarja = shuma / notat.length;

console.log("Mesatarja:", mesatarja);


//9

const numrat = [5, 18, 85, 200, 33, 7];

const getNumbersGreaterThan10 = (numbers) =>
  numbers.filter(numri => numri > 10);

console.log(getNumbersGreaterThan10(numrat));


//10

const products = ["Laptop", "Mouse", "Keyboard"];

const formatProductNames = (products) =>
  products.map(product => "Product: " + product);

console.log(formatProductNames(products));




















  
















