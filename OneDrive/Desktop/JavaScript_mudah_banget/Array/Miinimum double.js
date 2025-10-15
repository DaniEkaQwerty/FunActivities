//Minumum
let a4 = [4, 12, 41, 12, 512, 3, 5, 3];
// let g = 0;
minimum = a4[0]
for (let i = 0; i < a4.length; i++) {
    if (minimum > a4[i]) {
        minimum = a4[i];
        // g = 1;
    }
    // else if (minimum === a4[i]) {
    //     // g++;
    // }
}
console.log('The minimum value is:', minimum, 'and there is');