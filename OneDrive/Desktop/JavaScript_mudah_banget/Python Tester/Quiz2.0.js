let aqz = [15, 20, 10, 5, 24, 84, 35, 90, 82];

function sort(a) {
    for (let i = 0; i < aqz.length; i++) {
        let first = aqz[i];
        let index = i;
        
        for (let j = i + 1; j < aqz.length; j++) { 
            if (first > aqz[j]) {
                first = aqz[j]; //make new arra
                index = j; }
        }
        if (index !== i){ //sorted array
            aqz[index] = aqz[i];
            aqz[i] = first;
        }
    }
    return aqz;
}
a = sort(aqz);
console.log(a);


function search(f,g){ // Linear search
    let key = -1;
    for(let k = 0;k < aqz.length;k++){
        if(g === aqz[k]){
            key = k;
        }
    }return key;
}
console.log(search(a,5))