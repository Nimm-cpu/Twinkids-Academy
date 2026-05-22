// ===== TWIN KIDS ACADEMY - HEADER SECTION FUNCTIONALITY =====
// External JavaScript file

(function() {
    'use strict';

    // Wait for DOM to be fully loaded
    document.addEventListener('DOMContentLoaded', function() {
        initHeader();
    });

    /**
     * Initialize all header-related functionality
     */
    function initHeader() {
        removePreload();
        initNavigation();
        initHeaderAnimations();
        initScrollEffects();
        initActiveLink();
    }

    /**
     * Remove is-preload class after page load
     */
    function removePreload() {
        setTimeout(() => {
            document.body.classList.remove('is-preload');
        }, 200);
    }

    /**
     * Navigation handling - smooth scroll and active states
     */
    function initNavigation() {
        const navLinks = document.querySelectorAll('#header nav ul li a');
        const header = document.getElementById('header');
        
        if (!navLinks.length) return;

        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Get target section id from href
                const targetId = this.getAttribute('href').substring(1); // Remove #
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    // Update URL hash without jumping
                    history.pushState(null, null, `#${targetId}`);
                    
                    // Smooth scroll to section
                    smoothScroll(targetSection);
                    
                    // Update active class on nav links
                    updateActiveLink(targetId);
                    
                    // Show the target article (for your single-page app style)
                    showArticle(targetId);
                }
            });
        });

        // Handle browser back/forward buttons
        window.addEventListener('popstate', function() {
            const hash = window.location.hash.substring(1) || 'home';
            const targetSection = document.getElementById(hash);
            
            if (targetSection) {
                smoothScroll(targetSection, false); // false = no history push
                updateActiveLink(hash);
                showArticle(hash);
            }
        });
    }

    /**
     * Smooth scroll to element
     */
    function smoothScroll(target, pushHistory = true) {
        if (!target) return;
        
        const headerHeight = document.getElementById('header').offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }

    /**
     * Show/hide articles (for your single-page pattern)
     */
    function showArticle(articleId) {
        const articles = document.querySelectorAll('#main article');
        const targetArticle = document.getElementById(articleId);
        
        if (!articles.length || !targetArticle) return;
        
        articles.forEach(article => {
            article.classList.remove('active');
        });
        
        targetArticle.classList.add('active');
        
        // Optional: Dispatch event for other scripts
        const event = new CustomEvent('articleChanged', { 
            detail: { articleId: articleId } 
        });
        document.dispatchEvent(event);
    }

    /**
     * Update active state in navigation
     */
    function updateActiveLink(activeId) {
        const navLinks = document.querySelectorAll('#header nav ul li a');
        
        navLinks.forEach(link => {
            const linkId = link.getAttribute('href').substring(1);
            if (linkId === activeId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    /**
     * Set active link based on initial hash or default to home
     */
    function initActiveLink() {
        let hash = window.location.hash.substring(1);
        if (!hash) {
            hash = 'home';
            window.location.hash = 'home';
        }
        
        // Small delay to ensure DOM is ready
        setTimeout(() => {
            updateActiveLink(hash);
            showArticle(hash);
        }, 100);
    }

    /**
     * Header animations and effects
     */
    function initHeaderAnimations() {
        const header = document.getElementById('header');
        const logo = document.querySelector('#header .logo');
        
        if (!header) return;
        
        // Add hover effect to logo
        if (logo) {
            logo.addEventListener('mouseenter', function() {
                this.style.animation = 'pulse 1s ease infinite';
            });
            
            logo.addEventListener('mouseleave', function() {
                this.style.animation = '';
            });
        }
        
        // Animate header on scroll
        window.addEventListener('scroll', throttle(function() {
            const scrollY = window.scrollY;
            
            if (scrollY > 100) {
                header.style.transform = 'scale(0.98)';
                header.style.opacity = '0.95';
            } else {
                header.style.transform = 'scale(1)';
                header.style.opacity = '1';
            }
        }, 100));
    }

    /**
     * Scroll effects - update active nav based on scroll position
     */
    function initScrollEffects() {
        window.addEventListener('scroll', throttle(function() {
            const sections = ['home', 'noticeboard', 'exams', 'contact'];
            const scrollPosition = window.scrollY + 200; // Offset for header
            
            for (let section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const offsetTop = element.offsetTop;
                    const offsetBottom = offsetTop + element.offsetHeight;
                    
                    if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
                        updateActiveLink(section);
                        break;
                    }
                }
            }
        }, 150));
    }

    /**
     * Typing effect for header subtitle (optional feature)
     */
    function addTypingEffect() {
        const subtitle = document.querySelector('#header .inner p');
        if (!subtitle) return;
        
        const originalText = subtitle.textContent;
        const words = ['Utawala, Nairobi', 'Excellence', 'Integrity', 'Community'];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        
        function typeEffect() {
            const currentWord = words[wordIndex];
            
            if (isDeleting) {
                subtitle.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
            } else {
                subtitle.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
            }
            
            if (!isDeleting && charIndex === currentWord.length) {
                isDeleting = true;
                setTimeout(typeEffect, 2000);
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                setTimeout(typeEffect, 500);
            } else {
                setTimeout(typeEffect, isDeleting ? 50 : 100);
            }
        }
        
        // Uncomment to enable typing effect
        // setTimeout(typeEffect, 1000);
    }

    /**
     * Add ripple effect to nav links
     */
    function addRippleEffect() {
        const navLinks = document.querySelectorAll('#header nav ul li a');
        
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                const ripple = document.createElement('span');
                ripple.classList.add('ripple');
                this.appendChild(ripple);
                
                const x = e.clientX - e.target.offsetLeft;
                const y = e.clientY - e.target.offsetTop;
                
                ripple.style.left = `${x}px`;
                ripple.style.top = `${y}px`;
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        });
    }

    /**
     * Throttle function to limit function calls
     */
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    /**
     * Debounce function for performance
     */
    function debounce(func, wait) {
        let timeout;
        return function() {
            const context = this;
            const args = arguments;
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(context, args), wait);
        };
    }

    // Optional: Add CSS for ripple effect
    function addRippleStyles() {
        const style = document.createElement('style');
        style.textContent = `
            #header nav ul li a {
                position: relative;
                overflow: hidden;
            }
            .ripple {
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.5);
                transform: scale(0);
                animation: ripple-animation 0.6s ease-out;
                pointer-events: none;
                width: 100px;
                height: 100px;
                margin-left: -50px;
                margin-top: -50px;
            }
            @keyframes ripple-animation {
                from {
                    transform: scale(0);
                    opacity: 0.5;
                }
                to {
                    transform: scale(2);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    // Add ripple styles if needed
    addRippleStyles();

})();

/**
 * Export for module usage if needed
 */
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initHeader: initHeader
    };
}

/**
 * HOME SECTION FUNCTIONALITY
 * Add this to your existing script.js file inside the DOMContentLoaded event
 */

function initHomeSection() {
    const homeArticle = document.getElementById('home');
    if (!homeArticle) return;
    
    enhanceHomeContent();
    initStatsCounter();
    initQuickActions();
    initImageGallery();
    addLocationMap();
    initFeatureHover();
}

/**
 * Enhance home content with additional elements
 */
function enhanceHomeContent() {
    const homeArticle = document.getElementById('home');
    if (!homeArticle) return;
    
    // Add feature grid after first paragraph
    const firstParagraph = homeArticle.querySelector('p');
    if (firstParagraph && !document.querySelector('.feature-grid')) {
        const featureGrid = document.createElement('div');
        featureGrid.className = 'feature-grid';
        featureGrid.innerHTML = `
            <div class="feature-item">
                <i class="fas fa-bullhorn"></i>
                <span>Notices</span>
            </div>
            <div class="feature-item">
                <i class="fas fa-file-alt"></i>
                <span>Results</span>
            </div>
            <div class="feature-item">
                <i class="fas fa-calendar-alt"></i>
                <span>Term Dates</span>
            </div>
            <div class="feature-item">
                <i class="fas fa-whatsapp"></i>
                <span>24/7 Support</span>
            </div>
        `;
        
        firstParagraph.insertAdjacentElement('afterend', featureGrid);
    }
    
    // Add stats container
    if (!document.querySelector('.stats-container')) {
        const statsContainer = document.createElement('div');
        statsContainer.className = 'stats-container';
        statsContainer.innerHTML = `
            <div class="stat-item">
                <div class="stat-number" data-target="500">0</div>
                <div class="stat-label">Students</div>
            </div>
            <div class="stat-item">
                <div class="stat-number" data-target="35">0</div>
                <div class="stat-label">Teachers</div>
            </div>
            <div class="stat-item">
                <div class="stat-number" data-target="15">0</div>
                <div class="stat-label">Years</div>
            </div>
            <div class="stat-item">
                <div class="stat-number" data-target="98">0</div>
                <div class="stat-label">Pass Rate %</div>
            </div>
        `;
        
        homeArticle.appendChild(statsContainer);
    }
    
    // Add quick actions
    if (!document.querySelector('.quick-actions')) {
        const quickActions = document.createElement('div');
        quickActions.className = 'quick-actions';
        quickActions.innerHTML = `
            <button class="action-btn primary" onclick="window.location.href='#noticeboard'">
                <i class="fas fa-bell"></i> View Notices
            </button>
            <button class="action-btn" onclick="window.location.href='#exams'">
                <i class="fas fa-download"></i> Download Results
            </button>
            <button class="action-btn" onclick="window.open('https://wa.me/254712345678', '_blank')">
                <i class="fab fa-whatsapp"></i> WhatsApp
            </button>
        `;
        
        homeArticle.appendChild(quickActions);
    }
}

/**
 * Animated statistics counter
 */
function initStatsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');
    if (!statNumbers.length) return;
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const targetValue = parseInt(target.getAttribute('data-target'));
                animateValue(target, 0, targetValue, 2000);
                observer.unobserve(target);
            }
        });
    }, observerOptions);
    
    statNumbers.forEach(stat => observer.observe(stat));
}

/**
 * Animate number counting
 */
function animateValue(element, start, end, duration) {
    const range = end - start;
    const increment = end > start ? 1 : -1;
    const stepTime = Math.abs(Math.floor(duration / range));
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        element.textContent = current;
        
        if (current === end) {
            clearInterval(timer);
            
            // Add plus sign for certain stats
            if (end === 500 || end === 35 || end === 15) {
                element.textContent = end + '+';
            } else if (end === 98) {
                element.textContent = end + '%';
            }
        }
    }, stepTime);
}

/**
 * Quick action buttons functionality
 */
function initQuickActions() {
    const actionBtns = document.querySelectorAll('.action-btn');
    
    actionBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            // Add ripple effect
            const ripple = document.createElement('span');
            ripple.classList.add('btn-ripple');
            this.appendChild(ripple);
            
            const x = e.clientX - this.getBoundingClientRect().left;
            const y = e.clientY - this.getBoundingClientRect().top;
            
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
            
            // Handle navigation for buttons with onclick attribute
            if (!this.hasAttribute('onclick')) {
                const href = this.getAttribute('data-href');
                if (href) {
                    if (href.startsWith('http')) {
                        window.open(href, '_blank');
                    } else {
                        window.location.href = href;
                    }
                }
            }
        });
    });
}

/**
 * Image gallery/lightbox functionality
 */
function initImageGallery() {
    const homeImage = document.querySelector('#home .image.main');
    if (!homeImage) return;
    
    homeImage.addEventListener('click', function() {
        const imgSrc = this.querySelector('img').src;
        showLightbox(imgSrc);
    });
}

/**
 * Show lightbox for images
 */
function showLightbox(imgSrc) {
    // Remove existing lightbox
    const existingLightbox = document.querySelector('.custom-lightbox');
    if (existingLightbox) {
        existingLightbox.remove();
    }
    
    // Create lightbox
    const lightbox = document.createElement('div');
    lightbox.className = 'custom-lightbox';
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <span class="lightbox-close">&times;</span>
            <img src="${imgSrc}" alt="Enlarged view">
            <div class="lightbox-caption">Twin Kids Academy - Utawala Campus</div>
        </div>
    `;
    
    document.body.appendChild(lightbox);
    
    // Add styles if not present
    if (!document.getElementById('lightbox-styles')) {
        const styles = document.createElement('style');
        styles.id = 'lightbox-styles';
        styles.textContent = `
            .custom-lightbox {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.95);
                z-index: 9999;
                display: flex;
                align-items: center;
                justify-content: center;
                animation: lightboxFade 0.3s ease;
            }
            
            .lightbox-content {
                position: relative;
                max-width: 90%;
                max-height: 90%;
            }
            
            .lightbox-content img {
                width: 100%;
                height: auto;
                max-height: 80vh;
                border: 3px solid #ffb400;
                border-radius: 20px;
            }
            
            .lightbox-close {
                position: absolute;
                top: -40px;
                right: 0;
                color: #ffb400;
                font-size: 3rem;
                cursor: pointer;
                transition: transform 0.3s ease;
            }
            
            .lightbox-close:hover {
                transform: scale(1.2);
            }
            
            .lightbox-caption {
                position: absolute;
                bottom: -40px;
                left: 0;
                right: 0;
                text-align: center;
                color: white;
                font-size: 1.2rem;
            }
            
            @keyframes lightboxFade {
                from { opacity: 0; }
                to { opacity: 1; }
            }
        `;
        document.head.appendChild(styles);
    }
    
    // Close lightbox on click
    lightbox.addEventListener('click', function(e) {
        if (e.target.classList.contains('custom-lightbox') || 
            e.target.classList.contains('lightbox-close')) {
            this.remove();
        }
    });
}

