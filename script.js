const reveals = document.querySelectorAll('.reveal');

window.addEventListener('scroll', () => {
    reveals.forEach(el => {
        const top = el.getBoundingClientRect().top;
        const height = window.innerHeight;

        if (top < height - 100) {
            el.classList.add('show');
        }
    });
});
document.addEventListener("DOMContentLoaded", () => {

    const modal = document.getElementById("formModal");
    const buttons = document.querySelectorAll(".big-btn");
    const closeBtn = document.querySelector(".close");

    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            modal.style.display = "flex";
        });
    });

    closeBtn.addEventListener("click", () => {
        modal.style.display = "none";
    });

});
console.log(buttons);
console.log(modal);