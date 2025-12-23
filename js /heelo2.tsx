/*class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    greet() {
        console.log(`Hello, I'm ${this.name} and I'm ${this.age} years old.`);
    }
}

const person = new Person('Rahul', 22);
console.log(person.age); // Accessing attribute
person.greet();           // Accessing function
*/





class Vehicle{
    honk(): void{
        console.log("Vehicle Honks");
    }
}
class Car extends Vehicle{
    display(): void{
        console.log("This is a Car");
    }
}
let car = new Car();
car.honk();
car.display();




class Person {
    constructor(private firstName: string, 
    private lastName: string) {
        this.firstName = firstName;
        this.lastName = lastName;
    }
    getName(): string {
        return `I am ${this.firstName} ${this.lastName}.`;
    }
}
class Employee extends Person {
    constructor(
        firstName: string,
        lastName: string,
        private jobTitle: string) {
           
        // Invoking the constructor of the Person class
        super(firstName, lastName);
    }
    displayInfo(): void {
        console.log(super.getName());
        console.log(`My Job title is ${this.jobTitle}`);
    }
}
let employee = new Employee('Mehul', 
        'Sharma', 'Web Developer');
        
employee.displayInfo();




//protected class 
class User {
    protected age: number;

    constructor(age: number) {
        this.age = age;
    }
}

class Employees extends User {
    public getRetirementAge(): number {
        return this.age + 65;
    }
}
class Employeess extends Employees {
    public getRetirementAge(): number {
        return this.age + 65;
    }
}
const employees = new Employeess(30);
console.log(employees.getRetirementAge());
//console.log(employee.age);




// partial
interface User {
    Id: string;
    email: string;
}

type PartialUser = Partial<User>;

const partialUser: PartialUser = { Id: '123',email:"dfbhs"};

console.log(partialUser);
//record 
type fruit='apple'|'banana'|'orange';
type Inventory=Record<fruit,number>
const inventory:Inventory={
    apple:10,
    banana:20,
    orange:30
}
console.log(inventory);
// readonly
interface User {
    names: string;
    ages: number;
}

//type ReadonlyUser = Readonly<User>;

//const readonlyUser: ReadonlyUser = { name: 'John', ages: 30 };
//readonlyUser.names = 'Jane'; 
 //This line will giv error: 'name' is read-only


//shallow copy
let oldArray: number[] = [1, 2, 3];
let newArray: number[] = [...oldArray];
console.log(newArray);
let array1: number[] = [1, 2];
let array2: number[] = [3, 4];
let mergedArray: number[] = 
    [...array1, ...array2];

console.log(mergedArray);


function getSum(...numbers: number[]): number {
	let sum = 0;
	numbers.forEach((num) => sum += num);
	return sum;
}

// Function call
console.log(getSum(10, 50, 30));
console.log(getSum(-50, 50, -10, 5));


//destructuring 
function printValues([value1, value2]: number[]) 
{
  console.log(`Value 1: ${value1}, Value 2: ${value2}`);
}

const values: number[] = [10, 20];
printValues(values);
// generic classes 
class Container<T> {
    private item: T;
    constructor(item: T) {
        this.item = item;
    }
    getItem(): T {
        return this.item;
    }
}

class Counter<T> {
    private value: T;
    static count: number = 0;

    constructor(value: T) {
        this.value = value;
        Counter.count++; 
    }

    static getCount(): number {
        return Counter.count;
    }
}

const obj1 = new Counter<number>(10);
const obj2 = new Counter<string>("Hello");

console.log("Total Instances Created:", Counter.getCount());

// number to string 
function convertToString(value: number): string {
  return `The number is ${value}`;
}
const results=convertToString(45);
console.log(results);


//add two number 
class Adder<T> {
  add(a: T, b: T): string {
    return `Sum is: ${Number(a) + Number(b)}`;
  }
}
// add("soumya","gagan")
// Example use:
const adder = new Adder<number>();
console.log(adder.add(10, 20)); // Output: "Sum is: 30"

// inheritnce in generic classes 
class Box<T> {
  content: T;
  constructor(value: T) {
    this.content = value;
  }
}

class GiftBox<T> extends Box<T> {
  wrap() {
    console.log(` Wrapping the gift: ${this.content}`);
  }
}

const gift = new GiftBox<string>("Watch");
gift.wrap(); // Wrapping the gift: Watch
//readonly property  //ek baar value set karne ke baad usko badal nahi sakt
class Cars {
  readonly brand: string = "Tesla";  // initialized at declaration
  readonly model: string;

  constructor(model: string) {
    this.model = model;  // initialized in constructor
  }
}

const c = new Cars("Model S");
console.log(c.brand, c.model); // Tesla Model S
// c.brand = "BMW";  Error: Cannot assign to 'brand' because it is a read-only property.


const arr: [number,string] = [1,"soumya"];
arr.push(34);
console.log(arr);