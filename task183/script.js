let map;
let userMarker;
const countryCoordinates = {
    "Egypt": { lat: 26.8206, lng: 30.8025 },
    "Saudi Arabia": { lat: 23.8859, lng: 45.0792 },
    "United Arab Emirates": { lat: 23.4241, lng: 53.8478 },
    // أضف المزيد من الإحداثيات حسب الحاجة
};

function initMap() {
    // استخدام واجهة برمجة التطبيقات لجغرافيا للحصول على الموقع الحالي
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const userLocation = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                };
                map = new google.maps.Map(document.getElementById("map"), {
                    center: userLocation,
                    zoom: 10
                });
                userMarker = new google.maps.Marker({
                    position: userLocation,
                    map: map,
                    title: "موقعك الحالي"
                });
            },
            () => {
                handleLocationError(true, map.getCenter());
            }
        );
    } else {
        // إذا لم يكن متاحًا
        handleLocationError(false, map.getCenter());
    }
}

function handleLocationError(browserHasGeolocation, pos) {
    new google.maps.InfoWindow({
        content: browserHasGeolocation
            ? "خطأ: فشل الحصول على الموقع."
            : "خطأ: متصفحك لا يدعم Geolocation."
    }).open(map);
}

// تحديث الخريطة عند اختيار بلد
document.getElementById('country-select').addEventListener('change', (event) => {
    const country = event.target.value;
    if (countryCoordinates[country]) {
        const { lat, lng } = countryCoordinates[country];
        map.setCenter({ lat, lng });
        map.setZoom(6); // ضبط مستوى التكبير حسب الحاجة
    }
});

// إضافة وظيفة البحث
document.getElementById('search-box').addEventListener('input', (event) => {
    const searchQuery = event.target.value;
    const geocoder = new google.maps.Geocoder();
    if (searchQuery) {
        geocoder.geocode({ address: searchQuery }, (results, status) => {
            if (status === "OK") {
                map.setCenter(results[0].geometry.location);
                if (userMarker) {
                    userMarker.setMap(null); // إزالة العلامة الحالية
                }
                new google.maps.Marker({
                    position: results[0].geometry.location,
                    map: map,
                    title: searchQuery
                });
            } else {
                console.error('فشل البحث: ' + status);
            }
        });
    }
});

// تحميل الخريطة عند تحميل الصفحة
window.onload = initMap;
