/* ==========================================================================
   Main Interactivity & Animations Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // Define DOM Elements
  const htmlElement = document.documentElement;
  const themeToggleBtn = document.getElementById('theme-toggle');
  const menuToggleBtn = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const header = document.getElementById('header');
  const scrollTopBtn = document.getElementById('scroll-top-btn');
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');
  
  // Icons inside toggle
  const menuIconOpen = menuToggleBtn ? menuToggleBtn.querySelector('.menu-icon-open') : null;
  const menuIconClose = menuToggleBtn ? menuToggleBtn.querySelector('.menu-icon-close') : null;

  /* ==========================================================================
     Theme Management (Dark / Light)
     ========================================================================== */
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  // Set initial theme
  if (savedTheme) {
    htmlElement.setAttribute('data-theme', savedTheme);
  } else {
    htmlElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
  }

  // Toggle Theme Function
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = htmlElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      htmlElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
    });
  }

  /* ==========================================================================
     Mobile Navigation Menu
     ========================================================================== */
  const toggleMobileMenu = () => {
    navMenu.classList.toggle('open');
    const isOpen = navMenu.classList.contains('open');
    
    if (menuIconOpen && menuIconClose) {
      if (isOpen) {
        menuIconOpen.style.display = 'none';
        menuIconClose.style.display = 'block';
      } else {
        menuIconOpen.style.display = 'block';
        menuIconClose.style.display = 'none';
      }
    }
  };

  if (menuToggleBtn && navMenu) {
    menuToggleBtn.addEventListener('click', toggleMobileMenu);

    // Close menu when a link is clicked
    const navLinks = navMenu.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (navMenu.classList.contains('open')) {
          toggleMobileMenu();
        }
      });
    });
  }

  /* ==========================================================================
     Typing Animation (Hero Section)
     ========================================================================== */
  const typingTextElement = document.getElementById('typing-text');
  if (typingTextElement) {
    const phrases = [
      'Full-Stack Web Applications',
      'Stunning User Interfaces',
      'Clean & Scalable Code',
      'Modern Interactive Experiences'
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const type = () => {
      const currentPhrase = phrases[phraseIndex];
      
      if (isDeleting) {
        typingTextElement.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50; // Deleting is faster
      } else {
        typingTextElement.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
      }

      // Check if finished typing phrase
      if (!isDeleting && charIndex === currentPhrase.length) {
        typingSpeed = 2000; // Pause at end of phrase
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typingSpeed = 500; // Small pause before next word
      }

      setTimeout(type, typingSpeed);
    };

    // Start typing
    setTimeout(type, 1000);
  }

  /* ==========================================================================
     Scroll Effects (Sticky Header, Scroll to Top, Active Nav Link)
     ========================================================================== */
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  const scrollHandler = () => {
    const scrollPos = window.scrollY;

    // Sticky Header
    if (header) {
      if (scrollPos > 50) {
        header.classList.add('header-scrolled');
      } else {
        header.classList.remove('header-scrolled');
      }
    }

    // Scroll to Top Button Visibility
    if (scrollTopBtn) {
      if (scrollPos > 500) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    }

    // Active Section Link Highlighting
    let currentSection = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });

    if (currentSection) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
          link.classList.add('active');
        }
      });
    }
  };

  window.addEventListener('scroll', scrollHandler);
  // Run once on load
  scrollHandler();

  // Scroll to Top click event
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /* ==========================================================================
     Intersection Observer for Scroll Reveals
     ========================================================================== */
  const revealElements = document.querySelectorAll('.scroll-reveal');
  
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target); // Reveal once
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  }

  /* ==========================================================================
     Project Cards Filter System
     ========================================================================== */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  if (filterBtns.length > 0 && projectCards.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Toggle active button class
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        projectCards.forEach(card => {
          const cardCategory = card.getAttribute('data-category');
          
          if (filterValue === 'all' || cardCategory === filterValue) {
            card.style.display = 'flex';
            // Subtle transition back in
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'scale(1)';
            }, 50);
          } else {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.95)';
            // Hide after transition ends
            setTimeout(() => {
              card.style.display = 'none';
            }, 300);
          }
        });
      });
    });
  }

  /* ==========================================================================
     Contact Form API Forwarding (Web3Forms)
     ========================================================================== */
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Show submitting state
      const submitBtn = contactForm.querySelector('.btn-submit');
      const submitBtnText = submitBtn.querySelector('span');
      
      const originalText = submitBtnText.textContent;
      submitBtnText.textContent = 'Sending Message...';
      submitBtn.disabled = true;

      // Prepare Form Data
      const formData = new FormData(contactForm);
      const nameVal = document.getElementById('name').value;

      // Submit form using Web3Forms API
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      })
      .then(async (response) => {
        const json = await response.json();
        if (response.status === 200) {
          formFeedback.textContent = `Thank you, ${nameVal}! Your message has been forwarded to my Gmail.`;
          formFeedback.className = 'form-feedback success';
          contactForm.reset();
        } else {
          formFeedback.textContent = json.message || 'Something went wrong. Please try again.';
          formFeedback.className = 'form-feedback error';
        }
      })
      .catch(error => {
        formFeedback.textContent = 'Oops! A network error occurred. Please try again later.';
        formFeedback.className = 'form-feedback error';
      })
      .finally(() => {
        // Reset button state
        submitBtnText.textContent = originalText;
        submitBtn.disabled = false;

        // Clear feedback after 6 seconds
        setTimeout(() => {
          formFeedback.textContent = '';
          formFeedback.className = 'form-feedback';
        }, 6000);
      });
    });
  }
});