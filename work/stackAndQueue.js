function stack(arr, item, get=false){
    if(get != false){return arr.pop()}else{
        arr.push(item);
    }
}
arr1 = [];
stack(arr1, 1);
stack(arr1, 2);
stack(arr1, 3);
console.log(arr1);
stack(arr1, 3, true);
console.log(arr1);

function queue(arr, item, get=false){
    if(get != false){return arr.shift()}
    arr.push(item);
}

arr2 = [];
queue(arr2, 1);
queue(arr2, 2);
queue(arr2, 3);
queue(arr2, 3, true);
console.log(arr2);