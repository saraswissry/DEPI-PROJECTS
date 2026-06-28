const tooltip = document.getElementById('tooltip');
const face = document.getElementById('face');

// تلميح يظهر عند التمرير فوق الأعضاء
function showTooltip(event, name) {
    tooltip.innerHTML = name;
    tooltip.style.display = 'block';
    tooltip.style.left = `${event.pageX + 5}px`;
    tooltip.style.top = `${event.pageY + 5}px`;
}

function hideTooltip() {
    tooltip.style.display = 'none';
}

// إضافة أحداث الماوس على الأعضاء
document.querySelectorAll('.eye').forEach(eye => {
    eye.addEventListener('mouseover', (event) => showTooltip(event, 'عين'));
    eye.addEventListener('mouseout', hideTooltip);
});

document.querySelector('.nose').addEventListener('mouseover', (event) => showTooltip(event, 'أنف'));
document.querySelector('.nose').addEventListener('mouseout', hideTooltip);

document.querySelector('.mouth').addEventListener('mouseover', (event) => showTooltip(event, 'فم'));
document.querySelector('.mouth').addEventListener('mouseout', hideTooltip);
