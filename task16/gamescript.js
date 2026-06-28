const egg = document.getElementById('egg');
const basket = document.getElementById('basket');

function startFalling() {
    let eggPosition = 0; 
    egg.style.display = 'block'; // إظهار البيضة
    egg.style.top = eggPosition + 'px'; // تعيين موضع البيضة الابتدائي

    function fall() {
        eggPosition += 5; 
        egg.style.top = eggPosition + 'px';

        if (eggPosition + egg.offsetHeight < window.innerHeight) {
            requestAnimationFrame(fall); // استمر في التحريك حتى تصل البيضة إلى أسفل الشاشة
        } else {
            checkIfCaught(); // تحقق مما إذا تم التقاط البيضة
        }
    }

    requestAnimationFrame(fall);
}

function checkIfCaught() {
    const eggRect = egg.getBoundingClientRect();
    const basketRect = basket.getBoundingClientRect();

    if (
        eggRect.bottom >= basketRect.top && // البيضة تصل إلى أعلى السلة
        eggRect.left >= basketRect.left &&  // البيضة داخل حدود السلة من اليسار
        eggRect.right <= basketRect.right   // البيضة داخل حدود السلة من اليمين
    ) {
        egg.style.display = 'none'; // أخفاء البيضة إذا تم التقاطها
        alert('You caught the egg!'); 
    } else {
        egg.src = 'Uovo_sorridente.png'; 
        egg.style.top = eggPosition + 'px';
        egg.style.display = 'block';
        alert('You missed the egg!'); 
    }
}

window.addEventListener('keydown', function(event) {
    const basketRect = basket.getBoundingClientRect();

    if (event.key === 'ArrowLeft' && basketRect.left > 0) {
        basket.style.left = basket.offsetLeft - 20 + 'px';
    } else if (event.key === 'ArrowRight' && basketRect.right < window.innerWidth) {
        basket.style.left = basket.offsetLeft + 20 + 'px';
    }
});

startFalling();
