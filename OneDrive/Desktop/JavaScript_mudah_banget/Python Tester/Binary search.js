let b = [1, 2, 3, 6, 15, 14, 24];

function binary(t,d){
    let low = 0;
    let high = d.length - 1;
    
    while (low < high){
        let mid = (low + high) / 2;
                
        if (t === d[mid]){
            return mid;
        }
        else if(t > d[mid]){
            low = mid + 1;
        }
        else if (t < d[mid]){
            high = mid - 1;
        }
    }
}

console.log(binary(14,b));