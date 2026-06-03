document.getElementById("saibaMais").addEventListener("click", () => {
    document.getElementById("sobre").scrollIntoView({
        behavior: "smooth"
    });
});

document.getElementById("formContato").addEventListener("submit", (e) => {
    e.preventDefault();

    alert("Mensagem enviada com sucesso! 🌱");

    e.target.reset();
});