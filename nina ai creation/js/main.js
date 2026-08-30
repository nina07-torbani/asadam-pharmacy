/**
 * ============================================================================
 * ASADAM PHARMACY - MAIN JAVASCRIPT
 * Vanilla JavaScript for navigation, modal workflows, form validation, 
 * animated stats, and interactive healthcare tools.
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all website components
  initNavigation();
  initStickyHeader();
  initScrollSpy();
  initStatsCounter();
  initPrescriptionModal();
  initContactForm();
  initToastSystem();
  initBackToTop();
  initLiveHoursStatus();
});

/**
 * ----------------------------------------------------------------------------
 * 1. Mobile Navigation & Drawer Menu
 * ----------------------------------------------------------------------------
 */
function initNavigation() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const closeBtn = document.getElementById('close-mobile-menu');
  const mobileMenu = document.getElementById('mobile-menu-drawer');
  const mobileBackdrop = document.getElementById('mobile-menu-backdrop');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (!menuBtn || !mobileMenu) return;

  function openMobileMenu() {
    mobileMenu.classList.remove('translate-x-full');
    mobileBackdrop.classList.remove('opacity-0', 'pointer-events-none');
    document.body.classList.add('overflow-hidden');
    menuBtn.setAttribute('aria-expanded', 'true');
  }

  function closeMobileMenu() {
    mobileMenu.classList.add('translate-x-full');
    mobileBackdrop.classList.add('opacity-0', 'pointer-events-none');
    document.body.classList.remove('overflow-hidden');
    menuBtn.setAttribute('aria-expanded', 'false');
  }

  menuBtn.addEventListener('click', openMobileMenu);
  if (closeBtn) closeBtn.addEventListener('click', closeMobileMenu);
  if (mobileBackdrop) mobileBackdrop.addEventListener('click', closeMobileMenu);

  // Close when pressing Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mobileMenu.classList.contains('translate-x-full')) {
      closeMobileMenu();
    }
  });

  // Auto-close menu when a link is clicked
  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });
}

/**
 * ----------------------------------------------------------------------------
 * 2. Sticky Header with Dynamic Shadow on Scroll
 * ----------------------------------------------------------------------------
 */
function initStickyHeader() {
  const header = document.getElementById('main-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('shadow-md', 'bg-white/95', 'backdrop-blur-md');
      header.classList.remove('bg-white');
    } else {
      header.classList.remove('shadow-md', 'bg-white/95', 'backdrop-blur-md');
      header.classList.add('bg-white');
    }
  });
}

/**
 * ----------------------------------------------------------------------------
 * 3. ScrollSpy: Highlight Active Nav Link on Scroll
 * ----------------------------------------------------------------------------
 */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const desktopNavLinks = document.querySelectorAll('.desktop-nav-link');

  if (!sections.length || !desktopNavLinks.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        desktopNavLinks.forEach((link) => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active', 'text-primary');
          } else {
            link.classList.remove('active', 'text-primary');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach((section) => observer.observe(section));
}

/**
 * ----------------------------------------------------------------------------
 * 4. Animated Statistics Counter on Scroll
 * ----------------------------------------------------------------------------
 */
function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (!statNumbers.length) return;

  let hasAnimated = false;
  const statsSection = document.getElementById('about-stats');

  if (!statsSection) return;

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !hasAnimated) {
      hasAnimated = true;
      statNumbers.forEach((stat) => {
        const target = parseFloat(stat.getAttribute('data-target'));
        const suffix = stat.getAttribute('data-suffix') || '';
        const decimals = stat.getAttribute('data-decimal') ? 1 : 0;
        const duration = 2000;
        const stepTime = 20;
        const totalSteps = duration / stepTime;
        let currentStep = 0;

        const timer = setInterval(() => {
          currentStep++;
          const progress = currentStep / totalSteps;
          const easeOutQuad = 1 - (1 - progress) * (1 - progress);
          const currentVal = target * easeOutQuad;

          if (decimals === 1) {
            stat.textContent = currentVal.toFixed(1) + suffix;
          } else {
            stat.textContent = Math.floor(currentVal).toLocaleString() + suffix;
          }

          if (currentStep >= totalSteps) {
            if (decimals === 1) {
              stat.textContent = target.toFixed(1) + suffix;
            } else {
              stat.textContent = target.toLocaleString() + suffix;
            }
            clearInterval(timer);
          }
        }, stepTime);
      });
    }
  }, { threshold: 0.3 });

  observer.observe(statsSection);
}

