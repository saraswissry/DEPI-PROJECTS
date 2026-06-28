 
class Ball {
    constructor(top, left, radius, color) {
        this.top = top;         
        this.left = left;      
        this.radius = radius;   
        this.color = color;   
    }


    calculateArea() {
        return Math.PI * Math.pow(this.radius, 2);
    }

    toString() {
        return `Ball [Top: ${this.top}, Left: ${this.left}, Radius: ${this.radius}, Color: ${this.color}]`;
    }
}


const balls = [
    new Ball(100, 150, 20, 'أحمر'),
    new Ball(200, 200, 15, 'أزرق'),
    new Ball(300, 100, 25, 'أخضر'),
    new Ball(400, 100, 10, 'أصفر'),
    new Ball(800, 150, 30, 'بنفسجي')
];


balls.forEach(ball => {
    console.log(`اللون: ${ball.color}, المساحة: ${ball.calculateArea().toFixed(2)}`);
});


balls.sort((a, b) => {
    if (a.top !== b.top) {
        return a.top - b.top; // ترتيب بناءً على top
    } else {
        return a.left - b.left; // ترتيب بناءً على left إذا كانت قيم top متساوية
    }
});



console.log('بعد الترتيب:');
balls.forEach(ball => {
    console.log(ball.toString());
});
