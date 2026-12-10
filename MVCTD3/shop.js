localStorage.setItem("MVCTD3-economy", JSON.stringify({retryTokens: 100000000, catCoins: 10000000, upgradeTokens: 0}));
var retryTokens = JSON.parse(localStorage.getItem("MVCTD3-economy")).retryTokens;
var catCoins = JSON.parse(localStorage.getItem("MVCTD3-economy")).catCoins;
if(!JSON.parse(localStorage.getItem("MVCTD3-economy")).upgradeTokens){localStorage.setItem("MVCTD3-economy", JSON.stringify({retryTokens: JSON.stringify(retryTokens), catCoins: JSON.stringify(catCoins), upgradeTokens: 0}));}
var upgradeTokens = JSON.parse(localStorage.getItem("MVCTD3-economy")).upgradeTokens;
gebid("catCoinsP").innerHTML = "Cat Coins: " + catCoins;
gebid("retryP").innerHTML = "Retry Tokens: " + retryTokens;
gebid("upgradeTP").innerHTML = "Upgrade Tokens: " + upgradeTokens;
function gebid(gebid){return document.getElementById(gebid); }
function reloadAmounts(){
    gebid("catCoinsP").innerHTML = "Cat Coins: " + catCoins;
    gebid("retryP").innerHTML = "Retry Tokens: " + retryTokens;
    gebid("upgradeTP").innerHTML = "Upgrade Tokens: " + upgradeTokens;
    localStorage.setItem("MVCTD3-economy", JSON.stringify({catCoins: catCoins, retryTokens: retryTokens, upgradeTokens: upgradeTokens}));
}
function sellRT(){
    var amount = prompt("Choose how many to sell (you have " + retryTokens + ")");
    amount = Number(amount);
    if(Number.isFinite(amount) != true || amount < 0){alert("This is not a number or is negative!");}
    else if(amount > upgradeTokens){alert("You do not have this many Retry Tokens to sell. You can only sell up to " + upgradeTokens + " Retry Tokens");}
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
    else if(amount > maxToBuy){alert("You do not have this many Cat Coins. You can only sell up to " + maxToBuy + " Retry Tokens");}
    else{
        retryTokens += amount;
        catCoins -= 50*amount;
        reloadAmounts();
        if(Math.random() >= 0.95){alert("Cash register noises");}
    }
}
function sellUT(){
    var amount = prompt("Choose how many to sell (you have " + upgradeTokens + ")");
    amount = Number(amount);
    if(Number.isFinite(amount) != true || amount < 0){alert("This is not a number or is negative!");}
    else if(amount > retryTokens){alert("You do not have this many Upgrade Tokens to sell. You can only sell up to " + upgradeTokens + " upgrade Tokens");}
    else{
        upgradeTokens -= amount;
        catCoins += 10*amount;
        reloadAmounts();
        if(Math.random() >= 0.95){alert("Cash register noises");}
    }
}
function buyUT() {
    var maxToBuy = Math.floor(catCoins/10);
    var amount = prompt("Choose how many to buy (you can buy up to  "+ maxToBuy+")");
    amount = Number(amount);
    if(Number.isFinite(amount) != true || amount < 0){alert("This is not a number or is negative!");}
    else if(amount > maxToBuy){alert("You do not have this many Cat Coins. You can only sell up to " + maxToBuy + " Upgrade Tokens");}
    else{
        upgradeTokens += amount;
        catCoins -= 10*amount;
        reloadAmounts();
        if(Math.random() >= 0.95){alert("Cash register noises");}
    }
}