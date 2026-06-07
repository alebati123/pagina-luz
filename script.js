/**
 * Centro Valenciano de Rosario - Interactive Logic Script
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       SCROLL-DRIVEN HEADER & NAVIGATION ACTIVE LINKS
       ========================================================================== */
    const header = document.getElementById('main-header');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    const handleScroll = () => {
        // Toggle header glass class on scroll
        if (window.scrollY > 50) {
            header.classList.add('header-glass');
        } else {
            header.classList.remove('header-glass');
        }

        // Active navigation link tracking
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 180; // Offset for header height
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial run on load

    /* ==========================================================================
       MOBILE RESPONSIVE NAV MENU
       ========================================================================== */
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const mobileMenuLinks = navMenu.querySelectorAll('a, button');

    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('menu-active');
        const icon = mobileMenuToggle.querySelector('i');
        if (navMenu.classList.contains('menu-active')) {
            icon.className = 'fa-solid fa-xmark';
        } else {
            icon.className = 'fa-solid fa-bars';
        }
    });

    // Close menu when clicking on links
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('menu-active');
            mobileMenuToggle.querySelector('i').className = 'fa-solid fa-bars';
        });
    });

    /* ==========================================================================
       SCROLL REVEAL ANIMATION (INTERSECTION OBSERVER)
       ========================================================================== */
    const revealElements = document.querySelectorAll('.reveal-on-scroll');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                observer.unobserve(entry.target); // Trigger only once
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    /* ==========================================================================
       INTERACTIVE PILLARS DIAGRAM
       ========================================================================== */
    const interactivePillarsSvg = document.querySelector('.interactive-pillars-svg');
    const petals = document.querySelectorAll('.pillar-petal');
    const pillarTitle = document.getElementById('pillar-title');
    const pillarDesc = document.getElementById('pillar-desc');
    const infoPanel = document.getElementById('pillar-info-panel');

    // Data for each pillar
    const pillarsData = {
        danza: {
            title: "Danza y Movimiento",
            desc: "Nuestro 'Cuerpo de Baile Micalet' representa el folklore valenciano a través de bailes típicos como la Jota, vistiendo indumentarias tradicionales de seda y encaje confeccionadas a mano.",
            border: "var(--color-teal)"
        },
        musica: {
            title: "Música Levantina",
            desc: "El conjunto coral 'Coro Voces Levantinas' ensaya e interpreta canciones tradicionales populares de Valencia y España en general, participando de recitales y encuentros corales regionales.",
            border: "var(--color-red)"
        },
        gastronomia: {
            title: "Cocina y Tradición",
            desc: "La paella valenciana es el pilar de nuestras mesas. Organizamos tradicionales almuerzos de camaradería y participamos anualmente en la Fiesta Nacional de Colectividades.",
            border: "var(--color-yellow)"
        },
        idioma: {
            title: "Nuestra Lengua y Cultura",
            desc: "Promovemos e impartimos talleres dinámicos del idioma valenciano y mantenemos una nutrida biblioteca literaria para dar a conocer la riqueza lingüística de la región levantina.",
            border: "var(--color-orange)"
        }
    };

    const updatePillarInfo = (pillarId) => {
        const data = pillarsData[pillarId];
        if (data) {
            infoPanel.style.opacity = '0';
            setTimeout(() => {
                pillarTitle.textContent = data.title;
                pillarDesc.textContent = data.desc;
                infoPanel.style.borderLeftColor = data.border;
                infoPanel.style.opacity = '1';
            }, 200);
        }
    };

    petals.forEach(petal => {
        const pillarId = petal.getAttribute('data-pillar');
        
        petal.addEventListener('click', () => {
            petals.forEach(p => p.classList.remove('active-petal'));
            petal.classList.add('active-petal');
            interactivePillarsSvg.classList.add('has-active');
            updatePillarInfo(pillarId);
        });

        petal.addEventListener('mouseenter', () => {
            if (!interactivePillarsSvg.classList.contains('has-active')) {
                updatePillarInfo(pillarId);
            }
        });
    });

    // Reset diagram info panel on click outside svg
    document.addEventListener('click', (e) => {
        if (!interactivePillarsSvg.contains(e.target) && !infoPanel.contains(e.target)) {
            petals.forEach(p => p.classList.remove('active-petal'));
            interactivePillarsSvg.classList.remove('has-active');
            // Restore default text
            pillarTitle.textContent = "Cultura Valenciana";
            pillarDesc.textContent = "Preservando y difundiendo nuestras raíces a través de la Danza, la Música, la Gastronomía y el Idioma. Seleccioná un pétalo para conocer más sobre cada área.";
            infoPanel.style.borderLeftColor = "var(--color-orange)";
        }
    });

    /* ==========================================================================
       ACTIVITY CARDS DETAILS MODAL
       ========================================================================== */
    const activityModal = document.getElementById('activity-detail-modal');
    const activityModalClose = document.getElementById('activity-modal-close');
    const activityTitle = document.getElementById('activity-detail-header').querySelector('h3');
    const activityBody = document.getElementById('activity-detail-body');
    const activityCtaBtn = document.getElementById('activity-modal-cta-btn');
    const activityButtons = document.querySelectorAll('.learn-more-activity');

    const activitiesDetailData = {
        danza: {
            title: "Cuerpo de Baile Micalet & Voces Levantinas",
            content: `
                <div class="activity-detail-meta">
                    <div class="meta-item"><i class="fa-solid fa-calendar-days"></i> Sábados y Viernes</div>
                    <div class="meta-item"><i class="fa-solid fa-clock"></i> Ensayos por la tarde</div>
                    <div class="meta-item"><i class="fa-solid fa-users"></i> Jóvenes y Adultos</div>
                </div>
                <p class="section-text">
                    Nuestras agrupaciones artísticas representan el alma expresiva de nuestra casona. El <strong>Cuerpo de Baile Micalet</strong> ensaya los días sábados de 15:30 a 18:00 hs. Está conformado por jóvenes que interpretan y difunden jotas tradicionales de Castellón, Valencia y Alicante.
                </p>
                <p class="section-text">
                    El <strong>Coro Voces Levantinas</strong>, por su parte, ensaya los días viernes de 19:30 a 21:00 hs. Es una propuesta abierta a todas las edades que quieran deleitarse con canciones populares españolas. No se requieren conocimientos musicales previos.
                </p>
                <div class="activity-modal-body-list">
                    <strong>¿Qué vas a encontrar?</strong>
                    <ul>
                        <li><i class="fa-solid fa-circle-check text-teal mr-2"></i> Participación en festivales locales y nacionales.</li>
                        <li><i class="fa-solid fa-circle-check text-teal mr-2"></i> Capacitaciones periódicas con profesores de España.</li>
                        <li><i class="fa-solid fa-circle-check text-teal mr-2"></i> Clases de música tradicional e indumentaria.</li>
                    </ul>
                </div>
            `
        },
        cultura: {
            title: "Talleres Literarios e Idioma Valenciano",
            content: `
                <div class="activity-detail-meta">
                    <div class="meta-item"><i class="fa-solid fa-calendar-days"></i> Martes y Jueves</div>
                    <div class="meta-item"><i class="fa-solid fa-clock"></i> 18:30 a 20:00 hs</div>
                    <div class="meta-item"><i class="fa-solid fa-graduation-cap"></i> Nivel Principiante / Intermedio</div>
                </div>
                <p class="section-text">
                    Mantenemos vivo el idioma autóctono cooficial de la Comunidad Valenciana a través de talleres interactivos y didácticos. El curso de valenciano incluye clases de conversación, lectura literaria, gramática fundamental y cultura general.
                </p>
                <p class="section-text">
                    Además, contamos con una nutrida biblioteca repleta de títulos históricos únicos en Rosario. Nuestro bibliotecario realiza lecturas abiertas el último jueves de cada mes, promoviendo debates literarios enriquecedores.
                </p>
                <div class="activity-modal-body-list">
                    <strong>Beneficios del taller:</strong>
                    <ul>
                        <li><i class="fa-solid fa-circle-check text-red mr-2"></i> Certificación de participación al finalizar el ciclo.</li>
                        <li><i class="fa-solid fa-circle-check text-red mr-2"></i> Acceso libre a más de 500 ejemplares en valenciano.</li>
                        <li><i class="fa-solid fa-circle-check text-red mr-2"></i> Grupos reducidos para garantizar la conversación.</li>
                    </ul>
                </div>
            `
        },
        gastronomia: {
            title: "Almuerzos, Cenas y Clases de Cocina",
            content: `
                <div class="activity-detail-meta">
                    <div class="meta-item"><i class="fa-solid fa-calendar-days"></i> 2° Domingo de cada mes</div>
                    <div class="meta-item"><i class="fa-solid fa-clock"></i> Almuerzos desde las 12:30 hs</div>
                    <div class="meta-item"><i class="fa-solid fa-utensils"></i> Menú tradicional completo</div>
                </div>
                <p class="section-text">
                    Nuestras paellas gigantes son famosas en toda la ciudad. Organizamos almuerzos familiares en nuestra gran casona donde podés degustar paella clásica elaborada a leña, mariscos frescos y postres típicos de la huerta valenciana.
                </p>
                <p class="section-text">
                    Asimismo, en noviembre participamos activamente de la tradicional <strong>Fiesta Nacional de Colectividades de Rosario</strong>, montando nuestro clásico stand en el Parque Nacional a la Bandera, atendido por jóvenes de la institución.
                </p>
                <div class="activity-modal-body-list">
                    <strong>Propuestas:</strong>
                    <ul>
                        <li><i class="fa-solid fa-circle-check text-orange mr-2"></i> Talleres prácticos para aprender a cocinar paella.</li>
                        <li><i class="fa-solid fa-circle-check text-orange mr-2"></i> Cenas temáticas de tapas valencianas.</li>
                        <li><i class="fa-solid fa-circle-check text-orange mr-2"></i> Descuentos especiales para socios en las porciones.</li>
                    </ul>
                </div>
            `
        },
        tradiciones: {
            title: "Las Fallas & Virgen de los Desamparados",
            content: `
                <div class="activity-detail-meta">
                    <div class="meta-item"><i class="fa-solid fa-calendar-days"></i> Marzo y Mayo</div>
                    <div class="meta-item"><i class="fa-solid fa-fire"></i> Festividades tradicionales</div>
                    <div class="meta-item"><i class="fa-solid fa-heart"></i> Devoción y Folklore</div>
                </div>
                <p class="section-text">
                    Las Fallas son la máxima expresión del folclore valenciano. Cada mes de marzo, los socios y jóvenes construimos un gran monumento fallero de cartón piedra satírico en Rosario, culminando con la tradicional "Cremà" al caer la noche, rodeados de música y fuegos artificiales.
                </p>
                <p class="section-text">
                    En mayo, veneramos a nuestra patrona, la <strong>Virgen de los Desamparados</strong>. Realizamos una emotiva misa cantada en la Catedral de Rosario, seguida de una procesión y posterior ofrenda de ramos florales en nuestra sede.
                </p>
                <div class="activity-modal-body-list">
                    <strong>Eventos tradicionales:</strong>
                    <ul>
                        <li><i class="fa-solid fa-circle-check text-yellow mr-2"></i> Elección de la Fallera Mayor del Centro.</li>
                        <li><i class="fa-solid fa-circle-check text-yellow mr-2"></i> Desfiles con trajes típicos valencianos.</li>
                        <li><i class="fa-solid fa-circle-check text-yellow mr-2"></i> Buñuelos de calabaza y chocolate caliente durante las fallas.</li>
                    </ul>
                </div>
            `
        }
    };

    activityButtons.forEach(button => {
        button.addEventListener('click', () => {
            const activityId = button.getAttribute('data-activity');
            const data = activitiesDetailData[activityId];
            if (data) {
                activityTitle.textContent = data.title;
                activityBody.innerHTML = data.content;
                activityModal.classList.add('modal-active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    activityModalClose.addEventListener('click', () => {
        activityModal.classList.remove('modal-active');
        document.body.style.overflow = 'auto';
    });

    activityModal.addEventListener('click', (e) => {
        if (e.target === activityModal) {
            activityModal.classList.remove('modal-active');
            document.body.style.overflow = 'auto';
        }
    });

    /* ==========================================================================
       ASSOCIATION MODAL (MULTI-STEP FORM FLOW)
       ========================================================================== */
    const associationModal = document.getElementById('association-modal');
    const openModalBtns = document.querySelectorAll('.open-modal-btn');
    const modalClose = document.getElementById('modal-close');
    const assocForm = document.getElementById('association-form');
    
    // Steps control
    const formSteps = assocForm.querySelectorAll('.form-step');
    const stepIndicators = document.querySelectorAll('.step-indicator .step');
    let currentStep = 1;

    const openAssociationModal = () => {
        associationModal.classList.add('modal-active');
        document.body.style.overflow = 'hidden';
        activityModal.classList.remove('modal-active'); // Close activity modal if open
        goToStep(1);
    };

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', openAssociationModal);
    });

    activityCtaBtn.addEventListener('click', openAssociationModal);

    const closeAssociationModal = () => {
        associationModal.classList.remove('modal-active');
        document.body.style.overflow = 'auto';
    };

    modalClose.addEventListener('click', closeAssociationModal);
    associationModal.addEventListener('click', (e) => {
        if (e.target === associationModal) {
            closeAssociationModal();
        }
    });

    // Step navigation
    const goToStep = (stepNum) => {
        currentStep = stepNum;
        
        // Update form step panes
        formSteps.forEach(pane => {
            pane.classList.remove('step-pane-active');
            if (parseInt(pane.getAttribute('data-step-pane')) === stepNum) {
                pane.classList.add('step-pane-active');
            }
        });

        // Update indicators
        stepIndicators.forEach(indicator => {
            const stepVal = parseInt(indicator.getAttribute('data-step'));
            indicator.className = 'step';
            if (stepVal === stepNum) {
                indicator.classList.add('step-active');
            } else if (stepVal < stepNum) {
                indicator.classList.add('step-completed');
            }
        });
    };

    // Form inputs validation per step
    const validateStep = (stepNum) => {
        const activePane = assocForm.querySelector(`[data-step-pane="${stepNum}"]`);
        const inputs = activePane.querySelectorAll('input[required], select[required], textarea[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.reportValidity();
            } else if (input.type === 'email' && !input.validity.valid) {
                isValid = false;
                input.reportValidity();
            }
        });
        
        return isValid;
    };

    // Handle next step buttons
    assocForm.querySelectorAll('.next-step-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            if (validateStep(currentStep)) {
                goToStep(currentStep + 1);
            }
        });
    });

    // Handle back step buttons
    assocForm.querySelectorAll('.prev-step-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            goToStep(currentStep - 1);
        });
    });

    // Final Form Submission
    assocForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const acceptTerms = document.getElementById('accept-terms');
        if (!acceptTerms.checked) {
            acceptTerms.reportValidity();
            return;
        }

        const name = document.getElementById('assoc-name').value;
        
        // Simulating submission success
        showToast("¡Solicitud enviada!", `Gracias ${name}, tu pre-inscripción se realizó correctamente. Nos contactaremos pronto.`);
        closeAssociationModal();
        assocForm.reset();
    });

    /* ==========================================================================
       CONTACT FORM SUBMISSION
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Validation
        const name = document.getElementById('form-name').value;
        const interestSelect = document.getElementById('form-interest');
        
        if (interestSelect.value === "") {
            interestSelect.reportValidity();
            return;
        }

        showToast("¡Consulta recibida!", `Hola ${name}, recibimos tu mensaje con éxito. Te responderemos en las próximas 24 horas.`);
        contactForm.reset();
    });

    /* ==========================================================================
       NEWSLETTER FORM SUBMISSION
       ========================================================================== */
    const newsletterForm = document.getElementById('newsletter-form');
    
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = newsletterForm.querySelector('input[type="email"]').value;
        
        showToast("¡Suscrito con éxito!", `El correo ${email} fue agregado a nuestra base de boletines mensuales.`);
        newsletterForm.reset();
    });

    /* ==========================================================================
       TOAST NOTIFICATION (TOASTER QUEUE SYSTEM)
       ========================================================================== */
    const toastContainer = document.getElementById('toast-container');

    const showToast = (title, message, type = 'success') => {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        // Build toast internal html
        const iconClass = type === 'success' ? 'fa-solid fa-circle-check' : 'fa-solid fa-circle-exclamation';
        
        toast.innerHTML = `
            <div class="toast-icon"><i class="${iconClass}"></i></div>
            <div class="toast-content">
                <h5>${title}</h5>
                <p>${message}</p>
            </div>
        `;

        toastContainer.appendChild(toast);

        // Slide out and remove toast after duration
        setTimeout(() => {
            toast.classList.add('fade-out');
            toast.addEventListener('animationend', () => {
                toast.remove();
            });
        }, 4000);
    };

});
