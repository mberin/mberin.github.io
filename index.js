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
                ${service.filipino ? `<div class="filipino">${service.filipino}</div>` : ''}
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
        .book-dialog { margin: auto; border: 0; border-radius: 16px; padding: 56px 24px 24px; width: min(340px, 92vw); color: #1e1b42; opacity: 0; transform: translateY(16px) scale(.96); transition: opacity .25s ease, transform .25s ease, display .25s allow-discrete, overlay .25s allow-discrete; }
        .book-dialog[open] { opacity: 1; transform: none; }
        .book-dialog::backdrop { background: rgba(30, 27, 66, 0); transition: background-color .25s ease, display .25s allow-discrete, overlay .25s allow-discrete; }
        .book-dialog[open]::backdrop { background: rgba(30, 27, 66, .55); }
        @starting-style {
            .book-dialog[open] { opacity: 0; transform: translateY(16px) scale(.96); }
            .book-dialog[open]::backdrop { background: rgba(30, 27, 66, 0); }
        }
        .book-dialog p { white-space: nowrap; font-size: 1.25em; font-weight: 700; text-align: center; margin: 0 0 26px; }
        .book-dialog a { display: flex; justify-content: center; align-items: center; gap: 10px; margin-top: 10px; padding: 14px; border-radius: 10px; background: #5d4fff; color: #fff; font-weight: 600; text-decoration: none; transition: transform .2s ease, background-color .2s ease, box-shadow .2s ease; }
        .book-dialog a:hover, .book-dialog a:focus-visible { background: #4a3de0; transform: translateY(-2px); box-shadow: 0 6px 14px rgba(93, 79, 255, .35); }
        .book-dialog button { position: absolute; top: 12px; right: 12px; width: 36px; height: 36px; border: 0; background: none; color: #000; font-size: 1.4rem; cursor: pointer; transition: color .2s ease, transform .2s ease; }
        .book-dialog button i { display: inline; position: static; margin: 0; padding: 0; font-size: inherit; color: inherit; }
        .book-dialog button:hover, .book-dialog button:focus-visible { color: #5d4fff; transform: scale(1.15); }
        .book-dialog a:active, .book-dialog button:active { transform: scale(.96); }
        .book, .appoint-btn, .service-appoint-btn { transition: transform .2s ease, filter .2s ease, background-color .2s ease, color .2s ease; }
        .book:active, .appoint-btn:active, .service-appoint-btn:active { transform: scale(.95); }
        @media (prefers-reduced-motion: reduce) {
            .book-dialog, .book-dialog::backdrop, .book-dialog a, .book-dialog button, .book, .appoint-btn, .service-appoint-btn { transition: none; }
        }
    </style>
    <p>How would you like to book?</p>
    <a href="sms:+639564769968?&body=Hello!%20I%20would%20like%20to%20book%20an%20appointment."><i class="fa-solid fa-comment-sms"></i> Text us</a>
    <a href="tel:+639564769968"><i class="fa-solid fa-phone"></i> Call us</a>
    <a href="https://m.me/m.berindentalclinic" target="_blank" rel="noopener"><i class="fa-brands fa-facebook-messenger"></i> Messenger</a>
    <form method="dialog"><button aria-label="Close"><i class="fa-solid fa-xmark"></i></button></form>`;
document.body.appendChild(bookDialog);

document.addEventListener('click', function(e) {
    if (e.target.closest('.book, .appoint-btn, .service-appoint-btn')) {
        e.preventDefault();
        bookDialog.showModal();
    } else if (e.target === bookDialog || e.target.closest('.book-dialog a')) {
        bookDialog.close();
    }
});

// Mobile menu: side panel with the close button on the upper right and Book Now at the bottom.
const menuStyle = document.createElement('style');
menuStyle.textContent = `
    body:has(.small-nav.showNav) .msg-btn { display: none !important; }
    body:has(.small-nav.showNav) { cursor: pointer; }
    .small-nav { box-sizing: border-box; width: 75%; right: -100%; height: 100vh; height: 100dvh; padding: 20px; overflow-y: auto; }
    .small-nav.showNav { right: 0; box-shadow: 0 0 0 100vmax rgba(30, 27, 66, .5); }
    .small-nav .fa-xmark { align-self: flex-end; font-size: 2em; cursor: pointer; }
    .small-nav .sidebar { flex: 1; height: auto; padding: 0; }
    .small-nav .sidebar li { font-size: 1.8em; padding: 14px 0; }
    .small-nav .side-book { margin: 8px 0 0; flex-shrink: 0; width: 100%; padding: 16px; font-size: 1.3em; color: white; font-weight: 800; cursor: pointer; }
`;
document.head.appendChild(menuStyle);

const sideBook = document.createElement('button');
sideBook.className = 'book side-book';
sideBook.textContent = 'Book Now';
sidebar.appendChild(sideBook);

// Close the menu after choosing something in it, or when tapping outside it.
document.addEventListener('click', function(e) {
    const inside = e.target.closest('.small-nav');
    if (e.target.closest('.small-nav a, .side-book') || (!inside && !e.target.closest('.fa-bars'))) {
        sidebar.classList.remove('showNav');
    }
});

const footerStyle = document.createElement('style');
footerStyle.textContent = '@media screen and (max-width: 562px) { footer .copyright { font-size: .85em; } }';
document.head.appendChild(footerStyle);

// Mobile header: bigger logo, with the Facebook link moved into the menu.
const sideFacebook = document.createElement('a');
sideFacebook.className = 'side-facebook';
sideFacebook.href = 'https://www.facebook.com/m.berindentalclinic';
sideFacebook.target = '_blank';
sideFacebook.rel = 'noopener';
sideFacebook.innerHTML = '<i class="fa-brands fa-facebook"></i> Visit us on Facebook';
sidebar.insertBefore(sideFacebook, sideBook);

const headerStyle = document.createElement('style');
headerStyle.textContent = `
    .small-nav .side-facebook { margin: 8px 0 0; flex-shrink: 0; width: 100%; display: flex; justify-content: center; align-items: center; gap: 10px; padding: 16px 0; font-size: 1.1em; font-weight: 700; color: #1e1b42; text-decoration: none; }
    .small-nav .side-facebook i { color: #5d4fff; font-size: 1.4em; padding: 0; }
    @media screen and (max-width: 932px) {
        header .big-nav > a[href*="facebook.com"] { display: none; }
        header .logo img { width: clamp(140px, 44vw, 190px); height: auto; }
    }
`;
document.head.appendChild(headerStyle);
footerStyle.textContent += '@media screen and (max-width: 562px) { footer .img-foot img { width: clamp(180px, 55vw, 240px); height: auto; } }';
