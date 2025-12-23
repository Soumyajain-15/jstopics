// Create a new set using Set() constructor
let myset = new Set();

// Append new elements to the 
// set using add() method
myset.add(23);
myset.add(12);

// Print the modified set
console.log(myset);
console.log(myset.delete(75));
console.log(myset);
console.log(myset.size);
console.log(myset.add("Chicago"));
console.log(myset.has(23));




setTimeout(()=>{
console.log("hello world1")
},4000)
console.log("hi");
const hi=new Promise((resolve,reject)=>{
    let success=true;
console.log("hey");
if(success){
  resolve("success");
}
else{
    reject("error");
}
});
let i=0;
const id =setInterval(() => {
    console.log("hi");
    if(++i==3) clearInterval(id);
},1000);

//callback 
function sum(a,b){
    console.log(a+b);
}
function calculator(a,b,sumCallback){
    sumCallback(a,b);
}
calculator(1,2,sum);
//callback hell
function getdata(dataid,getnextdata){
    setTimeout(() => {
        console.log("data",dataid)
        if(getnextdata){
            getnextdata();
        }
    }, 2000);
}
getdata(1,()=>{
    getdata(2,()=>{
        getdata(3,()=>{
            getdata(4,()=>{
                getdata(5);
            })
        })
    })
});
// Promises 
function getData(Dataid,getnextData){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("data",Dataid);
            resolve("success");
            if(getnextData){
                getnextData();
            }
        },2000)
    });
}
const reult=getData(1);
console.log(reult);





(() => {
    console.log( "Hi from GeekforGeeks!" );
})();

const add=(a,b)=>{
    console.log( "Hi from GeekforGeeks!",a+b );
};

(()=>{
    console.log(100+20);
})();
Promise.all([
    Promise.resolve("Task 1 completed"),
    Promise.resolve("Task 2 completed"),
    Promise.reject("Task 3 failed")
])
    .then((results) => console.log(results))
    .catch((error) => console.error(error));

    Promise.allSettled([
    Promise.resolve("Task 1 completed"),
    Promise.reject("Task 2 failed"),
    Promise.resolve("Task 3 completed")
])
    .then((results) => console.log(results));
Promise.any([
    Promise.reject("task1"),
    Promise.resolve("task 2 completed"),
    Promise.resolve("task1 completed ")
])
.then((result)=>console.log(result))
.catch((error)=>console.error(error));
