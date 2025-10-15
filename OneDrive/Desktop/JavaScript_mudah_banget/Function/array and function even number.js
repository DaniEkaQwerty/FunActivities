let a = [];
let x = 0;
for (let i = 0; i <= 100; i += 2) {
    a[x] = i; x++;
}
// console.log(a);

function sum(a) {
    let t = 0;
    for (let j = 0; j < 51; j++) {
        t += a[j]; 
    }
    return t
}

console.log(sum(a))
