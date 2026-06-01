function getData(dataId , getNextData){
    setTimeout(()=>{
        console.log("data",dataId);
        if(getNextData){
            getNextData();
        }
    },2000);
}


//callBack hell {also callled nested callbacks}
getData(1,()=>{
    getData(2,()=>{
        getData(3,()=>{
            getData(4)
        });
    });
});