a = [12, 41, 3, 13, 122, 52, 89];

function sorted(x){
    for(let i = 0; i < x.length; i++){
        let min = x[i];
        let index = i;
        for (let j = i + 1; j < x.length; j++){
            if (min > x[j]){
                min = x[j]; index = j;
            }
        }

        if (index !== i){
            x[index] = x[i]; x[i] = min;
        }
    }
    return x;
}

console.log(sorted(a));