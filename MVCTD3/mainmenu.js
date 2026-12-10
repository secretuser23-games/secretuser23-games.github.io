if(!localStorage.getItem("mvctd3-settings")){alert("Welcome to Mice Vs. Cats Version 3! To start, click the roof to choose a map."); localStorage.setItem("mvctd3-settings", JSON.stringify({showTutorial: true, sidebarHexBackgroundColor: "#a22a2a", bodyBackgroundTextColor: "#888888", sidebarHexTextColor: "#ffffff", currentVersion: "0.3.0"}));}
if(!localStorage.getItem("MVCTD3-economy")){alert("Here are 100 Cat Coins and a Retry Token to help you out!");localStorage.setItem("MVCTD3-economy", JSON.stringify({catCoins: 100, retryTokens: 1, upgradeTokens:0}));}
var currentVersion = "0.3.0";
var mouseX, mouseY;
function getSaveDataInfo(lsID){return JSON.parse(localStorage.getItem(lsID));}
function gebid(gebid){
    return document.getElementById(gebid);
}
function initImage(src){
    var out = new Image();
    out.src = "images/" + src;
    return out;
}
function scaleImage(wantedWidth, wantedHeight){
    if (!canvas) return [wantedWidth, wantedHeight];
    var width = wantedWidth * canvas.width / 1000;
    var height = wantedHeight * canvas.height / 1000;
    return [width, height];
}

