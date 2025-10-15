let Aray = [];
let x = 0; //to store
for (let i = 1; i < 10; i++) {
    for (let j = 1; j < 10; j++) {
        Aray[x] = j * i;
        x += 1;
    }
}
console.log(Aray)

let l = 0;
for (let k of Aray) {
    if (l % 9 === 0 && l !== 0) {
        console.log(" " + k); l++;
    }
    else {
        console.log(k)
    }
}