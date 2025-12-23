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
    Promise.resolve("task 3 completed")
])
.then((result)=>console.log(result))
.catch((error)=>console.error(error));

function counter(){
    let count=0;
    return function(){
        count++;
        return count;
    };
}
const increment=counter();
console.log(increment());
console.log(increment());



