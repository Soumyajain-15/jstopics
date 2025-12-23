//  Circle Class
var Circle = /** @class */ (function () {
    function Circle() {
        this.radius = 0;
    }
    Circle.prototype.area = function () {
        return Math.PI * Math.pow(this.radius, 2);
    };
    Circle.prototype.perimeter = function () {
        return 2 * Math.PI * this.radius;
    };
    return Circle;
}());
// Rectangle Class
var Rectangle = /** @class */ (function () {
    function Rectangle() {
        this.width = 0;
        this.height = 0;
    }
    Rectangle.prototype.area = function () {
        return this.width * this.height;
    };
    Rectangle.prototype.perimeter = function () {
        return 2 * (this.width + this.height);
    };
    return Rectangle;
}());
// Create Instances
var circle = new Circle();
circle.radius = 5;
var rectangle = new Rectangle();
rectangle.width = 4;
rectangle.height = 6;
// Calculate Area & Perimeter Directly
console.log("Circle Area:", circle.area());
console.log("Circle Perimeter:", circle.perimeter());
console.log("Rectangle Area:", rectangle.area());
console.log("Rectangle Perimeter:", rectangle.perimeter());
function filterByType(arr, type) {
    return arr.filter(function (item) {
        if (type === 'object') {
            return typeof item === 'object' && item !== null;
        }
        return typeof item === type;
    });
}
// Usage
var mixedArray = [1, 'hello', true, null, { name: 'Somu' }, 42, 'world'];
var numbers = filterByType(mixedArray, 'number');
console.log('Numbers:', numbers);
var strings = filterByType(mixedArray, 'string');
console.log('Strings:', strings);
var booleans = filterByType(mixedArray, 'boolean');
console.log('Booleans:', booleans);
var objects = filterByType(mixedArray, 'object');
console.log('Objects:', objects);
// Function that returns Result instead of throwing
function safeDivide(a, b) {
    if (b === 0) {
        return { ok: false, error: "Division by zero not allowed" };
    }
    return { ok: true, value: a / b };
}
//  Correct Usage
var result1 = safeDivide(10, 2);
if (result1.ok === true) {
    console.log("Result:", result1.value);
}
else {
    console.log("Error:", result1.error);
}
console.log(result1);
var result2 = safeDivide(8, 0);
if (result2.ok === true) {
    console.log("Result:", result2.value);
}
else {
    console.log("Error:", result2.error);
}
console.log(result2);
