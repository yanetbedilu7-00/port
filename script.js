// ============================================
// YANET BEDILU PORTFOLIO - MAIN SCRIPT
// Email Form Handler with Attractive Notification
// ============================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  
  // ---------- CURSOR GLOW EFFECT ----------
  const cursorGlow = document.querySelector('.cursor-glow');
  if (cursorGlow) {
    document.addEventListener('mousemove', (e) => {
      cursorGlow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    });
  }

  // ---------- CREATE ATTRACTIVE NOTIFICATION TOAST ----------
  function showNotification() {
    // Check if notification already exists
    let toast = document.getElementById('customNotificationToast');
    
    if (!toast) {
      // Create notification element
      toast = document.createElement('div');
      toast.id = 'customNotificationToast';
      toast.className = 'notification-toast';
      toast.innerHTML = `
        <div class="toast-content">
          <i class="fas fa-check-circle"></i>
          <div class="toast-text">
            <span class="toast-title">Message Sent Successfully!</span>
            <span class="toast-message">Thank you for reaching out. I will contact you within 24 hours.</span>
          </div>
        </div>
        <div class="toast-progress"></div>
      `;
      document.body.appendChild(toast);
    }
    
    // Remove show class if already visible
    toast.classList.remove('show');
    
    // Force reflow to restart animation
    void toast.offsetWidth;
    
    // Add show class
    toast.classList.add('show');
    
    // Auto remove after 4 seconds
    setTimeout(() => {
      toast.classList.remove('show');
    }, 4000);
  }

  // ---------- CONTACT FORM HANDLER ----------
  const contactForm = document.getElementById('contactForm');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form values
      const userName = document.getElementById('userName');
      const userEmail = document.getElementById('userEmail');
      const userMessage = document.getElementById('userMessage');
      
      const name = userName.value.trim();
      const email = userEmail.value.trim();
      const message = userMessage.value.trim();
      
      // Validation
      if (!name) {
        showFieldError(userName, 'Please enter your name');
        return;
      }
      
      if (!email) {
        showFieldError(userEmail, 'Please enter your email address');
        return;
      }
      
      if (!isValidEmail(email)) {
        showFieldError(userEmail, 'Please enter a valid email address');
        return;
      }
      
      if (!message) {
        showFieldError(userMessage, 'Please describe your project or idea');
        return;
      }
      
      // All validation passed - show success notification
      showNotification();
      
      // Reset form
      contactForm.reset();
      
      // Optional: Log to console (no data sent to server - purely frontend)
      console.log('New message from:', name, '| Email:', email);
      console.log('Message:', message);
    });
  }
  
  // Helper function to validate email
  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/;
    return emailRegex.test(email);
  }
  
  // Helper function to show field error (temporary)
  function showFieldError(field, errorMessage) {
    // Save original border
    const originalBorder = field.style.border;
    
    // Highlight field with error
    field.style.border = '1px solid #ff6b6b';
    field.style.boxShadow = '0 0 0 2px rgba(255,107,107,0.2)';
    
    // Create error message element
    let errorSpan = field.parentElement.querySelector('.field-error');
    if (!errorSpan) {
      errorSpan = document.createElement('span');
      errorSpan.className = 'field-error';
      errorSpan.style.cssText = `
        font-size: 0.7rem;
        color: #ff6b6b;
        margin-top: 5px;
        display: block;
      `;
      field.parentElement.appendChild(errorSpan);
    }
    errorSpan.textContent = errorMessage;
    
    // Remove error after 3 seconds
    setTimeout(() => {
      field.style.border = originalBorder;
      field.style.boxShadow = '';
      if (errorSpan) errorSpan.remove();
    }, 3000);
    
    // Shake animation for field
    field.style.animation = 'shake 0.3s ease-in-out';
    setTimeout(() => {
      field.style.animation = '';
    }, 300);
  }
  
  // Add shake animation to document
  const styleSheet = document.createElement('style');
  styleSheet.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-5px); }
      75% { transform: translateX(5px); }
    }
  `;
  document.head.appendChild(styleSheet);
  
  // ---------- SMOOTH SCROLL FOR NAVIGATION LINKS ----------
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#') {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });
});