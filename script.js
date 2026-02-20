let slideIndex = 1; 
let slideTimer; 

window.onload = function() {
    showSlides(slideIndex);
    autoSlides();
};

function plusSlides(n) {
    clearTimeout(slideTimer); 
    showSlides(slideIndex += n);
    autoSlides(); 
}

function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("slide");
    
    if (slides.length === 0) return;

    if (n > slides.length) {slideIndex = 1}    
    if (n < 1) {slideIndex = slides.length}
    
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";  
    }
    
    slides[slideIndex-1].style.display = "block";  
}

function autoSlides() {
    slideTimer = setTimeout(function() {
        plusSlides(1);
    }, 3000); 
}

let mybutton = document.getElementById("backToTop");

window.onscroll = function() {
    scrollFunction();
};

function scrollFunction() {
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        mybutton.style.display = "block";
    } else {
        mybutton.style.display = "none";
    }
}

mybutton.onclick = function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
};