function outerfunction(){
    let name = "Abhigyan";
    function innerFunction(){
        let name = "Bhatnagar";
        console.log(name);
    }
    innerFunction();
}
outerfunction();