function id <T>(value:T):T{
    return value;

}
console.log(id(5));
console.log(id("Hello"));



function loaand<T>(value:T):T{
    return value;
}
const numberresult: number=loaand(42);
const stringresult: string=loaand<string>("hello");
console.log(numberresult);
console.log(stringresult);


function add<T,U>(a:T,b:U){
    console.log(a);
     console.log(b);
}
const result1:void=add<number,string>(5,"hello");
console.log(result1);
const reult2:void=add<number,number>(5,10);
console.log(reult2);



function adds<Ts,Us>(v:Ts,w:Us){
 
     console.log(v);
     console.log(w);
}
const re:void=adds<number[],string[]>([2,3,4,5],["hello","hi"]);




// classes 
class persons{
    name:string="hello"
    age:number=29
    hobbies:string[]=['reading','painting']
}
const persons1:persons=new persons();
console.log(persons1);

class hello{
    gender:string;
    roll_no:number;
    marks:number;

constructor(gender:string,roll_no:number,marks:number){
    this.gender=gender;
    this.roll_no=roll_no;
    this.marks=marks
 
}}
const heel:hello=new hello("male",45,90);
console.log(heel);
const heels:hello=new hello("male",90,38);
console.log(heels);
class hellos extends hello{
     enrollment:number;
     constructor(gender:string,roll_no:number,marks:number,enrollment:number){
      super(gender,roll_no,marks)
         this.enrollment=enrollment
     } 
}
   const heelss=new hellos("male",45,90,5237821732768)

