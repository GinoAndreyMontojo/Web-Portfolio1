// Theme toggle
function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? '' : 'light';
    html.setAttribute('data-theme', newTheme);
    
    // Update icon
    const themeBtn = document.querySelector('.controls .icon-btn i');
    if (newTheme === 'light') {
        themeBtn.className = 'fas fa-sun';
    } else {
        themeBtn.className = 'fas fa-moon';
    }
}

// Color picker toggle
function toggleColorPicker() {
    const colorOptions = document.getElementById('colorOptions');
    colorOptions.classList.toggle('active');
}

// Change accent color
function changeAccent(primary, hover) {
    document.documentElement.style.setProperty('--accent', primary);
    document.documentElement.style.setProperty('--accent-hover', hover);
    
    // Convert hex to rgba for glow effect
    const r = parseInt(primary.slice(1, 3), 16);
    const g = parseInt(primary.slice(3, 5), 16);
    const b = parseInt(primary.slice(5, 7), 16);
    document.documentElement.style.setProperty('--accent-glow', `rgba(${r}, ${g}, ${b}, 0.3)`);
}

// Close color picker when clicking outside
document.addEventListener('click', (e) => {
    const colorPicker = document.querySelector('.color-picker');
    const colorOptions = document.getElementById('colorOptions');
    if (!colorPicker.contains(e.target)) {
        colorOptions.classList.remove('active');
    }
});

// Form submission
function handleSubmit(e) {
    e.preventDefault();
    alert('Message sent successfully! 🚀');
    e.target.reset();
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Skill progress bar animation on scroll
const observerOptions = {
    threshold: 0.3,
    rootMargin: '0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progressBars = entry.target.querySelectorAll('.tech-progress');
            progressBars.forEach(bar => {
                const width = bar.getAttribute('data-width');
                bar.style.width = width;
            });
        }
    });
}, observerOptions);

// Observe skills section
const skillsSection = document.getElementById('skills');
if (skillsSection) {
    observer.observe(skillsSection);
}

// Profile image upload functionality
const profileImage = document.getElementById('profileImage');
if (profileImage) {
    profileImage.addEventListener('click', () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    const beforeElement = window.getComputedStyle(profileImage, '::before');
                    profileImage.style.setProperty('--profile-image', `url(${event.target.result})`);
                    
                    // Update the background through a custom property
                    const style = document.createElement('style');
                    style.innerHTML = `
                        #profileImage::before {
                            background-image: url(${event.target.result}) !important;
                        }
                    `;
                    document.head.appendChild(style);
                };
                reader.readAsDataURL(file);
            }
        };
        
        input.click();
    });
    
    profileImage.style.cursor = 'pointer';
    profileImage.title = 'Click to change profile picture';
}

// Add animation classes on scroll for sections
const sections = document.querySelectorAll('section');
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1
});

sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    sectionObserver.observe(section);
});

// Prevent first section from fading in
const firstSection = document.querySelector('.hero');
if (firstSection) {
    firstSection.style.opacity = '1';
    firstSection.style.transform = 'translateY(0)';
}

// Console log for developers
console.log('%c🚀 IT Professional Portfolio', 'color: #00ff88; font-size: 20px; font-weight: bold;');
console.log('%cBuilt with HTML, CSS, and JavaScript', 'color: #888888; font-size: 14px;');
console.log('%cFeel free to check out the code!', 'color: #888888; font-size: 14px;');