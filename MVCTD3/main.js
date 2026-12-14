//NOTES:
//GAME IDEAS:
//Rounds to 100 with bosses every 10 rounds
//Powerup Meters for Spd, Dmg and MNY.
//Story mode with True Bosses, LATER
//
//62.5 is one unit
//31.25 is half a unit
//1000*1000 is main canvas size
//Split into 5 parts: This, projectiles.js, towerCode.js, enemyCode.js, and track#.js
//when using initImage, /images/ is auto applied
//WHEN RELEASING, remove "dev" from start to help


//Set logs info
document.addEventListener("keydown", function(event) {
    if (event.key === "d") {
        var logs = gebid("logs");
        if(logs) {
            if(logs.classList.contains("showLogs")){
                logs.classList.remove("showLogs");
                logs.classList.add("hideLogs");
            } else {
                logs.classList.remove("hideLogs");
                logs.classList.add("showLogs");
            }
        }
    }
});
function getSaves(lsID){
    return JSON.parse(localStorage.getItem(lsID));
}
function setSaves(lsID, change){
    localStorage.setItem(lsID, change);
}
var permanentUpgrades=getSaves("MVCTD3-permanent");
if(!getSaves("MVCTD3-permanent")){alert("It appears you have not gone to the Permanent Upgrade Store. We recommend you do so soon, as it is very powerful.");permanentUpgrades = {SPD:0, MNY:0, DMG:0};}
var globalMultSpeed = (permanentUpgrades.SPD != 11)?(1-(0.02*permanentUpgrades.SPD)) : 0.75;
var settings = getSaves("mvctd3-settings");
if(settings.sidebarHexBackgroundColor != "#a52a2a"){gebid("leftPart").style.backgroundColor = settings.sidebarHexBackgroundColor;gebid("rightPart").style.backgroundColor = settings.sidebarHexBackgroundColor;}
if(settings.sidebarHexTextColor != "#ffffff"){gebid("leftPart").style.color = settings.sidebarHexTextColor;gebid("rightPart").style.color = settings.sidebarHexTextColor;}
if(settings.buttonHexBackgroundColor != "#4caf50"){var elements = document.getElementsByClassName("uiButton");Array.from(elements).forEach(element => {element.style.backgroundColor = settings.buttonHexBackgroundColor;});}
if(settings.buttonHexTextColor != "#ffffff"){var elements = document.getElementsByClassName("uiButton");Array.from(elements).forEach(element => {element.style.color = settings.buttonHexTextColor;});}
if(settings.bodyBackgroundTextColor != "#888888"){gebid("background").style.backgroundColor = settings.bodyBackgroundTextColor;}
//map choice prompt from main page
var mapChoicePrompt = 1;
if(getSaves("mvctd3-chosenMap") === null){alert("No map chosen, auto-redirecting to home menu:"); window.location = "index.html";}else{mapChoicePrompt = parseInt(getSaves("mvctd3-chosenMap"));}
localStorage.setItem("mvctd3-chosenMap", null);
//Setup variables
//qwertyuiopasdfghjklzxcvbnm
var version = "0.3.0";
var loading = 0;
var loadingMax = 0;
function gebid(id) {
    return document.getElementById(id);
}
//Setup image function
window.initImage = function(src){
    loadingMax++;
    var out = new Image();
    
    out.onload = function(){
        loading++;
    };
    
    out.onerror = function() {
        loading++; 
        error("Failed to load image at destination path: images/" + src);
        alert("Could not find image: images/" + src + ". WARNING: If the game attempt to use this image, it will most likely crash. Please report this bug at the main menu immediatly.");
    };
    out.src = "images/" + src; 
    return out;
};

