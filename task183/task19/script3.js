// تسجيل النقاط في تخزين الجلسة
if (!sessionStorage.getItem("score")) {
    sessionStorage.setItem("score", 0);
}

let score = parseInt(sessionStorage.getItem("score"));
document.getElementById('score').textContent = "النتيجة: " + score;

// إعداد السحب والإفلات
const items = document.querySelectorAll('.draggable');
const target = document.getElementById('target');

items.forEach(item => {
    item.addEventListener('dragstart', dragStart);
    item.addEventListener('dragend', dragEnd);
});

target.addEventListener('dragover', dragOver);
target.addEventListener('drop', drop);

function dragStart(e) {
    e.dataTransfer.setData("text", e.target.id);
    setTimeout(() => {
        e.target.style.visibility = 'hidden';
    }, 0);
}

function dragEnd(e) {
    setTimeout(() => {
        e.target.style.visibility = 'visible';
    }, 0);
}

function dragOver(e) {
    e.preventDefault();
}

function drop(e) {
    e.preventDefault();
    const id = e.dataTransfer.getData("text");
    const element = document.getElementById(id);

    if (id === "item1" || id === "item3") {
        target.style.backgroundColor = "#90ee90";  // اللون عند النجاح
        score++;
        sessionStorage.setItem("score", score);
        document.getElementById('score').textContent = "النتيجة: " + score;
    } else {
        element.style.visibility = 'visible'; // إعادة العنصر لموقعه الأصلي
        target.style.backgroundColor = "#ffcccb";  // اللون عند الخطأ
    }
}
