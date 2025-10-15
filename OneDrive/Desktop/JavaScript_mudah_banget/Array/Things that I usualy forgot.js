// a = {};
// b = 'abcd';
// for (let i = 0; i < 4; i++) {
//     a[b[i]] = i + 1
// }
// console.log(a);

a = {};
b = 'abcd';
for (let i = 0; i < 4; i ++){
    a[b[i]] = i + 1;
}
console.log(a);