

class Slash{

    constructor(x, y){
        this.x = x;
        this.y = y;
        this.width = 16;
        this.height = 16;
        this.frame = 0;
        this.img = new Image();
        this.img.setAttribute("src", "../Assets/slash.png");
        this.sfx = new Audio();
        this.sfx.setAttribute("src", "../Assets/slash.mp3");
        this.interval = 100;
        this.counter = 0;
    }

    update(deltaTime){
        this.counter += deltaTime;
        if(this.counter > this.interval){
            this.frame++;
            if(this.frame > 3){
                character.isAttacking = false;
                character.attack = null;
            }
            this.counter = 0;
        }

    }

    draw(){
        brush.drawImage(this.img, this.frame * this.width, 0, this.width, this.height, this.x, this.y, 32, 32);
    }



}