//initImage variables
var down = 1.5*Math.PI;
var up = 0.5*Math.PI;
var left = 2*Math.PI;
var right = Math.PI;
var roadLD = initImage("RoadLD.png");
var entranceIndicatorD = initImage("EntranceIndicatorD.png");
var entranceIndicatorU = initImage("EntranceIndicatorU.png");
var sand = initImage("sand.png");
var cactus = initImage("sandCactus.png");
var clawExplosion = initImage("effects/clawExplosion/explosion1.png"), clawExplosion2 = initImage("effects/clawExplosion/explosion2.png"), clawExplosion3 = initImage("effects/clawExplosion/explosion3.png"), clawExplosion4 = initImage("effects/clawExplosion/explosion4.png"), clawExplosion5 = initImage("effects/clawExplosion/explosion5.png"), clawExplosion6 = initImage("effects/clawExplosion/explosion6.png"), clawExplosion7 = initImage("effects/clawExplosion/explosion7.png"), clawExplosion8 = initImage("effects/clawExplosion/explosion8.png");
var exitIndicatorDown = initImage("ExitIndicatorD.png");
var exitIndicatorRight = initImage("ExitIndicator.png");
var roadLR = initImage("RoadLR.jpg");
var roadUD = initImage("RoadUD.jpg");
var roadLU = initImage("RoadLU.png");
var roadRD = initImage("RoadRD.png");
var roadRU = initImage("RoadRU.png");
var roadLRUD = initImage("RoadLRUD.png");
var roadRUD = initImage("RoadRUD.png");
var roadLRD = initImage("RoadLRD.png");
var roadLRU = initImage("RoadLRU.png");
var roadRUD = initImage("RoadRUD.png");
var endU = initImage("endU.png");
var endD = initImage("endD.png");
var endL = initImage("endR.png");
var endR = initImage("endL.png");
var grass = initImage("grass.png");
var end = initImage("endU.png");
var flamingOverlay = initImage("enemies/flaming.png");
var psnOverlay = initImage("enemies/poisoned.png");
var grassRock = initImage("grassRock.png");
var water = initImage("water/Water.png");
var deepWater = initImage("water/deepWater.png");
var entranceIndicator = initImage("EntranceIndicator.png");
var exitIndicatorUp = initImage("ExitIndicatorU.png");
var waterCover = initImage("waterCover.png");
var lightWaterCover = initImage("lightWaterCover.png");
var nukeEffect = initImage("effects/nukeImages/nukeEffect.png");
var nukeEffect2 = initImage("effects/nukeImages/nukeEffect2.png");
var nukeEffect3 = initImage("effects/nukeImages/nukeEffect3.png");

//Logs messages (log, warn and error) and clearLogs() to flush info
function log(message) {
    var logsDiv = gebid("logs");
    if(logsDiv) {
        var logEntry = document.createElement("p");
        logEntry.textContent = message;
        logsDiv.appendChild(logEntry);
    }
}

function warn(message){
    var logsDiv = gebid("logs");
    if(logsDiv) {
        var logEntry = document.createElement("p");
        logEntry.textContent = message;
        logEntry.style.color = "yellow";
        logEntry.style.backgroundColor = "black";
        logsDiv.appendChild(logEntry);
    }
}
function error(message){
    var logsDiv = gebid("logs");
    if(logsDiv) {
        var logEntry = document.createElement("p");
        logEntry.textContent = message;
        logEntry.style.color = "red";
        logEntry.style.backgroundColor = "black";
        logsDiv.appendChild(logEntry);
    }
}
function clearLogs(){
    gebid("logs").innerHTML = "<p class='top'></p><p id='fpsCounter'>FPS: waiting...";
}
//Update loading bar for loading popup
function updateProgressBar(value) {
    try{
    const v = Math.max(0, Math.min(100, value));
    let red, green;

    if (v < 50) {
        red = 255;
        green = Math.round(255 * (v / 50));
    } 
    else {
        red = Math.round(255 * (1 - (v - 50) / 50));
        green = 255;
    }
    const progressBar = document.getElementById('my-progress-bar');
    progressBar.style.width = `${v}%`;
    progressBar.style.backgroundColor = `rgb(${red}, ${green}, 0)`;}
    catch(error){
        log("Error updating progress bar: " + error);
    }
}
updateProgressBar(100);




