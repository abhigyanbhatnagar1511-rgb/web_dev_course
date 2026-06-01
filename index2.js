// let firstPromise = new Promise((resolve , reject) =>{
//     console.log("Hello jee")
//     // reject(new Error("Internal Server Error"))
//     resolve(1001)
// });



let firstPromise = new Promise ((resolve,reject)=>{
 setTimeout( function SayMyName(){
    console.log("My Name Is Abhigyan Bhatnagar")
 },15000);
 resolve(1);

})
 

