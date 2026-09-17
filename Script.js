// Burger Menu
menuBtn.onclick=()=>navbar.classList.toggle("show");

// Sanitize + Contact Form
function sanitize(text){
    return text.replace(/</g,"&lt;").replace(/>/g,"&gt;").trim();
}

contactForm.onsubmit=function(e){
    e.preventDefault();

    if(!contactForm.checkValidity()){
        contactForm.reportValidity();
        return;
    }

    name.value=sanitize(name.value);
    email.value=sanitize(email.value);
    phone.value=sanitize(phone.value);
    message.value=sanitize(message.value);

    formMessage.textContent="Your message has been sent successfully.";
    contactForm.reset();
};

// Go To Top
window.onscroll=()=>{
    topBtn.classList.toggle("show",scrollY>300);
};

topBtn.onclick=()=>{
    scrollTo({top:0,behavior:"smooth"});
};

// Carousel
const images=[
    "images/Rading Shelves.png",
    "images/Palestin.png",
    "images/Number guessing.png"
];

let current=0;

function showImage(){
    carouselImage.src=images[current];
}

nextBtn.onclick=()=>{
    current=(current+1)%images.length;
    showImage();
};

prevBtn.onclick=()=>{
    current=(current-1+images.length)%images.length;
    showImage();
};