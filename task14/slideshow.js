// الصور المتاحة في السلايد شو
const images = [
   "im/Carnation’s.jfif" ,
   "im/a802ff84-c255-4832-930d-363eb1e84a7f - Copy.jfif" ,
  "im/a802ff84-c255-4832-930d-363eb1e84a7f.jfif" ,
]

// العنصر الذي سيتم فيه عرض الصور
const slidingImage = document.getElementById("slidingImage");
let currentIndex = 0;
let slideInterval;  // هذا المتغير المحلي سيتحكم في التايمر

// تحديث الصورة المعروضة
function updateImage() {
    slidingImage.src = images[currentIndex];
}

// الانتقال إلى الصورة التالية
function nextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    updateImage();
}

// الانتقال إلى الصورة السابقة
function prevImage() {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateImage();
}

// بدء عرض الشرائح
function startSlideshow() {
    slideInterval = setInterval(nextImage, 1000);  // تغيير الصورة كل ثانية
}

// إيقاف عرض الشرائح
function stopSlideshow() {
    clearInterval(slideInterval);  // إيقاف تغيير الصور
}

// التعامل مع أزرار التحكم
document.getElementById("nextButton").addEventListener("click", nextImage);
document.getElementById("prevButton").addEventListener("click", prevImage);
document.getElementById("startButton").addEventListener("click", startSlideshow);
document.getElementById("stopButton").addEventListener("click", stopSlideshow);

// البدء بصورة أولية
updateImage();
