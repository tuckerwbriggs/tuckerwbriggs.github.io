const galleries = {

    education: [
        "graduation.jpg",
        "IMG_2921.mov",
        "sparty.jpg",
        "msutri.jpg"
    ],

    sports: [
        "redwings.jpg",
        "IMG_6877.mov",
        "pistons.jpg",
        "tigers.jpg"
    ],

    mechanix: [
        "mechanix.jpg",
        "DMX Show Oper 2025 v2 (1).mov",
        "dmxsigning.jpg",
        "dmxfire.jpg"
    ],

    triathlon: [
        "triathlon.jpg",
        "C8647768-E011-4BCB-A8B4-FBF0CE08D177.mov",
        "swim.jpg",
        "champs.jpg"
    ],

    belleisle: [
        "belleisle.jpg",
        "IMG_1373.mov",
        "doug.jpg",
        "highfive.jpg"
    ],

    coaching: [
        "coaching.jpg",
        "AQOR2SK22jMqRks5FH0p8KXt-idGiIfDfRzQbQD-jpjgLTRSLQy1nwXvO2oP0q-PjXWQJBKYTCaMX-kBH22FP96dopCT2RhZORNgwWpSxdGj6w.mp4",
        "mustache.jpg",
        "farms.jpg"
    ]

};

const currentSlides = {
    education: 0,
    sports: 0,
    mechanix: 0,

    triathlon: 0,
    belleisle: 0,
    coaching: 0
};

function changeSlide(group, direction) {

    currentSlides[group] += direction;

    if (currentSlides[group] < 0) {
        currentSlides[group] = galleries[group].length - 1;
    }

    if (currentSlides[group] >= galleries[group].length) {
        currentSlides[group] = 0;
    }

    const container =
        document.getElementById(`${group}-slide-container`);

    const file =
        galleries[group][currentSlides[group]];

    if (
        file.endsWith(".mov") ||
        file.endsWith(".mp4")
    ) {

        container.innerHTML = `
            <video autoplay muted loop playsinline controls>
                <source src="${file}">
            </video>
        `;

    } else {

        container.innerHTML = `
            <img src="${file}">
        `;
    }
}

/* HAMBURGER MENU */

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});
