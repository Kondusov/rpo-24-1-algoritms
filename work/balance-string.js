function balanceString(string){
    arraySymbols = string.split('');
    let flag = 0;
    for(i=0; i< arraySymbols.length; i++){
        if(['(','{','['].includes(arraySymbols[i])){
            flag++;
        }if([')','}',']'].includes(arraySymbols[i])){
            flag--;
        }
        if(flag < 0) return 'Дизбаланс '+arraySymbols[i];
    }
    return flag!= 0? 'Дисбаланс': 'Баланс';
}

data1 = 'Скоро (старый) новый год!'; //баланс
data2 = 'Скоро старый) новый год!'; //диз-баланс
data3 = 'Скоро (старый новый год!'; //диз-баланс
console.log(balanceString(data1));
console.log(balanceString(data2));
console.log(balanceString(data3));