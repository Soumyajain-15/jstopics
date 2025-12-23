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
var Stacks = /** @class */ (function () {
    function Stacks() {
        this.items = [];
    }
    Stacks.prototype.push = function (item) {
        this.items.push(item);
    };
    Stacks.prototype.pop = function () {
        return this.items.pop();
    };
    Stacks.prototype.peek = function () {
        return this.items[this.items.length - 1];
    };
    return Stacks;
}());
// Example:
var numStacks = new Stacks();
numStacks.push(10);
numStacks.push(20);
console.log(numStacks.peek()); // 20
console.log(numStacks.pop()); // 20
var strStacks = new Stacks();
strStacks.push("hello");
console.log(strStacks.peek()); // hello
function composes() {
    var fns = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        fns[_i] = arguments[_i];
    }
    return function (arg) { return fns.reduceRight(function (acc, fn) { return fn(acc); }, arg); };
}
var doubles = function (x) { return x * 2; };
var squares = function (x) { return x * x; };
var composed = composes(doubles, squares); // double(square(x))
console.log(composed(3)); // 18
function Timestamped(Base) {
    return /** @class */ (function (_super) {
        __extends(class_1, _super);
        function class_1() {
            var _this = _super !== null && _super.apply(this, arguments) || this;
            _this.createdAt = new Date();
            _this.updatedAt = new Date();
            return _this;
        }
        class_1.prototype.updateTimestamp = function () {
            this.updatedAt = new Date();
        };
        return class_1;
    }(Base));
}
var BaseUser = /** @class */ (function () {
    function BaseUser(name) {
        this.name = name;
    }
    return BaseUser;
}());
var TimestampedUser = Timestamped(BaseUser);
var user = new TimestampedUser("Somu");
console.log(user.name);
console.log(user.createdAt);
user.updateTimestamp();
console.log(user.updatedAt);
