/// Key ///
let a = [1, 12, 14, 16, 21, 100, 200];
let key = 16;
for (let i = 0; i < a.length; i++) {
    if (key === a[i]) {
        keyIndex = i;
    }
}
console.log(keyIndex);