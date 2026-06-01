const URL="https://catfact.ninja/fact";
const factPara = document.querySelector("#facts");

//fetch api provides an interface for fetching (sending/receiving )resources.
//it uses REQUEST and RESPONSE objects
//the fetch()method is used to fetch a resource(data)
// //syntax
// let promise = fetch(URL);
// console.log(promise);


const getFacts = async ()=>{
    console.log("getting data...")
    let response = await fetch(URL);
    console.log(response);

    let data = await response.json();
    factPara.innerText = data;
};