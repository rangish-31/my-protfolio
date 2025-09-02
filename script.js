// 3D Portfolio Book - Fully Fixed & Functional
const coverRight = document.querySelector('.cover.cover-right');
const bookPages = document.querySelectorAll('.book-page.page-right');
const nextBtns = document.querySelectorAll('.nextprev-btn:not(.back)');
const prevBtns = document.querySelectorAll('.nextprev-btn.back');
const contactBtn = document.querySelector('.btn.contact-me');
const backProfileBtn = document.querySelector('.back-profile');

let currentPage = -1;
const numOfPages = bookPages.length;

function updatePageNumbers() {
    const numberPages = document.querySelectorAll('.number-page');
    
    numberPages.forEach((pageNum, index) => {
        // Each book page has 2 number-page elements (front and back)
        // Front pages (right side) get even numbers (2, 4, 6...)
        // Back pages (left side) get odd numbers (1, 3, 5...)
        const pageIndex = Math.floor(index / 2);
        if (index % 2 === 0) {
            // Front pages (right side) - even numbers
            pageNum.textContent = (pageIndex * 2) + 2;
        } else {
            // Back pages (left side) - odd numbers
            pageNum.textContent = (pageIndex * 2) + 1;
        }
    });
}

function openBook() {
    coverRight.classList.add('turn');
}

function closeBook() {
    coverRight.classList.remove('turn');
}

function nextPage() {
    if (currentPage < numOfPages) {
        if (currentPage === -1) {
            openBook();
        } else {
            bookPages[currentPage].classList.add('turn');
        }
        currentPage++;
        updatePageNumbers();
    }
}

function prevPage() {
    if (currentPage > -1) {
        if (currentPage === 0) {
            closeBook();
        } else if (currentPage > 0) {
            bookPages[currentPage - 1].classList.remove('turn');
        }
        currentPage--;
        updatePageNumbers();
    }
}

function goToPage(index) {
    bookPages.forEach(page => page.classList.remove('turn'));
    coverRight.classList.remove('turn');
    currentPage = -1;

    if (index >= 0) {
        openBook();
        for (let i = 0; i < index && i < numOfPages; i++) {
            bookPages[i].classList.add('turn');
        }
        currentPage = index;
    }
    updatePageNumbers();
}

// Event Listeners
nextBtns.forEach(btn => btn.addEventListener('click', nextPage));
prevBtns.forEach(btn => btn.addEventListener('click', prevPage));

document.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
    if (e.key === 'ArrowRight') { nextPage(); }
    if (e.key === 'ArrowLeft') { prevPage(); }
});

if (contactBtn) {
    contactBtn.addEventListener('click', e => {
        e.preventDefault();
        goToPage(numOfPages - 1);
    });
}

if (backProfileBtn) {
    backProfileBtn.addEventListener('click', e => {
        e.preventDefault();
        goToPage(-1);
    });
}

// Initialize on load
window.addEventListener('load', () => {
    closeBook();
    bookPages.forEach(p => p.classList.remove('turn'));
    currentPage = -1;
    updatePageNumbers();
});