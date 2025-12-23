
const calc=(function(){
let result=0;
const calculator={
  add(n){
if(typeof n!=="number"||isNaN(n)){
  console.warn("invalid",n)
}
 result+=n;
 return this;
  },
  sub(n){
    if(typeof n!=="number"||isNaN(n)){
      console.warn("invalid",n);
    }
   result+=n;
   return this;
  },
  mul(n) {
      if (typeof n !== 'number' || isNaN(n)) {
        console.warn("Invalid input for mul:", n);
        return this;
      }
      result *= n;
      return this;
    },
    div(n) {
      if (typeof n !== 'number' || isNaN(n)) {
        console.warn("Invalid input for div:", n);
        return this;
      }
      if (n === 0) {
        console.warn("Division by zero ignored");
        return this;
      }
      result /= n;
      return this;
    },
    value(){
      const temp=result;
      result=0;
    return temp;
    }
}
return calculator;
})();
console.log(calc.add(5).sub(2).mul(3).div(2).value()); 
console.log(calc.add(10).div(0).value());              
console.log(calc.add("hello").value());
function memoizedfunction(){
  const cache={}
  function fib(n){
    if(n in cache) return cache[n];
    if(n<=1) cache[n]=n;
    else cache[n]=fib(n-1)+fib(n-2);
    return cache[n];
  }
  return fib;
}
const fiboi=memoizedfunction();
console.log(fiboi(6))