/**
 * Add interactive map placeholder
 */
function addLocationMap() {
    const homeArticle = document.getElementById('home');
    if (!homeArticle) return;
    
    const lastParagraph = homeArticle.querySelector('p:last-of-type');
    if (lastParagraph && !document.querySelector('.map-placeholder')) {
        const mapPlaceholder = document.createElement('div');
        mapPlaceholder.className = 'map-placeholder';
        mapPlaceholder.innerHTML = `
            <div class="map-container">
                <iframe 
                    width="100%" 
                    height="200" 
                    frameborder="0" 
                    style="border:2px solid #ffb400; border-radius:20px;" 
                    src="https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=Utawala,Nairobi,Kenya"
                    allowfullscreen>
                </iframe>
                <p style="text-align:center; margin-top:0.5rem; font-size:0.9rem;">
                    <i class="fas fa-map-pin" style="color:#ffb400;"></i> 
                    Eastern Bypass, Utawala, Nairobi
                </p>
            </div>
        `;
        
        lastParagraph.insertAdjacentElement('afterend', mapPlaceholder);
        
        // Add styles for map
        if (!document.getElementById('map-styles')) {
            const styles = document.createElement('style');
            styles.id = 'map-styles';
            styles.textContent = `
                .map-placeholder {
                    margin: 2rem 0 1rem;
                    padding: 0.5rem;
                    background: rgba(0,0,0,0.2);
                    border-radius: 25px;
                }
                
                .map-container {
                    position: relative;
                    overflow: hidden;
                    border-radius: 20px;
                }
                
                .map-container iframe {
                    filter: grayscale(50%) invert(5%) hue-rotate(120deg);
                    transition: filter 0.4s ease;
                }
                
                .map-container iframe:hover {
                    filter: grayscale(0%) invert(0%) hue-rotate(0deg);
                }
            `;
            document.head.appendChild(styles);
        }
    }
}

/**
 * Feature item hover effects
 */
function initFeatureHover() {
    const featureItems = document.querySelectorAll('.feature-item');
    
    featureItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.animation = 'pulse 1s ease infinite';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.animation = '';
        });
    });
}

/**
 * Text rotation for welcome message
 */
function addRotatingText() {
    const welcomeHeading = document.querySelector('#home .major');
    if (!welcomeHeading) return;
    
    const phrases = ['Welcome', 'Karibu', 'Welcome', '你好'];
    let index = 0;
    
    setInterval(() => {
        index = (index + 1) % phrases.length;
        welcomeHeading.style.opacity = '0';
        
        setTimeout(() => {
            welcomeHeading.textContent = phrases[index];
            welcomeHeading.style.opacity = '1';
        }, 300);
    }, 4000);
}

// Call the home section initializer
document.addEventListener('DOMContentLoaded', function() {
    // Add to your existing DOMContentLoaded
    initHomeSection();
    
    // Optional: Uncomment for rotating welcome text
    // addRotatingText();
});

/**
 * Export for module usage if needed
 */
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initHomeSection,
        initStatsCounter,
        initQuickActions,
        initImageGallery
    };
}

/**
 * NOTICEBOARD SECTION FUNCTIONALITY
 * Add this to your existing script.js file
 */

function initNoticeboard() {
    const noticeboard = document.getElementById('noticeboard');
    if (!noticeboard) return;
    
    enhanceNoticeboard();
    initNoticeFilters();
    initNoticeSearch();
    initNoticePagination();
    initNoticeDownload();
    setupRealTimeUpdates();
}

/**
 * Enhanced noticeboard with additional features
 */
