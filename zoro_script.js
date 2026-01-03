// ===== MOVIES DATABASE =====
// NOTE: New movies are automatically added to the TOP of the list using addNewMovie() function
// The system will handle pagination overflow automatically
let moviesData = [
    
     {
        id: Date.now(),
        title: "IT Welcome To Derry 2025",
        poster: "https://myimg.click/images/2025/10/27/IT-Welcome-To-Derry-2025.jpg",
        link1080p: "https://photojin.life/download/ypTNwgTM0QzN2cTM:,,Qb3RjM6JkUnNGV",
        link720p: "https://photojin.life/download/ypTNwgTM0QzN2cTM:,,Qb3RjM6JkUnNGV"
    },

    {
        id: Date.now(),
        title: "Ek Deewane Ki Deewaniyat 2025",
        poster: "https://myimg.click/images/2025/10/21/Ek-Deewane-Ki-Deewaniyat-2025.jpg",
        link1080p: "https://photojin.life/download/xpTOzUDM0QzN2cTM:,,QbUF0UNVGVPhzTL",
        link720p: "https://photojin.life/download/opDO3UDM0QzN2cTM:,,gb2ElYo1ULlVjc"
    },

    {
        id: Date.now(),
        title: "Stranger Things S05 Part 02",
        poster: "https://myimg.click/images/2025/12/26/Stranger-Things-2025.png",
        link1080p: "https://photojin.life/download/BpDOxQDOzQzN2cTM:,,AWt0CRGpleBdWL",
        link720p: "https://photojin.life/download/BpDOxQDOzQzN2cTM:,,AWt0CRGpleBdWL"
    },
    
    {
        id: 1,
        title: "Dabangg 2",
        poster: "https://myimg.click/images/2025/12/31/Dabangg-2-2012.jpg",
        link1080p: "https://photojin.life/download/upzNxADOzQzN2cTM:,,wSZVkN20mNHFVL",
        link720p: "https://photojin.life/download/upzNxADOzQzN2cTM:,,wSZVkN20mNHFVL"
    },
    {
        id: 2,
        title: "HAQ",
        poster: "https://myimg.click/images/2025/11/07/Haq-2025.jpg",
        link1080p: "https://photojin.life/download/opzN0gDOzQzN2cTM:,,gethUZyZWNzNGd",
        link720p: "https://photojin.life/download/LpTN4gDOzQzN2cTM:,,watdXNCl3UNFnR"
    },
    {
        id: 3,
        title: "Mass Jathara",
        poster: "https://myimg.click/images/2025/12/19/Mass-Jathara-2025.jpg",
        link1080p: "https://photojin.life/download/XpDO1kDOzQzN2cTM:,,wN0RGeHFzMLxEO",
        link720p: "https://photojin.life/download/OpDN4kDOzQzN2cTM:,,AU4YmMl1yUBJ2M"
    },
    {
        id: 4,
        title: "The Tigers Apprentice",
        poster: "https://myimg.click/images/2026/01/01/The-Tigers-Apprentice-2024.jpg",
        link1080p: "https://photojin.life/download/DpjN2ETOzQzN2cTM:,,ANjpWefp1atVWT",
        link720p: "https://photojin.life/download/tpjM5ETOzQzN2cTM:,,Achd3Vtg0cNF1U"
    },
    {
        id: 5,
        title: "The Tank",
        poster: "https://myimg.click/images/2026/01/02/The-Tank-2025.jpg",
        link1080p: "https://photojin.life/download/rpTO5ITOzQzN2cTM:,,AVBVDRwgUZ4JXY",
        link720p: "https://photojin.life/download/NpTMyMTOzQzN2cTM:,,gRHhlbzQTUMllW"
    },
    {
        id: 6,
        title: "Drive",
        poster: "https://myimg.click/images/2026/01/02/Drive-2025.jpg",
        link1080p: "https://photojin.life/download/apTOwUTOzQzN2cTM:,,ARXBTLy0yafhjb",
        link720p: "https://photojin.life/download/6pTOyUTOzQzN2cTM:,,wT0dkbG9UZaFDc"
    },
    {
        id: 7,
        title: "Eko",
        poster: "https://myimg.click/images/2026/01/03/Eko-2025.jpg",
        link1080p: "https://photojin.life/download/3oTOyYTOzQzN2cTM:,,Qby52NzEmUDVke",
        link720p: "https://photojin.life/download/FpDN2YTOzQzN2cTM:,,QeRdXUxIUQG1CU"
    },
    {
        id: 8,
        title: "120 Bahadur",
        poster: "https://myimg.click/images/2025/11/21/120-Bahadur-2025.jpg",
        link1080p: "https://photojin.life/download/GpTOxgTOzQzN2cTM:,,QOfllN4BXU1c2Q",
        link720p: "https://photojin.life/download/MpTO4gTOzQzN2cTM:,,QZxdmQqlTW4BjN"
    },
    {
        id: 9,
        title: "Wicked For Good",
        poster: "https://myimg.click/images/2025/12/31/Wicked-For-Good-2025.jpg",
        link1080p: "https://photojin.life/download/3pTOzADM0QzN2cTM:,,Ac40EcIBTLORmb",
        link720p: "https://photojin.life/download/fpDM2ADM0QzN2cTM:,,AR3FUO40SL45EO"
    },
    {
        id: 10,
        title: "Red Butterfly 2014",
        poster: "https://myimg.click/images/2025/12/30/Red-Butterfly-2014.jpg",
        link1080p: "https://photojin.life/download/toDN1IDM0QzN2cTM:,,wTfh2Q3RkcPNnY",
        link720p: "https://photojin.life/download/LpzM3IDM0QzN2cTM:,,AVXdVLO5WN34Ue"
    },
    {
        id: 11,
        title: "Binny And Family 2024",
        poster: "https://myimg.click/images/2025/12/29/oie_2991547H3HgNRFr.jpg",
        link1080p: "https://photojin.life/download/0pDM5MDM0QzN2cTM:,,AONFkWQ1SeQt0T",
        link720p: "https://photojin.life/download/QpzMwQDM0QzN2cTM:,,QcklTY0AzTBp1c"
    },
    {
        id: 12,
        title: "Baahubali The Epic 2025",
        poster: "https://myimg.click/images/2025/11/01/Baahubali-The-Epic-2025.jpg",
        link1080p: "https://photojin.life/download/ypjN2YDM0QzN2cTM:,,wMr1CajJULml1R",
        link720p: "https://photojin.life/download/UpTO5YDM0QzN2cTM:,,AMnJHVEBzdul1Z"
    },
    {
        id: 13,
        title: "Five Nights At Freddys 2 2025",
        poster: "https://myimg.click/images/2025/12/24/Five-Nights-At-Freddys-2-2025.jpg",
        link1080p: "https://photojin.life/download/GpTOxATM0QzN2cTM:,,AUj1mM0lzX5djU",
        link720p: "https://photojin.life/download/NpDMzATM0QzN2cTM:,,wdFJlet02RIBDN"
    },
    {
        id: 14,
        title: "The Great Flood 2025",
        poster: "https://myimg.click/images/2025/12/19/The-Great-Flood-2025.jpg",
        link1080p: "https://photojin.life/download/YpTOxETM0QzN2cTM:,,AZDh2XYNUeaFTL",
        link720p: "https://photojin.life/download/XpzMzETM0QzN2cTM:,,QRDNVTXt2MrFjT"
    },
    {
        id: 15,
        title: "Rajdhani The Capital of Crime 2025",
        poster: "https://myimg.click/images/2025/12/17/Rajdhani-The-Capital-of-Crime-2025.jpg",
        link1080p: "https://photojin.life/download/kpDN1ITM0QzN2cTM:,,wQTdGZnNEMzBTb",
        link720p: "https://photojin.life/download/NpTM3ITM0QzN2cTM:,,QW4hzclJkR1Q1Y"
    },
    {
        id: 16,
        title: "Kantara A Legend 2025",
        poster: "https://myimg.click/images/2025/10/02/Kantara-A-Legend-2025.jpg",
        link1080p: "https://photojin.life/download/UpjN2MTM0QzN2cTM:,,wTy8EONh1VidDO",
        link720p: "https://photojin.life/download/0oDNwQTM0QzN2cTM:,,ATTxkbyMzdQRTe"
    }
];

