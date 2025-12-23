function add(a, b) {
    return a + b;
}
console.log(add(10, 5));
var marks = [90, 85, 78];
marks.push(88); //  valid
// marks.push("A"); // Error: string not assignable to number
var total = marks.reduce(function (a, b) { return a + b; }); //  number
console.log(total);
var person = ["Somu", 23, true];
console.log(person);
// arrays 
var numbers = [10, 20, 30, 40];
var fruits = ["apple", "banana", "mango"];
console.log(numbers, fruits);
var value = "true";
value = 10; //  allowed
console.log(value.toUpperCase()); // Error: Object is of type 'unknown'
// Correct way:
if (typeof value === "string") {
    console.log(value.toUpperCase()); // safe
}
function checkValue(x) {
    if (typeof x === "string") {
        console.log("It's a string");
    }
    else if (typeof x === "number") {
        console.log("It's a number");
    }
    else {
        // x yaha kabhi nahi aa sakta
        var impossible = x; // TypeScript ensures this is impossible
    }
}
var user = {
    name: "Somu",
    age: 23,
    greet: function () {
        console.log("Hello, my name is ".concat(this.name));
    }
};
user.greet(); // Hello, my name is Somu
//  Implementing Objects
var emp = {
    name: "Rex",
    age: 25,
    salary: 50000,
    role: "Developer",
    greet: function () {
        console.log("Hello, my name is ".concat(this.name, " and I work as a ").concat(this.role));
    }
};
console.log(emp);
var mgr = {
    name: "Sara",
    age: 30,
    salary: 90000,
    role: "Manager",
    department: "Engineering",
    greet: function () {
        console.log("Hello, I am ".concat(this.name, ", head of ").concat(this.department));
    }
};
//enum
var Direction;
(function (Direction) {
    Direction[Direction["Up"] = 0] = "Up";
    Direction[Direction["Down"] = 1] = "Down";
    Direction[Direction["Left"] = 2] = "Left";
    Direction[Direction["Right"] = 3] = "Right"; // 3
})(Direction || (Direction = {}));
var move = Direction.Up;
console.log(move); // 0
console.log(Direction[2]); // "Left"
//rest operator 
function sum() {
    var numbers = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        numbers[_i] = arguments[_i];
    }
    var total = 0;
    for (var _a = 0, numbers_1 = numbers; _a < numbers_1.length; _a++) {
        var num = numbers_1[_a];
        total += num;
    }
    return total;
}
// Usage
console.log(sum(1, 2, 3)); // 6
console.log(sum(5, 10, 15, 20)); // 50
console.log(sum()); // 0
