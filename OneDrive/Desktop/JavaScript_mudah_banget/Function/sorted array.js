let sorted = [2, 4, 7, 10, 11, 45, 50, 59, 60, 66, 69, 70, 77]

function binarysearch(array, key){
    let low = 0;
    let high = sorted.length -1 ;
    
    while (low <= high){
        let mid = (low + high) / 2;

        if (key === 50){
            return mid;
        }

        else if (key < 50){
            return low = mid + 1;
        }

        else if (key > 50){
            return high = mid - 1;
        }
    }
    return undefined;
};
console.log(binarysearch(11, sorted))