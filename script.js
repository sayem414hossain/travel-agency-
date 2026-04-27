// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Destinations data
const destinations = [
    {
        name: 'Maldives',
        image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=250&fit=crop',
        description: 'Crystal clear waters and luxury resorts'
    },
    {
        name: 'Bali, Indonesia',
        image: 'https://images.unsplash.com/photo-1552622174-73cb22fc6960?w=400&h=250&fit=crop',
        description: 'Spiritual temples and stunning beaches'
    },
    {
        name: 'Paris, France',
        image: 'https://images.unsplash.com/photo-1524390241444-842eb3e31a5d?w=400&h=250&fit=crop',
        description: 'City of love and iconic landmarks'
    },
    {
        name: 'Santorini, Greece',
        image: 'https://images.unsplash.com/photo-1571896349840-0d6f622e02f4?w=400&h=250&fit=crop',
        description: 'White houses and blue domes'
    },
    {
        name: 'Tokyo, Japan',
        image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=250&fit=crop',
        description: 'Futuristic city with ancient traditions'
    },
    {
        name: 'Machu Picchu',
        image: 'https://images.unsplash.com/photo-1573228089878-2b7facc9d8e4?w=400&h=250&fit=crop',
        description: 'Ancient Incan wonder of the world'
    }
];

// Populate destinations
const destinationsGrid = document.getElementById('destinationsGrid');
destinations.forEach((destination, index) => {
    const card = document.createElement('div');
    card.className = 'destination-card';
    card.style.animationDelay = `${index * 0.1}s`;
    card.innerHTML = `
        <div class="destination-image" style="background-image: url('${destination.image}')">
            <div class="destination-overlay">
                <h3 class="destination-name">${destination.name}</h3>
                <p>${destination.description}</p>
            </div>
        </div>
    `;
    card.addEventListener('click', () => {
        alert(`Planning your trip to ${destination.name}! 🌟`);
    });
    destinationsGrid.appendChild(card);
});

// Booking form
const bookingForm = document.getElementById('bookingForm');
bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const fromCity = document.getElementById('fromCity').value;
    const toCity = document.getElementById('toCity').value;
    const departureDate = document.getElementById('departureDate').value;
    const guests = document.getElementById('guests').value;
    
    // Simulate search
    setTimeout(() => {
        alert(`Searching for flights from ${fromCity} to ${toCity} on ${departureDate} for ${guests}...\n\nFound amazing deals! ✈️🏨`);
    }, 500);
});

// Set minimum date to today
document.getElementById('departureDate').min = new Date().toISOString().split('T')[0];

// Book buttons
document.querySelectorAll('.book-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        alert('Booking confirmed! Your adventure awaits! 🎉');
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
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe sections for scroll animations
document.querySelectorAll('.destination-card, .package-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// Hero CTA buttons
document.querySelector('.cta-button.primary').addEventListener('click', () => {
    document.querySelector('.booking').scrollIntoView({ behavior: 'smooth' });
});

document.querySelector('.cta-button.secondary').addEventListener('click', () => {
    document.getElementById('destinations').scrollIntoView({ behavior: 'smooth' });
});