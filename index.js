const hamburgerBtn = document.querySelector('.fa-bars');
const closeBtn = document.querySelector('.fa-xmark');
const sidebar = document.querySelector(".small-nav");
const listServiceHTML = document.querySelector('.listService');
const currentYearContainer = document.querySelector('#current-year');
let currentYear = new Date().getFullYear();
let services = [];

hamburgerBtn.addEventListener('click', function() {
    sidebar.classList.toggle('showNav');
})

closeBtn.addEventListener('click', function() {
    sidebar.classList.remove('showNav');
})



const addDataToHTML = () => {
    // Add new services
    if (services.length > 0) {
        services.forEach(service => {
            let newService = document.createElement('div');
            newService.dataset.id = service.id;
            newService.classList.add('service-card');
            newService.innerHTML =
            `<div class="service-img">
                <img src="${service.image}" alt="${service.name}" loading="lazy">
            </div>
            <div class="service-info">
                <div class="name">${service.name}</div>
                <div class="description">${service.description}</div>
            </div>
            <div class="learn-more-container">
                <a href="${service.name}.html"><button class="learn-more">Learn more</button></a>
            </div>`;
            listServiceHTML.appendChild(newService);
        });
    }
}

const initApp = () => {
    currentYearContainer.textContent = `${currentYear}`;

    // Get services data
    fetch('services.json')
    .then(response => response.json())
    .then(data => {
        services = data;
        addDataToHTML();
    })
}

initApp();

// Booking chooser: text, call, or Messenger. Without JS the buttons still open a text.
const bookDialog = document.createElement('dialog');
bookDialog.className = 'book-dialog';
bookDialog.setAttribute('aria-label', 'Book an appointment');
bookDialog.innerHTML = `
    <style>
        .book-dialog { margin: auto; border: 0; border-radius: 16px; padding: 24px; width: min(320px, 90vw); color: #1e1b42; }
        .book-dialog::backdrop { background: rgba(30, 27, 66, .55); }
        .book-dialog p { font-weight: 700; text-align: center; margin: 0 0 16px; }
        .book-dialog a, .book-dialog button { display: block; box-sizing: border-box; width: 100%; margin-top: 10px; padding: 14px; border: 0; border-radius: 10px; font: 600 1rem inherit; font-family: inherit; text-align: center; text-decoration: none; cursor: pointer; }
        .book-dialog a { background: #5d4fff; color: #fff; }
        .book-dialog button { background: #f2f1fe; color: #5d4fff; }
    </style>
    <p>How would you like to book?</p>
    <a href="sms:+639564769968?&body=Appointment"><i class="fa-solid fa-comment-sms"></i> Text us</a>
    <a href="tel:+639564769968"><i class="fa-solid fa-phone"></i> Call us</a>
    <a href="https://m.me/m.berindentalclinic" target="_blank" rel="noopener"><i class="fa-brands fa-facebook-messenger"></i> Messenger</a>
    <form method="dialog"><button>Close</button></form>`;
document.body.appendChild(bookDialog);

document.addEventListener('click', function(e) {
    if (e.target.closest('.book, .appoint-btn, .service-appoint-btn')) {
        e.preventDefault();
        bookDialog.showModal();
    } else if (e.target === bookDialog || e.target.closest('.book-dialog a')) {
        bookDialog.close();
    }
});
