function startTimer(duration, display) {
    let timer = duration, minutes, seconds;
    
    // إذا كان هناك وقت محفوظ في sessionStorage، استرجعه
    let savedTime = sessionStorage.getItem('remainingTime');
    if (savedTime) {
        timer = parseInt(savedTime);
    }

    let countdown = setInterval(function () {
        minutes = parseInt(timer / 60, 10);
        seconds = parseInt(timer % 60, 10);

        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;

        display.textContent = minutes + ":" + seconds;

        // حفظ الوقت المتبقي في sessionStorage
        sessionStorage.setItem('remainingTime', timer);

        if (--timer < 0) {
            clearInterval(countdown);
            sessionStorage.removeItem('remainingTime'); // مسح الوقت عند انتهاء الامتحان
            alert("انتهى الوقت! سيتم إنهاء الامتحان الآن.");
            finishExam(); // إنهاء الامتحان عند انتهاء الوقت
        }
    }, 1000);
}

window.onload = function () {
    let fiveMinutes = 60 * 5, 
        display = document.querySelector('#time');
    
    startTimer(fiveMinutes, display);
    
    loadAnswers();
};


function saveAnswer(question, answer) {
    sessionStorage.setItem(question, answer);
}

function loadAnswers() {
    let answers = {
        q1: document.querySelector('input[name="q1"]:checked'),
        q2: document.querySelector('input[name="q2"]:checked'),
        q3: document.querySelector('input[name="q3"]:checked'),
    };

    for (let question in answers) {
        let savedAnswer = sessionStorage.getItem(question);
        if (savedAnswer) {
            let answerElement = document.querySelector(`input[name="${question}"][value="${savedAnswer}"]`);
            if (answerElement) {
                answerElement.checked = true;
            }
        }
    }
}

function finishExam() {
    let score = 0;
    let correctAnswers = {
        q1: "Tiger",
        q2: "Blue Whale",
        q3: "Lion",
    };

    for (let question in correctAnswers) {
        if (sessionStorage.getItem(question) === correctAnswers[question]) {
            score++;
        }
    }

    sessionStorage.setItem('score', score); // حفظ النتيجة في sessionStorage

    sessionStorage.removeItem('remainingTime'); // إزالة الوقت المتبقي عند إنهاء الامتحان
    window.location.href = 'result.html';
}

// مراقبة مغادرة التبويب
let leaveCount = sessionStorage.getItem('leaveCount') || 0;
window.onblur = function() {
    leaveCount++;
    sessionStorage.setItem('leaveCount', leaveCount);
    document.getElementById('warning').style.display = 'block';
    if (leaveCount >= 3) {
        document.getElementById('lockMessage').style.display = 'block';
        document.getElementById('exam-container').style.display = 'none';
    }
};

