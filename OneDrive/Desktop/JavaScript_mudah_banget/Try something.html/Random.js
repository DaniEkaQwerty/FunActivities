let a = [1,3,5,76,43,32,34,56,67,54]
let b = [23,43,34,54,56,67,,878,54,32,32]
let c = [54,67,98,56,54,54,54,32]

function search(x,y){
    for (let i = 0;i < y.length; i++){
        if(x === i){
            console.log(y[i])
        }
    }
}
search(5,b)