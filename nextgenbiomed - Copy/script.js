document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Logic
    const navUl = document.querySelector('.menu ul');
    if (navUl && !document.getElementById('theme-btn')) {
        const li = document.createElement('li');
        li.innerHTML = `<button id="theme-btn">NIGHT MODE</button>`;
        navUl.appendChild(li);

        const btn = document.getElementById('theme-btn');
        btn.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme');
            const target = current === 'day' ? 'night' : 'day';
            document.documentElement.setAttribute('data-theme', target);
            btn.innerText = target === 'day' ? 'NIGHT MODE' : 'DAY MODE';
        });
    }
        // 2. SMART ACCORDIONS (Pipeline Page)
    const accHeaders = document.querySelectorAll('.acc-header');
    accHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const body = header.nextElementSibling;
            const isOpen = body.style.maxHeight;

            // Close all others with a "liquid" feel
            document.querySelectorAll('.acc-body').forEach(b => b.style.maxHeight = null);
            
            // Toggle current
            if (!isOpen) {
                body.style.maxHeight = body.scrollHeight + "px";
                header.style.color = "#ff7200";
            } else {
                header.style.color = "#fff";
            }
        });
    });

    // 2. Map Fix (Contact Page)
    const map = document.querySelector('.map-placeholder');
    if (map) {
        map.innerHTML = `<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d121516.4883446006!2d30.9317511674488!3d-17.854044569588667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1931a4e7067a52ad%3A0xbb88d8b67270f20c!2sHarare!5e0!3m2!1sen!2szw!4v1715700000000!5m2!1sen!2szw" width="100%" height="300" style="border:0; border-radius:15px;" allowfullscreen="" loading="lazy"></iframe>`;
    }

    // 3. Counter Fix
    document.querySelectorAll('.count').forEach(c => c.innerText = c.getAttribute('data-target'));
    // Force Home Text to stay white even in day mode
    const checkHomeTheme = () => {
        const isHero = document.querySelector('.hero-section');
        if (isHero) {
            isHero.style.color = "white"; // Safeguard for homepage visibility
        }
    };
    document.addEventListener("DOMContentLoaded", () => {
    const accHeaders = document.querySelectorAll(".pipeline-grid .acc-header");

    accHeaders.forEach((header) => {
        header.addEventListener("click", () => {
            const currentCard = header.closest(".acc-card");
            
            // Toggle the 'active-row' class on the clicked card
            currentCard.classList.toggle("active-row");
        });
    });
});
fetch('https://nextgenbiomed.com', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email: email, token: token })
})
.then(response => response.json())
.then(data => {
    if (data.success) {
        // Save session token if applicable
        localStorage.setItem('userToken', data.sessionToken);
        window.location.href = "dashboard.html";
    } else {
        alert('Authentication failed: ' + data.message);
    }
})
.catch(error => {
    console.error('Error:', error);
    alert('Server connection error.');
});

// Feature 1: Accordion Logic
function toggleAccordion(element) {
    const content = element.nextElementSibling;
    const isOpen = content.style.display === "block";
    
    // Close all others
    document.querySelectorAll('.accordion-content').forEach(c => c.style.display = "none");
    
    // Toggle current
    content.style.display = isOpen ? "none" : "block";
}

// Feature 2: Form Validation for Contact Page
const contactForm = document.querySelector('#contact-form');
if(contactForm) {
    contactForm.addEventListener('submit', function(e) {
        const email = document.querySelector('#email').value;
        if(!email.includes('@')) {
            e.preventDefault();
            alert("Please enter a valid email address.");
        } else {
            alert("Message sent successfully!");
        }
    });
}
});