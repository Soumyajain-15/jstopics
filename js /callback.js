function greet(name, callback) {
    console.log(`Hello, ${name}!`);
    callback();
}

function sayGoodbye() {
    console.log("Goodbye!");
}
greet("Somu", sayGoodbye);
setTimeout(()=>{
    console.log("heelo");
},3000);
console.log("hi");
let i=0;
const id =setInterval(()=>{
    console.log(++i);
     if(i==6)clearInterval(id);
},3000)
function yell(names,call){
    console.log(`hell${names}`)
    call();
}

function bye(){
    console.log("good");
}
yell("hey",bye)
/*function goqt(age,callback){
    console.log(`hello, ${age}`);
   callback();
}
function say(){
    console.log("hi");
};
goqt(18,say);

function boilWater(callback) {
    console.log("Boiling water...");
    setTimeout(() => {
        console.log("Water boiled");
        callback();
    }, 1000);
}

function addTeaLeaves(callback) {
    console.log("Adding tea leaves...");
    setTimeout(() => {
        console.log("Tea leaves added");
        callback();
    }, 1000);
}

function pourTea(callback) {
    console.log("Pouring tea into cup");
    setTimeout(() => {
        console.log("Tea is ready");
        callback();
    }, 1000);
}

// Nested callbacks (Callback Hell)
boilWater(function() {
    addTeaLeaves(function() {
        pourTea(function() {
            console.log("Enjoy your tea");
        });
    });
});
*/
function boilWater() {
    return new Promise((resolve) => {
        console.log("Boiling water...");
        setTimeout(() => {
            console.log("Water boiled");
            resolve();
        }, 1000);
    });
}

function addTeaLeaves() {
    return new Promise((resolve) => {
        console.log("Adding tea leaves...");
        setTimeout(() => {
            console.log("Tea leaves added");
            resolve();
        }, 1000);
    });
}

function pourTea() {
    return new Promise((resolve) => {
        console.log("Pouring tea into cup...");
        setTimeout(() => {
            console.log("Tea is ready!");
            resolve();
        }, 1000);
    });
}
console.log(typeof NAN);  
// Chaining Promises
boilWater()
    .then(addTeaLeaves)
    .then(pourTea)
    .then(() => console.log("Enjoy your tea "))
    .catch(err => console.error(err));