function enhanceNoticeboard() {
    const noticeboard = document.getElementById('noticeboard');
    if (!noticeboard) return;
    
    // Add filter buttons
    if (!document.querySelector('.notice-filters')) {
        const filterSection = document.createElement('div');
        filterSection.className = 'notice-filters';
        filterSection.innerHTML = `
            <button class="filter-btn active" data-filter="all">All</button>
            <button class="filter-btn" data-filter="MEMO">Memos</button>
            <button class="filter-btn" data-filter="FEES">Fees</button>
            <button class="filter-btn" data-filter="NEWSLETTER">Newsletters</button>
            <button class="filter-btn" data-filter="TERM DATES">Term Dates</button>
        `;
        
        const noticeList = document.querySelector('.notice-list');
        if (noticeList) {
            noticeList.parentNode.insertBefore(filterSection, noticeList);
        }
    }
    
    // Add search bar
    if (!document.querySelector('.notice-search')) {
        const searchSection = document.createElement('div');
        searchSection.className = 'notice-search';
        searchSection.innerHTML = `
            <i class="fas fa-search"></i>
            <input type="text" placeholder="Search notices..." id="noticeSearch">
        `;
        
        const filterSection = document.querySelector('.notice-filters');
        if (filterSection) {
            filterSection.parentNode.insertBefore(searchSection, filterSection.nextSibling);
        }
    }
    
    // Add "Load More" button if needed
    if (!document.querySelector('.load-more-notices')) {
        const loadMoreBtn = document.createElement('button');
        loadMoreBtn.className = 'action-btn load-more-notices';
        loadMoreBtn.innerHTML = '<i class="fas fa-sync-alt"></i> Load More Notices';
        loadMoreBtn.style.margin = '2rem auto 0';
        loadMoreBtn.style.display = 'block';
        
        const termInfo = noticeboard.querySelector('div:last-of-type');
        if (termInfo) {
            termInfo.parentNode.insertBefore(loadMoreBtn, termInfo);
        }
        
        loadMoreBtn.addEventListener('click', loadMoreNotices);
    }
}

/**
 * Notice filtering functionality
 */
function initNoticeFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const noticeList = document.getElementById('dynamic-notices');
    
    if (!filterBtns.length || !noticeList) return;
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active state
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            filterNotices(filterValue);
        });
    });
}

/**
 * Filter notices by category
 */
function filterNotices(filter) {
    const notices = document.querySelectorAll('#dynamic-notices li');
    let visibleCount = 0;
    
    notices.forEach(notice => {
        const tag = notice.querySelector('.notice-tag')?.textContent || '';
        
        if (filter === 'all' || tag === filter) {
            notice.style.display = 'flex';
            visibleCount++;
            
            // Add animation
            notice.style.animation = 'none';
            notice.offsetHeight; // Trigger reflow
            notice.style.animation = 'fadeInUp 0.6s ease forwards';
        } else {
            notice.style.display = 'none';
        }
    });
    
    // Show empty state if no notices visible
    const noticeList = document.getElementById('dynamic-notices');
    let emptyState = document.querySelector('.notice-list-empty');
    
    if (visibleCount === 0) {
        if (!emptyState) {
            emptyState = document.createElement('div');
            emptyState.className = 'notice-list-empty';
            emptyState.innerHTML = `
                <i class="fas fa-inbox"></i>
                <p>No notices found in this category</p>
            `;
            noticeList.parentNode.insertBefore(emptyState, noticeList.nextSibling);
        }
    } else if (emptyState) {
        emptyState.remove();
    }
}

/**
 * Notice search functionality
 */
function initNoticeSearch() {
    const searchInput = document.getElementById('noticeSearch');
    if (!searchInput) return;
    
    let searchTimeout;
    
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            const searchTerm = this.value.toLowerCase().trim();
            searchNotices(searchTerm);
        }, 300);
    });
}

/**
 * Search notices by text
 */
function searchNotices(searchTerm) {
    const notices = document.querySelectorAll('#dynamic-notices li');
    let visibleCount = 0;
    
    notices.forEach(notice => {
        const text = notice.textContent.toLowerCase();
        const matches = searchTerm === '' || text.includes(searchTerm);
        
        if (matches) {
            notice.style.display = 'flex';
            visibleCount++;
            
            // Highlight matching text
            if (searchTerm !== '') {
                highlightText(notice, searchTerm);
            } else {
                removeHighlight(notice);
            }
        } else {
            notice.style.display = 'none';
            removeHighlight(notice);
        }
    });
    
    // Show empty state if needed
    const noticeList = document.getElementById('dynamic-notices');
    let emptyState = document.querySelector('.notice-list-empty');
    
    if (visibleCount === 0 && searchTerm !== '') {
        if (!emptyState) {
            emptyState = document.createElement('div');
            emptyState.className = 'notice-list-empty';
            emptyState.innerHTML = `
                <i class="fas fa-search"></i>
                <p>No notices matching "${searchTerm}"</p>
            `;
            noticeList.parentNode.insertBefore(emptyState, noticeList.nextSibling);
        } else {
            emptyState.innerHTML = `
                <i class="fas fa-search"></i>
                <p>No notices matching "${searchTerm}"</p>
            `;
        }
    } else if (emptyState) {
        emptyState.remove();
    }
}

/**
 * Highlight search text in notice
 */
function highlightText(element, searchTerm) {
    removeHighlight(element);
    
    const textNodes = getTextNodes(element);
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    
    textNodes.forEach(node => {
        const text = node.textContent;
        if (regex.test(text)) {
            const span = document.createElement('span');
            span.innerHTML = text.replace(regex, '<mark class="search-highlight">$1</mark>');
            node.parentNode.replaceChild(span, node);
        }
    });
}

/**
 * Get all text nodes from an element
 */
function getTextNodes(element) {
    const textNodes = [];
    const walk = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, null, false);
    
    let node;
    while (node = walk.nextNode()) {
        if (node.parentElement.tagName !== 'MARK') {
            textNodes.push(node);
        }
    }
    
    return textNodes;
}

/**
 * Remove highlight from element
 */
function removeHighlight(element) {
    const marks = element.querySelectorAll('mark.search-highlight');
    marks.forEach(mark => {
        mark.parentNode.replaceChild(document.createTextNode(mark.textContent), mark);
    });
}

/**
 * Notice pagination
 */
function initNoticePagination() {
    const noticesPerPage = 5;
    const noticeList = document.getElementById('dynamic-notices');
    
    if (!noticeList) return;
    
    const notices = noticeList.children;
    const totalNotices = notices.length;
    
    if (totalNotices <= noticesPerPage) return;
    
    // Hide extra notices initially
    for (let i = noticesPerPage; i < totalNotices; i++) {
        notices[i].style.display = 'none';
    }
}

/**
 * Load more notices
 */
function loadMoreNotices() {
    const noticeList = document.getElementById('dynamic-notices');
    const hiddenNotices = Array.from(noticeList.children).filter(
        notice => notice.style.display === 'none' || !notice.style.display
    );
    
    const loadMoreBtn = document.querySelector('.load-more-notices');
    const noticesToShow = hiddenNotices.slice(0, 3);
    
    noticesToShow.forEach(notice => {
        notice.style.display = 'flex';
        notice.style.animation = 'fadeInUp 0.6s ease forwards';
    });
    
    if (hiddenNotices.length <= 3) {
        loadMoreBtn.style.display = 'none';
    }
}

/**
 * Handle download buttons
 */
function initNoticeDownload() {
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('btn-download') || 
            e.target.parentElement?.classList.contains('btn-download')) {
            
            const btn = e.target.classList.contains('btn-download') ? e.target : e.target.parentElement;
            
            // Simulate download with animation
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Downloading...';
            
            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-check"></i> Downloaded!';
                
                setTimeout(() => {
                    const originalHtml = btn.getAttribute('data-original') || 
                                        '<i class="fas fa-download"></i> Download';
                    btn.innerHTML = originalHtml;
                }, 2000);
            }, 1500);
            
            // Prevent default
            e.preventDefault();
        }
    });
}

/**
 * Simulate real-time updates
 */
function setupRealTimeUpdates() {
    // Simulate new notices arriving
    setInterval(() => {
        if (Math.random() > 0.7) { // 30% chance every interval
            showNewNoticeNotification();
        }
    }, 30000); // Check every 30 seconds
}

/**
 * Show notification for new notice
 */