// ===== PAGINATION VARIABLES =====
const MOVIES_PER_PAGE = 8;
let currentPage = 1;
let totalPages = 1; // Will be calculated dynamically

// ===== CALCULATE TOTAL PAGES =====
function updateTotalPages() {
    totalPages = Math.ceil(moviesData.length / MOVIES_PER_PAGE);
}

// ===== ADD NEW MOVIE FUNCTION =====
// This function adds a new movie to the TOP of the list
// Automatically handles pagination overflow
function addNewMovie(movieData) {
    // Generate unique ID based on timestamp
    const newMovie = {
        id: Date.now(),
        title: movieData.title,
        poster: movieData.poster,
        link1080p: movieData.link1080p,
        link720p: movieData.link720p
    };
    
    // Add to the BEGINNING of the array (top position)
    moviesData.unshift(newMovie);
    
    // Recalculate pagination
    updateTotalPages();
    
    // If we're on page 1, re-render to show new movie
    // Otherwise, stay on current page (overflow will be handled automatically)
    if (currentPage === 1) {
        renderMovies(currentPage);
    }
    
    // Update pagination buttons
    renderPagination();
    
    console.log(`✅ New movie "${newMovie.title}" added at position 1!`);
    console.log(`📊 Total movies: ${moviesData.length} | Total pages: ${totalPages}`);
    
    return newMovie;
}

