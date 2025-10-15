let calculator = {};

function add(x,y){
    return x + y
} calculator.add = add;

function sub(x,y){
    return x - y
} calculator.sub = sub;

function mul(x,y){
    return x*y
} calculator.mul = mul;

function div(x,y){
    return x/y
} 

// calculator.div = div;

console.log(calculator.add(4, 2));
console.log(calculator.sub(4,2));
console.log(calculator.mul(4,2));
console.log(calculator.div(4,2));