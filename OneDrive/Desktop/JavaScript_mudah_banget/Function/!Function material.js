// //Declare function
function hghj(gfug){
    let sg ;
};

// //function expresion
const square = function(x) {return x*x };

//Arow function
const sum1  = (x,y) => {return x + y};
const sum2  = (x,y) => x + y;
console.log(sum1(10,6));
console.log(sum2(10,6));

//Call function as a method (object)
function h(x,y){
    return x + y;
};
let j = {};
j.add = h(6,7);
console.log(j)

//function is true
function isTrue(x){
    if (x === true){
        return true;
    }
    else{
        return false
    }
}