// ===== DOM ELEMENTS =====
const moviesGrid = document.getElementById('moviesGrid');
const paginationContainer = document.getElementById('pagination');
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

// ===== RENDER MOVIES FUNCTION =====
function renderMovies(page) {
    const startIndex = (page - 1) * MOVIES_PER_PAGE;
    const endIndex = startIndex + MOVIES_PER_PAGE;
    const moviesToShow = moviesData.slice(startIndex, endIndex);

    // Clear grid with fade out
    moviesGrid.style.opacity = '0';
    
    setTimeout(() => {
        moviesGrid.innerHTML = '';
        
        moviesToShow.forEach((movie, index) => {
            const movieCard = document.createElement('div');
            movieCard.className = 'movie-card';
            movieCard.style.animationDelay = `${index * 0.1}s`;
            
            movieCard.innerHTML = `
                <img src="${movie.poster}" alt="${movie.title}" class="movie-poster" loading="lazy">
                <div class="movie-info">
                    <h3 class="movie-title">${movie.title}</h3>
                    <div class="movie-buttons">
                        <a href="${movie.link1080p}" class="quality-btn btn-1080p" target="_blank">
                            1080p
                        </a>
                        <a href="${movie.link720p}" class="quality-btn btn-720p" target="_blank">
                            720p
                        </a>
                    </div>
                </div>
            `;
            
            moviesGrid.appendChild(movieCard);
        });
        
        // Fade in
        moviesGrid.style.opacity = '1';
        
        // Scroll to movies section smoothly
        document.getElementById('movies').scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start' 
        });
    }, 300);
}

// ===== RENDER PAGINATION FUNCTION =====
function renderPagination() {
    paginationContainer.innerHTML = '';
    
    // Previous button
    if (currentPage > 1) {
        const prevBtn = createPaginationButton('Previous', currentPage - 1);
        paginationContainer.appendChild(prevBtn);
    }
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        const pageBtn = createPaginationButton(i, i);
        if (i === currentPage) {
            pageBtn.classList.add('active');
        }
        paginationContainer.appendChild(pageBtn);
    }
    
    // Next button
    if (currentPage < totalPages) {
        const nextBtn = createPaginationButton('Next', currentPage + 1);
        paginationContainer.appendChild(nextBtn);
    }
}

