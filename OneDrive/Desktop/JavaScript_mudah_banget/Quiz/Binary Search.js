array = [1, 3, 4, 6, 7, 8, 9];

function binary(data,target){
    let low = 0;
    let high = array.length -1;

    while(low <= high){
        let mid = Math.floor((low + high)/2);
        
        if (target === data[mid]){
            return mid;
        }
        else if(target > data[mid]){
            low = mid + 1;
        }
        else if (target < data[mid]){
            high = mid - 1;
        }
        }
    }
console.log(binary(array,7));