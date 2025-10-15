//Maximum
let a2 = [4, 12, 41, 12, 512, 1, 5];
maximum = a2[0]
for (let i = 0; i < a2.length; i++) { //search the index i, always use variable.length
    if (maximum < a2[i]) {
        maximum = a2[i]; // change the maximum to largers number
    }
    else {
        // this else actualy useless but i just put it haha
    }
}
console.log(maximum); // dont forget to put here