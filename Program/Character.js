

class Character{


    constructor(){
        this.width = 32;
        this.height = 32;
        this.x = (canvas.width * 0.5) - this.width * 0.5;
        this.y = (canvas.height * 0.5) - this.height * 0.5;
        this.img = new Image();
        this.img.setAttribute("src", "../Assets/ChickenEggPlantSpriteSheet.png");
        this.frameX = 0;
        this.frameY = 0;
        this.interval = 100;
        this.counter = 0;
        //movement
        this.direction = "front";
        this.isMoving = false;
        this.SPD = 2;
        this.bounceCount = 0;
        this.isBouncing = false;
        //attacks
        this.isAttacking = false;
        this.attack = null;
    }

    update(deltaTime){
        if(this.isBouncing){
            this.frameX = 0;
            this.isMoving = false;
        }
        if(this.isMoving && !this.isBouncing){
            this.counter += deltaTime;
            if(this.counter > this.interval){
                this.frameX++;
                if(this.frameX > 3){
                    this.frameX = 0;
                }
                switch(lastKeyPressed){
                    case "a":
                        this.frameY = 4;
                    break;

                    case "d":
                        this.frameY = 6;
                    break;

                    case "w":
                        this.frameY = 2;
                    break;

                    case "s":
                        this.frameY = 0;
                    break;
                }


                this.counter = 0;
            }
        }
    }

    draw(){
        brush.drawImage(character.img, character.frameX * character.width, character.frameY * character.height, character.width, character.height, character.x, character.y, 32, 32);
    }

    slash(){
        this.isMoving = false;
        switch(this.direction){

            case "back":
                this.attack = new Slash(this.x, this.y - 20);
                //check if attack hits enemy
                if(collisionCheck(this.attack, {
                    x: enemy.x,
                    y: enemy.y + 2,
                    width: enemy.width,
                    height: enemy.height
                })){
                    enemy.takeDamage = true;
                    enemy.damage();
                }
            break;

            case "front":
                this.attack = new Slash(this.x, this.y + 35);
                //check if attack hits enemy
                if(collisionCheck(this.attack, {
                    x: enemy.x,
                    y: enemy.y - 2,
                    width: enemy.width,
                    height: enemy.height
                })){
                    enemy.takeDamage = true;
                    enemy.damage();
                }
            break;

            case "left":
                this.attack = new Slash(this.x - this.width, this.y + 5);
                //check if attack hits enemy
                if(collisionCheck(this.attack, {
                    x: enemy.x - 2,
                    y: enemy.y,
                    width: enemy.width,
                    height: enemy.height
                })){
                    enemy.takeDamage = true;
                    enemy.damage();
                }
            break;

            case "right":
                this.attack = new Slash(this.x + this.width, this.y + 5);
                //check if attack hits enemy
                 if(collisionCheck(this.attack, {
                    x: enemy.x + 2,
                    y: enemy.y,
                    width: enemy.width,
                    height: enemy.height
                })){
                    enemy.takeDamage = true;
                    enemy.damage();
                }
            break;



        }
    }


}