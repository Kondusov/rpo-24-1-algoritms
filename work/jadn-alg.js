function exchainge(banknote, coins){
    coins = coins.sort((a,b)=> b-a); // [8, 3, 2]
    let razmen = [];
    for(i=0; i< coins.length; i++){
        while(coins[i] <= banknote){
            razmen.push(coins[i]);
            banknote -= coins[i];
            if(banknote == 0){ return razmen;}
        }
    }
    return `Размен не удался: ${razmen}`;
}

let banknote = 20;
let coins = [3, 8, 2];
console.log(exchainge(banknote, coins)); //Размен не удался: 8,8,3