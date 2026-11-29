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


// ساعة الرياض باستخدام وقت الجهاز

const clockCity = document.getElementById("clockCity");
const clockTime = document.getElementById("clockTime");
const clockDate = document.getElementById("clockDate");
const clockStatus = document.getElementById("clockStatus");

function updateRiyadhClock() {
    const currentTime = new Date();

    clockTime.textContent = currentTime.toLocaleTimeString("en-US", {
        timeZone: "Asia/Riyadh",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

    clockDate.textContent = currentTime.toLocaleDateString("en-US", {
        timeZone: "Asia/Riyadh",
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });

    clockCity.textContent = "Riyadh, Saudi Arabia";
    clockStatus.textContent = "Using your device clock for Riyadh time.";
}

// يحدث الساعة فورًا ثم كل ثانية
updateRiyadhClock();
setInterval(updateRiyadhClock, 1000);


// تكبير صورة الشهادة وإغلاقها
const certificatePreview = document.getElementById("certificatePreview");
const certificateDialog = document.getElementById("certificateDialog");
const certificateDialogClose = document.getElementById("certificateDialogClose");

certificatePreview.addEventListener("click", function () {
    certificateDialog.showModal();
});

certificateDialogClose.addEventListener("click", function () {
    certificateDialog.close();
});

certificateDialog.addEventListener("click", function (event) {
    if (event.target === certificateDialog) {
        certificateDialog.close();
    }
});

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