function showNewNoticeNotification() {
    const notification = document.createElement('div');
    notification.className = 'notice-notification';
    notification.innerHTML = `
        <i class="fas fa-bell"></i>
        <span>New notice arrived!</span>
        <button onclick="this.parentElement.remove()">×</button>
    `;
    
    // Add styles if not present
    if (!document.getElementById('notice-notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notice-notification-styles';
        styles.textContent = `
            .notice-notification {
                position: fixed;
                bottom: 100px;
                right: 30px;
                background: #ffb400;
                color: #1a2f1f;
                padding: 1rem 2rem;
                border-radius: 50px;
                display: flex;
                align-items: center;
                gap: 1rem;
                font-weight: 600;
                box-shadow: 0 10px 30px rgba(0,0,0,0.3);
                z-index: 1000;
                animation: slideInRight 0.5s ease;
                border: 2px solid white;
            }
            
            .notice-notification button {
                background: none;
                border: none;
                color: #1a2f1f;
                font-size: 1.5rem;
                cursor: pointer;
                padding: 0 0.5rem;
            }
            
            .notice-notification button:hover {
                transform: scale(1.2);
            }
            
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(styles);
    }
    
    document.body.appendChild(notification);
    
    // Auto remove after 8 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 8000);
}

/**
 * Mark notice as read
 */
function markAsRead(noticeElement) {
    noticeElement.style.opacity = '0.7';
    noticeElement.style.background = 'rgba(255, 255, 240, 0.03)';
    
    // Add read indicator
    const readBadge = document.createElement('span');
    readBadge.className = 'notice-badge';
    readBadge.textContent = 'READ';
    noticeElement.appendChild(readBadge);
}

/**
 * Export notices as PDF (optional)
 */
function exportNoticesAsPDF() {
    alert('PDF export functionality would be integrated here');
    // In a real implementation, you'd use a library like jsPDF
}

/**
 * Refresh notices (simulate API call)
 */
function refreshNotices() {
    const noticeList = document.getElementById('dynamic-notices');
    if (!noticeList) return;
    
    // Show loading state
    noticeList.style.opacity = '0.5';
    
    setTimeout(() => {
        // Simulate new data
        const newNotice = createSampleNotice();
        noticeList.insertBefore(newNotice, noticeList.firstChild);
        noticeList.style.opacity = '1';
        
        // Show success message
        showNotification('Notices updated successfully');
    }, 1500);
}

/**
 * Create a sample notice (for demo)
 */
function createSampleNotice() {
    const li = document.createElement('li');
    li.innerHTML = `
        <span class="notice-date">${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
        <span class="notice-tag">NEW</span>
        <span>Emergency update: School closed tomorrow for maintenance</span>
        <a href="#" class="btn-download"><i class="fas fa-download"></i> Details</a>
    `;
    return li;
}

/**
 * Show notification message
 */
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #ffb400;
        color: #1a2f1f;
        padding: 1rem 2rem;
        border-radius: 50px;
        font-weight: 600;
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Initialize noticeboard
document.addEventListener('DOMContentLoaded', function() {
    initNoticeboard();
});

/**
 * Export for module usage
 */
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initNoticeboard,
        filterNotices,
        searchNotices,
        loadMoreNotices
    };
}

/**
 * EXAMS & RESULTS SECTION FUNCTIONALITY
 * Add this to your existing script.js file
 */

function initExamsSection() {
    const examsSection = document.getElementById('exams');
    if (!examsSection) return;
    
    enhanceExamsSection();
    initExamFilters();
    initExamSearch();
    initExamDownloads();
    initTermSelector();
    loadExamStatistics();
    initProgressBars();
    initResultCards();
}

/**
 * Enhance exams section with additional features
 */
function enhanceExamsSection() {
    const examsSection = document.getElementById('exams');
    if (!examsSection) return;
    
    // Add filter buttons
    if (!document.querySelector('.exam-filters')) {
        const filterSection = document.createElement('div');
        filterSection.className = 'exam-filters';
        filterSection.innerHTML = `
            <button class="exam-filter-btn active" data-grade="all">All Grades</button>
            <button class="exam-filter-btn" data-grade="PP">Pre-Primary</button>
            <button class="exam-filter-btn" data-grade="1-3">Lower Primary</button>
            <button class="exam-filter-btn" data-grade="4-6">Upper Primary</button>
            <button class="exam-filter-btn" data-grade="7-8">JSS</button>
        `;
        
        const examList = document.querySelector('.exam-list');
        if (examList) {
            examList.parentNode.insertBefore(filterSection, examList);
        }
    }
    
    // Add search bar
    if (!document.querySelector('.exam-search')) {
        const searchSection = document.createElement('div');
        searchSection.className = 'exam-search';
        searchSection.innerHTML = `
            <i class="fas fa-search"></i>
            <input type="text" placeholder="Search by student name, grade or subject..." id="examSearch">
        `;
        
        const filterSection = document.querySelector('.exam-filters');
        if (filterSection) {
            filterSection.parentNode.insertBefore(searchSection, filterSection.nextSibling);
        }
    }
    
    // Add term selector
    if (!document.querySelector('.term-selector')) {
        const termSelector = document.createElement('div');
        termSelector.className = 'term-selector';
        termSelector.innerHTML = `
            <select id="termSelect">
                <option value="term1">Term 1, 2025</option>
                <option value="term2">Term 2, 2024</option>
                <option value="term3">Term 3, 2024</option>
                <option value="annual">Annual 2024</option>
            </select>
        `;
        
        const majorHeading = examsSection.querySelector('.major');
        if (majorHeading) {
            majorHeading.parentNode.insertBefore(termSelector, majorHeading.nextSibling);
        }
    }
    
    // Add statistics cards
    if (!document.querySelector('.exam-stats')) {
        const statsSection = document.createElement('div');
        statsSection.className = 'exam-stats';
        statsSection.innerHTML = `
            <div class="stat-card">
                <i class="fas fa-users"></i>
                <h4>Total Candidates</h4>
                <div class="stat-value" id="totalCandidates">0</div>
                <div class="stat-label">students</div>
            </div>
            <div class="stat-card">
                <i class="fas fa-trophy"></i>
                <h4>Mean Score</h4>
                <div class="stat-value" id="meanScore">0.0</div>
                <div class="stat-label">out of 12</div>
            </div>
            <div class="stat-card">
                <i class="fas fa-star"></i>
                <h4>Top Performer</h4>
                <div class="stat-value" id="topPerformer">-</div>
                <div class="stat-label">student</div>
            </div>
        `;
        
        const examList = document.querySelector('.exam-list');
        if (examList) {
            examList.parentNode.insertBefore(statsSection, examList);
        }
    }
}

/**
 * Exam filtering by grade
 */
function initExamFilters() {
    const filterBtns = document.querySelectorAll('.exam-filter-btn');
    const examList = document.getElementById('exam-list');
    
    if (!filterBtns.length || !examList) return;
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const grade = this.getAttribute('data-grade');
            filterExamsByGrade(grade);
        });
    });
}

/**
 * Filter exams by grade level
 */
function filterExamsByGrade(grade) {
    const exams = document.querySelectorAll('#exam-list li');
    let visibleCount = 0;
    
    exams.forEach(exam => {
        const examType = exam.querySelector('.exam-type')?.textContent || '';
        let shouldShow = false;
        
        if (grade === 'all') {
            shouldShow = true;
        } else if (grade === 'PP' && examType.includes('PP')) {
            shouldShow = true;
        } else if (grade === '1-3' && (examType.includes('Grade 1') || examType.includes('Grade 2') || examType.includes('Grade 3'))) {
            shouldShow = true;
        } else if (grade === '4-6' && (examType.includes('Grade 4') || examType.includes('Grade 5') || examType.includes('Grade 6'))) {
            shouldShow = true;
        } else if (grade === '7-8' && (examType.includes('Grade 7') || examType.includes('Grade 8'))) {
            shouldShow = true;
        }
        
        if (shouldShow) {
            exam.style.display = 'flex';
            visibleCount++;
            
            // Add animation
            exam.style.animation = 'none';
            exam.offsetHeight;
            exam.style.animation = 'fadeInRight 0.6s ease forwards';
        } else {
            exam.style.display = 'none';
        }
    });
    
    // Show empty state if needed
    toggleExamEmptyState(visibleCount === 0, 'No exams found for this grade level');
}

/**
 * Exam search functionality
 */
function initExamSearch() {
    const searchInput = document.getElementById('examSearch');
    if (!searchInput) return;
    
    let searchTimeout;
    
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            const searchTerm = this.value.toLowerCase().trim();
            searchExams(searchTerm);
        }, 300);
    });
}

/**
 * Search through exams
 */
function searchExams(searchTerm) {
    const exams = document.querySelectorAll('#exam-list li');
    let visibleCount = 0;
    
    exams.forEach(exam => {
        const text = exam.textContent.toLowerCase();
        const matches = searchTerm === '' || text.includes(searchTerm);
        
        if (matches) {
            exam.style.display = 'flex';
            visibleCount++;
            
            if (searchTerm !== '') {
                highlightExamText(exam, searchTerm);
            } else {
                removeExamHighlight(exam);
            }
        } else {
            exam.style.display = 'none';
            removeExamHighlight(exam);
        }
    });
    
    toggleExamEmptyState(visibleCount === 0 && searchTerm !== '', `No exams matching "${searchTerm}"`);
}

/**
 * Highlight search text in exams
 */
function highlightExamText(element, searchTerm) {
    removeExamHighlight(element);
    
    const textNodes = getTextNodes(element);
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    
    textNodes.forEach(node => {
        const text = node.textContent;
        if (regex.test(text)) {
            const span = document.createElement('span');
            span.innerHTML = text.replace(regex, '<mark class="search-highlight">$1</mark>');
            node.parentNode.replaceChild(span, node);
        }
    });
}

/**
 * Remove highlight from exams
 */
function removeExamHighlight(element) {
    const marks = element.querySelectorAll('mark.search-highlight');
    marks.forEach(mark => {
        mark.parentNode.replaceChild(document.createTextNode(mark.textContent), mark);
    });
}

/**
 * Toggle empty state for exams
 */
function toggleExamEmptyState(show, message) {
    const examList = document.getElementById('exam-list');
    let emptyState = document.querySelector('.exam-list-empty');
    
    if (show) {
        if (!emptyState) {
            emptyState = document.createElement('div');
            emptyState.className = 'notice-list-empty exam-list-empty';
            emptyState.innerHTML = `
                <i class="fas fa-file-excel"></i>
                <p>${message}</p>
            `;
            examList.parentNode.insertBefore(emptyState, examList.nextSibling);
        } else {
            emptyState.querySelector('p').textContent = message;
        }
    } else if (emptyState) {
        emptyState.remove();
    }
}

/**
 * Initialize download functionality for exam results
 */
function initExamDownloads() {
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('btn-download') || 
            e.target.parentElement?.classList.contains('btn-download')) {
            
            const btn = e.target.classList.contains('btn-download') ? e.target : e.target.parentElement;
            
            // Get exam details
            const examItem = btn.closest('li');
            const examDesc = examItem?.querySelector('span:not(.exam-date):not(.exam-type)')?.textContent || 'Exam results';
            
            // Simulate download
            downloadExamResults(examDesc, btn);
            
            e.preventDefault();
        }
    });
}

/**
 * Simulate exam results download
 */
function downloadExamResults(examDesc, btn) {
    const originalHtml = btn.innerHTML;
    
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';
    btn.disabled = true;
    
    setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-check"></i> Downloaded!';
        
        // Create fake PDF download
        const element = document.createElement('a');
        const file = new Blob([`Exam Results: ${examDesc}\n\nThis is a sample exam results file.\nIn production, this would be a real PDF.`], {type: 'text/plain'});
        element.href = URL.createObjectURL(file);
        element.download = `exam-results-${Date.now()}.txt`;
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
        
        setTimeout(() => {
            btn.innerHTML = originalHtml;
            btn.disabled = false;
        }, 2000);
    }, 1500);
}

/**
 * Initialize term selector
 */
function initTermSelector() {
    const termSelect = document.getElementById('termSelect');
    if (!termSelect) return;
    
    termSelect.addEventListener('change', function() {
        const term = this.value;
        loadExamsForTerm(term);
    });
}

/**
 * Load exams for selected term
 */
function loadExamsForTerm(term) {
    const examList = document.getElementById('exam-list');
    if (!examList) return;
    
    // Show loading state
    examList.style.opacity = '0.5';
    examList.innerHTML = '<div style="text-align:center; padding:2rem;"><i class="fas fa-spinner fa-spin fa-3x"></i></div>';
    
    setTimeout(() => {
        // Simulate loading different data for different terms
        if (term === 'term1') {
            populateTerm1Exams();
        } else if (term === 'term2') {
            populateTerm2Exams();
        } else {
            populateOtherExams();
        }
        
        examList.style.opacity = '1';
        
        // Show notification
        showExamNotification(`Loaded ${term.replace('term', 'Term ')} results`);
    }, 1000);
}

/**
 * Populate Term 1 exams
 */
function populateTerm1Exams() {
    const examList = document.getElementById('exam-list');
    if (!examList) return;
    
    examList.innerHTML = `
        <li>
            <span class="exam-date">15 Mar 2025</span>
            <span class="exam-type">Grade 8</span>
            <span>End Term 1 Examinations - All Subjects</span>
            <a href="#" class="btn-download"><i class="fas fa-download"></i> Results</a>
        </li>
        <li>
            <span class="exam-date">10 Mar 2025</span>
            <span class="exam-type">Grade 4</span>
            <span>Mid-Term 1 Assessment Results</span>
            <a href="#" class="btn-download"><i class="fas fa-download"></i> Results</a>
        </li>
        <li>
            <span class="exam-date">5 Mar 2025</span>
            <span class="exam-type">PP2</span>
            <span>Early Childhood Development Assessment</span>
            <a href="#" class="btn-download"><i class="fas fa-download"></i> Report</a>
        </li>
    `;
}

/**
 * Populate Term 2 exams
 */
function populateTerm2Exams() {
    const examList = document.getElementById('exam-list');
    if (!examList) return;
    
    examList.innerHTML = `
        <li>
            <span class="exam-date">15 Aug 2024</span>
            <span class="exam-type">Grade 7</span>
            <span>End Term 2 Examination Results</span>
            <a href="#" class="btn-download"><i class="fas fa-download"></i> Results</a>
        </li>
        <li>
            <span class="exam-date">10 Aug 2024</span>
            <span class="exam-type">Grade 3</span>
            <span>Literacy & Numeracy Assessment</span>
            <a href="#" class="btn-download"><i class="fas fa-download"></i> Download</a>
        </li>
    `;
}

/**
 * Populate other terms
 */
function populateOtherExams() {
    const examList = document.getElementById('exam-list');
    if (!examList) return;
    
    examList.innerHTML = `
        <li>
            <span class="exam-date">20 Nov 2024</span>
            <span class="exam-type">Grade 6</span>
            <span>KCPE Mock Examination Results</span>
            <a href="#" class="btn-download"><i class="fas fa-download"></i> Results</a>
        </li>
        <li>
            <span class="exam-date">15 Nov 2024</span>
            <span class="exam-type">Grade 5</span>
            <span>Annual Grade 5 Assessment</span>
            <a href="#" class="btn-download"><i class="fas fa-download"></i> Report</a>
        </li>
    `;
}

/**
 * Load exam statistics
 */
function loadExamStatistics() {
    // Simulate loading statistics
    setTimeout(() => {
        const totalCandidates = document.getElementById('totalCandidates');
        const meanScore = document.getElementById('meanScore');
        const topPerformer = document.getElementById('topPerformer');
        
        if (totalCandidates) animateStatValue(totalCandidates, 0, 342, 2000);
        if (meanScore) animateStatValue(meanScore, 0, 8.4, 2000, 1);
        if (topPerformer) {
            setTimeout(() => {
                topPerformer.textContent = 'A. Mwangi';
            }, 1500);
        }
    }, 500);
}

/**
 * Animate statistic value
 */
function animateStatValue(element, start, end, duration, decimals = 0) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        
        if (decimals > 0) {
            element.textContent = current.toFixed(decimals);
        } else {
            element.textContent = Math.round(current);
        }
        
        if (current >= end) {
            element.textContent = decimals > 0 ? end.toFixed(decimals) : end;
            clearInterval(timer);
        }
    }, 16);
}

/**
 * Initialize progress bars
 */
function initProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.getAttribute('data-width') || '75';
                entry.target.style.width = width + '%';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    progressBars.forEach(bar => observer.observe(bar));
}

/**
 * Initialize result cards (alternative view)
 */
function initResultCards() {
    // This would be used if you want to toggle between list and card view
    const examList = document.getElementById('exam-list');
    if (!examList) return;
    
    // Add view toggle button if desired
    const viewToggle = document.createElement('div');
    viewToggle.className = 'view-toggle';
    viewToggle.innerHTML = `
        <button class="view-btn active" data-view="list"><i class="fas fa-list"></i> List</button>
        <button class="view-btn" data-view="card"><i class="fas fa-id-card"></i> Cards</button>
    `;
    
    viewToggle.style.cssText = `
        display: flex;
        gap: 0.5rem;
        justify-content: flex-end;
        margin-bottom: 1rem;
    `;
    
    const filterSection = document.querySelector('.exam-filters');
    if (filterSection) {
        filterSection.parentNode.insertBefore(viewToggle, filterSection.nextSibling);
    }
    
    // Add view toggle functionality
    const viewBtns = viewToggle.querySelectorAll('.view-btn');
    viewBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            viewBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const view = this.getAttribute('data-view');
            toggleExamView(view);
        });
    });
}

/**
 * Toggle between list and card view
 */
function toggleExamView(view) {
    const examList = document.getElementById('exam-list');
    if (!examList) return;
    
    if (view === 'card') {
        // Convert list items to cards
        const items = examList.querySelectorAll('li');
        items.forEach(item => {
            item.classList.add('exam-result-card');
        });
    } else {
        // Revert to list
        const items = examList.querySelectorAll('li');
        items.forEach(item => {
            item.classList.remove('exam-result-card');
        });
    }
}

/**
 * Show notification for exams
 */
function showExamNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'exam-notification';
    notification.innerHTML = `
        <i class="fas fa-file-alt"></i>
        <span>${message}</span>
    `;
    
    // Add styles if not present
    if (!document.getElementById('exam-notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'exam-notification-styles';
        styles.textContent = `
            .exam-notification {
                position: fixed;
                top: 20px;
                right: 20px;
                background: #c41e3a;
                color: white;
                padding: 1rem 2rem;
                border-radius: 50px;
                display: flex;
                align-items: center;
                gap: 1rem;
                font-weight: 600;
                box-shadow: 0 10px 30px rgba(0,0,0,0.3);
                z-index: 1000;
                animation: slideInRight 0.5s ease;
                border: 2px solid #ffb400;
            }
            
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(styles);
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

/**
 * Get text nodes helper function
 */
function getTextNodes(element) {
    const textNodes = [];
    const walk = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, null, false);
    
    let node;
    while (node = walk.nextNode()) {
        if (node.parentElement.tagName !== 'MARK') {
            textNodes.push(node);
        }
    }
    
    return textNodes;
}

// Initialize exams section
document.addEventListener('DOMContentLoaded', function() {
    initExamsSection();
});

/**
 * Export for module usage
 */
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initExamsSection,
        filterExamsByGrade,
        searchExams,
        loadExamsForTerm
    };
}

/**
 * CONTACT SECTION FUNCTIONALITY
 * Add this to your existing script.js file
 */

function initContactSection() {
    const contactSection = document.getElementById('contact');
    if (!contactSection) return;
    
    enhanceContactForm();
    initFormValidation();
    initFormSubmission();
    initSocialLinks();
    initContactInfo();
    initCharacterCounter();
    initMapInteraction();
    initWhatsAppButton();
    initFormAutoSave();
}

/**
 * Enhance contact form with additional features
 */
function enhanceContactForm() {
    const contactSection = document.getElementById('contact');
    if (!contactSection) return;
    
    // Add contact info cards if not present
    if (!document.querySelector('.contact-info')) {
        const infoSection = document.createElement('div');
        infoSection.className = 'contact-info';
        infoSection.innerHTML = `
            <div class="info-card">
                <i class="fas fa-map-marker-alt"></i>
                <h4>Visit Us</h4>
                <p>Eastern Bypass, Utawala<br>Nairobi, Kenya</p>
                <p class="small">Opposite Utawala Shopping Centre</p>
            </div>
            <div class="info-card">
                <i class="fas fa-phone-alt"></i>
                <h4>Call Us</h4>
                <p>+254 712 345 678</p>
                <p>+254 701 234 567</p>
                <p class="small">Mon-Fri, 8am-5pm</p>
            </div>
            <div class="info-card">
                <i class="fas fa-envelope"></i>
                <h4>Email Us</h4>
                <p>info@twinkids.ac.ke</p>
                <p>admissions@twinkids.ac.ke</p>
                <p class="small">Reply within 24hrs</p>
            </div>
            <div class="info-card">
                <i class="fas fa-clock"></i>
                <h4>Office Hours</h4>
                <p>Mon-Fri: 8am - 5pm</p>
                <p>Sat: 9am - 1pm</p>
                <p class="small">Sun: Closed</p>
            </div>
        `;
        
        const form = contactSection.querySelector('form');
        if (form) {
            form.parentNode.insertBefore(infoSection, form);
        }
    }
    
    // Add map
    if (!document.querySelector('.contact-map')) {
        const mapSection = document.createElement('div');
        mapSection.className = 'contact-map';
        mapSection.innerHTML = `
            <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.756398724576!2d36.941674!3d-1.282694!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f13d2f6f18b95%3A0x3a17497d49b0f93!2sUtawala%2C%20Nairobi!5e0!3m2!1sen!2ske!4v1620000000000!5m2!1sen!2ske" 
                allowfullscreen="" 
                loading="lazy">
            </iframe>
            <div class="map-overlay">
                <i class="fas fa-map-pin"></i> Eastern Bypass, Utawala, Nairobi
            </div>
        `;
        
        const icons = contactSection.querySelector('.icons');
        if (icons) {
            icons.parentNode.insertBefore(mapSection, icons);
        }
    }
    
    // Add business hours
    if (!document.querySelector('.business-hours')) {
        const hoursSection = document.createElement('div');
        hoursSection.className = 'business-hours';
        hoursSection.innerHTML = `
            <h4><i class="fas fa-clock"></i> Business Hours</h4>
            <div class="hours-grid">
                <div class="hours-item">
                    <span class="day">Monday - Friday</span>
                    <span class="time">8:00 AM - 5:00 PM</span>
                </div>
                <div class="hours-item">
                    <span class="day">Saturday</span>
                    <span class="time">9:00 AM - 1:00 PM</span>
                </div>
                <div class="hours-item">
                    <span class="day">Sunday</span>
                    <span class="time">Closed</span>
                </div>
                <div class="hours-item">
                    <span class="day">Public Holidays</span>
                    <span class="time">10:00 AM - 2:00 PM</span>
                </div>
            </div>
        `;
        
        const map = document.querySelector('.contact-map');
        if (map) {
            map.parentNode.insertBefore(hoursSection, map.nextSibling);
        }
    }
}

/**
 * Initialize form validation
 */
function initFormValidation() {
    const form = document.querySelector('#contact form');
    if (!form) return;
    
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    
    // Real-time validation
    if (nameInput) {
        nameInput.addEventListener('input', function() {
            validateName(this);
        });
        
        nameInput.addEventListener('blur', function() {
            validateName(this, true);
        });
    }
    
    if (emailInput) {
        emailInput.addEventListener('input', function() {
            validateEmail(this);
        });
        
        emailInput.addEventListener('blur', function() {
            validateEmail(this, true);
        });
    }
    
    if (messageInput) {
        messageInput.addEventListener('input', function() {
            validateMessage(this);
        });
        
        messageInput.addEventListener('blur', function() {
            validateMessage(this, true);
        });
    }
}

/**
 * Validate name field
 */
function validateName(input, showMessage = false) {
    const value = input.value.trim();
    const isValid = value.length >= 2 && value.length <= 50;
    
    updateFieldValidation(input, isValid);
    
    if (showMessage && !isValid && value.length > 0) {
        showValidationMessage(input, 'Name must be between 2 and 50 characters');
    } else if (showMessage && value.length === 0) {
        showValidationMessage(input, 'Name is required');
    } else {
        removeValidationMessage(input);
    }
    
    return isValid;
}

/**
 * Validate email field
 */
function validateEmail(input, showMessage = false) {
    const value = input.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isValid = emailRegex.test(value);
    
    updateFieldValidation(input, isValid);
    
    if (showMessage && !isValid && value.length > 0) {
        showValidationMessage(input, 'Please enter a valid email address');
    } else if (showMessage && value.length === 0) {
        showValidationMessage(input, 'Email is required');
    } else {
        removeValidationMessage(input);
    }
    
    return isValid;
}

/**
 * Validate message field
 */
function validateMessage(input, showMessage = false) {
    const value = input.value.trim();
    const isValid = value.length >= 10 && value.length <= 500;
    
    updateFieldValidation(input, isValid);
    
    if (showMessage && !isValid && value.length > 0) {
        showValidationMessage(input, 'Message must be between 10 and 500 characters');
    } else if (showMessage && value.length === 0) {
        showValidationMessage(input, 'Message is required');
    } else {
        removeValidationMessage(input);
    }
    
    return isValid;
}

/**
 * Update field validation styling
 */
function updateFieldValidation(input, isValid) {
    if (input.value.trim().length === 0) {
        input.classList.remove('valid', 'invalid');
    } else if (isValid) {
        input.classList.add('valid');
        input.classList.remove('invalid');
    } else {
        input.classList.add('invalid');
        input.classList.remove('valid');
    }
}

/**
 * Show validation message
 */
function showValidationMessage(input, message) {
    const field = input.closest('.field');
    let messageEl = field.querySelector('.validation-message');
    
    if (!messageEl) {
        messageEl = document.createElement('div');
        messageEl.className = 'validation-message';
        field.appendChild(messageEl);
    }
    
    messageEl.textContent = message;
}

/**
 * Remove validation message
 */
function removeValidationMessage(input) {
    const field = input.closest('.field');
    const messageEl = field.querySelector('.validation-message');
    if (messageEl) {
        messageEl.remove();
    }
}

/**
 * Initialize form submission
 */
function initFormSubmission() {
    const form = document.querySelector('#contact form');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate all fields
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');
        
        const isNameValid = validateName(nameInput, true);
        const isEmailValid = validateEmail(emailInput, true);
        const isMessageValid = validateMessage(messageInput, true);
        
        if (isNameValid && isEmailValid && isMessageValid) {
            submitForm(this);
        } else {
            showFormError('Please fix the errors before submitting');
        }
    });
    
    // Handle reset
    const resetBtn = form.querySelector('input[type="reset"]');
    if (resetBtn) {
        resetBtn.addEventListener('click', function(e) {
            e.preventDefault();
            resetForm(form);
        });
    }
}

