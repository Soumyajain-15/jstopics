//declare the value in the class 
class alex{
  teams:string="australia";
  playeers:string="indian";
};
const h=new alex();
console.log(h.teams);



// access modifiers 
class Student {
  public name: string;          // sab jagah access ho sakta hai
  private age: number;          // sirf class ke andar
  protected course: string;     // class aur subclass me access
  readonly rollNo: number;      // sirf ek baar assign ho sakta hai

  constructor(name: string, age: number, course: string, rollNo: number) {
    this.name = name;       // public
    this.age = age;         // private
    this.course = course;   //  protected
    this.rollNo = rollNo;   //  readonly — constructor me allowed
  }

  display() {
    console.log(
      `Name: ${this.name}, Age: ${this.age}, Course: ${this.course}, Roll: ${this.rollNo}`
    );
  }
}

const s1 = new Student("Amit", 20, "BCA", 101);
s1.display(); //  Accessible method

console.log(s1.name);   // public access
// console.log(s1.age); //  private — class ke bahar se access nahi
// console.log(s1.course); //  protected — bahar se access nahi
console.log(s1.rollNo);  //  readonly — read kar sakte ho

// s1.rollNo = 202; // Error: readonly property ko change nahi kar sakte

class GraduateStudent extends Student {
  constructor(name: string, age: number, course: string, rollNo: number) {
    super(name, age, course, rollNo);
  }

  showCourse() {
    console.log(`Course: ${this.course}`); //  protected allowed in subclass
    // console.log(this.age); // private not allowed even in subclass
  }
}

const g1 = new GraduateStudent("Ravi", 22, "MCA", 202);
g1.showCourse();