function drawImg(image, x, y, width, height, rotation = 0, opacity = 1) {
    if (!image || !ctx) return; 
    ctx.imageSmoothingEnabled = false;
    const [scaledW, scaledH] = scaleImage(width, height);
    const [scaledX, scaledY] = scaleImage(x, y);
    if(opacity != 1){ctx.globalAlpha = opacity;}
    if (rotation === 0) {
        ctx.setTransform(1, 0, 0, 1, scaledX, scaledY);
        ctx.drawImage(image, -scaledW / 2, -scaledH / 2, scaledW, scaledH); 
    } else {
        const cos = Math.cos(rotation);
        const sin = Math.sin(rotation);
        ctx.setTransform(cos, sin, -sin, cos, scaledX, scaledY);
        ctx.drawImage(image, -scaledW / 2, -scaledH / 2, scaledW, scaledH);
    }
    ctx.globalAlpha = 1.0;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
}
var homemenu = initImage("homemenu.png");
var canvas = gebid("hmmenuCanvas");
var ctx = canvas.getContext("2d");
var roofParts = {part1: initImage("roof.png"), part2: initImage("roof2.png"), rotation: 0};
var rocket = {img: initImage("rocket.png"), x: 500};
var rating = initImage("ratingform.png");
var bugReport = initImage("bugreport.png");
var shop = initImage("shop.png");
var catcoins = initImage("catcoins.png");
var retrytokens = initImage("retrytokens.png");
var download = initImage("download.png");
var settingspic = initImage("settings.png");
function frame(){
    ctx.clearRect(0,0,1000,1000);
    //ctx.fillStyle = "#000000";
    //ctx.fillRect(0, 0, 1000, 1000);
    drawImg(rocket.img, 500,rocket.x, 1000,1000);
    drawImg(homemenu, 500, 500, 1000, 1000);
    drawImg(roofParts.part1, 0, 375, 1000, 1000, roofParts.rotation);
    drawImg(roofParts.part2, 1000, 375, 1000, 1000, -roofParts.rotation);
    drawImg(bugReport, 150, 937, 100, 100);
    drawImg(rating, 800, 912, 250, 250);
    drawImg(shop, 450, 775, 400, 100);
    drawImg(catcoins, 300, 470, 200, 100);
    drawImg(retrytokens, 300, 620, 200, 100);
    drawImg(download, 500, 937, 100, 100);
    drawImg(settingspic,100, 790, 150, 150);
    ctx.font = "bold 100px monospace";
    ctx.fillStyle="#ffffff";
    ctx.fillText(JSON.parse(localStorage.getItem("MVCTD3-economy")).retryTokens, 400, 500);
    ctx.fillText(JSON.parse(localStorage.getItem("MVCTD3-economy")).catCoins, 400, 650);
    //ctx.fillRect(hitboxes[0].topX, hitboxes[0].topY, (hitboxes[0].btmX-hitboxes[0].topX),  (hitboxes[0].btmY-hitboxes[0].topY));
}
function resetSettings(){
     localStorage.setItem("mvctd3-settings", JSON.stringify({showTutorial: true, sidebarHexBackgroundColor: "#a22a2a", bodyBackgroundTextColor: "#888888", sidebarHexTextColor: "#ffffff", currentVersion: "0.3.0"}));
    settings = localStorage.getItem("mvctd3-settings");
}
setInterval(frame,1000/60);
function openRoof(){
    for(var i=0; i<3000; i++){
    setTimeout(openRoof2, i);}
    for(var j=1000; j<2000; j++){
        setTimeout(liftRocket, j);
    }
}
function liftRocket(){
    rocket.x--;
}
function openRoof2(){
    roofParts.rotation -= 0.001;
}
function closeRoof2(){
    roofParts.rotation += 0.001;
}
function closeRoof(){
    for(var i=0; i<3000; i++){
        setTimeout(closeRoof2, i);
    }
}
var hitboxes = [{name: "settings", topX: 25, topY: 715, btmX: 175, btmY: 865},{name: "download", topX: 450, topY: 887, btmX: 550, btmY: 987},{name: "shop", topX: 250, topY: 725, btmX: 650, btmY:825},{name: "play", topX: 0, topY: 0, btmX: 1000, btmY: 375},{name: "ratethisgame", topX: 675, topY: 885, btmX: 925, btmY: 980},{name: "bugreport", topX: 100, topY: 887, btmX: 200, btmY: 987}];
if(canvas){canvas.addEventListener("mousemove", function(event){
    var rect = canvas.getBoundingClientRect();
    mouseX = ((event.clientX - rect.left) / rect.width) * 1000;
    mouseY = ((event.clientY - rect.top) / rect.height) * 1000;
});}
if(canvas){canvas.addEventListener("click", function(){
    hitboxes.forEach((hitbox) => {if(hitbox.topX <= mouseX && hitbox.topY <= mouseY && hitbox.btmX >= mouseX && hitbox.btmY >= mouseY){clickOnItem(hitbox.name);}}
    
);});}
function clickOnItem(name){
    if(name == "bugreport"){var e = confirm("Would you like to report a bug? (You will be redirected to a new page with a Google Form report link)"); if(e == true){window.open('https://forms.gle/rZc4Jja3p4S6nNES9', '_blank', 'noopener,noreferrer');}}
    else if(name == "ratethisgame"){var f = confirm("Would you like to rate this game? (You will be redirected to a new page with a Google Form link)"); if(f == true){window.open('https://forms.gle/6Dkq7VD5DjabYCeD6', '_blank', 'noopener,noreferrer');}}
    else if(name == "play"){openPlayMenu();}
    else if(name == "shop"){window.location.href="shop.html";}
    else if(name == "download"){alert("Thank you for downloading the game! Currently, the game will not automatically update if you download it, but you can play it offline.");window.location.href="MVCTD3-download.zip";}
    else if(name == "settings"){openSettingsMenu();}
}
function openSettingsMenu(){
    populateSettingsMenu();
    openMenu("settingsMenu");
}
function openPlayMenu(){
    openRoof();
    setTimeout(openMenu, 2205, "playGame");
}
function openMenu(id){
    gebid(id).classList = "fscMenu";
}
function openMap(id){
    var e = confirm("Would you like to play map " + id + "?");
    localStorage.setItem("mvctd3-chosenMap", id);
    if(e == true){window.location.href = "game.html";}
}
var settings = getSaveDataInfo("mvctd3-settings");
if(settings.currentVersion != currentVersion){
    alert ("New version found! Some settings could be wrong, so give us a couple seconds to fill in what's missing.");
    if(!settings.sidebarHexBackgroundColor){settings.sidebarHexBackgroundColor = "#a52a2a";}
    else if(!settings.sidebarHexTextColor){settings.sidebarHexTextColor = "#ffffff";}
    else if(!settings.buttonHexBackgroundColor){settings.buttonHexBackgroundColor = "#4caf50";}
    else if(!settings.buttonHexTextColor){settings.buttonHexTextColor = "#ffffff";}
    else if(!settings.bodyBackgroundTextColor){settings.bodyBackgroundTextColor = "#888888";}
    else if(!settings.showTutorial){settings.showTutorial = true;}
    settings.currentVersion = currentVersion;
    localStorage.setItem("mvctd3-settings", JSON.stringify(settings));
}
function populateSettingsMenu(){
    if(settings == null || settings == undefined){alert("Settings is either empty or corrupted. Reverting back to original settings..."); settings = {showTutorial: true, sidebarHexBackgroundColor: "#a52a2a", sidebarHexTextColor: "#ffffff", buttonHexBackgroundColor: "#4caf50", buttonHexTextColor: "#ffffff", bodyBackgroundTextColor: "#888888", currentVersion: currentVersion};localStorage.setItem("mvctd3-settings", JSON.stringify(settings));}
    if(settings.showTutorial == true){
    gebid("tutorialAlertsToggle").src="images/toggle/1.png";
    }
    else if(settings.showTutorial == false){
        gebid("tutorialAlertsToggle").src="images/toggle/10.png";
    }
    gebid("sBarBGHEX").value = settings.sidebarHexBackgroundColor;
    gebid("sBarTCHEX").value = settings.sidebarHexTextColor;
    gebid("uiBtnBGHEX").value = settings.buttonHexBackgroundColor;
    gebid("uiBtnTCHEX").value = settings.buttonHexTextColor;
    gebid("bodyBGHEX").value = settings.bodyBackgroundTextColor;
}
function toggleSetting(settingID){
    settings = getSaveDataInfo("mvctd3-settings");
    if(settingID == "tutorialAlerts"){
        if(settings.showTutorial == false){
            settings.showTutorial = true;
            setTimeout(() => setImageToSrc("tutorialAlertsToggle", "images/toggle/9.png"), 25);
            setTimeout(() => setImageToSrc("tutorialAlertsToggle", "images/toggle/8.png"), 50);
            setTimeout(() => setImageToSrc("tutorialAlertsToggle", "images/toggle/7.png"), 75);
            setTimeout(() => setImageToSrc("tutorialAlertsToggle", "images/toggle/6.png"), 100);
            setTimeout(() => setImageToSrc("tutorialAlertsToggle", "images/toggle/5.png"), 125);
            setTimeout(() => setImageToSrc("tutorialAlertsToggle", "images/toggle/4.png"), 150);
            setTimeout(() => setImageToSrc("tutorialAlertsToggle", "images/toggle/3.png"), 175);
            setTimeout(() => setImageToSrc("tutorialAlertsToggle", "images/toggle/2.png"), 200);
            setTimeout(() => setImageToSrc("tutorialAlertsToggle", "images/toggle/1.png"), 225);
        }
        else if(settings.showTutorial == true){
            settings.showTutorial = false;
            setTimeout(() => setImageToSrc("tutorialAlertsToggle", "images/toggle/2.png"), 25);
            setTimeout(() => setImageToSrc("tutorialAlertsToggle", "images/toggle/3.png"), 50);
            setTimeout(() => setImageToSrc("tutorialAlertsToggle", "images/toggle/4.png"), 75);
            setTimeout(() => setImageToSrc("tutorialAlertsToggle", "images/toggle/5.png"), 100);
            setTimeout(() => setImageToSrc("tutorialAlertsToggle", "images/toggle/6.png"), 125);
            setTimeout(() => setImageToSrc("tutorialAlertsToggle", "images/toggle/7.png"), 150);
            setTimeout(() => setImageToSrc("tutorialAlertsToggle", "images/toggle/8.png"), 175);
            setTimeout(() => setImageToSrc("tutorialAlertsToggle", "images/toggle/9.png"), 200);
            setTimeout(() => setImageToSrc("tutorialAlertsToggle", "images/toggle/10.png"), 225);
        }
    }
    setTimeout(() => {localStorage.setItem("mvctd3-settings", JSON.stringify(settings)); populateSettingsMenu();}, 250);
}
function setImageToSrc(image, srcLink){
    gebid(image).src=srcLink;
}

