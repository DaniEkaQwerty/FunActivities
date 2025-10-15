array = [1, 3, 4, 6, 8, 9];

function search(x, y) {
    key = -1;
    for (let i = 0; i < array.length; i++) {
        if (y === x[i]) {
            key = i;
        }
    } return key;
}
console.log(search(array, 9));