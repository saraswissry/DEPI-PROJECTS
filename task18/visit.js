window.onload = function() {
    const isFirstVisit = !localStorage.getItem('visited');
    if (isFirstVisit) {
        alert("Welcome! Here is how you can use the new features.");
        localStorage.setItem('visited', 'true');
    }
};
