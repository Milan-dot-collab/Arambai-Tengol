// ============================================
// Arambai Tengol - JavaScript Functionality
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavigation();
    initPageNavigation();
    initModal();
    initForms();
    initCounterAnimation();
    initScrollEffects();
    initPaymentToggle();
});

// ============================================
// Navigation
// ============================================
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    // Mobile menu toggle
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        const icon = navToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
    
    // Close menu when clicking nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = navToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });
    
    // Scroll effect on navbar
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ============================================
// Page Navigation (SPA-like)
// ============================================
function initPageNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');
    
    // Handle navigation clicks
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetPage = this.getAttribute('data-page');
            
            // Update active nav link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Show target page
            pages.forEach(page => {
                page.classList.remove('active');
                if (page.id === targetPage) {
                    page.classList.add('active');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }
            });
        });
    });
    
    // Handle hash changes
    window.addEventListener('hashchange', function() {
        const hash = window.location.hash.substring(1);
        if (hash) {
            const targetPage = document.getElementById(hash);
            const targetLink = document.querySelector(`[data-page="${hash}"]`);
            if (targetPage && targetLink) {
                navLinks.forEach(l => l.classList.remove('active'));
                targetLink.classList.add('active');
                pages.forEach(page => page.classList.remove('active'));
                targetPage.classList.add('active');
            }
        }
    });
    
    // Check initial hash
    if (window.location.hash) {
        const hash = window.location.hash.substring(1);
        const targetPage = document.getElementById(hash);
        const targetLink = document.querySelector(`[data-page="${hash}"]`);
        if (targetPage && targetLink) {
            navLinks.forEach(l => l.classList.remove('active'));
            targetLink.classList.add('active');
            pages.forEach(page => page.classList.remove('active'));
            targetPage.classList.add('active');
        }
    }
}

// ============================================
// Modal Functionality
// ============================================
function initModal() {
    const modal = document.getElementById('registrationModal');
    const closeBtn = document.getElementById('closeModal');
    const closeSuccess = document.getElementById('closeSuccess');
    
    // Open modal buttons
    const openButtons = [
        document.getElementById('joinBtn'),
        document.getElementById('heroJoinBtn'),
        document.getElementById('ctaJoinBtn'),
        document.getElementById('footerJoin')
    ];
    
    openButtons.forEach(btn => {
        if (btn) {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                openModal();
            });
        }
    });
    
    // Close modal
    closeBtn.addEventListener('click', closeModal);
    
    // Close on overlay click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
    
    // Close success
    if (closeSuccess) {
        closeSuccess.addEventListener('click', function() {
            closeModal();
            resetForm();
        });
    }
    
    function openModal() {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ============================================
// Form Handling
// ============================================
function initForms() {
    // Registration Form Steps
    const registrationForm = document.getElementById('registrationForm');
    const formSteps = document.querySelectorAll('.form-step');
    const nextButtons = document.querySelectorAll('.next-step');
    const prevButtons = document.querySelectorAll('.prev-step');
    let currentStep = 1;
    
    // Next step
    nextButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            if (validateStep(currentStep)) {
                currentStep++;
                updateFormSteps();
            }
        });
    });
    
    // Previous step
    prevButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            currentStep--;
            updateFormSteps();
        });
    });
    
    function updateFormSteps() {
        formSteps.forEach((step, index) => {
            step.classList.remove('active');
            if (index + 1 === currentStep) {
                step.classList.add('active');
            }
        });
    }
    
    function validateStep(step) {
        const currentFormStep = document.querySelector(`.form-step[data-step="${step}"]`);
        const inputs = currentFormStep.querySelectorAll('input[required], select[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#DC143C';
                input.addEventListener('input', function() {
                    if (this.value.trim()) {
                        this.style.borderColor = '';
                    }
                }, { once: true });
            } else {
                input.style.borderColor = '';
            }
        });
        
        if (!isValid) {
            showToast('Error', 'Please fill in all required fields.', 'error');
        }
        
        return isValid;
    }
    
    // Registration form submission
    registrationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate terms checkbox
        const termsCheckbox = document.getElementById('terms');
        if (!termsCheckbox.checked) {
            showToast('Error', 'Please agree to the Terms & Conditions.', 'error');
            return;
        }
        
        // Collect form data
        const formData = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('regEmail').value,
            phone: document.getElementById('regPhone').value,
            dob: document.getElementById('dob').value,
            gender: document.getElementById('gender').value,
            address: document.getElementById('address').value,
            city: document.getElementById('city').value,
            district: document.getElementById('district').value,
            state: document.getElementById('state').value,
            pincode: document.getElementById('pincode').value,
            idType: document.getElementById('idType').value,
            idNumber: document.getElementById('idNumber').value,
            amount: document.querySelector('input[name="amount"]:checked')?.value || document.getElementById('customAmount').value,
            paymentMethod: document.querySelector('input[name="paymentMethod"]:checked').value,
            registrationDate: new Date().toISOString(),
            registrationId: 'AT' + Date.now().toString(36).toUpperCase()
        };
        
        // Save to localStorage
        saveRegistration(formData);
        
        // Show success step
        currentStep = 4;
        updateFormSteps();
        
        // Display registration details
        const detailsDiv = document.getElementById('registrationDetails');
        detailsDiv.innerHTML = `
            <p><span>Registration ID:</span> <strong>${formData.registrationId}</strong></p>
            <p><span>Name:</span> <strong>${formData.firstName} ${formData.lastName}</strong></p>
            <p><span>Email:</span> <strong>${formData.email}</strong></p>
            <p><span>Amount:</span> <strong>₹${formData.amount}</strong></p>
        `;
    });
    
    // Contact form
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const contactData = {
            name: document.getElementById('contactName').value,
            email: document.getElementById('contactEmail').value,
            phone: document.getElementById('contactPhone').value,
            subject: document.getElementById('contactSubject').value,
            message: document.getElementById('contactMessage').value,
            date: new Date().toISOString()
        };
        
        // Save to localStorage
        saveContact(contactData);
        
        // Show success toast
        showToast('Success!', 'Your message has been sent successfully.');
        
        // Reset form
        contactForm.reset();
    });
}

