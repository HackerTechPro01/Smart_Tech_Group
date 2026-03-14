document.addEventListener('DOMContentLoaded', () => {

    // 1. Scroll Reveal Animation 
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.05,
        rootMargin: "0px 0px 100px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // 2. Dynamic Navbar & Mobile Menu Logic
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-lg', 'bg-slate-950/90', 'backdrop-blur-md');
            navbar.classList.remove('bg-transparent');
        } else {
            navbar.classList.remove('shadow-lg', 'bg-slate-950/90', 'backdrop-blur-md');
            navbar.classList.add('bg-transparent');
        }
    });

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            const icon = mobileMenuBtn.querySelector('i');
            if (mobileMenu.classList.contains('hidden')) {
                icon.classList.replace('fa-xmark', 'fa-bars');
            } else {
                icon.classList.replace('fa-bars', 'fa-xmark');
            }
        });
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                mobileMenuBtn.querySelector('i').classList.replace('fa-xmark', 'fa-bars');
            });
        });
    }

    // 3. Active Menu Indicator (Scroll Spy)
    const sections = document.querySelectorAll('.section-spy');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('text-brand-400');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('text-brand-400');
            }
        });
    });

    // 4. ORIGINAL FAQ Accordion
    const faqBtns = document.querySelectorAll('.faq-btn');
    faqBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const answer = btn.nextElementSibling;
            const icon = btn.querySelector('i');
            answer.classList.toggle('hidden');
            icon.style.transform = answer.classList.contains('hidden') ? 'rotate(0deg)' : 'rotate(180deg)';
        });
    });

    // 5. Google Sheets Form Backend (With Validation)
    const bookingForm = document.getElementById('bookingForm');
    const scriptURL = 'https://script.google.com/macros/s/AKfycbw87aCwTDssVNs4Ro64tNwlj315J_45_otKwEMsXjlSE2dv3OYzGaJw8AMtit6Ljir2lw/exec';

    if (bookingForm) {
        bookingForm.addEventListener('submit', e => {
            e.preventDefault();

            // --- VALIDATION START --- 

            // 1. Name Validation (सिर्फ अक्षर एलाऊ करेगा)
            const nameValue = bookingForm.querySelector('input[name="Name"]').value;
            const nameRegex = /^[A-Za-z\s]+$/; 
            if (!nameRegex.test(nameValue)) {
                alert("❌ कृपया सही नाम दर्ज करें! नाम में नंबर (1, 2, 3...) नहीं हो सकते।");
                return; 
            }
                        
            // 2. Phone Validation
            const phoneValue = bookingForm.querySelector('input[name="Phone"]').value;
            const phoneRegex = /^[0-9]{10}$/;
            if (!phoneRegex.test(phoneValue)) {
                alert("❌ कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें!\n(Please enter a valid 10-digit mobile number.)");
                return; 
            }

            // --- VALIDATION END --- 
            // (Time Validation हटा दिया गया है क्योंकि अब Dropdown है)

            const btn = bookingForm.querySelector('button[type="submit"]');
            const originalText = btn.innerText;

            btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Processing...';
            btn.disabled = true;

            fetch(scriptURL, { method: 'POST', body: new FormData(bookingForm) })
                .then(response => {
                    btn.innerHTML = '<i class="fa-solid fa-check"></i> Booking Confirmed!';
                    btn.classList.replace('bg-brand-600', 'bg-green-600');
                    btn.classList.replace('hover:bg-brand-500', 'hover:bg-green-500');
                    bookingForm.reset();

                    setTimeout(() => {
                        btn.innerText = originalText;
                        btn.disabled = false;
                        btn.classList.replace('bg-green-600', 'bg-brand-600');
                        btn.classList.replace('hover:bg-green-500', 'hover:bg-brand-500');
                    }, 3000);
                })
                .catch(error => {
                    btn.innerHTML = '<i class="fa-solid fa-xmark"></i> Error! Try Again';
                    btn.classList.replace('bg-brand-600', 'bg-red-600');
                    btn.classList.replace('hover:bg-brand-500', 'hover:bg-red-500');

                    setTimeout(() => {
                        btn.innerText = originalText;
                        btn.disabled = false;
                        btn.classList.replace('bg-red-600', 'bg-brand-600');
                        btn.classList.replace('hover:bg-red-500', 'hover:bg-brand-500');
                    }, 3000);
                });
        });
    }
});

// 6. Gallery Lightbox 
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

window.openLightbox = function (imageSrc) {
    if (lightbox && lightboxImg) {
        lightboxImg.src = imageSrc;
        lightbox.classList.remove('hidden');
        lightbox.classList.add('flex');

        setTimeout(() => {
            lightbox.classList.remove('opacity-0');
            lightboxImg.classList.remove('scale-95');
            lightboxImg.classList.add('scale-100');
        }, 10);
    }
};

window.closeLightbox = function () {
    if (lightbox && lightboxImg) {
        lightbox.classList.add('opacity-0');
        lightboxImg.classList.remove('scale-100');
        lightboxImg.classList.add('scale-95');

        setTimeout(() => {
            lightbox.classList.add('hidden');
            lightbox.classList.remove('flex');
        }, 300);
    }
};



// ✅ Prevent Past Dates in Booking Form
const dateInput = document.querySelector('input[name="Date"]');
if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0'); // महीने 0 से शुरू होते हैं, इसलिए +1
    const dd = String(today.getDate()).padStart(2, '0');
    
    // आज की तारीख को YYYY-MM-DD फॉर्मेट में बनाना
    const formattedToday = `${yyyy}-${mm}-${dd}`;
    
    // कैलेंडर में कम से कम आज की तारीख सेट कर देना
    dateInput.min = formattedToday;
}