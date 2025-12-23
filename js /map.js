const userMap = new Map();

userMap.set("name", "Alice");
userMap.set("age", 25);
userMap.set({ city: "Delhi" }, "Location object key");

console.log(userMap.get("name")); // Alice
console.log(userMap.get("age"));        // 3
console.log("Has age?", userMap.has("age"));
for (let [key, value] of userMap) {
    console.log(key, "=>", value);
}

function fetchData() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Data fetched!"), 1000);
  });
}

async function getData() {
  const result = await fetchData();
  console.log(result);
}

getData(); // waits 1 sec → "Data fetched!"
function fretdc(){
    return new Promises(resolve =>{
       setTimeout(()=>resolve("vsdsnvd"),1000);
    });
}
    try{
        async function gets() {
        const re=await fretdc();
        }
    }
    catch(err){
          console.warn("error occureed",err);
        }
getData(); 