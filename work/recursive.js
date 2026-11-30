function loopSumm(arr){
    let result = 0;
    for(i=0; i < arr.length; i++){
        result += arr[i];
    }
    return result;
}

let arr1 = [1,2,3,4,5];
console.log(loopSumm(arr1));

function sumArray(arr, index = 0) {
  // 1. Базовый случай: если индекс дошёл до конца массива, возвращаем 0
  if (index >= arr.length) {
    return 0;
  }
  // 2. Шаг рекурсии: берём элемент по текущему индексу
  // и прибавляем сумму всех следующих элементов (index + 1)
  return arr[index] + sumArray(arr, index + 1);
}

const numbers =[1,2,3,4,5];
console.log(sumArray(numbers)); // 100