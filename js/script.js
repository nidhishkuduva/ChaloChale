document.addEventListener('DOMContentLoaded', function () {
    const navbar = document.querySelector('.navbar-custom');
    if (navbar) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 50) {
                navbar.style.padding = '0.5rem 0';
                navbar.style.boxShadow = '0 10px 30px rgba(15, 23, 42, 0.15)';
                navbar.style.background = 'rgba(15, 23, 42, 0.95)';
            } else {
                navbar.style.padding = '1rem 0';
                navbar.style.boxShadow = 'none';
                navbar.style.background = 'rgba(15, 23, 42, 0.85)';
            }
        });
    }

    const heroSearchDate = document.getElementById('heroSearchDate');
    if (heroSearchDate) {
        const today = new Date().toISOString().split('T')[0];
        heroSearchDate.setAttribute('min', today);
    }

    const filterButtons = document.querySelectorAll('.filter-btn');
    const destinationCards = document.querySelectorAll('.destination-card');

    if (filterButtons.length > 0 && destinationCards.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function () {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');

                const filterValue = this.getAttribute('data-filter');

                destinationCards.forEach(card => {
                    if (filterValue === 'all') {
                        card.style.display = 'block';
                        card.animate([
                            { opacity: 0, transform: 'translateY(10px)' },
                            { opacity: 1, transform: 'translateY(0)' }
                        ], { duration: 400, easing: 'ease-out' });
                    } else {
                        const categories = card.getAttribute('data-categories').split(' ');
                        if (categories.includes(filterValue)) {
                            card.style.display = 'block';
                            card.animate([
                                { opacity: 0, transform: 'translateY(10px)' },
                                { opacity: 1, transform: 'translateY(0)' }
                            ], { duration: 400, easing: 'ease-out' });
                        } else {
                            card.style.display = 'none';
                        }
                    }
                });
            });
        });
    }

    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        const packageSelect = document.getElementById('packageSelect');
        const travelersInput = document.getElementById('travelersCount');
        const addOns = document.querySelectorAll('.addon-checkbox');
        
        const calcPackageName = document.getElementById('calcPackageName');
        const calcBasePrice = document.getElementById('calcBasePrice');
        const calcTravelers = document.getElementById('calcTravelers');
        const calcAddons = document.getElementById('calcAddons');
        const calcTotal = document.getElementById('calcTotal');

        const packagePrices = {
            'goa': { name: 'Goa Beach Package', price: 15999 },
            'manali': { name: 'Manali Adventure Package', price: 18499 },
            'kerala': { name: 'Kerala Backwater Package', price: 12999 },
            'agra': { name: 'Agra Taj Heritage Package', price: 9999 }
        };

        function calculatePrice() {
            const selectedKey = packageSelect.value;
            const travelers = parseInt(travelersInput.value) || 1;
            
            if (!selectedKey || !packagePrices[selectedKey]) {
                calcPackageName.textContent = 'None';
                calcBasePrice.textContent = '₹0';
                calcTravelers.textContent = '0';
                calcAddons.textContent = '₹0';
                calcTotal.textContent = '₹0';
                return;
            }

            const packageInfo = packagePrices[selectedKey];
            const basePrice = packageInfo.price * travelers;
            
            let addonsPrice = 0;
            addOns.forEach(addon => {
                if (addon.checked) {
                    const priceType = addon.getAttribute('data-price-type');
                    const value = parseInt(addon.value);
                    if (priceType === 'per-person') {
                        addonsPrice += value * travelers;
                    } else {
                        addonsPrice += value;
                    }
                }
            });

            const totalPrice = basePrice + addonsPrice;

            calcPackageName.textContent = packageInfo.name;
            calcBasePrice.textContent = '₹' + packageInfo.price.toLocaleString('en-IN') + ' / person';
            calcTravelers.textContent = travelers;
            calcAddons.textContent = '₹' + addonsPrice.toLocaleString('en-IN');
            calcTotal.textContent = '₹' + totalPrice.toLocaleString('en-IN');
        }

        packageSelect.addEventListener('change', calculatePrice);
        travelersInput.addEventListener('input', calculatePrice);
        addOns.forEach(addon => addon.addEventListener('change', calculatePrice));

        const travelDate = document.getElementById('travelDate');
        if (travelDate) {
            const today = new Date().toISOString().split('T')[0];
            travelDate.setAttribute('min', today);
        }

        const urlParams = new URLSearchParams(window.location.search);
        const pkgParam = urlParams.get('package');
        if (pkgParam && packagePrices[pkgParam]) {
            packageSelect.value = pkgParam;
            calculatePrice();
        }

        bookingForm.addEventListener('submit', function (e) {
            e.preventDefault();
            
            if (!bookingForm.checkValidity()) {
                e.stopPropagation();
                bookingForm.classList.add('was-validated');
                return;
            }

            const mainContent = document.getElementById('bookingMainContent');
            if (mainContent) {
                mainContent.innerHTML = `
                    <div class="card border-0 shadow-lg text-center p-5 rounded-4 animate__animated animate__fadeIn">
                        <div class="my-4">
                            <span class="d-inline-flex align-items-center justify-content-center bg-success text-white rounded-circle" style="width: 80px; height: 80px; font-size: 2.5rem;">
                                <i class="fa-solid fa-check"></i>
                            </span>
                        </div>
                        <h2 class="fw-bold mb-3">Booking Confirmed!</h2>
                        <p class="text-muted mb-4 fs-5">Thank you for booking with ChaloChale. A detailed itinerary and tickets have been sent to your email.</p>
                        <div class="bg-light p-4 rounded-3 d-inline-block mx-auto mb-4 text-start">
                            <p class="mb-2"><strong>Booking ID:</strong> CC-${Math.floor(100000 + Math.random() * 900000)}</p>
                            <p class="mb-2"><strong>Package:</strong> ${calcPackageName.textContent}</p>
                            <p class="mb-0"><strong>Amount Paid:</strong> ${calcTotal.textContent}</p>
                        </div>
                        <div>
                            <a href="index.html" class="btn btn-premium-primary px-4 py-2">Go to Homepage</a>
                        </div>
                    </div>
                `;
            }
        });
    }

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            if (!contactForm.checkValidity()) {
                e.stopPropagation();
                contactForm.classList.add('was-validated');
                return;
            }

            const formWrapper = document.getElementById('contactFormWrapper');
            if (formWrapper) {
                formWrapper.innerHTML = `
                    <div class="card border-0 shadow text-center p-5 rounded-4 animate__animated animate__fadeIn" style="background: var(--white);">
                        <div class="my-4 text-success" style="font-size: 3.5rem;">
                            <i class="fa-solid fa-paper-plane"></i>
                        </div>
                        <h3 class="fw-bold mb-2">Message Sent!</h3>
                        <p class="text-muted mb-4">We've received your query. Our travel expert will reach out to you within the next 24 hours.</p>
                        <a href="index.html" class="btn btn-premium-primary d-inline-block mx-auto">Back to Home</a>
                    </div>
                `;
            }
        });
    }

    const loginTabBtn = document.getElementById('loginTabBtn');
    const registerTabBtn = document.getElementById('registerTabBtn');
    const loginForm = document.getElementById('loginFormElement');
    const registerForm = document.getElementById('registerFormElement');
    const formTitle = document.getElementById('authFormTitle');

    if (loginTabBtn && registerTabBtn && loginForm && registerForm) {
        loginTabBtn.addEventListener('click', function() {
            loginTabBtn.classList.add('active');
            registerTabBtn.classList.remove('active');
            loginForm.style.display = 'block';
            registerForm.style.display = 'none';
            formTitle.textContent = 'Welcome Back';
        });

        registerTabBtn.addEventListener('click', function() {
            registerTabBtn.classList.add('active');
            loginTabBtn.classList.remove('active');
            loginForm.style.display = 'none';
            registerForm.style.display = 'block';
            formTitle.textContent = 'Create Account';
        });

        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (loginForm.checkValidity()) {
                alert('Login Successful! Welcome to ChaloChale.');
                window.location.href = 'index.html';
            } else {
                loginForm.classList.add('was-validated');
            }
        });

        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (registerForm.checkValidity()) {
                alert('Registration Successful! Account created.');
                window.location.href = 'index.html';
            } else {
                registerForm.classList.add('was-validated');
            }
        });
    }
});
