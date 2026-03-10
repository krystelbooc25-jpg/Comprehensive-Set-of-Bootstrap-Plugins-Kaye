    // ==========================================
        // COMPREHENSIVE BOOTSTRAP PLUGINS FUNCTIONS
        // ==========================================

        // --- GLOBAL MODAL FUNCTION for Gallery ---
        function openModal(imgSrc) {
            const modalImage = document.getElementById('modalImage');
            if (modalImage) {
                modalImage.src = imgSrc;
                const imageModal = new bootstrap.Modal(document.getElementById('imageModal'));
                imageModal.show();
                console.log('🖼️ Gallery Modal: Opening image');
            }
        }

        // --- 1. PRE-LOADER PLUGIN ---
        const PreloaderPlugin = {
            init: function() {
                console.log('✅ Preloader Plugin: Initialized');
                const preloader = document.getElementById('preloader');
                
                setTimeout(() => {
                    preloader.style.opacity = '0';
                    document.body.classList.add('loaded');
                    
                    setTimeout(() => { 
                        preloader.style.visibility = 'hidden'; 
                        preloader.style.display = 'none'; 
                        AOS.init({ once: true, offset: 20, duration: 800 });
                    }, 800);
                }, 1500);
            },
            demo: function() {
                Swal.fire({
                    title: 'Preloader Demo',
                    text: 'The preloader would appear again on page refresh!',
                    icon: 'info',
                    confirmButtonColor: '#00b4d8'
                });
            }
        };

        // --- 2. ALERT PLUGIN ---
        const AlertPlugin = {
            init: function() {
                console.log('✅ Alert Plugin: Initialized');
            },
            demo: function() {
                const alertHTML = `
                    <div class="alert alert-info alert-dismissible fade show shadow-sm border-0 border-start border-info border-5 position-fixed top-50 start-50 translate-middle" style="z-index: 9999; min-width: 300px;" role="alert">
                        <i class="fas fa-bell me-2"></i>
                        <strong>Alert Demo:</strong> This is a custom alert message!
                        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                    </div>
                `;
                document.body.insertAdjacentHTML('beforeend', alertHTML);
                setTimeout(() => {
                    const alert = document.querySelector('.alert:last-child');
                    if (alert) {
                        const bsAlert = new bootstrap.Alert(alert);
                        setTimeout(() => bsAlert.close(), 3000);
                    }
                }, 100);
            }
        };

        // --- 3. BUTTON PLUGIN ---
        const ButtonPlugin = {
            init: function() {
                console.log('✅ Button Plugin: Initialized');
            },
            demo: function() {
                const btn = document.createElement('button');
                btn.className = 'btn btn-info position-fixed top-50 start-50 translate-middle';
                btn.style.zIndex = '9999';
                btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Loading...';
                btn.disabled = true;
                document.body.appendChild(btn);
                
                setTimeout(() => {
                    btn.remove();
                    Swal.fire({
                        title: 'Button Demo',
                        text: 'Button loading state demonstrated!',
                        icon: 'success',
                        timer: 1500,
                        showConfirmButton: false
                    });
                }, 2000);
            }
        };

        // --- 4. CAROUSEL PLUGIN ---
        const CarouselPlugin = {
            carouselInstance: null,
            init: function() {
                console.log('✅ Carousel Plugin: Initialized');
                const carouselElement = document.querySelector('#home');
                if (carouselElement) {
                    this.carouselInstance = new bootstrap.Carousel(carouselElement, {
                        interval: 4000,
                        wrap: true
                    });
                }
            },
            demo: function() {
                if (this.carouselInstance) {
                    this.carouselInstance.next();
                    Swal.fire({
                        title: 'Carousel Demo',
                        text: 'Carousel moved to next slide!',
                        icon: 'success',
                        timer: 1500,
                        showConfirmButton: false
                    });
                }
            }
        };

        // --- 5. COLLAPSE PLUGIN ---
        const CollapsePlugin = {
            init: function() {
                console.log('✅ Collapse Plugin: Initialized');
            },
            demo: function() {
                const collapseDemo = document.getElementById('collapseOne');
                if (collapseDemo) {
                    bootstrap.Collapse.getOrCreateInstance(collapseDemo).toggle();
                    Swal.fire({
                        title: 'Collapse Demo',
                        text: 'About section mission statement toggled!',
                        icon: 'success',
                        timer: 1500,
                        showConfirmButton: false
                    });
                }
            }
        };

        // --- 6. DROPDOWN PLUGIN ---
        const DropdownPlugin = {
            init: function() {
                console.log('✅ Dropdown Plugin: Initialized');
            },
            demo: function() {
                const dropdownToggle = document.querySelector('#servicesDropdown');
                if (dropdownToggle) {
                    bootstrap.Dropdown.getOrCreateInstance(dropdownToggle).show();
                    setTimeout(() => {
                        bootstrap.Dropdown.getOrCreateInstance(dropdownToggle).hide();
                    }, 2000);
                    Swal.fire({
                        title: 'Dropdown Demo',
                        text: 'Services dropdown opened!',
                        icon: 'success',
                        timer: 1500,
                        showConfirmButton: false
                    });
                }
            }
        };

        // --- 7. MODAL PLUGIN ---
        const ModalPlugin = {
            currentModal: null,
            init: function() {
                console.log('✅ Modal Plugin: Initialized');
                const modalElement = document.getElementById('imageModal');
                if (modalElement) {
                    this.currentModal = new bootstrap.Modal(modalElement);
                }
            },
            demo: function() {
                Swal.fire({
                    title: 'Modal Demo',
                    text: 'Opening a demo modal...',
                    icon: 'info',
                    timer: 1500,
                    showConfirmButton: false
                }).then(() => {
                    const modalHTML = `
                        <div class="modal fade" id="demoModal" tabindex="-1">
                            <div class="modal-dialog">
                                <div class="modal-content">
                                    <div class="modal-header">
                                        <h5 class="modal-title">Demo Modal</h5>
                                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                                    </div>
                                    <div class="modal-body">
                                        <p>This is a demo modal from the Modal plugin!</p>
                                        <img src="https://picsum.photos/id/1015/400/200" class="img-fluid rounded">
                                    </div>
                                    <div class="modal-footer">
                                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `;
                    document.body.insertAdjacentHTML('beforeend', modalHTML);
                    const modal = new bootstrap.Modal(document.getElementById('demoModal'));
                    modal.show();
                    
                    document.getElementById('demoModal').addEventListener('hidden.bs.modal', function() {
                        this.remove();
                    });
                });
            }
        };

        // --- 8. OFFCANVAS PLUGIN ---
        const OffcanvasPlugin = {
            offcanvasInstance: null,
            init: function() {
                console.log('✅ Offcanvas Plugin: Initialized');
                const offcanvasElement = document.getElementById('historyOffcanvas');
                if (offcanvasElement) {
                    this.offcanvasInstance = new bootstrap.Offcanvas(offcanvasElement);
                }
            },
            demo: function() {
                if (this.offcanvasInstance) {
                    this.offcanvasInstance.show();
                    Swal.fire({
                        title: 'Offcanvas Demo',
                        text: 'History panel opened!',
                        icon: 'success',
                        timer: 1500,
                        showConfirmButton: false
                    });
                }
            }
        };

        // --- 9. POPOVER PLUGIN ---
        const PopoverPlugin = {
            init: function() {
                console.log('✅ Popover Plugin: Initialized');
                const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]');
                [...popoverTriggerList].map(el => new bootstrap.Popover(el));
            },
            demo: function() {
                const tempBtn = document.createElement('button');
                tempBtn.className = 'btn btn-info position-fixed top-50 start-50 translate-middle';
                tempBtn.setAttribute('data-bs-toggle', 'popover');
                tempBtn.setAttribute('data-bs-trigger', 'focus');
                tempBtn.setAttribute('data-bs-content', 'This is a demo popover!');
                tempBtn.setAttribute('title', 'Popover Demo');
                tempBtn.textContent = 'Click me for popover';
                document.body.appendChild(tempBtn);
                
                const popover = new bootstrap.Popover(tempBtn);
                popover.show();
                
                setTimeout(() => {
                    popover.dispose();
                    tempBtn.remove();
                }, 3000);
            }
        };

        // --- 10. SCROLLSPY PLUGIN ---
        const ScrollspyPlugin = {
            init: function() {
                console.log('✅ Scrollspy Plugin: Initialized');
                new bootstrap.ScrollSpy(document.body, {
                    target: '#mainNav',
                    offset: 100
                });
            },
            demo: function() {
                window.scrollTo({
                    top: document.querySelector('#about').offsetTop - 80,
                    behavior: 'smooth'
                });
                Swal.fire({
                    title: 'Scrollspy Demo',
                    text: 'Scrolled to About section - check navigation!',
                    icon: 'success',
                    timer: 2000,
                    showConfirmButton: false
                });
            }
        };

        // --- 11. TAB PLUGIN ---
        const TabPlugin = {
            init: function() {
                console.log('✅ Tab Plugin: Initialized');
            },
            demo: function() {
                const natureTab = document.querySelector('[data-bs-target="#nature"]');
                if (natureTab) {
                    bootstrap.Tab.getOrCreateInstance(natureTab).show();
                    Swal.fire({
                        title: 'Tab Demo',
                        text: 'Switched to Nature tab!',
                        icon: 'success',
                        timer: 1500,
                        showConfirmButton: false
                    });
                    setTimeout(() => {
                        bootstrap.Tab.getOrCreateInstance(document.querySelector('[data-bs-target="#all"]')).show();
                    }, 2000);
                }
            }
        };

        // --- 12. TOAST PLUGIN ---
        const ToastPlugin = {
            init: function() {
                console.log('✅ Toast Plugin: Initialized');
                const newsletterBtn = document.getElementById('newsletterBtn');
                if (newsletterBtn) {
                    newsletterBtn.addEventListener('click', () => {
                        const toast = new bootstrap.Toast(document.getElementById('newsletterToast'));
                        toast.show();
                        document.getElementById('newsletterEmail').value = '';
                    });
                }
            },
            demo: function() {
                const toastHTML = `
                    <div class="toast align-items-center text-white bg-info border-0 show position-fixed top-50 start-50 translate-middle" style="z-index: 9999;" role="alert">
                        <div class="d-flex">
                            <div class="toast-body fw-bold">
                                <i class="fas fa-bell me-2"></i> This is a demo toast!
                            </div>
                            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
                        </div>
                    </div>
                `;
                document.querySelector('.toast-container').insertAdjacentHTML('beforeend', toastHTML);
                const toast = new bootstrap.Toast(document.querySelector('.toast:last-child'));
                toast.show();
                setTimeout(() => {
                    document.querySelector('.toast:last-child').remove();
                }, 3000);
            }
        };

        // --- 13. TOOLTIP PLUGIN ---
        const TooltipPlugin = {
            init: function() {
                console.log('✅ Tooltip Plugin: Initialized');
                const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
                [...tooltipTriggerList].map(el => new bootstrap.Tooltip(el));
            },
            demo: function() {
                const demoBtn = document.createElement('button');
                demoBtn.className = 'btn btn-info position-fixed top-50 start-50 translate-middle';
                demoBtn.setAttribute('data-bs-toggle', 'tooltip');
                demoBtn.setAttribute('data-bs-placement', 'top');
                demoBtn.setAttribute('title', 'This is a demo tooltip!');
                demoBtn.textContent = 'Hover over me';
                document.body.appendChild(demoBtn);
                
                const tooltip = new bootstrap.Tooltip(demoBtn);
                tooltip.show();
                
                setTimeout(() => {
                    tooltip.dispose();
                    demoBtn.remove();
                }, 3000);
            }
        };

        // --- NAVBAR SMART SCROLL ---
        const NavbarPlugin = {
            lastScrollTop: 0,
            navbar: document.getElementById('mainNav'),
            init: function() {
                console.log('✅ Navbar Plugin: Initialized');
                window.addEventListener('scroll', () => this.handleScroll());
            },
            handleScroll: function() {
                let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
                if (scrollTop > this.lastScrollTop && scrollTop > 100) {
                    this.navbar.classList.add('navbar-hidden');
                } else {
                    this.navbar.classList.remove('navbar-hidden');
                }
                this.lastScrollTop = scrollTop;
            }
        };

        // --- BACK TO TOP PLUGIN ---
        const BackToTopPlugin = {
            button: document.getElementById('backToTopBtn'),
            init: function() {
                console.log('✅ Back to Top Plugin: Initialized');
                if (!this.button) return;
                
                window.addEventListener('scroll', () => {
                    if (window.scrollY > 400) {
                        this.button.classList.add('show');
                    } else {
                        this.button.classList.remove('show');
                    }
                });
                
                this.button.addEventListener('click', () => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                });
            }
        };

        // --- DARK MODE PLUGIN ---
        const DarkModePlugin = {
            darkModeBtn: document.getElementById('darkModeToggle'),
            init: function() {
                console.log('✅ Dark Mode Plugin: Initialized');
                if (!this.darkModeBtn) return;
                
                this.darkModeBtn.addEventListener('click', () => this.toggle());
                
                const savedMode = localStorage.getItem('darkMode');
                if (savedMode === 'enabled') {
                    this.enable();
                }
            },
            toggle: function() {
                document.body.classList.contains('dark-mode') ? this.disable() : this.enable();
            },
            enable: function() {
                document.body.classList.add('dark-mode');
                this.darkModeBtn.innerHTML = '<i class="fas fa-sun text-warning fs-5"></i>';
                this.darkModeBtn.classList.replace('btn-outline-info', 'btn-outline-light');
                this.darkModeBtn.setAttribute('data-bs-original-title', 'Enable Light Mode');
                localStorage.setItem('darkMode', 'enabled');
            },
            disable: function() {
                document.body.classList.remove('dark-mode');
                this.darkModeBtn.innerHTML = '<i class="fas fa-moon fs-5"></i>';
                this.darkModeBtn.classList.replace('btn-outline-light', 'btn-outline-info');
                this.darkModeBtn.setAttribute('data-bs-original-title', 'Enable Dark Mode');
                localStorage.setItem('darkMode', 'disabled');
            }
        };

        // --- SWEET ALERT PLUGIN ---
        const SweetAlertPlugin = {
            init: function() {
                console.log('✅ SweetAlert Plugin: Initialized');
                const contactForm = document.getElementById('contactForm');
                if (contactForm) {
                    contactForm.addEventListener('submit', (e) => {
                        e.preventDefault();
                        const isDark = document.body.classList.contains('dark-mode');
                        Swal.fire({
                            title: 'Message Sent!',
                            text: 'Thank you for reaching out. We will get back to you soon.',
                            icon: 'success',
                            confirmButtonColor: '#00b4d8',
                            background: isDark ? '#1e1e1e' : '#ffffff',
                            color: isDark ? '#ffffff' : '#212529'
                        });
                        e.target.reset();
                    });
                }
            }
        };

        // --- MASTER PLUGINS OBJECT ---
        window.Plugins = {
            Preloader: PreloaderPlugin,
            Alert: AlertPlugin,
            Button: ButtonPlugin,
            Carousel: CarouselPlugin,
            Collapse: CollapsePlugin,
            Dropdown: DropdownPlugin,
            Modal: ModalPlugin,
            Offcanvas: OffcanvasPlugin,
            Popover: PopoverPlugin,
            Scrollspy: ScrollspyPlugin,
            Tab: TabPlugin,
            Toast: ToastPlugin,
            Tooltip: TooltipPlugin,
            Navbar: NavbarPlugin,
            BackToTop: BackToTopPlugin,
            DarkMode: DarkModePlugin,
            SweetAlert: SweetAlertPlugin
        };

        // --- INITIALIZE ALL PLUGINS ---
        document.addEventListener('DOMContentLoaded', () => {
            console.log('🚀 Initializing all plugins...');
            
            // Initialize all plugins
            PreloaderPlugin.init();
            NavbarPlugin.init();
            BackToTopPlugin.init();
            DarkModePlugin.init();
            SweetAlertPlugin.init();
            
            // Initialize Bootstrap-dependent plugins after window load
            window.addEventListener('load', () => {
                AlertPlugin.init();
                ButtonPlugin.init();
                CarouselPlugin.init();
                CollapsePlugin.init();
                DropdownPlugin.init();
                ModalPlugin.init();
                OffcanvasPlugin.init();
                PopoverPlugin.init();
                ScrollspyPlugin.init();
                TabPlugin.init();
                ToastPlugin.init();
                TooltipPlugin.init();
                
                console.log('✨ All plugins initialized successfully!');
                console.log('📊 Click any plugin card to see it in action!');
            });
        });