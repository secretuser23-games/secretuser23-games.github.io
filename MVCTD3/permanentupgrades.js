localStorage.setItem("MVCTD3-economy", JSON.stringify({catCoins: 1000000, retryTokens: 1000000, upgradeTokens: 1000000}));
function gebid(id){return document.getElementById(id);}
function getSave(id){return JSON.parse(localStorage.getItem(id));}
if(!getSave("MVCTD3-permanent")){alert("First time? Let me help you.");alert("On the left is your current Upgrade Tokens avaliable.");alert("Use these to get permanent but small upgrades to your speed, damage, and starting money.");setSave("MVCTD3-permanent", {SPD:0, MNY:0, DMG:0});}
function setSave(id, set){
    localStorage.setItem(id, JSON.stringify(set));
    var save = getSave("MVCTD3-permanent");
    
    SPD = save.SPD;
    MNY = save.MNY;
    DMG = save.DMG;
    SPDP.innerHTML = "Current Effect: " + getInfo("SPD", SPD);
    MNYP.innerHTML = "Current Effect: " + getInfo("MNY", MNY);
    DMGP.innerHTML = "Current Effect: " + getInfo("DMG", DMG);
    SPDBar.src="images/permaUpgrades/power" + SPD + ".png";
    MNYBar.src="images/permaUpgrades/power" + MNY + ".png";
    DMGBar.src="images/permaUpgrades/power" + DMG + ".png";
    tokenP.innerHTML = upgradeTokens;
    return JSON.parse(localStorage.getItem(id));
}
var SPD = getSave("MVCTD3-permanent").SPD;
var MNY = getSave("MVCTD3-permanent").MNY;
var DMG = getSave("MVCTD3-permanent").DMG;
function getCost(base){
    var out = Math.round((base+1)/2);
    out = 2 ** out;
    return out;
}
function getInfo(id, lvl){
    var out = "Error: Could not find correct string for type " + id + " and level " + lvl;
    switch (String(id + " " + lvl)){
        case "SPD 0":
            out = "No current effect on speed";
            break;
        case "SPD 1":
            out = "+2% speed (+2%)";
            break;
        case "SPD 2":
            out = "+4 speed (+2%)";
            break;
        case "SPD 3":
            out = "+6% speed (+2%)";
            break;
        case "SPD 4":
            out = "+8% speed (+2%)";
            break;
        case "SPD 5":
            out = "+10% speed (+2%)";
            break;
        case "SPD 6":
            out = "+12% speed (+2%)";
            break;
        case "SPD 7":
            out = "+14% speed (+2%)";
            break;
        case "SPD 8":
            out = "+16% speed (+2%)";
            break;
        case "SPD 9":
            out = "+18% speed (+2%)";
            break;
        case "SPD 10":
            out = "+20% speed (+2%)";
            break;
        case "SPD 11":
            out = "+25% speed (+5%)";
            break;
        case "MNY 0":
            out = "No bonus to starting money";
            break;
        case "MNY 1":
            out = "525 starting money (+25)";
            break;
        case "MNY 2":
            out = "550 starting money (+25)";
            break;
        case "MNY 3":
            out = "575 starting money (+25)";
            break;
        case "MNY 4":
            out = "600 starting money (+25)";
            break;
        case "MNY 5":
            out = "625 starting money (+25)";
            break;
        case "MNY 6":
            out = "650 starting money (+25)";
            break;
        case "MNY 7":
            out = "675 starting money (+25)";
            break;
        case "MNY 8":
            out = "700 starting money (+25)";
            break;
        case "MNY 9":
            out = "725 starting money (+25)";
            break;
        case "MNY 10":
            out = "750 starting money (+25)";
            break;
        case "MNY 11":
            out = "1,000 starting money (+250)";
            break;
        case "DMG 0":
            out = "No effect on damage";
            break;
        case "DMG 1":
            out = "2% chance to deal +1 damage (+2%)";
            break;
        case "DMG 2":
            out = "4% chance to deal +1 damage (+2%)";
            break;
        case "DMG 3":
            out = "6% chance to deal +1 damage (+2%)";
            break;
        case "DMG 4":
            out = "8% chance to deal +1 damage (+2%)";
            break;
        case "DMG 5":
            out = "10% chance to deal +1 damage (+2%)";
            break;
        case "DMG 6":
            out = "12% chance to deal +1 damage (+2%)";
            break;
        case "DMG 7":
            out = "14% chance to deal +1 damage (+2%)";
            break;
        case "DMG 8":
            out = "16% chance to deal +1 damage (+2%)";
            break;
        case "DMG 9":
            out = "18 chance to deal +1 damage (+2%)";
            break;
        case "DMG 10":
            out = "20% chance to deal +1 damage (+2%)";
            break;
        case "DMG 11":
            out = "20% chance to deal +1 damage and another 5% chance to deal +2 damage (+0%, +5%)";
            break;
    }
    return out;
}
var upgradeTokens = getSave("MVCTD3-economy").upgradeTokens;
var tokenP = gebid("upgradeTA");
var SPDBar = gebid("spdmeter");
var MNYBar = gebid("mnymeter");
var DMGBar = gebid("dmgmeter");
var SPDP = gebid("spdp");
var MNYP = gebid("mnyp");
var DMGP = gebid("dmgp");
setSave("mvctd3-blank", null);
function buySPD(){
    if(upgradeTokens >= getCost(SPD+1) && SPD != 11){
        SPD++;
        upgradeTokens -= getCost(SPD);
        setSave("MVCTD3-permanent", {SPD: SPD, MNY: MNY, DMG: DMG});
        setSave("MVCTD3-economy", {catCoins: getSave("MVCTD3-economy").catCoins, retryTokens: getSave("MVCTD3-economy").retryTokens, upgradeTokens: upgradeTokens});
    }
    else{alert("Not enough Upgrade Tokens: You need " + getCost(SPD+1) + " to buy this.");}
}
function buyMNY(){
    if(upgradeTokens >= getCost(MNY+1) && MNY != 11){
        MNY++;
        upgradeTokens -= getCost(MNY);
        setSave("MVCTD3-permanent", {SPD: SPD, MNY: MNY, DMG: DMG});
        setSave("MVCTD3-economy", {catCoins: getSave("MVCTD3-economy").catCoins, retryTokens: getSave("MVCTD3-economy").retryTokens, upgradeTokens: upgradeTokens});
    }
    else{alert("Not enough Upgrade Tokens: You need " + getCost(MNY+1) + " to buy this.");}
}
function buyDMG(){
    if(upgradeTokens >= getCost(DMG+1) && DMG != 11){
        DMG++;
        upgradeTokens -= getCost(DMG);
        setSave("MVCTD3-permanent", {SPD: SPD, MNY: MNY, DMG: DMG});
        setSave("MVCTD3-economy", {catCoins: getSave("MVCTD3-economy").catCoins, retryTokens: getSave("MVCTD3-economy").retryTokens, upgradeTokens: upgradeTokens});
    }
    else{alert("Not enough Upgrade Tokens: You need " + getCost(DMG+1) + " to buy this.");}
}