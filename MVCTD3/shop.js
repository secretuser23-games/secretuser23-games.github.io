var retryTokens = JSON.parse(localStorage.getItem("MVCTD3-economy")).retryTokens;
var catCoins = JSON.parse(localStorage.getItem("MVCTD3-economy")).catCoins;
gebid("catCoinsP").innerHTML = "Cat Coins: " + catCoins;
gebid("retryP").innerHTML = "Retry Tokens: " + retryTokens;
function gebid(gebid){return document.getElementById(gebid); }
function reloadAmounts(){
    gebid("catCoinsP").innerHTML = "Cat Coins: " + catCoins;
    gebid("retryP").innerHTML = "Retry Tokens: " + retryTokens;
    localStorage.setItem("MVCTD3-economy", JSON.stringify({catCoins: catCoins, retryTokens: retryTokens}));
}
function sellRT(){
    var amount = prompt("Choose how many to sell (you have " + retryTokens + ")");
    amount = Number(amount);
    if(Number.isFinite(amount) != true || amount < 0){alert("This is not a number or is negative!");}
    else if(amount > retryTokens){alert("You do not have this many Retry Tokens to sell. You can only sell up to " + retryTokens + " Retry Tokens");}
    else{
        retryTokens -= amount;
        catCoins += 50*amount;
        reloadAmounts();
        if(Math.random() >= 0.95){alert("Cash register noises");}
    }
}
function buyRT() {
    var maxToBuy = Math.floor(catCoins/50);
    var amount = prompt("Choose how many to buy (you can buy up to  "+ maxToBuy+")");
    amount = Number(amount);
    if(Number.isFinite(amount) != true || amount < 0){alert("This is not a number or is negative!");}
    else if(amount > maxToBuy){alert("You do not have this many Retry Tokens to sell. You can only sell up to " + maxToBuy + " Retry Tokens");}
    else{
        retryTokens += amount;
        catCoins -= 50*amount;
        reloadAmounts();
        if(Math.random() >= 0.95){alert("Cash register noises");}
    }
}