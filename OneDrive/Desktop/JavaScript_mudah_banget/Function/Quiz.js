let aqz = [15, 20, 10, 5, 24, 84, 35, 90, 82];

function select(a) {
    for (let i = 0; i < aqz.length; i++) {
        let min = aqz[i];
        let minindex = i;
        for (let j = i + 1; j < aqz.length; j++) {
            if (min > aqz[j]) {
                min = aqz[j];
                minindex = j;
            }
        }
        if (minindex !== i) {
            aqz[minindex] = aqz[i]; aqz[i] = min;
        }
    }
    return aqz;
}
a = select(aqz)

function search(f,g){
    let key = -1;
    for(let k = 0;k < aqz.length;k++){
        if(g === aqz[k]){
            key = k;
        }
    }return key;
}
console.log(search(a,35))