gebid("sBarBGHEX").addEventListener("input", (event) => {
    const hexValue = event.target.value;
    settings.sidebarHexBackgroundColor = hexValue;
    localStorage.setItem("mvctd3-settings", JSON.stringify(settings));
    populateSettingsMenu();
});

gebid("sBarTCHEX").addEventListener("input", (event) => {
    const hexValue = event.target.value;
    settings.sidebarHexTextColor = hexValue;
    localStorage.setItem("mvctd3-settings", JSON.stringify(settings));
    populateSettingsMenu();
});
gebid("uiBtnBGHEX").addEventListener("input", (event) => {
    const hexValue = event.target.value;
    settings.buttonHexBackgroundColor = hexValue;
    localStorage.setItem("mvctd3-settings", JSON.stringify(settings));
    populateSettingsMenu();
});

gebid("uiBtnTCHEX").addEventListener("input", (event) => {
    const hexValue = event.target.value;
    settings.buttonHexTextColor = hexValue;
    localStorage.setItem("mvctd3-settings", JSON.stringify(settings));
    populateSettingsMenu();
});
gebid("bodyBGHEX").addEventListener("input", (event) => {
    const hexValue = event.target.value;
    settings.bodyBackgroundTextColor = hexValue;
    localStorage.setItem("mvctd3-settings", JSON.stringify(settings));
    populateSettingsMenu();
});