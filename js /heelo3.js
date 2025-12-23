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
//declare the value in the class 
var alex = /** @class */ (function () {
    function alex() {
        this.teams = "australia";
        this.playeers = "indian";
    }
    return alex;
}());
;
var h = new alex();
console.log(h.teams);
// access modifiers 
var Student = /** @class */ (function () {
    function Student(name, age, course, rollNo) {
        this.name = name; // public
        this.age = age; // private
        this.course = course; //  protected
        this.rollNo = rollNo; //  readonly — constructor me allowed
    }
    Student.prototype.display = function () {
        console.log("Name: ".concat(this.name, ", Age: ").concat(this.age, ", Course: ").concat(this.course, ", Roll: ").concat(this.rollNo));
    };
    return Student;
}());
var s1 = new Student("Amit", 20, "BCA", 101);
s1.display(); //  Accessible method
console.log(s1.name); // public access
// console.log(s1.age); //  private — class ke bahar se access nahi
// console.log(s1.course); //  protected — bahar se access nahi
console.log(s1.rollNo); //  readonly — read kar sakte ho
// s1.rollNo = 202; // Error: readonly property ko change nahi kar sakte
var GraduateStudent = /** @class */ (function (_super) {
    __extends(GraduateStudent, _super);
    function GraduateStudent(name, age, course, rollNo) {
        return _super.call(this, name, age, course, rollNo) || this;
    }
    GraduateStudent.prototype.showCourse = function () {
        console.log("Course: ".concat(this.course)); //  protected allowed in subclass
        // console.log(this.age); // private not allowed even in subclass
    };
    return GraduateStudent;
}(Student));
var g1 = new GraduateStudent("Ravi", 22, "MCA", 202);
g1.showCourse();
