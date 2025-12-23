/*const myPromise = new Promise((resolve, reject) => {
    let success = true; 
    setTimeout(() => {
        if (success) {
            resolve("Task completed successfully!");
        } else {
            reject("Task failed!");
        }
    }, 1000);
});
myPromise
    .then(result => console.log(result))
    .catch(error => console.error("Error:", error));
    */
   function task1() {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Task 1 completed");
            resolve(10); // Pass value to next task
        }, 1000);
    });
}

function task2(valueFromTask1) {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Task 2 completed, received:", valueFromTask1);
            resolve(valueFromTask1 * 2); // Pass new value
        }, 1000);
    });
}

function task3(valueFromTask2) {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Task 3 completed, received:", valueFromTask2);
            resolve(valueFromTask2 + 5);
        }, 1000);
    });
}

// Chaining Promises
task1()
    .then(result1 => task2(result1))
    .then(result2 => task3(result2))
    .then(finalResult => {
        console.log("All tasks done! Final result:", finalResult);
    })
    .catch(err => console.error("Error:", err));
