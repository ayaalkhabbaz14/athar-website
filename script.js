/**
 * =============================================
 * ATHAR CREATIVE STUDIO — Main JavaScript
 * =============================================
 * Features:
 * - Mobile hamburger menu toggle
 * - Smooth navigation interactions
 * - Hero micro-interactions
 * - Fade-in animations
 * - Parallax scroll effects
 * =============================================
 */

(function() {
    'use strict';

    // =============================================
    // MOBILE HAMBURGER MENU
    // =============================================
    const hamburger = document.getElementById('hamburgerBtn');
    const navLinks = document.getElementById('navLinks');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function(e) {
            e.stopPropagation();
            navLinks.classList.toggle('open');

            const icon = this.querySelector('i');
            if (icon) {
                if (navLinks.classList.contains('open')) {
                    icon.className = 'fas fa-times';
                } else {
                    icon.className = 'fas fa-bars';
                }
            }
        });

        const links = navLinks.querySelectorAll('a');
        links.forEach(function(link) {
            link.addEventListener('click', function() {
                navLinks.classList.remove('open');
                const icon = hamburger.querySelector('i');
                if (icon) {
                    icon.className = 'fas fa-bars';
                }
            });
        });
    }

    // =============================================
    // SMOOTH SCROLL FOR NAVIGATION LINKS
    // =============================================
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // =============================================
    // ADD ACTIVE CLASS TO NAV LINKS ON SCROLL
    // =============================================
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-links a:not(.btn-outline)');

    function highlightNavOnScroll() {
        let current = '';
        const scrollPosition = window.scrollY + 120;

        sections.forEach(function(section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(function(item) {
            item.classList.remove('active');
            if (item.getAttribute('href') === '#' + current) {
                item.classList.add('active');
            }
        });
    }

    const style = document.createElement('style');
    style.textContent = `
        .nav-links a.active {
            color: #C8A96A !important;
        }
        .nav-links a.active::after {
            width: 100% !important;
        }
    `;
    document.head.appendChild(style);

    if (sections.length > 0) {
        window.addEventListener('scroll', highlightNavOnScroll);
        highlightNavOnScroll();
    }

    // =============================================
    // HERO MICRO-INTERACTIONS
    // =============================================
    
    function heroParallax() {
        const hero = document.querySelector('.hero');
        if (!hero) return;

        const floatingElements = hero.querySelectorAll('.floating-element');
        const particles = hero.querySelectorAll('.particle');
        const heroImage = hero.querySelector('.hero-img');

        window.addEventListener('scroll', function() {
            const scrollPosition = window.scrollY;
            const heroRect = hero.getBoundingClientRect();
            
            if (heroRect.top < window.innerHeight && heroRect.bottom > 0) {
                floatingElements.forEach(function(el, index) {
                    const speed = 0.015 + (index * 0.008);
                    const yOffset = scrollPosition * speed;
                    const xOffset = scrollPosition * (0.008 * (index + 1));
                    el.style.transform = `translateY(${-yOffset}px) translateX(${xOffset}px)`;
                });

                particles.forEach(function(el, index) {
                    const speed = 0.01 + (index * 0.005);
                    const yOffset = scrollPosition * speed;
                    const xOffset = scrollPosition * (0.006 * (index + 1));
                    el.style.transform = `translate(${xOffset}px, ${-yOffset}px) scale(1)`;
                });

                if (heroImage) {
                    const zoom = 1 + (scrollPosition * 0.000035);
                    if (zoom < 1.06) {
                        heroImage.style.transform = `scale(${zoom})`;
                    }
                }
            }
        }, { passive: true });
    }

    function heroFadeIn() {
        const heroContent = document.querySelector('.hero-content');
        const heroImage = document.querySelector('.hero-image');

        if (heroContent) {
            heroContent.style.opacity = '0';
            heroContent.style.transform = 'translateY(30px)';
            heroContent.style.transition = 'opacity 1s ease, transform 1s ease';
            
            setTimeout(function() {
                heroContent.style.opacity = '1';
                heroContent.style.transform = 'translateY(0)';
            }, 200);
        }

        if (heroImage) {
            heroImage.style.opacity = '0';
            heroImage.style.transform = 'scale(0.96)';
            heroImage.style.transition = 'opacity 1.2s ease, transform 1.2s ease';
            
            setTimeout(function() {
                heroImage.style.opacity = '1';
                heroImage.style.transform = 'scale(1)';
            }, 400);
        }
    }

    function initHero() {
        heroFadeIn();
        heroParallax();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initHero);
    } else {
        initHero();
    }

    console.log('✨ Athar Creative Studio — Website loaded successfully.');
})();
// =============================================
    // ABOUT SECTION — SCROLL ANIMATIONS
    // =============================================
    
    /**
     * Fade-in animation for About section elements
     * when they enter the viewport.
     */
    function aboutScrollAnimations() {
        const aboutSection = document.querySelector('.about-athar');
        if (!aboutSection) return;

        const elements = aboutSection.querySelectorAll(
            '.about-image-wrapper, .about-founder, .about-description, .about-feature-card, .about-locations'
        );

        // Set initial state
        elements.forEach(function(el, index) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(40px)';
            el.style.transition = `opacity 0.8s ease, transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)`;
            el.style.transitionDelay = `${index * 0.1}s`;
        });

        // Observer to trigger animation
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        elements.forEach(function(el) {
            observer.observe(el);
        });
    }

    // Initialize about animations
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', aboutScrollAnimations);
    } else {
        aboutScrollAnimations();
    }
    // =============================================
    // WORKSHOPS SECTION — SCROLL ANIMATIONS
    // =============================================
    
    function workshopsScrollAnimations() {
        const workshopsSection = document.querySelector('.workshops-section');
        if (!workshopsSection) return;

        const cards = workshopsSection.querySelectorAll('.workshop-card');

        cards.forEach(function(card, index) {
            card.style.opacity = '0';
            card.style.transform = 'translateY(40px)';
            card.style.transition = `opacity 0.8s ease, transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)`;
            card.style.transitionDelay = `${index * 0.1}s`;
        });

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        cards.forEach(function(card) {
            observer.observe(card);
        });
    }

    // Initialize workshops animations
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', workshopsScrollAnimations);
    } else {
        workshopsScrollAnimations();
    }
    /* ============================================================ */
