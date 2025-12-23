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
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var Vehicle = /** @class */ (function () {
    function Vehicle() {
    }
    Vehicle.prototype.honk = function () {
        console.log("Vehicle Honks");
    };
    return Vehicle;
}());
var Car = /** @class */ (function (_super) {
    __extends(Car, _super);
    function Car() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Car.prototype.display = function () {
        console.log("This is a Car");
    };
    return Car;
}(Vehicle));
var car = new Car();
car.honk();
car.display();
var Person = /** @class */ (function () {
    function Person(firstName, lastName) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.firstName = firstName;
        this.lastName = lastName;
    }
    Person.prototype.getName = function () {
        return "I am ".concat(this.firstName, " ").concat(this.lastName, ".");
    };
    return Person;
}());
var Employee = /** @class */ (function (_super) {
    __extends(Employee, _super);
    function Employee(firstName, lastName, jobTitle) {
        // Invoking the constructor of the Person class
        var _this = _super.call(this, firstName, lastName) || this;
        _this.jobTitle = jobTitle;
        return _this;
    }
    Employee.prototype.displayInfo = function () {
        console.log(_super.prototype.getName.call(this));
        console.log("My Job title is ".concat(this.jobTitle));
    };
    return Employee;
}(Person));
var employee = new Employee('Mehul', 'Sharma', 'Web Developer');
employee.displayInfo();
//protected class 
var User = /** @class */ (function () {
    function User(age) {
        this.age = age;
    }
    return User;
}());
var Employees = /** @class */ (function (_super) {
    __extends(Employees, _super);
    function Employees() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Employees.prototype.getRetirementAge = function () {
        return this.age + 65;
    };
    return Employees;
}(User));
var Employeess = /** @class */ (function (_super) {
    __extends(Employeess, _super);
    function Employeess() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Employeess.prototype.getRetirementAge = function () {
        return this.age + 65;
    };
    return Employeess;
}(Employees));
var employees = new Employeess(30);
console.log(employees.getRetirementAge());
var partialUser = { Id: '123', email: "dfbhs" };
console.log(partialUser);
var inventory = {
    apple: 10,
    banana: 20,
    orange: 30
};
console.log(inventory);
//type ReadonlyUser = Readonly<User>;
//const readonlyUser: ReadonlyUser = { name: 'John', ages: 30 };
//readonlyUser.names = 'Jane'; 
//This line will giv error: 'name' is read-only
//shallow copy
var oldArray = [1, 2, 3];
var newArray = __spreadArray([], oldArray, true);
console.log(newArray);
var array1 = [1, 2];
var array2 = [3, 4];
var mergedArray = __spreadArray(__spreadArray([], array1, true), array2, true);
console.log(mergedArray);
function getSum() {
    var numbers = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        numbers[_i] = arguments[_i];
    }
    var sum = 0;
    numbers.forEach(function (num) { return sum += num; });
    return sum;
}
// Function call
console.log(getSum(10, 50, 30));
console.log(getSum(-50, 50, -10, 5));
//destructuring 
function printValues(_a) {
    var value1 = _a[0], value2 = _a[1];
    console.log("Value 1: ".concat(value1, ", Value 2: ").concat(value2));
}
var values = [10, 20];
printValues(values);
// generic classes 
var Container = /** @class */ (function () {
    function Container(item) {
        this.item = item;
    }
    Container.prototype.getItem = function () {
        return this.item;
    };
    return Container;
}());
var Counter = /** @class */ (function () {
    function Counter(value) {
        this.value = value;
        Counter.count++;
    }
    Counter.getCount = function () {
        return Counter.count;
    };
    Counter.count = 0;
    return Counter;
}());
var obj1 = new Counter(10);
var obj2 = new Counter("Hello");
console.log("Total Instances Created:", Counter.getCount());
// number to string 
function convertToString(value) {
    return "The number is ".concat(value);
}
var results = convertToString(45);
console.log(results);
//add two number 
var Adder = /** @class */ (function () {
    function Adder() {
    }
    Adder.prototype.add = function (a, b) {
        return "Sum is: ".concat(Number(a) + Number(b));
    };
    return Adder;
}());
// add("soumya","gagan")
// Example use:
var adder = new Adder();
console.log(adder.add(10, 20)); // Output: "Sum is: 30"
// inheritnce in generic classes 
var Box = /** @class */ (function () {
    function Box(value) {
        this.content = value;
    }
    return Box;
}());
var GiftBox = /** @class */ (function (_super) {
    __extends(GiftBox, _super);
    function GiftBox() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    GiftBox.prototype.wrap = function () {
        console.log(" Wrapping the gift: ".concat(this.content));
    };
    return GiftBox;
}(Box));
var gift = new GiftBox("Watch");
gift.wrap(); // Wrapping the gift: Watch
//readonly property  //ek baar value set karne ke baad usko badal nahi sakt
var Cars = /** @class */ (function () {
    function Cars(model) {
        this.brand = "Tesla"; // initialized at declaration
        this.model = model; // initialized in constructor
    }
    return Cars;
}());
var c = new Cars("Model S");
console.log(c.brand, c.model); // Tesla Model S
// c.brand = "BMW";  Error: Cannot assign to 'brand' because it is a read-only property.
var arr = [1, "soumya"];
arr.push(34);
console.log(arr);
