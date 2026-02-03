/**
 * TLS & mTLS Guide - Interactive Scripts
 */

// Copy code to clipboard
function copyCode(button) {
    const codeBlock = button.closest('.command-block').querySelector('code');
    const text = codeBlock.textContent;

    navigator.clipboard.writeText(text).then(() => {
        // Visual feedback
        const originalSvg = button.innerHTML;
        button.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="20 6 9 17 4 12"/>
            </svg>
        `;
        button.style.color = '#10b981';

        setTimeout(() => {
            button.innerHTML = originalSvg;
            button.style.color = '';
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe animated elements
document.querySelectorAll('.card, .cert-node, .message, .mtls-step, .store-card, .command-block, .summary-card, .workflow-step').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
});

// Add visible class styles
document.head.insertAdjacentHTML('beforeend', `
    <style>
        .visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    </style>
`);

// Navbar background on scroll
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.style.background = 'rgba(15, 15, 26, 0.95)';
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(15, 15, 26, 0.8)';
        navbar.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
});

// Handshake animation on hover
const handshakeSteps = document.querySelectorAll('.message');
handshakeSteps.forEach((step, index) => {
    step.addEventListener('mouseenter', () => {
        step.style.transform = 'scale(1.02)';
        step.style.zIndex = '10';
    });

    step.addEventListener('mouseleave', () => {
        step.style.transform = 'scale(1)';
        step.style.zIndex = '1';
    });
});

// mTLS steps animation
const mtlsSteps = document.querySelectorAll('.mtls-step');
mtlsSteps.forEach((step, index) => {
    step.style.transitionDelay = `${index * 0.1}s`;
});

// Certificate chain hover effects
const certNodes = document.querySelectorAll('.cert-node');
certNodes.forEach(node => {
    node.addEventListener('mouseenter', () => {
        node.style.transform = 'scale(1.02)';
        node.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
    });

    node.addEventListener('mouseleave', () => {
        node.style.transform = 'scale(1)';
        node.style.boxShadow = 'none';
    });
});

// Store cards hover effects
const storeCards = document.querySelectorAll('.store-card');
storeCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-4px)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });
});

// Active nav link highlighting
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.pageYOffset;

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add active link style
document.head.insertAdjacentHTML('beforeend', `
    <style>
        .nav-links a.active {
            color: var(--text-primary);
        }
        .nav-links a.active::after {
            width: 100%;
        }
    </style>
`);

// Workflow step animation
const workflowSteps = document.querySelectorAll('.workflow-step');
workflowSteps.forEach((step, index) => {
    step.style.transitionDelay = `${index * 0.15}s`;
});

// Command block syntax highlighting enhancement
document.querySelectorAll('.command-block code').forEach(block => {
    const text = block.textContent;
    const lines = text.split('\n');

    const highlightedLines = lines.map(line => {
        // If line is a comment, highlight entire line
        if (line.trim().startsWith('#')) {
            return `<span class="hl-comment">${line}</span>`;
        }

        // Use placeholders to avoid regex conflicts
        const strings = [];
        let result = line.replace(/"([^"]+)"/g, (match) => {
            strings.push(match);
            return `__STRING_${strings.length - 1}__`;
        });

        // Highlight keytool/openssl commands
        result = result.replace(/\b(keytool|openssl)\b/g, '<span class="hl-cmd">$1</span>');

        // Highlight flags
        result = result.replace(/ (-{1,2}[\w-]+)/g, ' <span class="hl-flag">$1</span>');

        // Restore strings with highlighting
        result = result.replace(/__STRING_(\d+)__/g, (_, i) => {
            return `<span class="hl-string">${strings[i]}</span>`;
        });

        return result;
    });

    block.innerHTML = highlightedLines.join('\n');
});

// Add syntax highlighting styles
document.head.insertAdjacentHTML('beforeend', `
    <style>
        .hl-comment { color: #6b7280; }
        .hl-cmd { color: #a78bfa; }
        .hl-flag { color: #60a5fa; }
        .hl-string { color: #f59e0b; }
    </style>
`);

// Add print styles
document.head.insertAdjacentHTML('beforeend', `
    <style>
        @media print {
            .navbar {
                position: static;
                background: white;
                color: black;
            }

            .hero {
                min-height: auto;
                padding: 2rem;
            }

            .section {
                padding: 2rem;
                page-break-inside: avoid;
            }

            .command-block {
                page-break-inside: avoid;
            }

            body {
                background: white;
                color: black;
            }

            .card, .store-card, .comparison-card, .summary-card {
                border: 1px solid #ccc;
                background: #f9f9f9;
            }
        }
    </style>
`);

// Console easter egg
console.log('%c🔒 TLS & mTLS Guide', 'font-size: 24px; font-weight: bold; color: #3b82f6;');
console.log('%cSécurisez vos communications avec les bonnes pratiques!', 'font-size: 14px; color: #94a3b8;');
