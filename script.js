const homeBtn = document.querySelectorAll(".home-btn");
const aboutBtn = document.querySelectorAll(".about-btn");
const trainingBtn = document.querySelectorAll(".training-btn");
const home = document.getElementById("home-page");
const about = document.getElementById("about-page");
const training = document.getElementById("training-page");


function clearActiveClasses() {
    homeBtn.forEach(btn => btn.classList.remove('active'));
    aboutBtn.forEach(btn => btn.classList.remove('active'));
    trainingBtn.forEach(btn => btn.classList.remove('active'));
}

function resetPages() {
    home.style.display = 'none';
    about.style.display = 'none';
    training.style.display = 'none';
    
    home.classList.remove('fade-in');
    about.classList.remove('fade-in');
    training.classList.remove('fade-in');
}

function showPage(page) {
    resetPages();
    page.style.display = 'block';
     page.classList.add('fade-in');

    // setTimeout(() => {
    //     page.classList.add('fade-in');
    // }, 10);
}

homeBtn.forEach(btn => {
    btn.addEventListener('click', function(event) { 
        event.preventDefault();
        clearActiveClasses();

        homeBtn.forEach(b => b.classList.add('active'));
        showPage(home);
    });
});

aboutBtn.forEach(btn => {
    btn.addEventListener('click', function(event) { 
        event.preventDefault();
        clearActiveClasses();
        aboutBtn.forEach(b => b.classList.add('active'));
        showPage(about);
    });
});

trainingBtn.forEach(btn => {
    btn.addEventListener('click', function(event) { 
        event.preventDefault();
        clearActiveClasses();
        trainingBtn.forEach(b => b.classList.add('active'));
        showPage(training);
    });
});