// ============================================
// Data Storage
// ============================================
function saveRegistration(data) {
    const registrations = JSON.parse(localStorage.getItem('arambai_registrations') || '[]');
    registrations.push(data);
    localStorage.setItem('arambai_registrations', JSON.stringify(registrations));
}

function saveContact(data) {
    const contacts = JSON.parse(localStorage.getItem('arambai_contacts') || '[]');
    contacts.push(data);
    localStorage.setItem('arambai_contacts', JSON.stringify(contacts));
}

function getRegistrations() {
    return JSON.parse(localStorage.getItem('arambai_registrations') || '[]');
}

function getContacts() {
    return JSON.parse(localStorage.getItem('arambai_contacts') || '[]');
}

// ============================================
// Payment Method Toggle
// ============================================
function initPaymentToggle() {
    const paymentMethods = document.querySelectorAll('input[name="paymentMethod"]');
    const upiDetails = document.getElementById('upiDetails');
    const cardDetails = document.getElementById('cardDetails');
    const netbankingDetails = document.getElementById('netbankingDetails');
    
    paymentMethods.forEach(method => {
        method.addEventListener('change', function() {
            // Hide all
            upiDetails.style.display = 'none';
            cardDetails.style.display = 'none';
            netbankingDetails.style.display = 'none';
            
            // Show selected
            switch(this.value) {
                case 'upi':
                    upiDetails.style.display = 'block';
                    break;
                case 'card':
                    cardDetails.style.display = 'block';
                    break;
                case 'netbanking':
                    netbankingDetails.style.display = 'block';
                    break;
            }
        });
    });
    
    // Card number formatting
    const cardNumber = document.getElementById('cardNumber');
    if (cardNumber) {
        cardNumber.addEventListener('input', function() {
            let value = this.value.replace(/\s/g, '').replace(/\D/g, '');
            let formatted = value.match(/.{1,4}/g)?.join(' ') || value;
            this.value = formatted;
        });
    }
    
    // Expiry date formatting
    const expiry = document.getElementById('expiry');
    if (expiry) {
        expiry.addEventListener('input', function() {
            let value = this.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            this.value = value;
        });
    }
}

// ============================================
// Counter Animation
// ============================================
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                animateCounter(counter, target);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            element.textContent = formatNumber(target);
            clearInterval(timer);
        } else {
            element.textContent = formatNumber(Math.floor(current));
        }
    }, 16);
}

function formatNumber(num) {
    if (num >= 1000) {
        return (num / 1000).toFixed(0) + 'K';
    }
    return num.toString();
}

// ============================================
// Scroll Effects
// ============================================
function initScrollEffects() {
    // Reveal on scroll
    const revealElements = document.querySelectorAll('.feature-card, .about-card, .info-card, .values-card, .timeline-card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ============================================
// Toast Notification
// ============================================
function showToast(title, message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastTitle = toast.querySelector('.toast-title');
    const toastMessage = toast.querySelector('.toast-message');
    const toastIcon = toast.querySelector('.toast-icon i');
    
    toastTitle.textContent = title;
    toastMessage.textContent = message;
    
    // Update icon and color based on type
    if (type === 'error') {
        toastIcon.className = 'fas fa-exclamation-circle';
        toast.style.borderLeftColor = '#DC143C';
        toast.querySelector('.toast-icon').style.background = 'rgba(220, 20, 60, 0.1)';
        toast.querySelector('.toast-icon').style.color = '#DC143C';
    } else {
        toastIcon.className = 'fas fa-check-circle';
        toast.style.borderLeftColor = '#50C878';
        toast.querySelector('.toast-icon').style.background = 'rgba(80, 200, 120, 0.1)';
        toast.querySelector('.toast-icon').style.color = '#50C878';
    }
    
    toast.classList.add('show');
    
    // Auto hide after 4 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
    
    // Close button
    const closeBtn = toast.querySelector('.toast-close');
    closeBtn.onclick = () => toast.classList.remove('show');
}

// ============================================
// Reset Form
// ============================================
function resetForm() {
    const registrationForm = document.getElementById('registrationForm');
    registrationForm.reset();
    
    // Reset to step 1
    const formSteps = document.querySelectorAll('.form-step');
    formSteps.forEach((step, index) => {
        step.classList.remove('active');
        if (index === 0) {
            step.classList.add('active');
        }
    });
    
    // Reset payment details visibility
    document.getElementById('upiDetails').style.display = 'block';
    document.getElementById('cardDetails').style.display = 'none';
    document.getElementById('netbankingDetails').style.display = 'none';
}

// ============================================
// Utility Functions
// ============================================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Log stored data for debugging (can be accessed from console)
window.getArambaiData = function() {
    return {
        registrations: getRegistrations(),
        contacts: getContacts()
    };
};

console.log('%c Arambai Tengol Website Loaded Successfully! ', 
    'background: linear-gradient(135deg, #FF6B35, #F7931E); color: white; font-size: 14px; padding: 10px; border-radius: 5px;');
console.log('%c Use window.getArambaiData() to view stored registrations and contacts.', 
    'color: #B8B8C8; font-size: 12px;');