/**
 * ----------------------------------------------------------------------------
 * 5. Multi-Step Prescription & Consultation Modal ("Get Started")
 * ----------------------------------------------------------------------------
 */
function initPrescriptionModal() {
  const modal = document.getElementById('prescription-modal');
  const openButtons = document.querySelectorAll('.trigger-get-started');
  const closeBtn = document.getElementById('close-prescription-modal');
  const modalBackdrop = document.getElementById('modal-backdrop');
  
  const step1 = document.getElementById('modal-step-1');
  const step2 = document.getElementById('modal-step-2');
  const step3 = document.getElementById('modal-step-3');
  
  const nextToStep2Btn = document.getElementById('modal-next-step2');
  const backToStep1Btn = document.getElementById('modal-back-step1');
  const submitModalBtn = document.getElementById('modal-submit-request');
  const doneModalBtn = document.getElementById('modal-done-btn');

  if (!modal) return;

  function openModal(defaultService = '') {
    modal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
    resetModal();
    if (defaultService) {
      const serviceSelect = document.getElementById('modal-service-type');
      if (serviceSelect) serviceSelect.value = defaultService;
    }
  }

  function closeModal() {
    modal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
  }

  function resetModal() {
    if (step1 && step2 && step3) {
      step1.classList.remove('hidden');
      step2.classList.add('hidden');
      step3.classList.add('hidden');
    }
    const form = document.getElementById('modal-form');
    if (form) form.reset();
  }

  openButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const serviceType = btn.getAttribute('data-service') || '';
      openModal(serviceType);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

  // Close with ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeModal();
    }
  });

  // Step 1 -> Step 2 Validation & Navigation
  if (nextToStep2Btn) {
    nextToStep2Btn.addEventListener('click', () => {
      const nameInput = document.getElementById('modal-name');
      const phoneInput = document.getElementById('modal-phone');
      let isValid = true;

      if (!nameInput.value.trim()) {
        nameInput.classList.add('error');
        isValid = false;
      } else {
        nameInput.classList.remove('error');
      }

      if (!phoneInput.value.trim() || phoneInput.value.trim().length < 8) {
        phoneInput.classList.add('error');
        isValid = false;
      } else {
        phoneInput.classList.remove('error');
      }

      if (isValid) {
        step1.classList.add('hidden');
        step2.classList.remove('hidden');
      } else {
        window.showToast('Missing Details', 'Please provide your full name and valid phone number.', 'error');
      }
    });
  }

  // Step 2 -> Step 1
  if (backToStep1Btn) {
    backToStep1Btn.addEventListener('click', () => {
      step2.classList.add('hidden');
      step1.classList.remove('hidden');
    });
  }

  // Step 2 -> Submit Request via WhatsApp
  if (submitModalBtn) {
    submitModalBtn.addEventListener('click', () => {
      const nameInput = document.getElementById('modal-name');
      const phoneInput = document.getElementById('modal-phone');
      const serviceSelect = document.getElementById('modal-service-type');
      const detailsInput = document.getElementById('modal-medication-details');
      const fulfillmentRadio = document.querySelector('input[name="modal_fulfillment"]:checked');

      if (!detailsInput.value.trim()) {
        detailsInput.classList.add('error');
        window.showToast('Medication Required', 'Please describe your medication need or symptoms.', 'error');
        return;
      }
      detailsInput.classList.remove('error');

      // Show loading spinner
      submitModalBtn.disabled = true;
      submitModalBtn.innerHTML = `
        <svg class="animate-spin -ml-1 mr-2 h-5 w-5 text-white inline" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg> Connecting to WhatsApp...
      `;

      // Generate random reference code
      const refCode = 'ASD-' + Math.floor(100000 + Math.random() * 900000);

      // Build formatted WhatsApp message
      const patientName = nameInput.value.trim();
      const patientPhone = phoneInput.value.trim();
      const serviceName = serviceSelect ? serviceSelect.value : 'Prescription Refill';
      const fulfillmentType = fulfillmentRadio && fulfillmentRadio.value === 'delivery' ? 'Highway Delivery (Medie / Accra)' : 'Counter Pickup (Satellite Junction)';
      const medicationInfo = detailsInput.value.trim();

      const waMessage = 
`🏥 *PRESCRIPTION REFILL / INQUIRY - ASADAM PHARMACY*
----------------------------------------
📋 *Ref Code:* ${refCode}
👤 *Patient/Caregiver:* ${patientName}
📞 *Contact Phone:* ${patientPhone}
💉 *Service Requested:* ${serviceName}
🚚 *Fulfillment:* ${fulfillmentType}

💊 *Medication / Prescription Details:*
${medicationInfo}
----------------------------------------
📍 *Location:* Satellite Junction - off Medie Accra highway
🌐 *Sent via ASADAM PHARMACY Portal*`;

      const encodedMsg = encodeURIComponent(waMessage);
      const waUrl = `https://wa.me/233556608282?text=${encodedMsg}`;

      setTimeout(() => {
        submitModalBtn.disabled = false;
        submitModalBtn.innerHTML = `<span>Submit & Send via WhatsApp</span>`;
        
        const refDisplay = document.getElementById('modal-ref-code');
        if (refDisplay) refDisplay.textContent = refCode;

        const openWaBtn = document.getElementById('modal-open-wa-btn');
        if (openWaBtn) {
          openWaBtn.href = waUrl;
        }

        step2.classList.add('hidden');
        step3.classList.remove('hidden');

        // Open WhatsApp in new tab/window
        window.open(waUrl, '_blank');

        window.showToast('Connecting to WhatsApp...', 'Opening WhatsApp with your prescription details.', 'success');
      }, 1000);
    });
  }

  if (doneModalBtn) {
    doneModalBtn.addEventListener('click', closeModal);
  }
}

