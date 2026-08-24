function showNavbar(){
    document.querySelector(".side-navbar").style.left="0";
}

function closeNavbar(){
    document.querySelector(".side-navbar").style.left="-100%";
}


const cards = document.querySelectorAll(".policy-cards");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry, index) => {

        if (entry.isIntersecting) {

            setTimeout(() => {
                entry.target.classList.add("show");
            }, index * 120);

            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.2
});

cards.forEach((card) => {
    observer.observe(card);
});
window.addEventListener("load", () => {
    document.getElementById("page-loader").classList.add("loaded");
});