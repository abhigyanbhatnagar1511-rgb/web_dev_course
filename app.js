console.log("one");
console.log("two");
console.log("three");//synchronous programing
function hello(){
    console.log("hello jee");
}
setTimeout(hello,2000)//timeout


//callbacks in javaScript
function sum(a,b){
    console.log(a+b);
}
function calculator(a,b,sumCallback){
    sumCallback(a,b);
}
calculator(1,2,sum);