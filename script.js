/*===== MENU SHOW =====*/ 
const showMenu = (toggleId, navId) =>{
    const toggle = document.getElementById(toggleId),
    nav = document.getElementById(navId)

    if(toggle && nav){
        toggle.addEventListener('click', ()=>{
            nav.classList.toggle('show')
        })
    }
}
showMenu('nav-toggle','nav-menu')

/*==================== REMOVE MENU MOBILE ====================*/
const navLink = document.querySelectorAll('.nav__link')

function linkAction(){
    const navMenu = document.getElementById('nav-menu')
    // When we click on each nav__link, we remove the show-menu class
    navMenu.classList.remove('show')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
const sections = document.querySelectorAll('section[id]')

function scrollActive(){
    const scrollY = window.pageYOffset

    sections.forEach(current =>{
        const sectionHeight = current.offsetHeight
        const sectionTop = current.offsetTop - 50;
        sectionId = current.getAttribute('id')

        if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight){
            document.querySelector('.nav__menu a[href*=' + sectionId + ']').classList.add('active')
        }else{
            document.querySelector('.nav__menu a[href*=' + sectionId + ']').classList.remove('active')
        }
    })
}
window.addEventListener('scroll', scrollActive)

/*===== SCROLL REVEAL ANIMATION =====*/
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2000,
    delay: 200,
//     reset: true
});

sr.reveal('.home_data, .aboutimg, .skillssubtitle, .skills_text',{}); 
sr.reveal('.home_img, .aboutsubtitle, .abouttext, .skills_img',{delay: 400}); 
sr.reveal('.home__social-icon',{ interval: 200}); 
sr.reveal('.skills_data, .workimg, .contact_input',{interval: 200}); 

/*===== SCROLL BACK TO TOP =====*/
// Get the button:
let mybutton = document.getElementById("myBtn");

// When the user scrolls down 20px from the top of the document, show the button
window.onscroll = function() {scrollFunction()};

function scrollFunction() {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    mybutton.style.display = "block";
  } else {
    mybutton.style.display = "none";
  }
}

// When the user clicks on the button, scroll to the top of the document
function topFunction() {
  document.body.scrollTop = 0; // For Safari
  document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
}

/*===== MODAL GALLERY =====*/
function openModal(imgElement) {
    // Menampilkan modal
    document.getElementById("imageModal").style.display = "block";
    // Mengatur sumber gambar di modal sesuai gambar yang diklik
    document.getElementById("modalImg").src = imgElement.querySelector("img").src;
}

function closeModal() {
    // Menyembunyikan modal
    document.getElementById("imageModal").style.display = "none";
}

/*===== CONTACT FORM ALERT =====*/
function showAlert() {
    alert("Pesan Anda Berhasil Dikirim");
    return true; // Mengizinkan form untuk tetap terkirim ke Formspree
}

// Tambahkan event listener pada form kontak
const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.onsubmit = showAlert;
}