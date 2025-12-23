interface User {
    name: string;
    age: number;
}

type ReadonlyUser = Readonly<User>;

const readonlyUser: ReadonlyUser = { name: 'John', age: 30 };
//readonlyUser.name = 'Jane'; 
// This line will giv error: 'name' is read-only
console.log(readonlyUser);
interface Users {
    name: string;
    age: number;
    email: string;
}

type UserSummary = Pick<Users, 'name' | 'email'>;

const userSummary: UserSummary = { name: 'ram', email: 'ram@example.com' };
console.log(userSummary);



type Fruit = 'apple' | 'banana' | 'orange';
type Inventory = Record<Fruit, number>;

const inventory: Inventory = {
    apple: 10,
    banana: 15,
    orange: 20
};
console.log(inventory)




type Constructor<T = {}> = new (...args: any[]) => T;

function Timestamped<T extends Constructor>(Base: T) {
  return class extends Base {
    timestamp = new Date();
  };
}

class Message {
  content: string;
  constructor(content: string) {
    this.content = content;
  }
}

const TimestampedMessage = Timestamped(Message);
const message = new TimestampedMessage("Hello");

console.log(message.content); // "Hello"
console.log(message.timestamp); // Current timestamp


/*async function fetchUser(): Promise<{ name: string }> {
  return { name: "Alice" };
}

async function getUserName() {
  const userPromise = fetchUser();
  const user = await userPromise; 
  console.log(user.name); // This will output "Alice"
}
  getUserName();
*/



// can i call an function inside interface 
    interface MyInterface {
      myFunction(param1: string, param2: number): boolean;
    }
        const myObject: MyInterface = {
      myFunction(param1: string, param2: number): boolean {
        console.log(`Received: ${param1} and ${param2}`);
        return param1.length > param2;
      },
    };
        const result = myObject.myFunction("hello", 3);
        console.log(`Function returned: ${result}`); // Expected output: Function returned: true
    // can i declare a function in generics 
  function gfg<T>(arg: T): T {
    return arg;
       }

let result1: string = gfg<string>("GEEKSFORGEEKS");
let result2: number = gfg<number>(740);
let result3: boolean = gfg<boolean>(false);

console.log(result1);
console.log(result2);
console.log(result3);