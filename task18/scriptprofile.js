// Wait for the DOM to be fully loaded
document.addEventListener("DOMContentLoaded", () => {
    // Elements for theme, font size, and language selection
    const themeSelect = document.getElementById("theme-select");
    const fontSizeSelect = document.getElementById("font-size-select");
    const languageSelect = document.getElementById("language-select");
    const resetButton = document.getElementById("reset-button");

    // Load saved settings from localStorage
    loadSettings();

    // Event listeners for changing settings
    themeSelect.addEventListener("change", () => {
        applyTheme(themeSelect.value);
        saveSettings();
    });

    fontSizeSelect.addEventListener("change", () => {
        applyFontSize(fontSizeSelect.value);
        saveSettings();
    });

    languageSelect.addEventListener("change", () => {
        applyLanguage(languageSelect.value);
        saveSettings();
    });

    // Event listener for resetting settings to default
    resetButton.addEventListener("click", () => {
        resetSettings();
    });

    // Functions to apply theme
    function applyTheme(theme) {
        if (theme === "dark") {
            document.body.classList.add("dark-mode");
        } else {
            document.body.classList.remove("dark-mode");
        }
    }

    // Functions to apply font size
    function applyFontSize(size) {
        document.body.style.fontSize = size === "small" ? "12px" : size === "medium" ? "16px" : "20px";
    }

    // Functions to apply language
    function applyLanguage(lang) {
        document.documentElement.lang = lang;
        if (lang === "ar") {
            document.body.style.direction = "rtl";  // تغيير الاتجاه إلى اليمين
            document.body.style.textAlign = "right";  // تنسيق النص ليكون من اليمين
            // هنا يمكنك أيضًا تحديث النصوص لتكون باللغة العربية
        } else {
            document.body.style.direction = "ltr";  // الاتجاه الافتراضي للغة الإنجليزية
            document.body.style.textAlign = "left";  // تنسيق النص ليكون من اليسار
            // العودة إلى النصوص الإنجليزية إذا لزم الأمر
        }
    }

    // Function to save settings to localStorage
    function saveSettings() {
        const settings = {
            theme: themeSelect.value,
            fontSize: fontSizeSelect.value,
            language: languageSelect.value
        };
        localStorage.setItem("profileSettings", JSON.stringify(settings));
    }

    // Function to load settings from localStorage
    function loadSettings() {
        const savedSettings = JSON.parse(localStorage.getItem("profileSettings"));
        if (savedSettings) {
            themeSelect.value = savedSettings.theme;
            fontSizeSelect.value = savedSettings.fontSize;
            languageSelect.value = savedSettings.language;
            applyTheme(savedSettings.theme);
            applyFontSize(savedSettings.fontSize);
            applyLanguage(savedSettings.language);
        }
    }

    // Function to reset settings to default
    function resetSettings() {
        themeSelect.value = "light";
        fontSizeSelect.value = "medium";
        languageSelect.value = "en";
        applyTheme("light");
        applyFontSize("medium");
        applyLanguage("en");
        saveSettings();
    }
});
