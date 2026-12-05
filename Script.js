document.addEventListener('DOMContentLoaded', () => {
  
  alert("Welcome to Hifsa's Portfolio 👋");

  // ===== 2. Dark/Light Mode Toggle - Week 2 Requirement =====
  const themeBtn = document.getElementById('themeBtn');
  const themeIcon = themeBtn ? themeBtn.querySelector('i') : null;

  // Load saved theme from browser
  if(localStorage.getItem('theme') === 'dark'){
    document.body.classList.add('dark');
    if(themeIcon) themeIcon.classList.replace('fa-moon', 'fa-sun');
  }

  if(themeBtn){
    themeBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark');
      
      if(document.body.classList.contains('dark')){
        if(themeIcon) themeIcon.classList.replace('fa-moon', 'fa-sun'); // Sun icon
        localStorage.setItem('theme', 'dark');
      } else {
        if(themeIcon) themeIcon.classList.replace('fa-sun', 'fa-moon'); // Moon icon
        localStorage.setItem('theme', 'light');
      }
    });
  }

  // ===== 1. Responsive Navbar Toggle - Week 2 Requirement =====
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.getElementById('navLinks');
  if(menuBtn){
    menuBtn.addEventListener('click', () => navLinks.classList.toggle('show'));
  }

  // Close menu when link clicked
  document.querySelectorAll('#navLinks a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('show'));
  });

  // ===== Hire Me Button -> Scroll to Contact =====
  const hireBtn = document.getElementById('hireBtn');
  if(hireBtn){
    hireBtn.addEventListener('click', function() {
      document.getElementById('contact').scrollIntoView({behavior: 'smooth'});
    });
  }

  // ===== CV Download Button - Fixed =====
  const cvBtn = document.getElementById('cvBtn');
  if(cvBtn){
    cvBtn.addEventListener('click', function(e) {
      // Because we made it <a href download> in HTML, no JS needed.
      // But if you keep it <button>, use this:
      // const link = document.createElement('a');
      // link.href = 'CV.pdf'; 
      // link.download = 'Hifsa-CV.pdf';
      // link.click();
      alert('CV is ready to download ✅');
    });
  }

  // ===== 4. Form Validation - Week 2 Requirement =====
  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault(); // Stop page reload
      let valid = true;

      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const msg = document.getElementById('msg');
      
      // Hide all errors first
      document.querySelectorAll('.error').forEach(el => el.style.display = 'none');

      // 1. Name check
      if(name.value.trim() === ''){ 
        document.getElementById('nameError').style.display = 'block'; 
        valid = false; 
      }

      // 2. Email check with regex
      if(!/^\S+@\S+\.\S+$/.test(email.value)){ 
        document.getElementById('emailError').style.display = 'block'; 
        valid = false; 
      }

      // 3. Message check
      if(msg.value.trim() === ''){ 
        document.getElementById('msgError').style.display = 'block'; 
        valid = false; 
      }

      if(valid){ 
        alert('Thank you Hifsa! Message Sent Successfully ✅ Email پر contact کریں۔'); 
        contactForm.reset(); 
      }
    });
  }

  // ===== Extra Functions - Tumhare purane wale =====
  window.showMessage = function() {
    alert("call the firebrigade, its fire here 🔥");
  }

  window.changeBackground = function() {
    let color = "red";
    document.body.style.backgroundColor = color;
    sessionStorage.setItem("bg", color);
  }

  // Load saved background
  const savedBg = sessionStorage.getItem("bg");
  if(savedBg){
    document.body.style.backgroundColor = savedBg;
  }

});
