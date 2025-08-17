
class CollisionBlock{

    constructor(x, y){
        this.width = 24;
        this.height = 24;
        this.x = x;
        this.y = y;
    }

    draw(){
        brush.fillStyle = "rgba(0, 0, 0, 0)";
        brush.fillRect(this.x, this.y, this.width, this.height);
    }

}