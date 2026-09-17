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
const images=["image1.jpg","image2.jpg","image3.jpg"];
let current=0;

nextBtn.onclick=()=>{
    current=(current+1)%images.length;
    carouselImage.src=images[current];
};

prevBtn.onclick=()=>{
    current=(current-1+images.length)%images.length;
    carouselImage.src=images[current];
};
