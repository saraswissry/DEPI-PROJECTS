const canvas = document.getElementById("faceCanvas");
const ctx = canvas.getContext("2d");

let faceImage = new Image();
let isSmiling = false;
let faceWidth = 150;
let faceHeight = 150;


faceImage.src = 'R.png';  
faceImage.onload = function() {
    drawFace();
};
// تغيير الصورة إلى وجه مبتسم عند الضغط على الفأرة
canvas.addEventListener('mousedown', function() {
    faceImage.src = '';  
    faceWidth = 200;
    faceHeight = 200; 
    isSmiling = true;
    drawFace();
    canvas.style.transform = "scale(1.1)";  // تأثير التكبير عند الضغط
});

// العودة إلى الوجه الحزين عند إفلات الفأرة
canvas.addEventListener('mouseup', function() {
    faceImage.src = 'sad.png';  
    faceWidth = 150;  // العودة للحجم الأصلي
    faceHeight = 150;
    isSmiling = false;
    drawFace();
    canvas.style.transform = "scale(1)";  
});