/**
 * ----------------------------------------------------------------------------
 * 6. Contact Form Validation and Direct WhatsApp Dispatch
 * ----------------------------------------------------------------------------
 */
function initContactForm() {
  const contactForm = document.getElementById('asadam-contact-form');
  if (!contactForm) return;

  const nameField = document.getElementById('contact-name');
  const emailField = document.getElementById('contact-email');
  const phoneField = document.getElementById('contact-phone');
  const companyField = document.getElementById('contact-company');
  const serviceField = document.getElementById('contact-service-type');
  const messageField = document.getElementById('contact-message');
  const submitBtn = document.getElementById('contact-submit-btn');

  // Helper validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let hasError = false;

    // Reset error states
    [nameField, emailField, phoneField, messageField].forEach((input) => {
      if (input) input.classList.remove('error');
    });

    // Validate Name
    if (!nameField.value.trim()) {
      nameField.classList.add('error');
      hasError = true;
    }

    // Validate Email
    if (!emailField.value.trim() || !emailRegex.test(emailField.value.trim())) {
      emailField.classList.add('error');
      hasError = true;
    }

    // Validate Phone
    if (!phoneField.value.trim() || phoneField.value.trim().length < 8) {
      phoneField.classList.add('error');
      hasError = true;
    }

    // Validate Message
    if (!messageField.value.trim() || messageField.value.trim().length < 4) {
      messageField.classList.add('error');
      hasError = true;
    }

    if (hasError) {
      window.showToast('Incomplete Form', 'Please fill in all required fields accurately.', 'error');
      return;
    }

    // Formatted details
    const senderName = nameField.value.trim();
    const senderEmail = emailField.value.trim();
    const senderPhone = phoneField.value.trim();
    const senderCompany = companyField.value.trim() || 'Individual / Personal';
    const selectedService = serviceField ? serviceField.value : 'General Health Inquiry';
    const senderMessage = messageField.value.trim();

    // Construct formatted WhatsApp Message
    const waText = 
`🏥 *NEW WEBSITE INQUIRY - ASADAM PHARMACY*
----------------------------------------
👤 *Full Name:* ${senderName}
📞 *Phone:* ${senderPhone}
✉️ *Email:* ${senderEmail}
🏢 *Organization:* ${senderCompany}
📋 *Inquiry Category:* ${selectedService}

💬 *Message / Prescription Notes:*
${senderMessage}
----------------------------------------
📍 *Pharmacy Location:* Satellite Junction - off Medie Accra highway
🌐 *Submitted from ASADAM Website*`;

    const encodedText = encodeURIComponent(waText);
    const whatsappUrl = `https://wa.me/233556608282?text=${encodedText}`;

    // Button loading state
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg class="animate-spin -ml-1 mr-2 h-5 w-5 text-white inline" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg> Opening WhatsApp...
    `;

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;

      // Open WhatsApp chat directly in a new window/tab
      window.open(whatsappUrl, '_blank');

      // Show success toast and modal with direct re-open link
      window.showToast('WhatsApp Chat Opened!', 'Your message has been prepared for ASADAM Pharmacy on WhatsApp.', 'success');
      
      // Open confirmation modal
      openSuccessModal(senderName, senderPhone, whatsappUrl);

      // Reset form fields
      contactForm.reset();
    }, 900);
  });
}

function openSuccessModal(name, phone, whatsappUrl = '') {
  const successModal = document.getElementById('contact-success-modal');
  if (!successModal) return;

  const clientNameSpan = document.getElementById('success-client-name');
  if (clientNameSpan) clientNameSpan.textContent = name;

  const reOpenWaBtn = document.getElementById('success-reopen-wa-btn');
  if (reOpenWaBtn && whatsappUrl) {
    reOpenWaBtn.href = whatsappUrl;
  }

  successModal.classList.remove('hidden');
  document.body.classList.add('overflow-hidden');

  const closeSuccessBtn = document.getElementById('close-success-modal-btn');
  if (closeSuccessBtn) {
    closeSuccessBtn.onclick = () => {
      successModal.classList.add('hidden');
      document.body.classList.remove('overflow-hidden');
    };
  }
}

/**
 * ----------------------------------------------------------------------------
 * 7. Toast Notification System
 * ----------------------------------------------------------------------------
 */
function initToastSystem() {
  // Global helper available everywhere
  window.showToast = function(title, message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast flex items-start gap-3 bg-white p-4 rounded-xl shadow-2xl border border-slate-200 max-w-sm w-full';

    let iconSvg = '';
    let iconBg = '';

    if (type === 'success') {
      iconBg = 'bg-emerald-100 text-emerald-600';
      iconSvg = `
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
      `;
    } else if (type === 'error') {
      iconBg = 'bg-rose-100 text-rose-600';
      iconSvg = `
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
      `;
    } else {
      iconBg = 'bg-blue-100 text-blue-600';
      iconSvg = `
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
      `;
    }

    toast.innerHTML = `
      <div class="p-2 rounded-lg ${iconBg} shrink-0">
        ${iconSvg}
      </div>
      <div class="flex-1 min-w-0">
        <h4 class="text-sm font-semibold text-slate-900">${title}</h4>
        <p class="text-xs text-slate-600 mt-0.5 leading-relaxed">${message}</p>
      </div>
      <button type="button" class="text-slate-400 hover:text-slate-700 p-1" onclick="this.parentElement.remove()">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
        </svg>
      </button>
    `;

    container.appendChild(toast);

    // Trigger animation in next frame
    requestAnimationFrame(() => {
      toast.classList.add('show');
    });

    // Auto dismiss after 4 seconds
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 350);
    }, 4200);
  };

  // Attach copy phone helper to any copy button
  const copyButtons = document.querySelectorAll('.btn-copy-phone');
  copyButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const phone = '+(233) 556608282';
      navigator.clipboard.writeText(phone).then(() => {
        window.showToast('Number Copied!', `+233 556608282 copied to clipboard. Ready to dial.`, 'success');
      }).catch(() => {
        window.showToast('ASADAM Pharmacy Hotline', 'Call us at: +(233) 556608282', 'info');
      });
    });
  });
}

/**
 * ----------------------------------------------------------------------------
 * 8. Back To Top Floating Action Button
 * ----------------------------------------------------------------------------
 */
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
      backToTopBtn.classList.add('opacity-100', 'translate-y-0');
    } else {
      backToTopBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
      backToTopBtn.classList.remove('opacity-100', 'translate-y-0');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/**
 * ----------------------------------------------------------------------------
 * 9. Real-time Live Pharmacy Status Indicator
 * ----------------------------------------------------------------------------
 */
function initLiveHoursStatus() {
  const statusBadge = document.getElementById('live-status-pill');
  if (!statusBadge) return;

  const now = new Date();
  const currentHour = now.getHours();
  const currentMinutes = now.getMinutes();
  const totalMinutes = currentHour * 60 + currentMinutes;

  // Operating Hours: 6:30 AM (390 mins) to 10:30 PM (1350 mins)
  const openTime = 6 * 60 + 30;
  const closeTime = 22 * 60 + 30;

  if (totalMinutes >= openTime && totalMinutes <= closeTime) {
    statusBadge.innerHTML = `
      <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
      <span class="text-xs font-semibold text-emerald-800 tracking-wide uppercase">Open Now • Pharmacist on Duty</span>
    `;
    statusBadge.className = 'inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200';
  } else {
    statusBadge.innerHTML = `
      <span class="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
      <span class="text-xs font-semibold text-amber-800 tracking-wide uppercase">Opens at 6:30 AM • On-Call Emergency Active</span>
    `;
    statusBadge.className = 'inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200';
  }
}
