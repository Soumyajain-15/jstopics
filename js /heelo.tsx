function add(a: number, b: number) {  // Return type inferred as number
    return a + b;
}
console.log(add(10,5));

let marks: number[] = [90, 85, 78];

marks.push(88);     //  valid
// marks.push("A"); // Error: string not assignable to number

let total = marks.reduce((a, b) => a + b);  //  number
console.log(total);
let person: [string, number, boolean] = ["Somu", 23, true];
console.log(person);


// arrays 
let numbers: number[] = [10, 20, 30, 40];
let fruits: string[] = ["apple", "banana", "mango"];
console.log(numbers,fruits);


let value: unknown="true";
value = 10;  //  allowed

//console.log(value.toUpperCase());  // Error: Object is of type 'unknown'

// Correct way:
if (typeof value === "string") {
  console.log(value.toUpperCase());  // safe
}
function checkValue(x: string | number) {
  if (typeof x === "string") {
    console.log("It's a string");
  } else if (typeof x === "number") {
    console.log("It's a number");
  } else {
    // x yaha kabhi nahi aa sakta
    const impossible: never = x;  // TypeScript ensures this is impossible
  }
}

// Interface
interface Person {
  name: string;
  age: number;
  greet(): void;
}

const user: Person = {
  name: "Somu",
  age: 23,
  greet() {
    console.log(`Hello, my name is ${this.name}`);
  }
};

user.greet(); // Hello, my name is Somu

// interface 
//  Base Interface
interface Person {
  name: string;
  age: number;
  greet(): void;
}

//  Extended Interface
interface Employee extends Person {
  salary: number;
  role: string;
}

// Another Extended Interface
interface Manager extends Employee {
  department: string;
}

//  Implementing Objects
const emp: Employee = {
  name: "Rex",
  age: 25,
  salary: 50000,
  role: "Developer",
  greet() {
    console.log(`Hello, my name is ${this.name} and I work as a ${this.role}`);
  }
};
console.log(emp);
const mgr: Manager = {
  name: "Sara",
  age: 30,
  salary: 90000,
  role: "Manager",
  department: "Engineering",
  greet() {
    console.log(`Hello, I am ${this.name}, head of ${this.department}`);
  }
};

//enum
enum Direction {
  Up,    // 0
  Down,  // 1
  Left,  // 2
  Right  // 3
}

let move: Direction = Direction.Up;
console.log(move); // 0
console.log(Direction[2]); // "Left"
//rest operator 
function sum(...numbers: number[]): number {
  let total = 0;
  for (let num of numbers) {
    total += num;
  }
  return total;
}

// Usage
console.log(sum(1, 2, 3));       // 6
console.log(sum(5, 10, 15, 20)); // 50
console.log(sum());               // 0
