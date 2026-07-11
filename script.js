// JS Feature 1: Dynamic Date
document.getElementById('year').textContent = new Date().getFullYear();

// JS Feature 2: Form Validation
const form = document.getElementById('contactForm');
if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const messageEl = document.getElementById('formMessage');
        
        if (name === "" || email === "") {
            messageEl.textContent = "Please fill in all fields.";
            messageEl.style.color = "red";
        } else {
            messageEl.textContent = "Message sent successfully!";
            messageEl.style.color = "green";
            form.reset();
        }
    });
}
// Interactive Image Slideshow
let slideIndex = 1;

// Only initialize the slideshow if the container exists on the current page
if (document.querySelector('.slideshow-container')) {
    showSlides(slideIndex);
}

// Function triggered by the HTML buttons
function changeSlide(n) {
    showSlides(slideIndex += n);
}

// Core logic to display the correct slide
function showSlides(n) {
    let slides = document.getElementsByClassName("slide");
    
    // Loop back to the first image if we pass the last one
    if (n > slides.length) { slideIndex = 1 }
    
    // Loop to the last image if we go backwards past the first one
    if (n < 1) { slideIndex = slides.length }
    
    // Hide all images
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    
    // Display the currently active image
    slides[slideIndex - 1].style.display = "block";
}