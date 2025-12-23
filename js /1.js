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
var readonlyUser = { name: 'John', age: 30 };
//readonlyUser.name = 'Jane'; 
// This line will giv error: 'name' is read-only
console.log(readonlyUser);
var userSummary = { name: 'ram', email: 'ram@example.com' };
console.log(userSummary);
var inventory = {
    apple: 10,
    banana: 15,
    orange: 20
};
console.log(inventory);
function Timestamped(Base) {
    return /** @class */ (function (_super) {
        __extends(class_1, _super);
        function class_1() {
            var _this = _super !== null && _super.apply(this, arguments) || this;
            _this.timestamp = new Date();
            return _this;
        }
        return class_1;
    }(Base));
}
var Message = /** @class */ (function () {
    function Message(content) {
        this.content = content;
    } 
    return Message;
}());
var TimestampedMessage = Timestamped(Message);
var message = new TimestampedMessage("Hello");
console.log(message.content); // "Hello"
console.log(message.timestamp); // Current timestamp
var myObject = {
    myFunction: function (param1, param2) {
        console.log("Received: ".concat(param1, " and ").concat(param2));
        return param1.length > param2;
    },
};
var result = myObject.myFunction("hello", 3);
console.log("Function returned: ".concat(result)); // Expected output: Function returned: true
// can i declare a function in generics 
function gfg(arg) {
    return arg;
}
var result1 = gfg("GEEKSFORGEEKS");
var result2 = gfg(740);
var result3 = gfg(false);
console.log(result1);
console.log(result2);
console.log(result3);