//Main define variables (basically the longest line in this whole thing)
//effects require an initImage broken into frames (starts at 0), x pos, y pos, width, height, rotation, opacity, frame (current), and a max frame 
var towerBeingPlacedType = 0, hasSeenEndlessModeAlert = false, effects = [], money = 500, farmsBuffExtraMoney = 0, hp = 100, selectedTower = null, towerOpenedID = 0, globalTowerID = 0, isPlacingTower = false, placementX = 0, mouseX = 0, mouseY = 0, placementY = 0, isSpawningFinished = false, preSpaceSpeed = 1, isSpaceHeldDown = false, enemySpawnedIDs = 0, currentWave = 0, gameInterval = null, framesToSpawn = 0, currentSpeed = 1, frameCount = 0, totalFramesRendered = 0, lastTime = performance.now(), currentRound = 0, fps = 60, isGameLoopRunning = false, eorMoney = 0, retryTokens = getSaves("MVCTD3-economy").retryTokens, catCoins = getSaves("MVCTD3-economy").catCoins, draw = true; 

money += (25*permanentUpgrades.MNY);
if(permanentUpgrades.MNY == 11){
    money += 225;
}
var chanceToDoExtraDamage = 0.02*permanentUpgrades.DMG;
var chanceToDoExtraDamage2 = 0;
if(permanentUpgrades.DMG == 11){
    chanceToDoExtraDamage -= 0.02;
    chanceToDoExtraDamage2 = 0.05;
}
//For me only: If I am editing, give me infinite money and hp for testing

if(version.includes("dev")){money = 10000000000000000000; hp = 10000000000000000000;}

//Fuunction to get a random number
function getRandomNumber(max){
    if(max == 0){return 0;}
    return Math.round(Math.random()*max);
}

//Setup canvas for drawing information
var canvas = gebid("mainGameCanvas");
var ctx = canvas ? canvas.getContext("2d") : null;
function scaleImage(wantedWidth, wantedHeight){
    if (!canvas) return [wantedWidth, wantedHeight];
    var width = wantedWidth * canvas.width / 1000;
    var height = wantedHeight * canvas.height / 1000;
    return [width, height];
}


