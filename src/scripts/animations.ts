import { animate, inView, stagger } from '@motionone/dom';

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

// Animate elements on scroll
function initScrollAnimations() {
  // Service cards animation
  const serviceCards = document.querySelectorAll<HTMLElement>('.service-card');
  if (serviceCards.length > 0) {
    inView('.service-card', ({ target }) => {
      animate(
        target,
        { opacity: [0, 1], transform: ['translateY(30px)', 'translateY(0px)'] },
        { duration: 0.6, easing: 'ease-out' }
      );
    });
  }

  // About section animation
  const aboutContent = document.querySelector<HTMLElement>('.about-content');
  const aboutImage = document.querySelector<HTMLElement>('.about-image');
  
  if (aboutContent) {
    inView('.about-content', ({ target }) => {
      animate(
        target,
        { opacity: [0, 1], transform: ['translateX(-30px)', 'translateX(0px)'] },
        { duration: 0.8, easing: 'ease-out' }
      );
    });
  }
  
  if (aboutImage) {
    inView('.about-image', ({ target }) => {
      animate(
        target,
        { opacity: [0, 1], transform: ['translateX(30px)', 'translateX(0px)'] },
        { duration: 0.8, easing: 'ease-out', delay: 0.2 }
      );
    });
  }

  // Provider cards animation
  const providerCards = document.querySelectorAll<HTMLElement>('.provider-card');
  if (providerCards.length > 0) {
    inView('.provider-card', ({ target }) => {
      animate(
        target,
        { opacity: [0, 1], transform: ['translateY(30px)', 'translateY(0px)'] },
        { duration: 0.6, easing: 'ease-out' }
      );
    });
  }

  // FAQ items animation
  const faqItems = document.querySelectorAll<HTMLElement>('.faq-item');
  if (faqItems.length > 0) {
    inView('.faq-item', ({ target }) => {
      animate(
        target,
        { opacity: [0, 1], transform: ['translateY(20px)', 'translateY(0px)'] },
        { duration: 0.5, easing: 'ease-out' }
      );
    });
  }
}

// Button hover animations
function initButtonAnimations() {
  const buttons = document.querySelectorAll<HTMLElement>('a[class*="bg-accent"], button[class*="bg-accent"]');
  
  buttons.forEach(button => {
    button.addEventListener('mouseenter', () => {
      animate(
        button,
        { transform: 'translateY(-2px) scale(1.02)' },
        { duration: 0.2, easing: 'ease-out' }
      );
    });
    
    button.addEventListener('mouseleave', () => {
      animate(
        button,
        { transform: 'translateY(0px) scale(1)' },
        { duration: 0.2, easing: 'ease-out' }
      );
    });
  });
}

// Card hover animations
function initCardAnimations() {
  const cards = document.querySelectorAll<HTMLElement>('.service-card, .provider-card');
  
  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      animate(
        card,
        { transform: 'translateY(-5px)', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' },
        { duration: 0.3, easing: 'ease-out' }
      );
    });
    
    card.addEventListener('mouseleave', () => {
      animate(
        card,
        { transform: 'translateY(0px)', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' },
        { duration: 0.3, easing: 'ease-out' }
      );
    });
  });
}

// Initialize all animations when DOM is loaded
function init() {
  // Check if user prefers reduced motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  if (!prefersReducedMotion) {
    initScrollAnimations();
    initButtonAnimations();
    initCardAnimations();
  }
}

// Run when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

export {};