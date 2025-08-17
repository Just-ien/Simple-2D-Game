

class Enemy{

    constructor(){
        this.hp = 100;
        this.width = 32;
        this.height = 32;
        this.x = Math.floor(Math.random() * 300 + 30);
        this.y = Math.floor(Math.random() * 300 + 30);
        this.img = new Image();
        this.img.setAttribute("src", "../Assets/SlimeSpriteSheet.png");
        this.frameX = 0;
        this.frameY = 0;
        this.interval = 200;
        this.counter = 0;
        this.isHurt = false;
        //movements
        this.maxX = this.x + 30;
        this.minX = this.x - 30;
        this.maxY = this.y + 30;
        this.minY = this.y - 30;
        this.origXPosition = this.x;
        this.origYPosition = this.y;
        this.direction = "";
        this.SPD = 1;
        this.directionCount = 0;
        this.isMoving = false;
        this.takeDamage = false;
        this.count = 0;
    }

    move(deltaTime){
        this.directionCount+=deltaTime;
        this.counter+=deltaTime;
        if(this.counter > this.interval){

            this.frameX++;
            if(this.frameX > 3){
                this.frameX = 0;
            }
            if(this.takeDamage){
                if(this.count == 0){
                    this.frameX = 0;
                }
                this.frameY = 1;
                if(this.frameX >= 3){
                    this.frameY = 0;
                    this.takeDamage = false;
                    this.count = 0;
                }
                this.count++;
            }
            this.counter = 0;
        }


        if(this.randomNumber() % 2 == 0 && this.directionCount > 1000){
            this.directionCount = 0;
            //move
            switch(this.randomNumber()){
                case 1: 
                    this.direction = "right";
                    this.isMoving = true;
                break;
                case 2: 
                    this.direction = "left";
                    this.isMoving = true;
                break;
                case 3: 
                    this.direction = "up";
                    this.isMoving = true;
                break;
                case 4: 
                    this.direction = "down";
                    this.isMoving = true;
                break;
            }
        }

        if(this.direction === "right" && this.isMoving){
                if(this.x > this.minX){
                    this.x-=this.SPD
                    this.isMoving = true;
                }
                else{
                    this.direction = "left";
                    this.isMoving = false;
                }  
            }
            else if(this.direction === "left" && this.isMoving){
                if(this.x < this.maxX){
                    this.x+=this.SPD;
                    this.isMoving = true;
                }
                else{
                    this.direction = "right";
                    this.isMoving = false;
                }
            }
            else if(this.direction === "up" && this.isMoving){
                if(this.y > this.minY){
                    this.y-=this.SPD;
                    this.isMoving = true;
                }
                else{
                    this.direction = "down"
                    this.isMoving = false;
                }
            }
            else if(this.direction === "down" && this.isMoving){
                if(this.y < this.maxY){
                    this.y+=this.SPD;
                    this.isMoving = true;
                }
                else{
                    this.direction = "up"
                    this.isMoving = false;
                }
            }

    }

    randomNumber(){
        return Math.floor(Math.random() * 4 + 1);
    }

    draw(){
        brush.drawImage(this.img, this.frameX * this.width, this.frameY * this.height, this.width, this.height, this.x, this.y, 32, 32);
    }

    // takeDamage(){
    //     this.frameX = 0;
    //     this.hp -= 20;
    //     this.frameY = 1;
    //     if(this.frameX >= 3){
    //         this.frameY = 0;
    //         this.frameX = 0;
    //     }
        
    // }
    damage(){
        this.hp -= 20;
        console.log(this.hp);
    }

    die(){
        this.x = 0;
        this.y = 0;
        this.width = 0;
        this.height = 0;
    }

}