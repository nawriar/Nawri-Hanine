// منع تحديد النص أثناء الضغط السريع أو السحب
document.addEventListener("selectstart", (e) => e.preventDefault());

// 0. تبديل الوضع الليلي (Dark Mode) في الأعلى على اليسار
const themeBtn = document.getElementById("theme-btn");
const themeIcon = document.getElementById("theme-icon");
const themeText = document.getElementById("theme-text");

function applyTheme(isDark) {
    document.body.classList.toggle("dark-mode", isDark);
    themeIcon.innerText = isDark ? "☀" : "☾";
    themeText.innerText = isDark ? "Light Mode" : "Dark Mode";
    try {
        localStorage.setItem("nh_dark_mode", isDark ? "1" : "0");
    } catch (e) {}
}

let savedDark = false;
try {
    savedDark = localStorage.getItem("nh_dark_mode") === "1";
} catch (e) {}
applyTheme(savedDark);

themeBtn.addEventListener("click", () => {
    const isNowDark = !document.body.classList.contains("dark-mode");
    applyTheme(isNowDark);
});

// 1. ضبط العداد الزمني منذ 5 ديسمبر 2025 الساعة 1:34 PM
const startDate = new Date("2025-12-05T13:34:00").getTime();

function updateCounter() {
    const now = new Date().getTime();
    const difference = now - startDate;

    if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        document.getElementById("days").innerText = String(days).padStart(2, '0');
        document.getElementById("hours").innerText = String(hours).padStart(2, '0');
        document.getElementById("minutes").innerText = String(minutes).padStart(2, '0');
        document.getElementById("seconds").innerText = String(seconds).padStart(2, '0');
    }
}

setInterval(updateCounter, 1000);
updateCounter();

// 2. التحكم بالموسيقى الهادئة
const musicBtn = document.getElementById("music-btn");
const bgMusic = document.getElementById("bg-music");
const musicText = document.getElementById("music-text");
let isPlaying = false;

bgMusic.volume = 0.4;

musicBtn.addEventListener("click", () => {
    if (isPlaying) {
        bgMusic.pause();
        musicText.innerText = "Play Music";
        musicBtn.classList.remove("playing");
    } else {
        bgMusic.play().catch(() => {
            alert("يرجى التأكد من وجود ملف music.mp3 في مجلد المشروع.");
        });
        musicText.innerText = "Pause Music";
        musicBtn.classList.add("playing");
    }
    isPlaying = !isPlaying;
});

// 3. تفاعل بسيط عند الضغط على مستطيل الصور السرية
const secretBox = document.getElementById("secret-box");
secretBox.addEventListener("click", () => {
    const badge = secretBox.querySelector(".badge");
    const originalText = badge.innerText;
    badge.innerText = "Protected • Private Memory";
    setTimeout(() => {
        badge.innerText = originalText;
    }, 2000);
});

// 4. طبقة حماية إضافية للموقع (منع كليك يمين واختصارات الفحص)
document.addEventListener("contextmenu", (e) => e.preventDefault());

document.addEventListener("keydown", (e) => {
    if (
        e.key === "F12" ||
        (e.ctrlKey && e.shiftKey && (e.key === "I" || e.key === "J" || e.key === "C")) ||
        (e.ctrlKey && e.key === "U")
    ) {
        e.preventDefault();
    }
});