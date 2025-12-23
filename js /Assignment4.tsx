class Stacks<T> {
  private items: T[] = [];

  push(item: T): void {
    this.items.push(item);
  }

  pop(): T | undefined {
    return this.items.pop();
  }

  peek(): T | undefined {
    return this.items[this.items.length - 1];
  }
}

// Example:
const numStacks = new Stacks<number>();
numStacks.push(10);
numStacks.push(20);
console.log(numStacks.peek()); // 20
console.log(numStacks.pop());  // 20

const strStacks = new Stacks<string>();
strStacks.push("hello");
console.log(strStacks.peek()); // hello

function composes<T>(...fns: Array<(arg: T) => T>): (arg: T) => T {
  return (arg: T) => fns.reduceRight((acc, fn) => fn(acc), arg);
}
const doubles = (x: number) => x * 2;
const squares = (x: number) => x * x;

const composed = composes<number>(doubles, squares); // double(square(x))
console.log(composed(3)); // 18

function Timestamped<T extends new (...args: any[]) => {}>(Base: T) {
  return class extends Base {
    createdAt = new Date();
    updatedAt = new Date();

    updateTimestamp() {
      this.updatedAt = new Date();
    }
  };
}

class BaseUser {
  constructor(public name: string) {}
}

const TimestampedUser = Timestamped(BaseUser);
type TimestampedUserType = InstanceType<typeof TimestampedUser>;

const user: TimestampedUserType = new TimestampedUser("Somu");
console.log(user.name);
console.log(user.createdAt);
user.updateTimestamp();
console.log(user.updatedAt);
