const homeBtn = document.querySelectorAll(".home-btn");
const aboutBtn = document.querySelectorAll(".about-btn");
const trainingBtn = document.querySelectorAll(".training-btn");

const home = document.getElementById("home-page");
const about = document.getElementById("about-page");
const training = document.getElementById("training-page");

function showPage(pageId) {
    
    if (home) { home.style.display = 'none'; home.classList.remove('fade-in'); }
    if (about) { about.style.display = 'none'; about.classList.remove('fade-in'); }
    if (training) { training.style.display = 'none'; training.classList.remove('fade-in'); }
    
   
    homeBtn.forEach(btn => btn.classList.remove('active'));
    aboutBtn.forEach(btn => btn.classList.remove('active'));
    trainingBtn.forEach(btn => btn.classList.remove('active'));

  
    if (pageId === 'about' && about) {
        about.style.display = 'block';
        about.classList.add('fade-in');
        aboutBtn.forEach(b => b.classList.add('active'));
    } else if (pageId === 'training' && training) {
        training.style.display = 'block';
        training.classList.add('fade-in');
        trainingBtn.forEach(b => b.classList.add('active'));
    } else if (home) {
        home.style.display = 'block';
        home.classList.add('fade-in');
        homeBtn.forEach(b => b.classList.add('active'));
    }
}

// Add memory to the buttons
homeBtn.forEach(btn => btn.addEventListener('click', (e) => {
    localStorage.setItem('activeTab', 'home');
    if (home) { e.preventDefault(); showPage('home'); } // This would Prevents reload if already on home
}));

aboutBtn.forEach(btn => btn.addEventListener('click', (e) => {
    localStorage.setItem('activeTab', 'about');
    if (about) { e.preventDefault(); showPage('about'); }
}));

trainingBtn.forEach(btn => btn.addEventListener('click', (e) => {
    localStorage.setItem('activeTab', 'training');
    if (training) { e.preventDefault(); showPage('training'); }
}));

// Run this immediately when Index.html loads
document.addEventListener('DOMContentLoaded', () => {
    // Only try to switch tabs if the sections actually exist on the page
    if (home && about && training) {
        const savedTab = localStorage.getItem('activeTab') || 'home';
        showPage(savedTab);
    }
});