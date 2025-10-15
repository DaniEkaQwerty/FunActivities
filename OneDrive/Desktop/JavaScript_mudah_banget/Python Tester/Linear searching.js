let array = [4, 2, 3, 15, 24, 6];

function linearSeacrh(a, parameter2) {
    let key = -1;
    for (let i = 0; i < 10; i++) {
        if (parameter2 === a[i]) {
            key = i;
        }
    } return key;
}
console.log(linearSeacrh(array,3));