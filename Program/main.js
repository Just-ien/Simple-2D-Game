
const canvas = document.getElementById("canvas");
let brush = canvas.getContext("2d");

canvas.width = 260;
canvas.height = 260;

//time related stuff
let lastTime = 0;
let interval = 500;
let counter = 0;

//movements
let lastKeyPressed = "";

//create the map
let map = new Map();

//create the character
let character = new Character();

//create the enemy
let enemy = new Enemy();

//collision blocks
let collisionBlocks = [];
for(let index = 0; index < collisions.length; index+=30){
    collisionBlocks.push(collisions.slice(index, 30 + index));
}

let collision = [];
for(let outer = 0; outer < collisionBlocks.length; outer++){
    for(let inner = 0; inner < collisionBlocks[outer].length; inner++){
        if(collisionBlocks[outer][inner] === 77){
            collision.push(new CollisionBlock(inner * 24 + map.x, outer * 24 + map.y));
        }
    }
}


function collisionCheck(rect1, rect2){
    if(rect1.width + rect1.x >= rect2.x && rect1.x <= rect2.x + rect2.width && rect1.height + rect1.y >= rect2.y && rect1.y <= rect2.y + rect2.height){
        return true;
    }
    return false;
}


//for easy control
let movables = [map, ...collision, enemy];

function animate(time){
    brush.clearRect(0, 0, canvas.width, canvas.height);
 
    let deltaTime = time - lastTime;
    lastTime = time;
    counter+=deltaTime;

    //draw the map
    brush.drawImage(map.img, map.x, map.y, map.width, map.height);

    //draw the collision blocks
    collision.forEach(block => block.draw());

    //draw the enemy
    if(enemy.hp > 0){
        enemy.draw();
        enemy.move(deltaTime);
    }
    else{
        enemy.die();
    }
     //draw the character
    character.draw();
    character.update(deltaTime);

    //attacks
    if(character.isAttacking){
        if(character.attack == null) character.slash();    
        if(character.attack.frame === 0){
            character.attack.sfx.play();
        }
        character.attack.draw();
        character.attack.update(deltaTime);
    }

    

    if(counter >= interval){
        //do somethin
    }
 
    if(character.isBouncing){
        console.log("BOUNCING....")
        if(character.direction === "left"){
            movables.forEach(movable => movable.x -= character.SPD);
            enemy.minX -= character.SPD;
            enemy.maxX -= character.SPD;
        }
        else if(character.direction === "right"){
            movables.forEach(movable => movable.x += character.SPD);
            enemy.minX += character.SPD;
            enemy.maxX += character.SPD;
        }
        else if(character.direction === "back"){
            movables.forEach(movable => movable.y -= character.SPD);
            enemy.minY -= character.SPD;
            enemy.maxY -= character.SPD;
        }

        character.bounceCount--;
        if(character.bounceCount == 0){
            character.isBouncing = false;
        }
    }

    //check if player is colliding with enemy
    switch(character.direction){
        case "front":
            if(collisionCheck(character, {
                x: enemy.x,
                y: enemy.y - character.SPD,
                width: enemy.width * 0.5,
                height: enemy.height * 0.5
            })){
                character.bounceCount = 10;
                character.isBouncing = true;
            }
        break;

        case "back":
            if(collisionCheck(character, {
                x: enemy.x,
                y: enemy.y + character.SPD,
                width: enemy.width * 0.5,
                height: enemy.height * 0.5
            })){
                character.bounceCount = 10;
                character.isBouncing = true;
            }
        break;

        case "left":
            if(collisionCheck(character, {
                x: enemy.x - character.SPD,
                y: enemy.y,
                width: enemy.width * 0.5,
                height: enemy.height
            })){
                character.bounceCount = 10;
                character.isBouncing = true;
            }
        break;

        case "right":
            if(collisionCheck(character, {
                x: enemy.x + character.SPD,
                y: enemy.y,
                width: enemy.width * 0.5,
                height: enemy.height
            })){
                character.bounceCount = 10;
                character.isBouncing = true;
            }
        break;

    }

    
    

    let movementEnabled = true;
    if(character.isMoving){

        switch(lastKeyPressed){

            case "a":
            collision.forEach(block => {
                if(collisionCheck(character, {
                    x: block.x + character.SPD,
                    y: block.y,
                    width: block.width,
                    height: block.height
                })){
                    movementEnabled = false
                }
            })

            if(movementEnabled){
                movables.forEach(movable => movable.x += character.SPD);
                enemy.minX += character.SPD;
                enemy.maxX += character.SPD;
            }
            break;

            case "d":
                collision.forEach(block => {
                if(collisionCheck(character, {
                    x: block.x - character.SPD,
                    y: block.y,
                    width: block.width,
                    height: block.height
                })){
                    movementEnabled = false
                }
            })

            if(movementEnabled){
                movables.forEach(movable => movable.x -= character.SPD);
                enemy.minX -= character.SPD;
                enemy.maxX -= character.SPD;
            }
            break;

            case "w":
                collision.forEach(block => {
                if(collisionCheck(character, {
                    x: block.x,
                    y: block.y + character.SPD,
                    width: block.width,
                    height: block.height
                })){
                    movementEnabled = false
                }
            })

            if(movementEnabled){
                movables.forEach(movable => movable.y += character.SPD);
                enemy.minY += character.SPD;
                enemy.maxY += character.SPD;
            }
            break;

            case "s":
                collision.forEach(block => {
                if(collisionCheck(character, {
                    x: block.x,
                    y: block.y - character.SPD,
                    width: block.width,
                    height: block.height
                })){
                    movementEnabled = false
                }
            })

            if(movementEnabled){
                movables.forEach(movable => movable.y -= character.SPD);
                enemy.minY -= character.SPD;
                enemy.maxY -= character.SPD;
            }
            break;

        }


    }
    

    requestAnimationFrame(animate);
}


