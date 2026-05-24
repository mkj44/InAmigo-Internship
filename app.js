// ==========================================================================
// InAmigos NGO Awareness Webpage Logic
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    // DOM Elements
    const scrollProgress = document.getElementById("scroll-progress");
    const navbar = document.querySelector(".navbar");
    const themeToggle = document.getElementById("theme-toggle");
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");
    const volunteerForm = document.getElementById("volunteer-form");
    const formSuccess = document.getElementById("form-success");
    // Modal Elements
    const projectCards = document.querySelectorAll(".project-card");
    const projectModal = document.getElementById("project-modal");
    const modalClose = document.getElementById("modal-close");
    const modalTitle = document.getElementById("modal-title");
    const modalDesc = document.getElementById("modal-desc");
    const modalImpact = document.getElementById("modal-impact");
    const modalHeaderIcon = document.getElementById("modal-header-icon");
    const modalCtaBtn = document.getElementById("modal-cta-btn");
    // Project Details Data Mapping
    const projectData = {
        seva: {
            title: "Project Seva",
            icon: "fa-hand-holding-heart",
            colorClass: "card-seva",
            desc: "Project Seva is our flagship social welfare program designed to rescue, feed, and clothe individuals in extreme distress. We manage weekly distribution campaigns offering hot, nutritious meals to homeless individuals and build clothing donation boxes to recycle clean wear for families in marginalized slums.",
            impact: "Eradicated severe hunger for thousands by distributing 15,000+ cooked meals. Handed out warm winter blankets, clothing, and footwear, bringing basic comfort and dignity to vulnerable communities."
        },
        bachpanshala: {
            title: "Bachpanshala",
            icon: "fa-graduation-cap",
            colorClass: "card-bachpanshala",
            desc: "Bachpanshala establishes informal education hubs and care spaces inside underprivileged communities. We focus on elementary mathematics, digital training, basic hygiene, and interactive learning methodologies for drop-out children who cannot afford private schooling.",
            impact: "Connected 5,000+ children to interactive learning environments. Supported school-readiness, successfully transitioning over 12% of children into formal, state-funded primary schools."
        },
        jeev: {
            title: "Project Jeev",
            icon: "fa-paw",
            colorClass: "card-jeev",
            desc: "Project Jeev is our dedicated animal welfare division. We organize daily street feeding networks for stray animals, conduct vaccination and sterilization campaigns, and support immediate medical treatments and rescues for injured community animals.",
            impact: "Fed over 1,000+ street animals daily, carried out 200+ critical animal medical rescues, and created local workshops to build harmonious co-existence between urban citizens and neighborhood strays."
        },
        udaan: {
            title: "Project Udaan",
            icon: "fa-venus",
            colorClass: "card-udaan",
            desc: "Project Udaan focuses on empowering rural and semi-urban women with sustainable professional skills. We conduct vocational classes in tailoring, embroidery, and organic handicraft creation, supplemented with modules on basic accounting and online trade.",
            impact: "Empowered 350+ women with technical capabilities and financial self-reliance. Over 80% of our graduates have secured independent income channels, directly contributing to family security and children's welfare."
        },
        prakriti: {
            title: "Project Prakriti",
            icon: "fa-leaf",
            colorClass: "card-prakriti",
            desc: "Project Prakriti drives eco-protection and climate change awareness. We lead weekly cleanliness programs around lakes and markets, set up community segregation drives, and manage massive sapling-planting initiatives to improve green corridors.",
            impact: "Planted 2,500+ native saplings, successfully cleaning dozens of public green belts. Prevented thousands of kilograms of single-use plastics from polluting local waterbodies."
        },
        vikas: {
            title: "Project Vikas",
            icon: "fa-chart-line",
            colorClass: "card-vikas",
            desc: "Project Vikas is our youth skill incubator. We invite students and fresh graduates into professional internships covering content creation, social marketing, logistics, and web development, bridging academic knowledge with active charity work.",
            impact: "Mentored over 250+ student interns. Our community structure has inspired a high retention rate, with dozens of interns choosing to join the InAmigos team as permanent, long-term managers."
        }
    };
    // 1. Scroll Progress & Header Shrink
    window.addEventListener("scroll", () => {
        // Progress Bar
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        scrollProgress.style.width = scrolled + "%";
        // Navbar Scroll Styling
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
        // Active Navigation Highlight
        let currentSection = "";
        const sections = document.querySelectorAll("section");
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute("id");
            }
        });
        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSection}`) {
                link.classList.add("active");
            }
        });
    });
    // 2. Mobile Hamburger Toggle
    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    });
    // Close menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            hamburger.classList.remove("active");
            navMenu.classList.remove("active");
        });
    });
    // 3. Theme Toggle (Light & Dark)
    // Check local storage for theme
    const savedTheme = localStorage.getItem("theme") || "dark-theme";
    document.body.className = savedTheme;
    updateThemeIcon(savedTheme);
    themeToggle.addEventListener("click", () => {
        if (document.body.classList.contains("dark-theme")) {
            document.body.classList.replace("dark-theme", "light-theme");
            localStorage.setItem("theme", "light-theme");
            updateThemeIcon("light-theme");
        } else {
            document.body.classList.replace("light-theme", "dark-theme");
            localStorage.setItem("theme", "dark-theme");
            updateThemeIcon("dark-theme");
        }
    });
    function updateThemeIcon(theme) {
        const icon = themeToggle.querySelector("i");
        if (theme === "light-theme") {
            icon.className = "fa-solid fa-sun";
        } else {
            icon.className = "fa-solid fa-moon";
        }
    }
    // 4. Scroll Reveal (Intersection Observer)
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                // If it's the about section, trigger counters
                if (entry.target.id === "about") {
                    triggerCounters();
                }
                observer.unobserve(entry.target);
            }
        });
    };
    const revealObserver = new IntersectionObserver(revealCallback, {
        root: null,
        threshold: 0.15
    });
    document.querySelectorAll(".scroll-reveal").forEach(el => {
        revealObserver.observe(el);
    });
    // 5. Stat Counter Animation
    let countersActive = false;
    function triggerCounters() {
        if (countersActive) return;
        countersActive = true;
        const counters = document.querySelectorAll(".stat-number");
        
        counters.forEach(counter => {
            const target = +counter.getAttribute("data-target");
            const duration = 1500; // 1.5 seconds
            const startTime = performance.now();
            function updateCounter(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Ease out cubic
                const easeProgress = 1 - Math.pow(1 - progress, 3);
                
                const currentValue = Math.floor(easeProgress * target);
                counter.innerText = currentValue;
                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.innerText = target;
                }
            }
            requestAnimationFrame(updateCounter);
        });
    }
    // 6. Dynamic Project Modals
    projectCards.forEach(card => {
        card.addEventListener("click", () => {
            const projectId = card.getAttribute("data-project");
            const data = projectData[projectId];
            if (data) {
                modalTitle.innerText = data.title;
                modalDesc.innerText = data.desc;
                modalImpact.innerText = data.impact;
                
                // Set modal color-code / icon
                modalHeaderIcon.className = `modal-icon-wrapper ${data.colorClass}`;
                modalHeaderIcon.innerHTML = `<i class="fa-solid ${data.icon}"></i>`;
                
                // Set modal CTA link behavior
                modalCtaBtn.setAttribute("href", `#join`);
                
                // Show modal
                projectModal.classList.add("active");
                projectModal.setAttribute("aria-hidden", "false");
                document.body.style.overflow = "hidden"; // Disable body scroll
            }
        });
    });
    function closeModal() {
        projectModal.classList.remove("active");
        projectModal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = ""; // Enable body scroll
    }
    modalClose.addEventListener("click", closeModal);
    projectModal.addEventListener("click", (e) => {
        if (e.target === projectModal) closeModal();
    });
    // Close on Escape key
    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && projectModal.classList.contains("active")) {
            closeModal();
        }
    });
    
    // Close modal when CTA button clicked
    modalCtaBtn.addEventListener("click", closeModal);
    // 7. Volunteer Form Validation & Submission
    volunteerForm.addEventListener("submit", (e) => {
        e.preventDefault();
        // Form Fields
        const nameInput = document.getElementById("name");
        const emailInput = document.getElementById("email");
        const interestSelect = document.getElementById("interest");
        let isValid = true;
        // Reset Error states
        document.querySelectorAll(".form-group").forEach(group => {
            group.classList.remove("invalid");
        });
        // Validate Name
        if (!nameInput.value.trim()) {
            nameInput.parentElement.classList.add("invalid");
            isValid = false;
        }
        // Validate Email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
            emailInput.parentElement.classList.add("invalid");
            isValid = false;
        }
        // Validate Interest
        if (!interestSelect.value) {
            interestSelect.parentElement.classList.add("invalid");
            isValid = false;
        }
        if (isValid) {
            // Simulate form submission
            volunteerForm.style.opacity = "0.3";
            setTimeout(() => {
                volunteerForm.classList.add("hidden");
                formSuccess.classList.remove("hidden");
                volunteerForm.style.opacity = "1";
            }, 800);
        }
    });
});