// ===== CREATE PAGINATION BUTTON =====
function createPaginationButton(text, pageNumber) {
    const button = document.createElement('button');
    button.className = 'page-btn';
    button.textContent = text;
    button.addEventListener('click', () => {
        currentPage = pageNumber;
        renderMovies(currentPage);
        renderPagination();
    });
    return button;
}

// ===== PAGE VISIBILITY FOR PERFORMANCE =====
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause animations when tab is not visible
        document.body.style.animationPlayState = 'paused';
    } else {
        document.body.style.animationPlayState = 'running';
    }
});
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===== MOBILE MENU TOGGLE =====
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking nav link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ===== SMOOTH SCROLL FOR NAV LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// ===== INTERSECTION OBSERVER FOR SCROLL ANIMATIONS =====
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

// Observe movie cards
const observeMovieCards = () => {
    document.querySelectorAll('.movie-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
};

// ===== CTA BUTTON RIPPLE EFFECT =====
const ctaButton = document.querySelector('.cta-button');
ctaButton.addEventListener('click', () => {
    document.getElementById('movies').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
});

// ===== ACTIVE NAV LINK ON SCROLL =====
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// ===== LAZY LOADING IMAGES =====
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    // Will observe images after they're rendered
    const observeImages = () => {
        document.querySelectorAll('.movie-poster').forEach(img => {
            imageObserver.observe(img);
        });
    };
    
    // Call after rendering movies
    setTimeout(observeImages, 100);
}

// ===== INITIALIZE ON PAGE LOAD =====
document.addEventListener('DOMContentLoaded', () => {
    // Calculate total pages on initial load
    updateTotalPages();
    
    renderMovies(currentPage);
    renderPagination();
    
    // Observe movie cards after initial render
    setTimeout(() => {
        observeMovieCards();
    }, 100);
    
    // Log initial state
    console.log(`🎬 ZORO Movie System Initialized`);
    console.log(`📊 Total Movies: ${moviesData.length}`);
    console.log(`📄 Total Pages: ${totalPages}`);
    console.log(`📌 Movies Per Page: ${MOVIES_PER_PAGE}`);
    console.log(`\n💡 To add a new movie, use:`);
    console.log(`addNewMovie({ title: "Movie Name", poster: "image_url", link1080p: "link", link720p: "link" })`);
});

// ===== EXAMPLE: HOW TO ADD NEW MOVIES =====
// Uncomment the following lines to test adding new movies dynamically:

/*
// Add a single new movie (will appear at position 1 on Page 1)
setTimeout(() => {
    addNewMovie({
        title: "Spider-Man: No Way Home",
        poster: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=500",
        link1080p: "https://example.com/spiderman-1080p",
        link720p: "https://example.com/spiderman-720p"
    });
}, 2000);

// Add another movie 4 seconds later (will push Spider-Man to position 2)
setTimeout(() => {
    addNewMovie({
        title: "Avengers: Endgame",
        poster: "https://images.unsplash.com/photo-1608889335941-32ac5f2041b9?w=500",
        link1080p: "https://example.com/avengers-1080p",
        link720p: "https://example.com/avengers-720p"
    });
}, 4000);
*/

// ===== PAGE VISIBILITY FOR PERFORMANCE =====
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause animations when tab is not visible
        document.body.style.animationPlayState = 'paused';
    } else {
        document.body.style.animationPlayState = 'running';
    }
});

// ===== PAGE VISIBILITY FOR PERFORMANCE =====
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause animations when tab is not visible
        document.body.style.animationPlayState = 'paused';
    } else {
        document.body.style.animationPlayState = 'running';
    }
});