document.addEventListener("keydown", event => {
    if(!character.isBouncing){
        switch(event.key){
            case "a": 
                lastKeyPressed = "a";
                character.direction = "left";
                character.isMoving = true;
            break;

            case "d": 
                lastKeyPressed = "d";
                character.direction = "right";
                character.isMoving = true;
            break;

            case "w": 
                lastKeyPressed = "w";
                character.direction = "back";
                character.isMoving = true;
            break;

            case "s": 
                lastKeyPressed = "s";
                character.direction = "front";
                character.isMoving = true;
            break;
        }
    }

    if(event.key.toLowerCase() === "j"){
        character.isAttacking = true;
    }

});

document.addEventListener("keyup", _ => {

    character.isMoving = false;
    lastKeyPressed = "";
    character.frameX = 0;

});

//mobile controls
const btnUp = document.getElementById("btnUp");
const btnDown = document.getElementById("btnDown");
const btnLeft = document.getElementById("btnLeft");
const btnRight = document.getElementById("btnRight");
const btnAttack = document.getElementById("btnAttack");

btnUp.addEventListener("touchstart", () => {
    lastKeyPressed = "w";
    character.direction = "back";
    character.isMoving = true;
})
btnUp.addEventListener("touchend", () => {
    character.isMoving = false;
    lastKeyPressed = "";
    character.frameX = 0;
})


btnDown.addEventListener("touchstart", () => {
    lastKeyPressed = "s";
    character.direction = "front";
    character.isMoving = true;
})
btnDown.addEventListener("touchend", () => {
    character.isMoving = false;
    lastKeyPressed = "";
    character.frameX = 0;
})


btnLeft.addEventListener("touchstart", () => {
    lastKeyPressed = "a";
    character.direction = "left";
    character.isMoving = true;
})
btnLeft.addEventListener("touchend", () => {
    character.isMoving = false;
    lastKeyPressed = "";
    character.frameX = 0;
})


btnRight.addEventListener("touchstart", () => {
    lastKeyPressed = "d";
    character.direction = "right";
    character.isMoving = true;
})
btnRight.addEventListener("touchend", () => {
    character.isMoving = false;
    lastKeyPressed = "";
    character.frameX = 0;
})

btnAttack.addEventListener("click", () => {
    character.isAttacking = true;
})

animate(0);