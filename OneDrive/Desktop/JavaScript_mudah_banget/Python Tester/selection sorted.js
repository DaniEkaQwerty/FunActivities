a = [12, 41, 3, 13, 122, 52, 89];

function select(ar) {
    for (let i = 0; i < a.length; i++) { //multiple array
        let min = a[i];
        let minindex = i;
        for (let j = i + 1; j < a.length; j++) {
           if (min > a[j]){ 
            min = a[j];
            minindex = j;}
        }
        if (minindex !== i) {
            a[minindex] = a[i]; a[i] = min;
        }
    }
    return a;
}
console.log(select(a));