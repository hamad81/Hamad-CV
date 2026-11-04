// قائمة الجوال
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.onclick = function () {
    navbar.classList.toggle("show");
};

// يقفل القائمة بعد الضغط
document.querySelectorAll("#navbar a").forEach(function (link) {
    link.onclick = function () {
        navbar.classList.remove("show");
    };
});

// فورم التواصل
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.onsubmit = function (e) {
    e.preventDefault();

    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }

    formMessage.textContent =
        "Your message has been sent successfully.";

    contactForm.reset();
};

// زر يطلعك فوق
const topBtn = document.getElementById("topBtn");

window.onscroll = function () {
    topBtn.classList.toggle("show", window.scrollY > 300);
};

topBtn.onclick = function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
};


// ساعة الرياض باستخدام Fetch API

const clockCity = document.getElementById("clockCity");
const clockTime = document.getElementById("clockTime");
const clockDate = document.getElementById("clockDate");
const clockStatus = document.getElementById("clockStatus");

let riyadhTime = null;
let receivedAt = null;

function updateRiyadhClock() {
    if (!riyadhTime) return;

    // يحسب الوقت الحين
    const elapsed = Date.now() - receivedAt;
    const currentTime = new Date(riyadhTime.getTime() + elapsed);

    clockTime.textContent = currentTime.toLocaleTimeString("en-US", {
        timeZone: "UTC",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

    clockDate.textContent = currentTime.toLocaleDateString("en-US", {
        timeZone: "UTC",
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}

async function getRiyadhTime() {
    try {
        clockStatus.textContent = "Loading time...";

        const response = await fetch(
            "https://timeapi.io/api/Time/current/zone?timeZone=Asia/Riyadh"
        );

        if (!response.ok) {
            throw new Error("HTTP Error: " + response.status);
        }

        const data = await response.json();

        // يتأكد من البيانات
        if (!data.dateTime || !data.timeZone) {
            throw new Error("Invalid API response");
        }

        // يجيب الوقت من الموقع
        riyadhTime = new Date(Date.UTC(
            data.year,
            data.month - 1,
            data.day,
            data.hour,
            data.minute,
            data.seconds
        ));

        receivedAt = Date.now();

        clockCity.textContent = "Riyadh, Saudi Arabia";
        updateRiyadhClock();

        clockStatus.textContent = "Time loaded successfully using Fetch API.";

    } catch (error) {
        console.error("Riyadh Clock Error:", error);

        clockCity.textContent = "Riyadh, Saudi Arabia";
        clockTime.textContent = "--:--:--";
        clockDate.textContent = "";

        clockStatus.textContent = "Could not load time. Check your internet connection.";
    }
}

// يحدث الساعة كل ثانية
setInterval(updateRiyadhClock, 1000);

// يحدث الوقت كل 10 دقايق
setInterval(getRiyadhTime, 600000);

getRiyadhTime();


// يشغل الفيديو والصوت سوا
const myVideo = document.getElementById("myVideo");
const myAudio = document.getElementById("myAudio");
const mediaPlayBtn = document.getElementById("mediaPlayBtn");
const mediaStatus = document.getElementById("mediaStatus");

let mediaDuration = 0;
let mediaFinished = false;

// يحدد أقصر مدة
function setMediaDuration() {
    if (
        myVideo.readyState >= 1 &&
        myAudio.readyState >= 1
    ) {
        mediaDuration = Math.min(
            myVideo.duration,
            myAudio.duration
        );
    }
}

myVideo.addEventListener("loadedmetadata", setMediaDuration);
myAudio.addEventListener("loadedmetadata", setMediaDuration);

// يشغل أو يوقف الاثنين
mediaPlayBtn.onclick = async function () {

    if (!myVideo.paused || !myAudio.paused) {
        myVideo.pause();
        myAudio.pause();

        mediaPlayBtn.textContent = "Resume Video and Audio";
        mediaStatus.textContent = "Playback paused.";

        return;
    }

    setMediaDuration();

    if (!Number.isFinite(mediaDuration) || mediaDuration <= 0) {
        mediaStatus.textContent =
            "Please wait until the video and audio are loaded.";
        return;
    }

    if (mediaFinished) {
        myVideo.currentTime = 0;
        myAudio.currentTime = 0;
        mediaFinished = false;
    }

    try {
        await Promise.all([
            myVideo.play(),
            myAudio.play()
        ]);

        mediaPlayBtn.textContent = "Pause Video and Audio";
        mediaStatus.textContent = "Video and audio are playing together.";

    } catch (error) {
        myVideo.pause();
        myAudio.pause();

        mediaStatus.textContent =
            "Unable to play media. Please try again.";
    }
};

// يوقف الاثنين سوا
myVideo.addEventListener("timeupdate", function () {

    if (
        mediaDuration > 0 &&
        myVideo.currentTime >= mediaDuration
    ) {
        stopMedia();
    }
});

myAudio.addEventListener("ended", stopMedia);

myVideo.addEventListener("ended", stopMedia);

function stopMedia() {
    myVideo.pause();
    myAudio.pause();

    mediaFinished = true;

    mediaPlayBtn.textContent = "Play Video and Audio";
    mediaStatus.textContent = "Video and audio finished together.";
}


// صور مشاريعي
const images = [
    {
        src: "images/Reading Shelves.png",
        title: "Bookstore Website"
    },
    {
        src: "images/Palestin.png",
        title: "Palestine Project"
    },
    {
        src: "images/Number guessing.png",
        title: "Number Guessing Game"
    }
];

let current = 0;

const carouselImage = document.getElementById("carouselImage");
const projectTitle = document.getElementById("projectTitle");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

function showImage() {
    carouselImage.src = images[current].src;
    projectTitle.textContent = images[current].title;
}

nextBtn.onclick = function () {
    current = (current + 1) % images.length;
    showImage();
};

prevBtn.onclick = function () {
    current = (current - 1 + images.length) % images.length;
    showImage();
};