/**
 * Submit form (simulated)
 */
function submitForm(form) {
    const submitBtn = form.querySelector('input[type="submit"]');
    const originalValue = submitBtn.value;
    
    // Show loading state
    submitBtn.classList.add('loading');
    submitBtn.value = 'Sending...';
    
    // Simulate API call
    setTimeout(() => {
        submitBtn.classList.remove('loading');
        
        // Show success message
        showFormSuccess(form);
        
        // Reset form
        setTimeout(() => {
            resetForm(form);
        }, 3000);
    }, 2000);
}

/**
 * Show form success message
 */
function showFormSuccess(form) {
    const formContainer = form.parentNode;
    const successDiv = document.createElement('div');
    successDiv.className = 'form-success';
    successDiv.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <h3>Thank You!</h3>
        <p>Your message has been sent successfully. We'll get back to you within 24 hours.</p>
        <button class="action-btn" onclick="this.parentElement.remove()">Close</button>
    `;
    
    // Hide form
    form.style.display = 'none';
    
    // Show success message
    formContainer.insertBefore(successDiv, form.nextSibling);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (successDiv.parentElement) {
            successDiv.remove();
            form.style.display = 'block';
        }
    }, 5000);
}

/**
 * Show form error
 */
function showFormError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'form-error';
    errorDiv.style.cssText = `
        background: rgba(220, 53, 69, 0.2);
        border: 2px solid #dc3545;
        color: #fff;
        padding: 1rem;
        border-radius: 30px;
        text-align: center;
        margin-bottom: 1rem;
        animation: fadeIn 0.3s ease;
    `;
    errorDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
    
    const form = document.querySelector('#contact form');
    const existingError = document.querySelector('.form-error');
    if (existingError) existingError.remove();
    
    form.parentNode.insertBefore(errorDiv, form);
    
    setTimeout(() => {
        if (errorDiv.parentElement) errorDiv.remove();
    }, 4000);
}

/**
 * Reset form
 */
function resetForm(form) {
    form.reset();
    
    // Clear validation states
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.classList.remove('valid', 'invalid');
        removeValidationMessage(input);
    });
    
    // Show form if hidden
    form.style.display = 'block';
    
    // Remove success message if exists
    const successMsg = document.querySelector('.form-success');
    if (successMsg) successMsg.remove();
}

/**
 * Initialize social links
 */
function initSocialLinks() {
    const socialLinks = document.querySelectorAll('.icons li a');
    
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const platform = this.querySelector('.label').textContent.toLowerCase();
            openSocialPlatform(platform);
        });
        
        // Add tooltips
        const platform = link.querySelector('.label').textContent;
        link.setAttribute('title', `Follow us on ${platform}`);
    });
}

/**
 * Open social platform
 */
function openSocialPlatform(platform) {
    const urls = {
        facebook: 'https://facebook.com/twinkidsacademy',
        twitter: 'https://twitter.com/twinkidsacademy',
        instagram: 'https://instagram.com/twinkidsacademy',
        whatsapp: 'https://wa.me/254712345678'
    };
    
    const url = urls[platform.toLowerCase()];
    if (url) {
        window.open(url, '_blank');
    }
    
    // Track click event
    console.log(`Social link clicked: ${platform}`);
}

/**
 * Initialize contact info interactions
 */
function initContactInfo() {
    const infoCards = document.querySelectorAll('.info-card');
    
    infoCards.forEach(card => {
        card.addEventListener('click', function() {
            const icon = this.querySelector('i').className;
            const text = this.querySelector('p').textContent;
            
            if (icon.includes('phone')) {
                copyToClipboard(text);
                showNotification('Phone number copied to clipboard!');
            } else if (icon.includes('envelope')) {
                window.location.href = `mailto:${text}`;
            } else if (icon.includes('map')) {
                window.open('https://maps.google.com/?q=Utawala,Nairobi', '_blank');
            }
        });
        
        card.style.cursor = 'pointer';
    });
}

/**
 * Copy text to clipboard
 */
function copyToClipboard(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
}

/**
 * Show notification
 */
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #ffb400;
        color: #1a2f1f;
        padding: 1rem 2rem;
        border-radius: 50px;
        font-weight: 600;
        z-index: 1000;
        animation: slideInRight 0.3s ease;
        box-shadow: 0 10px 20px rgba(0,0,0,0.2);
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

/**
 * Initialize character counter for message field
 */
function initCharacterCounter() {
    const messageInput = document.getElementById('message');
    if (!messageInput) return;
    
    const counterDiv = document.createElement('div');
    counterDiv.className = 'char-counter';
    messageInput.parentNode.appendChild(counterDiv);
    
    messageInput.addEventListener('input', function() {
        const length = this.value.length;
        const remaining = 500 - length;
        
        counterDiv.textContent = `${length}/500 characters`;
        
        if (remaining < 50) {
            counterDiv.classList.add('warning');
        } else {
            counterDiv.classList.remove('warning');
        }
        
        if (remaining < 10) {
            counterDiv.classList.add('danger');
        } else {
            counterDiv.classList.remove('danger');
        }
    });
}

/**
 * Initialize map interaction
 */
function initMapInteraction() {
    const map = document.querySelector('.contact-map');
    if (!map) return;
    
    map.addEventListener('click', function() {
        window.open('https://maps.google.com/?q=Utawala,Nairobi', '_blank');
    });
    
    map.style.cursor = 'pointer';
}

/**
 * Initialize WhatsApp button
 */
function initWhatsAppButton() {
    const waButton = document.querySelector('.float-wa');
    if (!waButton) return;
    
    waButton.addEventListener('click', function(e) {
        e.preventDefault();
        
        const phone = '254712345678';
        const message = encodeURIComponent('Hello Twin Kids Academy, I have a question about:');
        window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
    });
}

/**
 * Auto-save form data to localStorage
 */
function initFormAutoSave() {
    const form = document.querySelector('#contact form');
    if (!form) return;
    
    const inputs = form.querySelectorAll('input, textarea');
    
    // Load saved data
    inputs.forEach(input => {
        const savedValue = localStorage.getItem(`contact_${input.id}`);
        if (savedValue) {
            input.value = savedValue;
        }
    });
    
    // Save on input
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            localStorage.setItem(`contact_${this.id}`, this.value);
        });
    });
    
    // Clear saved data on successful submission
    form.addEventListener('submit', function() {
        inputs.forEach(input => {
            localStorage.removeItem(`contact_${input.id}`);
        });
    });
}

/**
 * Add ripple effect to buttons
 */
function addRippleEffect() {
    const buttons = document.querySelectorAll('.actions input, .actions .button');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.className = 'ripple';
            this.appendChild(ripple);
            
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// Initialize contact section
document.addEventListener('DOMContentLoaded', function() {
    initContactSection();
    addRippleEffect();
});

/**
 * Export for module usage
 */
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initContactSection,
        validateForm: validateForm,
        submitForm: submitForm
    };
}


/**
 * FOOTER SECTION FUNCTIONALITY
 * Add this to your existing script.js file
 */

function initFooter() {
    const footer = document.getElementById('footer');
    if (!footer) return;
    
    enhanceFooter();
    initBackToTop();
    initNewsletterForm();
    initFooterAnimations();
    updateCopyrightYear();
    initFooterMap();
    initAccreditationLinks();
}

/**
 * Enhance footer with additional elements
 */
function enhanceFooter() {
    const footer = document.getElementById('footer');
    if (!footer) return;
    
    // Check if enhanced footer already exists
    if (document.querySelector('.footer-container')) return;
    
    // Create enhanced footer structure
    const footerHTML = `
        <div class="footer-container">
            <div class="footer-col">
                <h4><i class="fas fa-school"></i> About Us</h4>
                <p style="color: rgba(255,255,255,0.8); margin-bottom: 1rem; line-height: 1.6;">
                    Twin Kids Academy, Utawala, Nairobi. Providing quality education since 2010. 
                    We nurture leaders through CBC and 8-4-4 systems.
                </p>
                <div class="footer-badges">
                    <span class="footer-badge"><i class="fas fa-check-circle"></i> CBC Approved</span>
                    <span class="footer-badge"><i class="fas fa-check-circle"></i> KNEC Registered</span>
                </div>
            </div>
            
            <div class="footer-col">
                <h4><i class="fas fa-link"></i> Quick Links</h4>
                <ul class="footer-links">
                    <li><a href="#home"><i class="fas fa-chevron-right"></i> Home</a></li>
                    <li><a href="#noticeboard"><i class="fas fa-chevron-right"></i> Noticeboard</a></li>
                    <li><a href="#exams"><i class="fas fa-chevron-right"></i> Exams & Results</a></li>
                    <li><a href="#contact"><i class="fas fa-chevron-right"></i> Contact Us</a></li>
                    <li><a href="#"><i class="fas fa-chevron-right"></i> Privacy Policy</a></li>
                </ul>
            </div>
            
            <div class="footer-col">
                <h4><i class="fas fa-clock"></i> School Hours</h4>
                <div class="footer-contact">
                    <p><i class="fas fa-calendar-alt"></i> Mon - Fri: 7:30 AM - 4:30 PM</p>
                    <p><i class="fas fa-calendar-alt"></i> Saturday: 8:00 AM - 12:00 PM</p>
                    <p><i class="fas fa-calendar-alt"></i> Sunday: Closed</p>
                    <p><i class="fas fa-phone-alt"></i> +254 712 345 678</p>
                    <p><i class="fas fa-envelope"></i> info@twinkids.ac.ke</p>
                </div>
            </div>
            
            <div class="footer-col">
                <h4><i class="fas fa-newspaper"></i> Newsletter</h4>
                <p style="color: rgba(255,255,255,0.8); margin-bottom: 1rem;">
                    Subscribe for updates on school events and notices.
                </p>
                <div class="footer-newsletter">
                    <input type="email" placeholder="Your email address" id="newsletter-email">
                    <button type="button" id="newsletter-subscribe">
                        <i class="fas fa-paper-plane"></i> Subscribe
                    </button>
                </div>
                <div class="footer-mini-map" id="footer-mini-map">
                    <!-- Map will be injected via JS -->
                </div>
            </div>
        </div>
        
        <div class="footer-accreditation">
            <div class="accreditation-item">
                <i class="fas fa-certificate"></i>
                <span>Ministry of Education - Reg. No. MOE/123/2025</span>
            </div>
            <div class="accreditation-item">
                <i class="fas fa-award"></i>
                <span>ISO 9001:2025 Certified</span>
            </div>
        </div>
        
        <div class="footer-bottom">
            <p class="copyright">
                © Twin Kids Academy <span id="current-year">2025</span> | Utawala, Nairobi. 
                All rights reserved.
            </p>
            <div class="footer-social">
                <a href="#" class="icon brands fa-facebook-f" title="Facebook"><span class="label">Facebook</span></a>
                <a href="#" class="icon brands fa-twitter" title="Twitter"><span class="label">Twitter</span></a>
                <a href="#" class="icon brands fa-instagram" title="Instagram"><span class="label">Instagram</span></a>
                <a href="#" class="icon brands fa-whatsapp" title="WhatsApp"><span class="label">WhatsApp</span></a>
                <a href="#" class="icon brands fa-youtube" title="YouTube"><span class="label">YouTube</span></a>
            </div>
        </div>
    `;
    
    // Replace or enhance footer content
    const copyright = footer.querySelector('.copyright');
    if (copyright) {
        // Keep original copyright but wrap in enhanced structure
        const wrapper = document.createElement('div');
        wrapper.innerHTML = footerHTML;
        footer.innerHTML = '';
        footer.appendChild(wrapper.firstElementChild);
    } else {
        footer.innerHTML = footerHTML;
    }
}

/**
 * Initialize back to top button
 */
function initBackToTop() {
    // Create back to top button
    const backToTop = document.createElement('div');
    backToTop.className = 'back-to-top';
    backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
    document.body.appendChild(backToTop);
    
    // Show/hide based on scroll
    window.addEventListener('scroll', throttle(function() {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }, 200));
    
    // Scroll to top on click
    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/**
 * Initialize newsletter form
 */
function initNewsletterForm() {
    const subscribeBtn = document.getElementById('newsletter-subscribe');
    if (!subscribeBtn) return;
    
    subscribeBtn.addEventListener('click', function() {
        const emailInput = document.getElementById('newsletter-email');
        const email = emailInput.value.trim();
        
        if (validateEmail(email)) {
            subscribeNewsletter(email);
        } else {
            showFooterNotification('Please enter a valid email address', 'error');
        }
    });
    
    // Allow Enter key
    const emailInput = document.getElementById('newsletter-email');
    if (emailInput) {
        emailInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                subscribeBtn.click();
            }
        });
    }
}

/**
 * Validate email
 */
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

/**
 * Subscribe to newsletter
 */
function subscribeNewsletter(email) {
    const subscribeBtn = document.getElementById('newsletter-subscribe');
    const originalText = subscribeBtn.innerHTML;
    
    // Show loading
    subscribeBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Subscribing...';
    subscribeBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        subscribeBtn.innerHTML = '<i class="fas fa-check"></i> Subscribed!';
        subscribeBtn.style.background = '#28a745';
        
        // Save to localStorage (demo)
        let subscribers = JSON.parse(localStorage.getItem('newsletter_subscribers') || '[]');
        if (!subscribers.includes(email)) {
            subscribers.push(email);
            localStorage.setItem('newsletter_subscribers', JSON.stringify(subscribers));
        }
        
        showFooterNotification('Thank you for subscribing!', 'success');
        
        // Reset button
        setTimeout(() => {
            subscribeBtn.innerHTML = originalText;
            subscribeBtn.disabled = false;
            subscribeBtn.style.background = '';
            document.getElementById('newsletter-email').value = '';
        }, 2000);
    }, 1500);
}

/**
 * Initialize footer animations
 */
function initFooterAnimations() {
    const footerCols = document.querySelectorAll('.footer-col');
    
    // Intersection Observer for fade-in effect
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    
    footerCols.forEach(col => {
        col.style.opacity = '0';
        col.style.transform = 'translateY(20px)';
        col.style.transition = 'all 0.6s ease';
        observer.observe(col);
    });
}

/**
 * Update copyright year
 */
function updateCopyrightYear() {
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
}

/**
 * Initialize footer mini map
 */
function initFooterMap() {
    const mapContainer = document.getElementById('footer-mini-map');
    if (!mapContainer) return;
    
    mapContainer.innerHTML = `
        <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.756398724576!2d36.941674!3d-1.282694!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f13d2f6f18b95%3A0x3a17497d49b0f93!2sUtawala%2C%20Nairobi!5e0!3m2!1sen!2ske!4v1620000000000!5m2!1sen!2ske" 
            allowfullscreen="" 
            loading="lazy">
        </iframe>
    `;
}

/**
 * Initialize accreditation links
 */
function initAccreditationLinks() {
    const accreditationItems = document.querySelectorAll('.accreditation-item');
    
    accreditationItems.forEach(item => {
        item.addEventListener('click', function() {
            const text = this.textContent.trim();
            showFooterNotification(`Accreditation: ${text}`, 'info');
        });
        item.style.cursor = 'pointer';
    });
}

/**
 * Show footer notification
 */
function showFooterNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = 'footer-notification';
    
    const colors = {
        success: '#28a745',
        error: '#dc3545',
        info: '#ffb400'
    };
    
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: ${colors[type] || colors.info};
        color: ${type === 'info' ? '#1a2f1f' : '#fff'};
        padding: 1rem 2rem;
        border-radius: 50px;
        font-weight: 600;
        z-index: 9999;
        animation: slideInRight 0.3s ease;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        border: 2px solid #fff;
        display: flex;
        align-items: center;
        gap: 0.8rem;
    `;
    
    let icon = '';
    if (type === 'success') icon = '✅';
    else if (type === 'error') icon = '❌';
    else icon = 'ℹ️';
    
    notification.innerHTML = `${icon} ${message}`;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

/**
 * Track footer link clicks
 */
function initFooterLinkTracking() {
    const footerLinks = document.querySelectorAll('.footer-links a, .footer-social a');
    
    footerLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            const text = this.textContent.trim();
            
            // Don't prevent default for anchor links
            if (!href.startsWith('#')) {
                e.preventDefault();
                
                // Track click
                console.log(`Footer link clicked: ${text} - ${href}`);
                
                // Open in new tab for external links
                if (href.startsWith('http')) {
                    window.open(href, '_blank');
                } else {
                    // Handle internal links
                    if (href.startsWith('#')) {
                        const target = document.querySelector(href);
                        if (target) {
                            target.scrollIntoView({ behavior: 'smooth' });
                        }
                    }
                }
            }
        });
    });
}

/**
 * Throttle function
 */
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * Initialize all footer features
 */
document.addEventListener('DOMContentLoaded', function() {
    initFooter();
    initFooterLinkTracking();
});

/**
 * Export for module usage
 */
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initFooter,
        initBackToTop,
        subscribeNewsletter,
        updateCopyrightYear
    };
}