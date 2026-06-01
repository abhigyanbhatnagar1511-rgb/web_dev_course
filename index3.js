// async function getData(){
//     setTimeout(function(){
//         console.log("I Am Inside Of An Async Function")

//     },3000);
// }
//  let output = getData();
//  console.log(output)//async function always returns a promise


async function getData(){
    //GET request - async
    let response = await fetch('https://jsonplaceholder.typicode.com/posts ');
    let data = (await response).json();
    console.log(data);
}
getData();
