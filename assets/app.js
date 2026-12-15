// 1. Typing Effect in Hero Section
        const phrases = [
            "Dart Specialist",
            "Firebase & REST APIs",
            "Clean MVVM & Cubit",
            "UI/UX Enthusiast"
        ];
        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        const typingEl = document.getElementById('typing-text');

        function typeLoop() {
            if (!typingEl) return;
            const currentPhrase = phrases[phraseIndex];
            if (isDeleting) {
                typingEl.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingEl.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
            }

            let speed = isDeleting ? 45 : 90;
            if (!isDeleting && charIndex === currentPhrase.length) {
                speed = 1800;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                speed = 400;
            }
            setTimeout(typeLoop, speed);
        }
        window.addEventListener('DOMContentLoaded', typeLoop);

        // 2. Mobile Navigation Toggle
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        const menuIcon = document.getElementById('menu-icon');

        if (mobileMenuBtn && mobileMenu) {
            mobileMenuBtn.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
                if (mobileMenu.classList.contains('hidden')) {
                    menuIcon.classList.remove('fa-xmark');
                    menuIcon.classList.add('fa-bars');
                } else {
                    menuIcon.classList.remove('fa-bars');
                    menuIcon.classList.add('fa-xmark');
                }
            });

            document.querySelectorAll('.mobile-link').forEach(link => {
                link.addEventListener('click', () => {
                    mobileMenu.classList.add('hidden');
                    menuIcon.classList.remove('fa-xmark');
                    menuIcon.classList.add('fa-bars');
                });
            });
        }

        // 4. Scroll Reveal & Active Nav Link Highlighting
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');
        const reveals = document.querySelectorAll('.reveal');

        function handleScroll() {
            const scrollPos = window.scrollY + 140;

            sections.forEach(sec => {
                if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
                    const id = sec.getAttribute('id');
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${id}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });

            reveals.forEach(el => {
                const windowHeight = window.innerHeight;
                const elementTop = el.getBoundingClientRect().top;
                if (elementTop < windowHeight - 80) {
                    el.classList.add('visible');
                }
            });
        }
        window.addEventListener('scroll', handleScroll);
        window.addEventListener('load', handleScroll);

        // 5. Project Filter Buttons
        const filterBtns = document.querySelectorAll('.filter-btn');
        const projectCards = document.querySelectorAll('.project-card');

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => {
                    b.classList.remove('active', 'bg-sky-500', 'text-white');
                    b.classList.add('bg-cardBg', 'text-slate-300');
                });
                btn.classList.add('active', 'bg-sky-500', 'text-white');
                btn.classList.remove('bg-cardBg', 'text-slate-300');

                const filter = btn.getAttribute('data-filter');
                projectCards.forEach(card => {
                    const cats = card.getAttribute('data-category');
                    if (filter === 'all' || cats.includes(filter)) {
                        card.style.display = 'flex';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });

        // 6. Project Case Study Modal Data & Functions
        const projectsData = [
            {
                badge: "Social Impact & AI",
                title: "Charity Surplus Food Management App",
                role: "Flutter Developer",
                desc: "A humanitarian mobile platform bridging the gap between restaurants with surplus food and local charitable organizations to ensure rapid, safe food distribution.",
                highlights: [
                    "Real-time donation listing and pickup tracking powered by Firebase.",
                    "AI-assisted matching between nearby charities and available food types.",
                    "Clean, accessible mobile UI designed for quick donor submissions."
                ],
                tags: ["Flutter", "Dart", "Firebase", "AI", "API"],
                images: [
                    { src: "https://khaledelbaklawy.github.io/charity-screens/01.webp", label: "01 · Sign in" },
                    { src: "https://khaledelbaklawy.github.io/charity-screens/02.webp", label: "02 · Restaurant home" },
                    { src: "https://khaledelbaklawy.github.io/charity-screens/03.webp", label: "03 · Post surplus food" },
                    { src: "https://khaledelbaklawy.github.io/charity-screens/04.webp", label: "04 · Nearby charities" },
                    { src: "https://khaledelbaklawy.github.io/charity-screens/05.webp", label: "05 · Pickup tracking" },
                    { src: "https://khaledelbaklawy.github.io/charity-screens/06.webp", label: "06 · Impact" },
                    { src: "https://khaledelbaklawy.github.io/charity-screens/07.webp", label: "07 · Charity requests" },
                    { src: "https://khaledelbaklawy.github.io/charity-screens/08.webp", label: "08 · Packing and distribution" },
                    { src: "https://khaledelbaklawy.github.io/charity-screens/09.webp", label: "09 · Profile settings" }
                ]
            },
            {
                badge: "Mobility & Location",
                title: "Smart Car Rental App",
                role: "Flutter Developer",
                desc: "A comprehensive smart car rental solution allowing users to explore vehicles, check live availability, book rentals, and manage trips using GPS location services.",
                highlights: [
                    "Location-based nearby vehicle discovery and smart pickup points.",
                    "Predictable state management using Cubit and local caching with Shared Preferences.",
                    "AI-powered vehicle recommendations tailored to trip requirements."
                ],
                tags: ["Flutter", "Dart", "Firebase", "Cubit", "API", "AI", "Location", "Shared Preferences"]
            },
            {
                badge: "Lifestyle & Weather API",
                title: "Soft Wear",
                role: "Flutter Developer",
                desc: "A smart digital wardrobe mobile application equipped with 5 core features, headlined by automated outfit suggestions tailored to real-time local weather conditions.",
                highlights: [
                    "Live weather and geolocation API integration for daily outfit suggestions.",
                    "Cloud wardrobe sync via Firebase and fast offline access with Shared Preferences.",
                    "Responsive, modern UI crafted with Cubit state architecture."
                ],
                tags: ["Flutter", "Dart", "Firebase", "Cubit", "API", "Location", "Shared Preferences"]
            },
            {
                badge: "AI Scheduling & Optimization",
                title: "Smart Time Table",
                role: "Flutter Developer (3-Member Team)",
                desc: "An automated scheduling mobile application engineered collaboratively in a 3-member team to generate conflict-free timetables under complex institutional constraints.",
                highlights: [
                    "Supports custom constraints for schools, universities, hospitals, and events.",
                    "Seamless REST API communication with AI constraint-solving backend.",
                    "Clean Cubit state management for dynamic schedule viewing and filtering."
                ],
                tags: ["Flutter", "Dart", "Cubit", "API", "AI"]
            }
        ];

        function openProjectModal(index) {
            const p = projectsData[index];
            document.body.classList.add('modal-open');
            document.getElementById('modal-badge').textContent = p.badge;
            document.getElementById('modal-title').textContent = p.title;
            document.getElementById('modal-role').textContent = p.role;
            document.getElementById('modal-desc').textContent = p.desc;

            const highlightsList = document.getElementById('modal-highlights');
            highlightsList.innerHTML = p.highlights.map(item => `<li>${item}</li>`).join('');

            const tagsContainer = document.getElementById('modal-tags');
            tagsContainer.innerHTML = p.tags.map(tag => `<span class="px-2.5 py-1 rounded-md bg-sky-500/10 text-sky-400 text-xs font-mono">${tag}</span>`).join('');

            const galleryWrap = document.getElementById('modal-gallery-wrap');
            const galleryEl = document.getElementById('modal-gallery');
            if (p.images && p.images.length) {
                galleryEl.innerHTML = p.images.map(img => `
                    <a href="${img.src}" target="_blank" rel="noopener noreferrer" class="group block rounded-xl overflow-hidden border border-slate-800 bg-slate-900 hover:border-sky-500/50 transition-colors">
                        <img src="${img.src}" alt="${img.label} screen of the Charity Surplus Food app" loading="lazy" class="w-full h-auto block">
                        <span class="block px-2 py-1.5 text-[11px] font-mono text-slate-400 group-hover:text-sky-400 transition-colors">${img.label}</span>
                    </a>`).join('');
                galleryWrap.classList.remove('hidden');
            } else {
                galleryEl.innerHTML = '';
                galleryWrap.classList.add('hidden');
            }

            const modal = document.getElementById('project-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function closeProjectModal() {
            const modal = document.getElementById('project-modal');
            document.body.classList.remove('modal-open');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        // Close modal on outside click
        document.getElementById('project-modal').addEventListener('click', function(e) {
            if (e.target === this) closeProjectModal();
        });

        // 7. Copy Contact Info Helper (using execCommand fallback)
        function copyText(text, btn) {
            const tempInput = document.createElement('input');
            tempInput.value = text;
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand('copy');
            document.body.removeChild(tempInput);

            const originalHTML = btn.innerHTML;
            btn.innerHTML = '<svg class="icon fa-check text-emerald-400" aria-hidden="true" focusable="false"><use href="/assets/icons.svg#i-fa-solid-check"/></svg>';
            setTimeout(() => {
                btn.innerHTML = originalHTML;
            }, 1500);
        }

        // 8. Contact form: posts to Web3Forms and emails the message to Khaled
        document.getElementById('contact-form').addEventListener('submit', async function (e) {
            e.preventDefault();
            const form = this;
            const btn = form.querySelector('button[type="submit"]');
            const okBox = document.getElementById('form-feedback');
            const errBox = document.getElementById('form-error');
            const originalHTML = btn.innerHTML;
            okBox.classList.add('hidden');
            errBox.style.display = 'none';
            btn.disabled = true;
            btn.innerHTML = '<span>Sending...</span><svg class="icon fa-spinner fa-spin text-sm" aria-hidden="true" focusable="false"><use href="/assets/icons.svg#i-fa-solid-spinner"/></svg>';
            try {
                const res = await fetch(form.action, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                    body: JSON.stringify(Object.fromEntries(new FormData(form)))
                });
                const data = await res.json();
                if (res.ok && data.success) {
                    okBox.classList.remove('hidden');
                    form.reset();
                    okBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
                } else {
                    errBox.style.display = 'block';
                }
            } catch (err) {
                errBox.style.display = 'block';
            } finally {
                btn.disabled = false;
                btn.innerHTML = originalHTML;
            }
        });
;
function openCarvaPlayer() {
        var w = document.getElementById('carva-player');
        var v = document.getElementById('carva-demo');
        w.style.display = 'flex';
        v.play();
      }
      function closeCarvaPlayer() {
        var w = document.getElementById('carva-player');
        var v = document.getElementById('carva-demo');
        v.pause();
        w.style.display = 'none';
      }
      document.getElementById('carva-player').addEventListener('click', function (e) {
        if (e.target === this) { closeCarvaPlayer(); }
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { closeCarvaPlayer(); }
      });
;
(function () {
            var bar = document.querySelector('#scroll-progress > span');
            var barWrap = document.getElementById('scroll-progress');
            var dotsNav = document.getElementById('section-dots');
            var toTop = document.getElementById('back-to-top');
            var header = document.getElementById('navbar');
            var sections = Array.prototype.slice.call(document.querySelectorAll('section[id]'));
            var labels = { home: 'Home', about: 'About', education: 'Education', trainings: 'Courses', skills: 'Skills', services: 'Services', projects: 'Projects', contact: 'Contact' };
            sections.forEach(function (sec) {
                var a = document.createElement('a');
                a.href = '#' + sec.id;
                a.setAttribute('aria-label', labels[sec.id] || sec.id);
                a.title = labels[sec.id] || sec.id;
                a.addEventListener('click', function (e) {
                    e.preventDefault();
                    var y = sec.getBoundingClientRect().top + window.scrollY - 8;
                    window.scrollTo({ top: y < 0 ? 0 : y, behavior: 'smooth' });
                });
                dotsNav.appendChild(a);
            });
            var dots = Array.prototype.slice.call(dotsNav.children);
            function placeBar() {
                barWrap.style.top = (header ? header.offsetHeight : 0) + 'px';
            }
            function onScroll() {
                var max = document.documentElement.scrollHeight - window.innerHeight;
                var pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
                bar.style.width = (pct * 100).toFixed(2) + '%';
                toTop.classList.toggle('show', window.scrollY > 500);
                var pos = window.scrollY + window.innerHeight * 0.35;
                var idx = 0;
                sections.forEach(function (sec, i) {
                    if (sec.getBoundingClientRect().top + window.scrollY <= pos) idx = i;
                });
                dots.forEach(function (d, i) { d.classList.toggle('active', i === idx); });
                placeBar();
            }
            toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
            window.addEventListener('scroll', onScroll, { passive: true });
            window.addEventListener('resize', onScroll);
            window.addEventListener('load', onScroll);
            onScroll();
        })();
;
// Each project card opens its own project page
        document.querySelectorAll('.project-card[data-href]').forEach(function (card) {
            card.style.cursor = 'pointer';
            card.addEventListener('click', function (e) {
                if (e.target.closest('a, button, video')) return;
                window.location.href = card.getAttribute('data-href');
            });
        });