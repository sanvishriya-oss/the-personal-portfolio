/* 
   SANVI SHRIYA - PORTFOLIO INTERACTION CODE
   Contains: Custom Cursor tracking, Intersection Observer reveals, Email Copy action.
*/

document.addEventListener('DOMContentLoaded', () => {
  // 1. --- Custom Cursor Implementation ---
  const cursor = document.getElementById('custom-cursor');
  const cursorRing = document.getElementById('custom-cursor-ring');

  let mouseX = 0;
  let mouseY = 0;
  let ringX = 0;
  let ringY = 0;

  // Damping factor for the ring trailing effect
  const delay = 0.15; 

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Instantly place the solid center dot
    cursor.style.left = `${mouseX}px`;
    cursor.style.top = `${mouseY}px`;
  });

  // Smooth lerp function for the outer ring trailing effect
  function animateRing() {
    ringX += (mouseX - ringX) * delay;
    ringY += (mouseY - ringY) * delay;

    cursorRing.style.left = `${ringX}px`;
    cursorRing.style.top = `${ringY}px`;

    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Highlight cursor when hovering over interactive targets
  const interactiveElements = document.querySelectorAll('.hover-target, a, button, .achievement-card');
  
  interactiveElements.forEach((el) => {
    el.addEventListener('mouseenter', () => {
      document.body.classList.add('hovered-interactive');
    });
    el.addEventListener('mouseleave', () => {
      document.body.classList.remove('hovered-interactive');
    });
  });

  // Hide cursor on mouse leave window
  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
    cursorRing.style.opacity = '0';
  });

  document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
    cursorRing.style.opacity = '1';
  });

  // 2. --- Intersection Observer for Scroll Reveals ---
  const revealElements = document.querySelectorAll('.reveal');

  const revealOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-active');
        // Stop observing once revealed
        observer.unobserve(entry.target);
      }
    });
  }, revealOptions);

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // 3. --- Clipboard Copy for Email Address ---
  const copyBtn = document.getElementById('copy-email-btn');
  const copyBtnText = document.getElementById('copy-btn-text');
  
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const email = copyBtn.getAttribute('data-email');
      
      navigator.clipboard.writeText(email).then(() => {
        // Successful copy
        copyBtn.classList.add('copied');
        copyBtnText.textContent = 'Email Copied!';
        
        // Reset after delay
        setTimeout(() => {
          copyBtn.classList.remove('copied');
          copyBtnText.textContent = 'Copy Email Address';
        }, 2500);
      }).catch(err => {
        console.error('Could not copy email: ', err);
      });
    });
  }

  // 4. --- Navbar scroll background fade effect ---
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.style.backgroundColor = 'rgba(7, 5, 10, 0.95)';
      header.style.padding = '5px 0';
    } else {
      header.style.backgroundColor = 'rgba(7, 5, 10, 0.7)';
      header.style.padding = '0';
    }
  });
});
