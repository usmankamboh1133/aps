// September events data inlined
const septemberEvents = [
    { date: "2nd Sep, 25", activity: "Investiture Ceremony", images: ["ed1.jpg", "ed2.jpg"] },
    { date: "3rd Sep, 25", activity: "Independence Day Function and Marka-e-Haq", images: ["fld1.jpg", "fld2.jpg"] },
    { date: "3rd Sep, 25", activity: "CCA Zero Period: Proud Pakistani Activity on Defence Day", images: ["pcd1.jpg", "pcd2.jpg"] },
    { date: "4th Sep, 25", activity: "Assembly: Defence Day", images: ["ptm1.jpg", "ptm2.jpg"] },
    { date: "4th Sep, 25", activity: "External CCA Prize Distribution", images: ["wst1.jpg", "wst2.jpg"] },
    { date: "8th Sep, 25", activity: "Assembly: International Literacy Day", images: ["ed3.jpg", "fld3.jpg"] },
    { date: "10th Sep, 25", activity: "CCA Zero Period: V.E (Peace and Harmony)", images: ["pcd3.jpg", "ptm3.jpg"] },
    { date: "8th-12th Sep, 25", activity: "Flood Relief Donations", images: ["wst3.jpg", "gd.jpg"] },
    { date: "12th Sep, 25", activity: "Eid Milad-un-Nabi :Inter-House Naat Competition", images: ["gd1.jpg", "gd2.jpg"] },
    { date: "13th Sep, 25", activity: "Progress Review Session: 1", images: ["gd6.jpg", "ed1.jpg"] },
    { date: "15th Sep, 25", activity: "Assembly: Rabi-ul-Awwal", images: ["ed2.jpg", "fld1.jpg"] },
    { date: "17th Sep, 25", activity: "CCA Zero Period: SWMP: Craft with Waste", images: ["fld2.jpg", "pcd1.jpg"] },
    { date: "18th Sep, 25", activity: "Assembly: Stranger is Danger", images: ["pcd2.jpg", "ptm1.jpg"] },
    { date: "22nd Sep, 25", activity: "Assembly: World Peace Day", images: ["ptm2.jpg", "wst1.jpg"] },
    { date: "22nd Sep, 25", activity: "World Peace Day Activities", images: ["wst2.jpg", "ed3.jpg"] },
    { date: "24th Sep, 25", activity: "CCA Zero Period: Earthquake Drill/Qiraat Competition Audition", images: ["fld3.jpg", "pcd3.jpg"] },
    { date: "25th Sep, 25", activity: "Assembly: Health and Hygiene", images: ["ptm3.jpg", "wst3.jpg"] },
    { date: "29th Sep, 25", activity: "Assembly: Importance of Handwashing", images: ["gd.jpg", "gd1.jpg"] },
    { date: "30th Sep, 25", activity: "Assembly: Oral Hygiene", images: ["gd2.jpg", "gd6.jpg"] }
];

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for internal links (starting with #)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Hamburger menu toggle
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
        // Close menu when clicking a link
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }

    // Modal functions for gallery
    window.openModal = function(src) {
        const modal = document.getElementById('modal');
        const modalImg = document.getElementById('modal-img');
        modal.style.display = 'block';
        modalImg.src = src;
    }

    window.closeModal = function() {
        const modal = document.getElementById('modal');
        modal.style.display = 'none';
    }

    // Close modal on outside click
    window.onclick = function(event) {
        const modal = document.getElementById('modal');
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    }

    // Form validation for contact form
    function validateForm() {
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        let valid = true;

        if (name === '') {
            alert('Name is required');
            valid = false;
        }

        if (email === '' || !email.includes('@')) {
            alert('Valid email is required');
            valid = false;
        }

        if (message === '') {
            alert('Message is required');
            valid = false;
        }

        return valid;
    }

    // Attach validation to form submit
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', function(e) {
            if (!validateForm()) {
                e.preventDefault();
            }
        });
    }

    // Function to render September events dynamically
    function renderSeptemberEvents() {
        const container = document.getElementById('september-events-container');
        container.innerHTML = ''; // Clear previous content

        septemberEvents.forEach(event => {
            const eventCard = document.createElement('div');
            eventCard.className = 'card';

            const eventTitle = document.createElement('h2');
            eventTitle.textContent = `${event.date}: ${event.activity}`;
            eventCard.appendChild(eventTitle);

            const imagesDiv = document.createElement('div');
            imagesDiv.className = 'event-images';

            event.images.forEach(imgSrc => {
                const img = document.createElement('img');
                img.src = imgSrc;
                img.alt = event.activity;
                img.className = 'event-image';
                imagesDiv.appendChild(img);
            });

            eventCard.appendChild(imagesDiv);
            container.appendChild(eventCard);
        });
    }

    // Attach event listener for September events link
    const septemberLink = document.getElementById('show-september-events');
    if (septemberLink) {
        septemberLink.addEventListener('click', function(e) {
            e.preventDefault();
            renderSeptemberEvents();
            // Optionally scroll to the events container
            document.getElementById('september-events-container').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Image slideshow for index page hero image
    const heroImage = document.getElementById('hero-image');
    if (heroImage) {
        const images = ['p1.jpg', 'ed2.jpg', 'ed3.jpg', 'p2.jpg', 'pcd1.jpg', 'pcd2.jpg', 'pcd3.jpg', 'ptm1.jpg', 'ptm2.jpg', 'ptm3.jpg'];
        let currentIndex = 0;
        setInterval(() => {
            currentIndex = (currentIndex + 1) % images.length;
            heroImage.src = images[currentIndex];
        }, 3000); // Change image every 3 seconds
    }

    // Initialize AOS (Animate On Scroll) library
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        mirror: false
    });

    // Initialize Swup for page transitions
    const swup = new Swup();
});