//Function to draw important images in canvas made above
function drawImg(image, x, y, width, height, rotation = 0, opacity = 1) {
    if (!image || !ctx || draw == false) return; 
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

//Almost useless, but still necessary
function createArrayForGrid(rows, cols, what){
    return Array.from({ length: rows }, () => Array(cols).fill(what));
}

//Draw each piece of the track from top left to bottom right
function drawTrack(){
    if (typeof trackInfo === 'undefined' || !trackInfo) return; 

    const tileWidth = 62.5; 
    const tileHeight = 62.5;
    const halfWidth = 31.25;

    for(var i=0; i<trackInfo.length; i++){
        if (!trackInfo[i]) continue; 

        for(var j=0; j<trackInfo[i].length; j++){
            var tile = trackInfo[i][j];
            if(tile && tile.typeTrack != null){
                drawImg(tile.typeTrack, (j * tileWidth) + halfWidth, (i * tileHeight) + halfWidth, tileWidth, tileHeight);
                if(tile.trackDetails){
                    drawImg(tile.trackDetails, (j * tileWidth) + halfWidth, (i * tileHeight) + halfWidth, tileWidth, tileHeight);
                }
            }
        }
    }
}

//Function to change speed using [space] key
function toggleSpeed(){
    if(currentSpeed == 1){
        currentSpeed = 2;
    }
    else{
        currentSpeed = 1;
    }
    preSpaceSpeed = currentSpeed;
}

//Draw the enemies
// Draw the enemies
function drawEnemies(){
    if(enemyStats){
        for(var i=0; i<enemyStats.length; i++){
            var enemy = enemyStats[i];
            
            // 1. Draw the base enemy sprite cleanly
            if(enemy.type.type == "boss1" || enemy.type.type == "shark" || enemy.type.type == "sharkbowl"){
                drawImg(enemy.type.src, enemy.x, enemy.y, 125, 125, 0);
            }
            else{
                drawImg(enemy.type.src, enemy.x, enemy.y, 62.5, 62.5, enemy.direction);
            }
            
            // 2. Check if the enemy is currently on fire
            var isOnFire = false;
            if(enemy.debuffs && enemy.debuffs.length > 0){
                for(var d=0; d<enemy.debuffs.length; d++){
                    if(enemy.debuffs[d].name === "burning" || enemy.debuffs[d].name === "burning-sideExplosion"){
                        isOnFire = true;
                        break; // Found it, no need to keep checking
                    }
                }
            }
            
            // 3. Render the overlay scaled perfectly to match the enemy
            if(isOnFire){
                if(enemy.type.type == "boss1" || enemy.type.type == "shark" || enemy.type.type == "sharkbowl"){
                    drawImg(flamingOverlay, enemy.x, enemy.y+31.25, 125,250, 0);
                }
                else{
                    drawImg(flamingOverlay, enemy.x, enemy.y, 62.5, 62.5, enemy.direction, 0.5);
                }
            }
            
            // 4. Check if the enemy is poisoned
            var psn = false;
            if(enemy.debuffs && enemy.debuffs.length > 0){
                for(var e=0; e<enemy.debuffs.length; e++){
                    if(enemy.debuffs[e].name === "rattrap-poison"){
                        psn = true;
                        break; // Found it, no need to keep checking
                    }
                }
            }
            
            // 5. Render the overlay scaled perfectly to match the enemy
            if(psn){
                if(enemy.type.type == "boss1" || enemy.type.type == "shark" || enemy.type.type == "sharkbowl"){
                    drawImg(psnOverlay, enemy.x, enemy.y+31.25, 125,250, 0);
                }
                else{
                    drawImg(psnOverlay, enemy.x, enemy.y, 62.5, 62.5, enemy.direction, 0.5);
                }
            }
        }
    }
}
//Maths stuff
function findDist(x1, y1, x2, y2){return Math.hypot(x2 - x1, y2 - y1);}
function getAngleToTarget(imgX, imgY, targetX, targetY) {
    const dx = targetX - imgX;
    const dy = targetY - imgY;
    return Math.atan2(dy, dx);
}

//catnip ability
function activateCatnip(){
    if(money >= 1000){
        money -= 1000;
        for(var i=0; i<towerArray.length; i++){
            towerArray[i].effects.push({
                effectName: "catnip-1.5xSpeed",
                length:1200,
                effect: {speed: 0.75}
            });
        }
    }
}

//Nuke ability
function activateNuke(){
    if(money >= 1000){
        money -= 1000;
    var pushEffect = [];
    for(var i=0; i<10; i++){pushEffect.push(nukeEffect);}
    for(var j=0; j<10; j++){pushEffect.push(nukeEffect2);}
    for(var k=0; k<10; k++){pushEffect.push(nukeEffect3);}
    for(var l=0; l<10; l++){pushEffect.push(nukeEffect2);}
    for(var m=0; m<10; m++){pushEffect.push(nukeEffect);}
    effects.push({
        image: pushEffect,
        x: 500, y: 500, width:1000, height:1000, direction: 0, frame: 0, opacity: 0.75
    });
    for(var n=0; n<50; n++){
    setTimeout(nuke2, (1000/60)*n);}}
    else{alert("Not enough money to activate nuke!");}
}

function nuke2(){for(var i=0; i< enemyStats.length; i++){enemyStats[i].damageTaken++;}}
//Draw effects to screen, with rotation, opacity and other info
function drawEffects(){
    for(var i=0; i < effects.length; i++){
        var frame = effects[i].frame;
        drawImg(effects[i].image[frame], effects[i].x, effects[i].y, effects[i].width, effects[i].height, effects[i].rotation, effects[i].opacity);
        effects[i].frame++;
        if(frame + 1 == effects[i].image.length){
            effects.splice(i,1);
        }
    }
}

//rounding funcrtion
function roundToSize(numToRound, length){//length is how many numbers after the decimal you want
    return numToRound.toFixed(length);
}


//Main game loop
function frame(){
    for(var l=0; l<currentSpeed; l++){
        if(l == currentSpeed-1){draw = true;}else{draw = false;}
    var framePart = 0;
    frameCount++;
    totalFramesRendered++; 
    if (!ctx) return;
    
    try {
        framePart++;
        gebid("moneyCounter").innerHTML = "Money: " + Math.round(money);
        framePart++;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        framePart++;
        updateEnemySpawning();
        framePart++;
        drawTrack();
        framePart++;
        updateEnemyStats();
        framePart++;
        drawEffects();
        framePart++;
        drawEnemies();
        framePart++;
        drawProjectiles();
        framePart++;
        updateTowerStats();
        if (selectedTower) {
            ctx.beginPath();
            var centerX = (selectedTower.x * 62.5 + 31.25) * canvas.width / 1000;
            var centerY = (selectedTower.y * 62.5 + 31.25) * canvas.height / 1000;
            var rangeValue = selectedTower.type.range * (1.25 ** selectedTower.level[1]);
            var scaledRange = rangeValue * canvas.width / 1000;

            ctx.arc(centerX, centerY, scaledRange, 0, 2 * Math.PI);
            ctx.fillStyle = "rgba(0, 150, 255, 0.2)";
            ctx.fill();
            ctx.lineWidth = 2;
            ctx.strokeStyle = "rgba(0, 150, 255, 0.6)";
            ctx.stroke();
        }
        framePart++;
        if (isPlacingTower) {
            ctx.globalAlpha = 0.6;
            var type = null;
            if(towerBeingPlacedType == 0){type = towerLists.basic.image;} else if(towerBeingPlacedType == 1){type = towerLists.music.image;} else if(towerBeingPlacedType == 2){type = towerLists.boat.image;} else if(towerBeingPlacedType == 3){type = towerLists.super.image;} else if(towerBeingPlacedType == 4){type = towerLists.farm.image;} else if(towerBeingPlacedType == 5){type = towerLists.fire.image;} else if(towerBeingPlacedType == 6){type = towerLists.sniper.image;} else if(towerBeingPlacedType == 7){type = towerLists.rattrap.image;}
            drawImg(type, placementX * 62.5+31.25, placementY * 62.5+31.25, 62.5, 62.5, 0);
            ctx.globalAlpha = 1.0;
        }
        framePart++;
    } catch (err) {
        log("Loop crashed on frame component execution: " + err.message + " at frame part " + framePart);
    }
    }
}

//Report the FPS (frames per second) to the log to help
function reportFPS() {
    const now = performance.now();
    const duration = now - lastTime;
    const computedFps = Math.round((frameCount * 1000) / duration);
    var counter = gebid("fpsCounter");
    if(counter) counter.innerHTML = "FPS: " + computedFps + ".";
    frameCount = 0;
    lastTime = now;
    setTimeout(reportFPS, 1000);
}


//Adds a new script to the main page
function addNewScript(src){
    loadingMax++;
    var newScript = document.createElement("script");
    newScript.onload = function(){
        loading++;
        log(src + " loaded successfully.");
    };
    newScript.onerror = function() {
        loading++;
        error("Failed to load script: " + src);
    };
    newScript.src = src;
    document.body.appendChild(newScript);
}
if(canvas && ctx) {
    reportFPS();
}


//Adds new scripts
addNewScript("track" + mapChoicePrompt + ".js");
addNewScript("enemyCode.js");
addNewScript("towerCode.js");
addNewScript("projectiles.js");

if(version.includes("dev")){
//Gets next round button to add a function to it.
gebid("nextRoundButton").addEventListener("contextmenu", function(event){
    event.preventDefault();
    var skipAmount = prompt("How many rounds to skip? (Will)");
    if (skipAmount !== null && skipAmount.trim() !== "" && Number.isFinite(Number(skipAmount))) {
        for(var i=0; i < skipAmount; i++){
            currentRound++;
            isSpawningFinished = true;
            enemyStats = [];
        }
    }
});
}
//Gets speed button right click to set up to 20x speed.
gebid("speedButton").addEventListener("contextmenu", function(event) {
    preSpaceSpeed = currentSpeed; 
    event.preventDefault(); 
    var gameSpeedPrompt = prompt("How fast (1 is normal speed) do you want the game to be? Max allowed speed is 25x.");
    
    if (gameSpeedPrompt !== null && gameSpeedPrompt.trim() !== "" && Number.isFinite(Number(gameSpeedPrompt))) {
      var requestedSpeed = parseFloat(gameSpeedPrompt);
      if (requestedSpeed <= 0) {
          alert("Speed must be greater than 0!");
          return;
      }
      
      currentSpeed = Math.min(Math.round(requestedSpeed, 25)); 
      console.log("Game speed changed to: " + currentSpeed + "x");
      
      clearInterval(gameInterval);
      gameInterval = setInterval(frame, 1000 / 60);
    } else if (gameSpeedPrompt !== null) {
      alert("Please enter a valid number!");
    }
});

//sets timeout to wait 250 seconds and then 60 times a second check loading to check if should open the game for playing
setTimeout(() => {
    const loadingTracker = setInterval(() => {
        var loadingBar = gebid("loadingBar");
        
        if (loadingMax > 0 && loading === loadingMax) {
            clearInterval(loadingTracker);
            var loadingScreen = gebid("loading");
            if (loadingScreen) {
                loadingScreen.style.display = "none";
            }
            if (!isGameLoopRunning) {
                isGameLoopRunning = true;
                if(gameInterval){clearInterval(gameInterval);}
                gameInterval = setInterval(frame, 1000 / 60);
            }
        }
        else if (loadingMax > 0 && loadingBar) {
            loadingBar.value = (100 * loading / loadingMax);
        }
    }, 1000 / 60);
}, 250);

//Keyboard uses
document.addEventListener("keydown", function(event) {
    if (event.key === " " || event.code === "Space") {
        event.preventDefault(); 
        
        if (!isSpaceHeldDown) {
            isSpaceHeldDown = true;
            preSpaceSpeed = currentSpeed;
            currentSpeed = 2;
            clearInterval(gameInterval);
            gameInterval = setInterval(frame, 1000 / 60);
        }
    }
    else if(event.key === "ArrowUp"){
        if(placementY>0){placementY--;}
    }
    else if(event.key === "ArrowDown"){
        if(placementY<15){placementY++;}
    }
    else if(event.key === "ArrowLeft"){
        if(placementX>0){placementX--;}
    }
    else if(event.key === "ArrowRight"){
        if(placementX<15){placementX++;}
    }
    else if(event.key === "q"){
        isPlacingTower = true;
        towerBeingPlacedType = 0;
    }
    else if(event.key === "w"){
        isPlacingTower = true;
        towerBeingPlacedType = 1;
    }
    else if(event.key === "e"){
        isPlacingTower = true;
        towerBeingPlacedType = 2;
    }
    else if(event.key === "r"){
        isPlacingTower = true;
        towerBeingPlacedType = 3;
    }
    else if(event.key === "t"){
        isPlacingTower = true;
        towerBeingPlacedType = 4;
    }
    else if(event.key === "y"){
        isPlacingTower = true;
        towerBeingPlacedType = 5;
    }
    else if(event.key === "Enter"){
        attemptPlaceTower();
    }
});

document.addEventListener("keyup", function(event) {
    if (event.key === " " || event.code === "Space") {
        if (isSpaceHeldDown) {
            isSpaceHeldDown = false;
            currentSpeed = preSpaceSpeed;
            clearInterval(gameInterval);
            gameInterval = setInterval(frame, 1000 / 60);
        }
    }
});


//Uses canvas mouse location for info and click info for placing/upgrading towers
if (canvas) {
    canvas.addEventListener('mousemove', function(event) {
        var rect = canvas.getBoundingClientRect();
        const rawX = event.clientX - rect.left;
        const rawY = event.clientY - rect.top;
        mouseX = rawX*1000/window.innerHeight; mouseY = rawY*1000/window.innerHeight;
        const scaleFactor = 1000 / rect.height;
        const x = rawX * scaleFactor;
        const y = rawY * scaleFactor;
        placementX = Math.floor(x / 62.5);
        placementY = Math.floor(y / 62.5);
    });
}
if(canvas){canvas.addEventListener("click", function(event){
    if (isPlacingTower) {
        attemptPlaceTower();
        return;
    }
    var foundTower = false;
    for (var i = 0; i < towerArray.length; i++) {
        if (towerArray[i].x === placementX && towerArray[i].y === placementY) {
            selectedTower = towerArray[i];
            towerOpenedID = i;
            updateSidebarUI(selectedTower);
            foundTower = true;
            break;
        }
    }
    if (!foundTower) {
        selectedTower = null;
        hideSidebarUI();
    }
});}