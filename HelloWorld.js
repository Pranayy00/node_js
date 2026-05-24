// // console.log('hello world');
// const num1=5;
// const num2=10
// const sum=(num1,num2)=>num1+num2;
// console.log(sum());


// function payment(staus ){
//     return new Promise((resolve,reject)=>{
//         if(status){
//             resolve("payment sucessfull");

//         }
//         else{
//             reject("rejected");

//         }

//     });
// }
// payment(true).then((result) => {
//     console.log(result);
    
    
// }).catch((err) => {
//     console.log(err);
    
    
// });

function payment(status){
    return new Promise((resolve,reject)=>{
        if (status) {
        resolve("payment done sucessfully");
            
            
        } else {
            reject("payment rejected");
            
        }


    });

    payment(false) .then((result) => {
        console.log(result);
        
        
    }).catch((err) => {
        console.log(err);
        
        
    });

    

}
