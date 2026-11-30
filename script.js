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
        "AA6262DA-3C24-4598-961D-614FF3D84DD5.mov",
        "dmxsigning.jpg",
        "dmxfire.jpg"
    ]
};

const currentSlides = {
    education: 0,
    sports: 0,
    mechanix: 0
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
