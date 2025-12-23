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
function id(value) {
    return value;
}
console.log(id(5));
console.log(id("Hello"));
function loaand(value) {
    return value;
}
var numberresult = loaand(42);
var stringresult = loaand("hello");
console.log(numberresult);
console.log(stringresult);
function add(a, b) {
    console.log(a);
    console.log(b);
}
var result1 = add(5, "hello");
console.log(result1);
var reult2 = add(5, 10);
console.log(reult2);
function adds(v, w) {
    console.log(v);
    console.log(w);
}
var re = adds([2, 3, 4, 5], ["hello", "hi"]);
// classes 
var persons = /** @class */ (function () {
    function persons() {
        this.name = "hello";
        this.age = 29;
        this.hobbies = ['reading', 'painting'];
    }
    return persons;
}());
var persons1 = new persons();
console.log(persons1);
var hello = /** @class */ (function () {
    function hello(gender, roll_no, marks) {
        this.gender = gender;
        this.roll_no = roll_no;
        this.marks = marks;
    }
    return hello;
}());
var heel = new hello("male", 45, 90);
console.log(heel);
var heels = new hello("male", 90, 38);
console.log(heels);
var hellos = /** @class */ (function (_super) {
    __extends(hellos, _super);
    function hellos(gender, roll_no, marks, enrollment) {
        var _this = _super.call(this, gender, roll_no, marks) || this;
        _this.enrollment = enrollment;
        return _this;
    }
    return hellos;
}(hello));
var heelss = new hellos("male", 45, 90, 5237821732768);
