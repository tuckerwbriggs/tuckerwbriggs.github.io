const galleries = {
    education: [
        "graduation.jpg",
        "sparty.jpg",
        "msutri.jpg"
    ],

    sports: [
        "redwings.jpg",
        "pistons.jpg",
        "tigers.jpg"
    ],

    mechanix: [
        "mechanix.jpg",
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
