document.addEventListener('DOMContentLoaded', () => {
    
    // Initialize Lucide Icons
    lucide.createIcons();

    /* ==========================================
       STICKY NAVBAR
       ========================================== */
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* ==========================================
       MOBILE MENU TOGGLE
       ========================================== */
    const mobileToggle = document.getElementById('btn-mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const menuIcon = document.getElementById('menu-icon');

    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        const isOpen = navMenu.classList.contains('open');
        
        // Update menu icon
        if (isOpen) {
            menuIcon.setAttribute('data-lucide', 'x');
        } else {
            menuIcon.setAttribute('data-lucide', 'menu');
        }
        lucide.createIcons();
    });

    // Close menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            menuIcon.setAttribute('data-lucide', 'menu');
            lucide.createIcons();
        });
    });

    /* ==========================================
       HERO BEFORE / AFTER TOGGLE
       ========================================== */
    const compareToggle = document.getElementById('compare-toggle');
    const imgBefore = document.getElementById('img-before-element');
    const imgAfter = document.getElementById('img-after-element');
    const statEstetica = document.getElementById('stat-estetica');
    const statProtecao = document.getElementById('stat-protecao');
    const statDurabilidade = document.getElementById('stat-durabilidade');
    const lblBefore = document.getElementById('lbl-before');
    const lblAfter = document.getElementById('lbl-after');

    compareToggle.addEventListener('change', (e) => {
        const showAfter = e.target.checked;

        if (showAfter) {
            imgAfter.classList.remove('hidden');
            imgBefore.classList.add('hidden');
            
            // Stats
            statEstetica.textContent = 'Excelente';
            statEstetica.className = 'stat-val font-success';
            
            statProtecao.textContent = 'Máxima';
            statProtecao.className = 'stat-val font-success';
            
            statDurabilidade.textContent = 'Estendida';
            statDurabilidade.className = 'stat-val text-primary';
            
            // Labels
            lblAfter.classList.add('text-primary');
            lblAfter.classList.remove('text-muted');
            lblBefore.classList.add('text-muted');
            lblBefore.classList.remove('font-warning');
        } else {
            imgAfter.classList.add('hidden');
            imgBefore.classList.remove('hidden');
            
            // Stats
            statEstetica.textContent = 'Crítica (Feia)';
            statEstetica.className = 'stat-val font-warning';
            
            statProtecao.textContent = 'Nenhuma (Exposta)';
            statProtecao.className = 'stat-val font-warning';
            
            statDurabilidade.textContent = 'Reduzida (Ferrugem)';
            statDurabilidade.className = 'stat-val font-warning';
            
            // Labels
            lblAfter.classList.add('text-muted');
            lblAfter.classList.remove('text-primary');
            lblBefore.classList.add('font-warning');
            lblBefore.classList.remove('text-muted');
        }
    });

    /* ==========================================
       BOX CONFIGURATOR / CUSTOMIZER
       ========================================== */
    const capacityRows = document.querySelectorAll('.radio-card-row');
    const selectMaterial = document.getElementById('select-material');
    const colorCards = document.querySelectorAll('.radio-card');
    
    const resultConfigName = document.getElementById('result-config-name');
    const resultDimensions = document.getElementById('result-dimensions');
    const resultAirflow = document.getElementById('result-airflow');
    const resultIndica = document.getElementById('result-indica');
    const heroBoxImg = document.getElementById('hero-box-img');
    const btnUseSimulation = document.getElementById('btn-use-simulation');

    // Data maps
    const capacities = {
        '9000': { name: '7.500 a 9.000 BTU/h', size: '85 x 60 x 35 cm', sizeName: 'P', indica: 'Varandas e áreas externas compactas' },
        '12000': { name: '12.000 BTU/h', size: '90 x 65 x 40 cm', sizeName: 'M', indica: 'Varandas Gourmet e garagens' },
        '18000': { name: '18.000 a 24.000 BTU/h', size: '100 x 80 x 45 cm', sizeName: 'G', indica: 'Fachadas comerciais e quintais amplos' },
        'custom': { name: 'Sob Medida', size: 'Dimensões Personalizáveis', sizeName: 'Custom', indica: 'Projetos especiais e multisplits' }
    };

    const materials = {
        'natural': 'Alumínio Anodizado Natural',
        'pintado': 'Alumínio com Pintura Eletrostática',
        'escovado': 'Alumínio Escovado'
    };

    const colors = {
        'white': { name: 'Branca', file: 'box_white.png' },
        'black': { name: 'Preta', file: 'box_black.png' },
        'champagne': { name: 'Champagne', file: 'box_white.png' }
    };

    let selectedCapacity = '9000';
    let selectedMaterial = 'natural';
    let selectedColor = 'white';

    // Handle Capacity Selection
    capacityRows.forEach(row => {
        row.addEventListener('click', () => {
            capacityRows.forEach(r => {
                r.classList.remove('active');
                const rowIcon = r.querySelector('.check-icon');
                rowIcon.setAttribute('data-lucide', 'circle');
            });
            row.classList.add('active');
            
            const capacityRadio = row.querySelector('input[type="radio"]');
            capacityRadio.checked = true;
            selectedCapacity = capacityRadio.value;
            
            const checkIcon = row.querySelector('.check-icon');
            checkIcon.setAttribute('data-lucide', 'check-circle');
            
            lucide.createIcons();
            updateConfig();
        });
    });

    // Handle Material Selection
    selectMaterial.addEventListener('change', (e) => {
        selectedMaterial = e.target.value;
        updateConfig();
    });

    // Handle Color Selection
    colorCards.forEach(card => {
        card.addEventListener('click', () => {
            colorCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            
            const colorRadio = card.querySelector('input[type="radio"]');
            colorRadio.checked = true;
            selectedColor = colorRadio.value;
            
            updateConfig();
        });
    });

    // Configuration Updater function
    function updateConfig() {
        const cap = capacities[selectedCapacity];
        const mat = materials[selectedMaterial];
        const col = colors[selectedColor];

        // Update Summary Name
        resultConfigName.textContent = `Caixa ${mat} ${col.name} ${cap.sizeName}`;
        
        // Update Dimensions & Details
        resultDimensions.textContent = cap.size;
        resultIndica.textContent = cap.indica;

        // Change visual preview in Hero according to color selected
        if (heroBoxImg) {
            heroBoxImg.src = `assets/${col.file}`;
        }
    }

    // Run initial configuration update
    updateConfig();

    /* ==========================================
       CONFIGURATOR ORÇAMENTO INTEGRATION
       ========================================== */
    btnUseSimulation.addEventListener('click', () => {
        const configText = resultConfigName.textContent;
        const dimensionsText = resultDimensions.textContent;
        const matText = materials[selectedMaterial];
        const colText = colors[selectedColor].name;
        const capText = capacities[selectedCapacity].name;

        const messageText = `Olá! Gostaria de solicitar uma proposta comercial para a Caixa Decorativa ArFort com as seguintes configurações simuladas no site:
- Modelo: ${configText}
- Capacidade do Ar: ${capText}
- Dimensões indicadas: ${dimensionsText}
- Acabamento: ${matText}
- Cor: ${colText}

Estou localizado no Rio Grande do Norte e preciso de um orçamento sem compromisso.`;

        // Pre-fill fields
        document.getElementById('form-message').value = messageText;
        
        // Auto select condenser count
        document.getElementById('form-condenser-count').value = "1";

        // Smooth scroll to contact
        const contactSection = document.getElementById('contato');
        contactSection.scrollIntoView({ behavior: 'smooth' });

        // Highlight form card
        const formPanel = document.getElementById('contact-form-panel');
        formPanel.style.transition = 'box-shadow 0.3s ease, border-color 0.3s ease';
        formPanel.style.borderColor = 'var(--primary)';
        formPanel.style.boxShadow = '0 0 30px rgba(0, 242, 254, 0.3)';

        setTimeout(() => {
            formPanel.style.borderColor = 'var(--border-glass)';
            formPanel.style.boxShadow = 'var(--shadow-glass)';
        }, 1500);
    });

    /* ==========================================
       PORTFOLIO TABS
       ========================================== */
    const tabBtns = document.querySelectorAll('.tab-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                const category = item.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    item.classList.remove('hidden');
                    item.style.animation = 'scaleUp 0.4s ease forwards';
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });

    /* ==========================================
       TESTIMONIALS SLIDER
       ========================================== */
    const testimonials = document.querySelectorAll('.testimonial-card');
    const testDots = document.querySelectorAll('.dot-indicator');
    const prevTestBtn = document.getElementById('prev-test');
    const nextTestBtn = document.getElementById('next-test');
    let activeTestIndex = 0;

    function showTestimonial(index) {
        testimonials.forEach(t => t.classList.remove('active'));
        testDots.forEach(d => d.classList.remove('active'));

        testimonials[index].classList.add('active');
        testDots[index].classList.add('active');
        activeTestIndex = index;
    }

    prevTestBtn.addEventListener('click', () => {
        let index = activeTestIndex - 1;
        if (index < 0) index = testimonials.length - 1;
        showTestimonial(index);
    });

    nextTestBtn.addEventListener('click', () => {
        let index = activeTestIndex + 1;
        if (index >= testimonials.length) index = 0;
        showTestimonial(index);
    });

    testDots.forEach(dot => {
        dot.addEventListener('click', () => {
            const index = parseInt(dot.getAttribute('data-index'));
            showTestimonial(index);
        });
    });

    /* ==========================================
       CONTACT FORM SUBMISSION
       ========================================== */
    const proposalForm = document.getElementById('proposal-form');
    const formSuccessContainer = document.getElementById('form-success-container');
    const successBtuElement = document.getElementById('success-btu');
    const resetFormBtn = document.getElementById('btn-reset-form');

    proposalForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitBtn = proposalForm.querySelector('button[type="submit"]');
        const originalBtnHTML = submitBtn.innerHTML;
        
        // Show spinner / loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<i data-lucide="loader-2" class="spin-slow"></i> Processando...`;
        lucide.createIcons();

        // Simulated API Call
        setTimeout(() => {
            proposalForm.classList.add('hidden');
            formSuccessContainer.classList.remove('hidden');
            
            // Set dynamic success subtitle from config
            const mat = materials[selectedMaterial];
            const col = colors[selectedColor].name;
            const cap = capacities[selectedCapacity].name;
            successBtuElement.textContent = `Alumínio ${mat} — ${col.name} (${cap.name})`;

            // Scroll form panel back into view
            document.getElementById('contact-form-panel').scrollIntoView({ behavior: 'smooth' });
            
            // Re-enable button
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHTML;
            lucide.createIcons();
        }, 1200);
    });

    resetFormBtn.addEventListener('click', () => {
        proposalForm.reset();
        formSuccessContainer.classList.add('hidden');
        proposalForm.classList.remove('hidden');
    });

    /* ==========================================
       SCROLL SECTION ACTIVE LINK TRACKING
       ========================================== */
    const sections = document.querySelectorAll('section');
    
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    /* ==========================================
       LUXURY ANIMATIONS & SCROLL REVEAL
       ========================================== */
    
    // 1. Scroll Reveal Intersection Observer
    const revealOptions = {
        root: null,
        rootMargin: '0px 0px -10% 0px', // Triggers slightly before element enters viewport
        threshold: 0.05
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Optional: Stop observing after revealing once
                revealObserver.unobserve(entry.target);
            }
        });
    }, revealOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // Instantly reveal Hero on load for seamless entry
    setTimeout(() => {
        const heroSection = document.getElementById('home');
        if (heroSection) {
            heroSection.classList.add('revealed');
        }
    }, 200);

    // 2. Interactive Spotlight Pointer Effect for Cards
    const spotlightCards = document.querySelectorAll('.service-card, .portfolio-item, .simulator-card, .contact-card');
    
    spotlightCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });
});
