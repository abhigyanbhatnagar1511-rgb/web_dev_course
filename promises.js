// let promise = new promise((resolve , reject) =>{
//     console.log("hello jee");
// })


// const getPromise = () =>{
//     return new Promise((resolve , reject) =>{
//         console.log("i am a promise");
//         // resolve("success");
//         reject("error")
//     })
// };

// let promise = getPromise();
// // console.log(promise);
// promise.then(()=>{
//     console.log("promise fullfill")
// });

// promise.catch(()=>{
//     console.log("server loading error",Error)
// })

// function asyncFunction1() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("data1")
//             resolve("success")
//         }, 3000);
//     });
// }

// function asyncFunction2() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("data2")
//             resolve("success")
//         }, 3000);
//     });
// }

// console.log("fetching data1.....");
// let p1 = asyncFunction1();
// p1.then((res) => {
//     console.log(res);
//     console.log("fetching data2.....");
//     let p2 = asyncFunction2();
//     p2.then((res) => {
//         console.log(res);

//     });

// });


//  async function hello(){ 
//     console.log ("hello!!!!") ;//it always returns a promise

// }


// function api(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("weather data");
//             resolve(200);

//         },2000);
//     })
// }

// async function getWeatherData(){
//     await api();  //await is used to delay the surruondings of async funtion unless it returns a promise
//     await api();
// }

function getData(DataId){
    return new Promise((reslove,reject)=>{
        setTimeout(()=>{
            console.log("data",DataId);
            reslove("success");
        },2000);
    });
}

async function getAllData(){
    console.log("getting data 1...")
    await getData(1);
    console.log("getting data 2...")
    await getData(2);
    console.log("getting data 3...")
    await getData(3);
    console.log("getting data 4...")
    await getData(4);
    console.log("getting data 5...")
    await getData(5);
    console.log("getting data 6...")
    await getData(6);
}






