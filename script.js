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
        "AA6262DA-3C24-4598-961D-614FF3....jpg", // exact filename needed
        "dmxsigning.jpg",
        "dmxfire.jpg"
    ]
};

const currentSlides = {
    education:0,
    sports:0,
    mechanix:0
};

function changeSlide(group,direction){

    currentSlides[group] += direction;

    if(currentSlides[group] < 0){
        currentSlides[group] = galleries[group].length - 1;
    }

    if(currentSlides[group] >= galleries[group].length){
        currentSlides[group] = 0;
    }

    const element = document.getElementById(`${group}-slide`);

    element.src = galleries[group][currentSlides[group]];
}