/* WORKSHOP MOMENTS - Complete JavaScript                      */
/* Paste this in your script.js file.                         */
/* This replaces your old Workshop Moments JavaScript.        */
/* ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  // ----- QUOTES ARRAY FOR HOVER (random assignment) -----
  const quotes = [
    "Every Moment Leaves an Athar.",
    "Creativity Begins Here.",
    "Art Connects Hearts.",
    "Made with Passion.",
    "Where Memories Become Art.",
    "Create. Smile. Repeat.",
    "Small Moments. Lasting Memories.",
    "Inspired Together."
  ];

  // Assign random quotes to each gallery item
  const galleryItems = document.querySelectorAll('.masonry-item');
  galleryItems.forEach((item) => {
    const quoteEl = item.querySelector('.quote-text');
    if (quoteEl) {
      const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
      quoteEl.textContent = randomQuote;
    }
  });

  // ----- LIGHTBOX / MODAL -----
  // Create lightbox elements
  const lightbox = document.createElement('div');
  lightbox.id = 'moments-lightbox';
  lightbox.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(30, 25, 20, 0.90);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    display: none;
    align-items: center;
    justify-content: center;
    z-index: 9999;
    padding: 30px;
    opacity: 0;
    transition: opacity 0.3s ease;
  `;

  const lbContent = document.createElement('div');
  lbContent.style.cssText = `
    position: relative;
    max-width: 85vw;
    max-height: 85vh;
    display: flex;
    align-items: center;
    justify-content: center;
  `;

  const lbImg = document.createElement('img');
  lbImg.style.cssText = `
    max-width: 100%;
    max-height: 80vh;
    border-radius: 24px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
    object-fit: contain;
    background: #f3ede5;
  `;

  // Close button
  const closeBtn = document.createElement('button');
  closeBtn.innerHTML = '✕';
  closeBtn.style.cssText = `
    position: absolute;
    top: -16px;
    right: -16px;
    background: #f3ede5;
    color: #4d3e32;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    border: none;
    font-size: 1.8rem;
    cursor: pointer;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    line-height: 1;
  `;
  closeBtn.addEventListener('mouseenter', () => {
    closeBtn.style.background = '#e4d5c4';
    closeBtn.style.transform = 'scale(1.05)';
  });
  closeBtn.addEventListener('mouseleave', () => {
    closeBtn.style.background = '#f3ede5';
    closeBtn.style.transform = 'scale(1)';
  });

  // Previous button
  const prevBtn = document.createElement('button');
  prevBtn.innerHTML = '‹';
  prevBtn.style.cssText = `
    position: absolute;
    left: -28px;
    top: 50%;
    transform: translateY(-50%);
    background: #f3ede5;
    color: #4d3e32;
    width: 52px;
    height: 52px;
    border-radius: 50%;
    border: none;
    font-size: 2.6rem;
    cursor: pointer;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    line-height: 1;
  `;
  prevBtn.addEventListener('mouseenter', () => {
    prevBtn.style.background = '#e4d5c4';
    prevBtn.style.transform = 'translateY(-50%) scale(1.05)';
  });
  prevBtn.addEventListener('mouseleave', () => {
    prevBtn.style.background = '#f3ede5';
    prevBtn.style.transform = 'translateY(-50%) scale(1)';
  });

  // Next button
  const nextBtn = document.createElement('button');
  nextBtn.innerHTML = '›';
  nextBtn.style.cssText = `
    position: absolute;
    right: -28px;
    top: 50%;
    transform: translateY(-50%);
    background: #f3ede5;
    color: #4d3e32;
    width: 52px;
    height: 52px;
    border-radius: 50%;
    border: none;
    font-size: 2.6rem;
    cursor: pointer;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
    transition: all 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    line-height: 1;
  `;
  nextBtn.addEventListener('mouseenter', () => {
    nextBtn.style.background = '#e4d5c4';
    nextBtn.style.transform = 'translateY(-50%) scale(1.05)';
  });
  nextBtn.addEventListener('mouseleave', () => {
    nextBtn.style.background = '#f3ede5';
    nextBtn.style.transform = 'translateY(-50%) scale(1)';
  });

  // Assemble lightbox
  lbContent.appendChild(lbImg);
  lbContent.appendChild(closeBtn);
  lbContent.appendChild(prevBtn);
  lbContent.appendChild(nextBtn);
  lightbox.appendChild(lbContent);
  document.body.appendChild(lightbox);

  // Lightbox state
  let currentIndex = 0;
  const imageSrcs = Array.from(galleryItems).map(item => {
    const img = item.querySelector('img');
    return img ? img.src : '';
  }).filter(src => src);

  // Open lightbox
  function openLightbox(index) {
    if (imageSrcs.length === 0) return;
    if (index < 0) index = imageSrcs.length - 1;
    if (index >= imageSrcs.length) index = 0;
    currentIndex = index;
    lbImg.src = imageSrcs[currentIndex];
    lightbox.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    // Trigger opacity transition
    requestAnimationFrame(() => {
      lightbox.style.opacity = '1';
    });
  }

  // Close lightbox
  function closeLightbox() {
    lightbox.style.opacity = '0';
    setTimeout(() => {
      lightbox.style.display = 'none';
      document.body.style.overflow = 'auto';
    }, 300);
  }

  // Gallery click events
  galleryItems.forEach((item, idx) => {
    item.addEventListener('click', function (e) {
      e.stopPropagation();
      openLightbox(idx);
    });
  });

  // Lightbox controls
  closeBtn.addEventListener('click', closeLightbox);
  
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  prevBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    openLightbox(currentIndex - 1);
  });

  nextBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    openLightbox(currentIndex + 1);
  });

  // Keyboard controls
  document.addEventListener('keydown', function (e) {
    if (lightbox.style.display === 'flex' && lightbox.style.opacity === '1') {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        openLightbox(currentIndex - 1);
      } else if (e.key === 'ArrowRight') {
        openLightbox(currentIndex + 1);
      }
    }
  });

  // ----- ANIMATED COUNTERS -----
  const counters = document.querySelectorAll('.stat-number');
  let countersAnimated = false;

  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    let current = 0;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current += increment;
      if (step >= steps) {
        el.innerHTML = target + '<span class="plus">+</span>';
        clearInterval(timer);
      } else {
        el.innerHTML = Math.floor(current) + '<span class="plus">+</span>';
      }
    }, duration / steps);
  }

  // Intersection Observer for counters
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersAnimated) {
        countersAnimated = true;
        counters.forEach(c => animateCounter(c));
      }
    });
  }, { threshold: 0.3 });

  const statsGrid = document.querySelector('.stats-grid');
  if (statsGrid) {
    counterObserver.observe(statsGrid);
  }

  // ----- LEAVE YOUR ATHAR (Front-End only) -----
  const leaveBtn = document.getElementById('leaveAtharBtn');
  const successMsg = document.getElementById('successMessage');

  if (leaveBtn && successMsg) {
    leaveBtn.addEventListener('click', function (e) {
      e.preventDefault();
      
      const textarea = document.querySelector('.textarea-athar');
      const message = textarea ? textarea.value.trim() : '';
      
      if (message.length > 0) {
        successMsg.style.display = 'block';
        successMsg.textContent = '✨ Thank you for sharing your Athar! ✨';
        successMsg.style.color = '#6f7e5e';
        successMsg.style.background = '#f1f0e9';
        
        // Clear textarea
        if (textarea) textarea.value = '';
        
        setTimeout(() => {
          successMsg.style.display = 'none';
        }, 5000);
      } else {
        successMsg.style.display = 'block';
        successMsg.textContent = '⚠️ Please share your experience before leaving your Athar.';
        successMsg.style.color = '#b85a4a';
        successMsg.style.background = '#fdf0ed';
        
        setTimeout(() => {
          successMsg.style.display = 'none';
          successMsg.style.color = '#6f7e5e';
          successMsg.style.background = '#f1f0e9';
        }, 3000);
      }
    });
  }

  // ----- SHARE YOUR ATHAR (Front-End only) -----
  const shareBtn = document.getElementById('shareAtharBtn');
  if (shareBtn) {
    shareBtn.addEventListener('click', function (e) {
      e.preventDefault();
      
      const note = document.querySelector('.share-note');
      if (note) {
        note.textContent = '✨ Your creativity inspires our community. ✨';
        note.style.color = '#6f7e5e';
        
        setTimeout(() => {
          note.textContent = '"Your creativity inspires our community."';
          note.style.color = '#b8a28c';
        }, 4000);
      }
    });
  }

  // ----- SCROLL ANIMATIONS (Fade Up) -----
  const animatedElements = document.querySelectorAll(
    '.masonry-item, .stat-item, .premium-card, .testimonial-card'
  );

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Add staggered delay
        const delay = index * 60;
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, delay);
      }
    });
  }, { 
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  animatedElements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    // Store index for staggered delay
    el.dataset.index = index;
    fadeObserver.observe(el);
  });

  // Make sure success message is hidden initially
  if (successMsg) {
    successMsg.style.display = 'none';
  }

  console.log('✨ Workshop Moments section loaded successfully!');
});
/* ============================================================ */
/* Discover Your Artistic Style - Add to END of script.js       */
/* ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  // ----- QUIZ DATA -----
  const questions = [
    {
      type: 'image',
      title: 'Which creative space would you love to spend an afternoon in?',
      options: [
        { label: 'Bright Painting Studio', img: 'images/quiz/quiz-painting.jpg', points: { acrylic: 3, watercolor: 2 } },
        { label: 'Pottery Corner', img: 'images/quiz/quiz-pottery.jpg', points: { pottery: 3, candle: 1 } },
        { label: 'Cozy Candle Workshop', img: 'images/quiz/quiz-candle.jpg', points: { candle: 3, calligraphy: 1 } },
        { label: 'Modern Resin Studio', img: 'images/quiz/quiz-resin.jpg', points: { resin: 3, acrylic: 1 } }
      ]
    },
    {
      type: 'image',
      title: 'Which color palette feels most like you?',
      options: [
        { label: 'Warm Earth', img: 'images/quiz/quiz-color1.jpg', points: { pottery: 2, candle: 2 } },
        { label: 'Soft Ocean', img: 'images/quiz/quiz-color2.jpg', points: { watercolor: 3, acrylic: 1 } },
        { label: 'Bold & Vibrant', img: 'images/quiz/quiz-color3.jpg', points: { acrylic: 3, resin: 2 } },
        { label: 'Modern Luxury', img: 'images/quiz/quiz-color4.jpg', points: { calligraphy: 2, resin: 2 } }
      ]
    },
    {
      type: 'text',
      title: 'What sounds like your perfect weekend?',
      options: [
        { label: 'Painting something colorful.', points: { acrylic: 2, watercolor: 2 } },
        { label: 'Making something by hand.', points: { pottery: 3, candle: 1 } },
        { label: 'Trying something completely new.', points: { resin: 3, acrylic: 1 } },
        { label: 'Relaxing with a calm creative activity.', points: { calligraphy: 2, watercolor: 2 } }
      ]
    },
    {
      type: 'text',
      title: 'Which word describes you best?',
      options: [
        { label: 'Creative', points: { acrylic: 2, watercolor: 2 } },
        { label: 'Patient', points: { calligraphy: 3, pottery: 2 } },
        { label: 'Curious', points: { resin: 3, acrylic: 1 } },
        { label: 'Calm', points: { candle: 3, watercolor: 2 } }
      ]
    },
    {
      type: 'text',
      title: 'Choose the quote that speaks to you.',
      options: [
        { label: '"Creativity begins where comfort ends."', points: { acrylic: 2, resin: 2 } },
        { label: '"Beauty is found in every detail."', points: { calligraphy: 3, pottery: 2 } },
        { label: '"Simple moments create lasting memories."', points: { candle: 3, watercolor: 1 } },
        { label: '"I love discovering something new."', points: { resin: 3, acrylic: 1 } }
      ]
    },
    {
      type: 'text',
      title: 'What motivates you most?',
      options: [
        { label: 'Expressing myself.', points: { acrylic: 3, watercolor: 2 } },
        { label: 'Creating useful things.', points: { pottery: 3, candle: 1 } },
        { label: 'Learning new skills.', points: { resin: 2, calligraphy: 2 } },
        { label: 'Relaxing and enjoying the moment.', points: { candle: 2, watercolor: 2 } }
      ]
    },
    {
      type: 'text',
      title: 'Which material would you enjoy working with?',
      options: [
        { label: 'Canvas', points: { acrylic: 3, watercolor: 2 } },
        { label: 'Clay', points: { pottery: 3, candle: 1 } },
        { label: 'Wax', points: { candle: 3, calligraphy: 1 } },
        { label: 'Watercolors', points: { watercolor: 3, acrylic: 1 } }
      ]
    },
    {
      type: 'text',
      title: 'What would make you happiest to take home?',
      options: [
        { label: 'A colorful painting.', points: { acrylic: 3, watercolor: 2 } },
        { label: 'A handmade pottery piece.', points: { pottery: 3, candle: 1 } },
        { label: 'A scented candle.', points: { candle: 3, pottery: 1 } },
        { label: 'A unique piece of artwork.', points: { resin: 3, acrylic: 2 } }
      ]
    }
  ];

  const workshopMap = {
    acrylic: { title: 'The Expressive Artist', desc: 'You enjoy expressing your ideas through color, emotion, and imagination. You love turning a blank canvas into something meaningful.', workshop: 'Acrylic Painting', img: 'images/quiz/result-acrylic.jpg' },
    pottery: { title: 'The Mindful Maker', desc: 'You enjoy slowing down and creating with your hands. You appreciate the beauty of simple moments and find satisfaction in shaping something from the ground up.', workshop: 'Pottery Workshop', img: 'images/quiz/result-pottery.jpg' },
    candle: { title: 'The Cozy Creator', desc: 'You naturally create warm and comforting spaces. You enjoy peaceful experiences and love adding beautiful details to everyday life.', workshop: 'Candle Making Workshop', img: 'images/quiz/result-candle.jpg' },
    watercolor: { title: 'The Peaceful Dreamer', desc: 'You appreciate calm moments, gentle creativity, and artistic freedom. Your style is soft, expressive, and full of imagination.', workshop: 'Watercolor Workshop', img: 'images/quiz/result-watercolor.jpg' },
    calligraphy: { title: 'The Elegant Creator', desc: 'You value patience, precision, and timeless beauty. You enjoy the process just as much as the final masterpiece.', workshop: 'Calligraphy Workshop', img: 'images/quiz/result-calligraphy.jpg' },
    resin: { title: 'The Modern Explorer', desc: 'You enjoy experimenting with new ideas and creating unique artistic pieces that stand out.', workshop: 'Resin Art Workshop', img: 'images/quiz/result-resin.jpg' }
  };

  // ----- STATE -----
  let currentQuestion = 0;
  let answers = [];
  let quizStarted = false;

  // ----- DOM REFS -----
  const welcomeScreen = document.getElementById('welcomeScreen');
  const quizScreen = document.getElementById('quizScreen');
  const resultScreen = document.getElementById('resultScreen');
  const questionContainer = document.getElementById('questionContainer');
  const progressFill = document.getElementById('progressFill');
  const questionCounter = document.getElementById('questionCounter');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const startBtn = document.getElementById('startQuizBtn');
  const retakeBtn = document.getElementById('retakeQuizBtn');
  const bookBtn = document.getElementById('bookWorkshopBtn');

  // ----- RENDER QUESTION -----
  function renderQuestion(index) {
    const q = questions[index];
    const answered = answers[index] !== undefined;

    let html = `<h3 class="question-title">${q.title}</h3>`;
    if (q.type === 'image') {
      html += `<div class="options-grid">`;
      q.options.forEach((opt, i) => {
        const selected = answered && answers[index] === i ? 'selected' : '';
        html += `
          <div class="option-card ${selected}" data-optindex="${i}">
            <img src="${opt.img}" alt="${opt.label}" loading="lazy">
            <div class="option-label">${opt.label}</div>
          </div>
        `;
      });
      html += `</div>`;
    } else {
      html += `<div class="options-text">`;
      q.options.forEach((opt, i) => {
        const selected = answered && answers[index] === i ? 'selected' : '';
        html += `<div class="option-text ${selected}" data-optindex="${i}">${opt.label}</div>`;
      });
      html += `</div>`;
    }

    questionContainer.innerHTML = html;

    // Attach click events
    const cards = questionContainer.querySelectorAll('.option-card, .option-text');
    cards.forEach(card => {
      card.addEventListener('click', function () {
        const idx = parseInt(this.dataset.optindex, 10);
        selectOption(index, idx);
      });
    });

    // Update progress
    const progress = ((index) / (questions.length)) * 100;
    progressFill.style.width = progress + '%';
    questionCounter.textContent = `Question ${index + 1} of ${questions.length}`;

    // Navigation state
    prevBtn.disabled = index === 0;
    if (index === questions.length - 1) {
      nextBtn.textContent = 'See Results';
    } else {
      nextBtn.textContent = 'Next';
    }
    // Enable next only if answered
    nextBtn.disabled = answers[index] === undefined;
  }

  function selectOption(qIndex, optIndex) {
    answers[qIndex] = optIndex;
    // Re-render to show selected state
    renderQuestion(qIndex);
    // Enable next
    nextBtn.disabled = false;
  }

  // ----- NAVIGATION -----
  function goToNext() {
    if (currentQuestion < questions.length - 1) {
      currentQuestion++;
      renderQuestion(currentQuestion);
    } else {
      // All questions answered -> show result
      showResult();
    }
  }

  function goToPrev() {
    if (currentQuestion > 0) {
      currentQuestion--;
      renderQuestion(currentQuestion);
    }
  }

  // ----- RESULT -----
  function showResult() {
    const scores = { acrylic: 0, pottery: 0, candle: 0, watercolor: 0, calligraphy: 0, resin: 0 };
    questions.forEach((q, idx) => {
      const ansIdx = answers[idx];
      if (ansIdx !== undefined) {
        const points = q.options[ansIdx].points;
        for (let key in points) {
          scores[key] = (scores[key] || 0) + points[key];
        }
      }
    });

    // Find max
    let maxKey = 'acrylic';
    let maxVal = 0;
    for (let key in scores) {
      if (scores[key] > maxVal) {
        maxVal = scores[key];
        maxKey = key;
      }
    }

    const result = workshopMap[maxKey];
    document.getElementById('resultTitle').textContent = result.title;
    document.getElementById('resultDescription').textContent = result.desc;
    document.getElementById('resultWorkshop').innerHTML = `<strong>Recommended Workshop:</strong> ${result.workshop}`;
    document.getElementById('resultImage').src = result.img;

    // Show result, hide others
    quizScreen.style.display = 'none';
    resultScreen.style.display = 'block';
    // Trigger animation
    const card = document.getElementById('resultCard');
    card.style.animation = 'none';
    setTimeout(() => { card.style.animation = 'resultScale 0.6s ease forwards'; }, 10);
  }

  // ----- RESET QUIZ -----
  function resetQuiz() {
    currentQuestion = 0;
    answers = [];
    quizStarted = false;
    welcomeScreen.style.display = 'block';
    quizScreen.style.display = 'none';
    resultScreen.style.display = 'none';
    progressFill.style.width = '0%';
    questionCounter.textContent = 'Question 1 of 8';
    prevBtn.disabled = true;
    nextBtn.disabled = true;
    nextBtn.textContent = 'Next';
    renderQuestion(0);
  }

  // ----- EVENT LISTENERS -----
  startBtn.addEventListener('click', function () {
    welcomeScreen.style.display = 'none';
    quizScreen.style.display = 'block';
    quizStarted = true;
    answers = [];
    currentQuestion = 0;
    renderQuestion(0);
    prevBtn.disabled = true;
    nextBtn.disabled = true;
  });

  nextBtn.addEventListener('click', goToNext);
  prevBtn.addEventListener('click', goToPrev);

  retakeBtn.addEventListener('click', resetQuiz);

  bookBtn.addEventListener('click', function () {
    // Front-end only: scroll to workshops section or show alert
    const workshopsSection = document.querySelector('.workshops-section, #workshops, section:has(.workshops-container)');
    if (workshopsSection) {
      workshopsSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      alert('Explore our workshops to book your creative experience!');
    }
  });

  // ----- INIT: render first question hidden but ready -----
  renderQuestion(0);
  // ensure welcome visible, quiz hidden
  welcomeScreen.style.display = 'block';
  quizScreen.style.display = 'none';
  resultScreen.style.display = 'none';
  prevBtn.disabled = true;
  nextBtn.disabled = true;
});
/* ============================================================ */
/* CONTACT SECTION - Complete JavaScript                       */
/* Replace your old Contact JavaScript with this               */
/* ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  // ----- CONTACT FORM (Front-End only) -----
  const contactForm = document.getElementById('contactForm');
  const successMsg = document.getElementById('contactSuccess');

  if (contactForm && successMsg) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      // Hide previous message
      successMsg.style.display = 'none';

      // Get form values
      const fullName = document.getElementById('fullName');
      const email = document.getElementById('email');
      const phone = document.getElementById('phone');
      const workshop = document.getElementById('workshopInterest');
      const message = document.getElementById('message');

      // Simple validation
      if (fullName.value.trim() && email.value.trim() && message.value.trim()) {
        // Show success message
        successMsg.style.display = 'block';
        successMsg.textContent = '✨ Thank you! Your message has been received. We\'ll get back to you soon.';
        successMsg.style.color = '#6f7e5e';
        successMsg.style.background = '#f1f0e9';

        // Reset form
        contactForm.reset();

        // Hide success after 6 seconds
        setTimeout(() => {
          successMsg.style.display = 'none';
        }, 6000);

        console.log('📨 Form submitted successfully (Front-End only)');
      } else {
        // Show error message
        successMsg.style.display = 'block';
        successMsg.textContent = '⚠️ Please fill in all required fields (Name, Email, and Message).';
        successMsg.style.color = '#b85a4a';
        successMsg.style.background = '#fdf0ed';

        setTimeout(() => {
          successMsg.style.display = 'none';
          successMsg.style.color = '#6f7e5e';
          successMsg.style.background = '#f1f0e9';
        }, 4000);
      }
    });
  }

  // ----- CTA BOOK WORKSHOP BUTTON -----
  const ctaBookBtn = document.getElementById('ctaBookWorkshopBtn');

  if (ctaBookBtn) {
    ctaBookBtn.addEventListener('click', function () {
      const workshopsSection = document.querySelector('#workshops');

      if (workshopsSection) {
        // Get navbar height for offset
        const navbar = document.querySelector('.navbar');
        const navbarHeight = navbar ? navbar.offsetHeight : 80;

        // Calculate target position
        const targetPosition = workshopsSection.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 10;

        // Smooth scroll to Workshops section
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });

        console.log('📅 Scrolling to Workshops section');
      } else {
        console.warn('⚠️ Workshops section not found');
      }
    });
  }

  // ----- SOCIAL ICONS (optional tracking) -----
  const socialLinks = document.querySelectorAll('.social-link');

  socialLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      const platform = this.getAttribute('aria-label') || 'social';
      console.log(`🔗 Clicked ${platform} link: ${this.href}`);
      // Note: Link opens in new tab automatically due to target="_blank"
    });
  });

  console.log('📞 Contact section loaded successfully!');
});
// ============================================================
// DISCOVER STYLE - Navigation & Scroll Functionality
// ============================================================

document.addEventListener('DOMContentLoaded', function() {

    // ----- Smooth Scroll to Discover Style Section -----
    function scrollToDiscoverStyle(e) {
        if (e) e.preventDefault();
        
        const target = document.getElementById('discover-style');
        if (!target) {
            console.warn('⚠️ Discover Style section not found');
            return;
        }
        
        // Get navbar height for offset
        const navbar = document.querySelector('.navbar');
        const navbarHeight = navbar ? navbar.offsetHeight : 80;
        
        // Calculate target position with offset
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 10;
        
        // Smooth scroll
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
        
        console.log('📍 Scrolled to Discover Style section');
    }

    // ----- Navigation Link -----
    const navLink = document.querySelector('a[href="#discover-style"]');
    if (navLink) {
        navLink.addEventListener('click', scrollToDiscoverStyle);
        console.log('✅ Navigation "Discover Style" linked');
    } else {
        console.log('⚠️ Navigation "Discover Style" link not found');
    }

    // ----- Hero Button -----
    const heroBtn = document.querySelector('.btn-tertiary[href="#discover-style"]');
    if (heroBtn) {
        heroBtn.addEventListener('click', scrollToDiscoverStyle);
        console.log('✅ Hero "Discover Your Artistic Style" button linked');
    } else {
        // Try to find by text content
        const allButtons = document.querySelectorAll('.btn-tertiary, .hero-btn, a[href*="discover"]');
        let found = false;
        allButtons.forEach(btn => {
            if (btn.textContent.includes('Discover Your Artistic Style') || 
                btn.textContent.includes('Artistic Style') ||
                btn.getAttribute('href') === '#discover-style') {
                btn.addEventListener('click', scrollToDiscoverStyle);
                found = true;
                console.log('✅ Hero button linked (alternative selector)');
            }
        });
        if (!found) {
            console.log('⚠️ Hero "Discover Your Artistic Style" button not found');
        }
    }

    // ----- Active Navigation Link Highlight -----
    function updateActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-links a');
        
        if (!sections.length || !navLinks.length) return;
        
        const navbar = document.querySelector('.navbar');
        const navbarHeight = navbar ? navbar.offsetHeight : 80;
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - navbarHeight - 30;
            const sectionBottom = sectionTop + section.offsetHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }

    // Update active link on scroll
    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink();

    console.log('✨ Discover Style navigation initialized successfully!');
});