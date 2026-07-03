const fact = document.getElementById("fact");
const btn = document.getElementById("btn");

const renderFact = (data) => {
    fact.textContent = data.fact;
};

const getFact = () => {
    fact.textContent = "Загрузка...";

    fetch("https://catfact.ninja/fact", {
        method: "GET"
    })
    .then(res => res.json())
    .then(response => renderFact(response))
    .catch(err => {
        console.log(err);
        fact.textContent = "Ошибка при загрузке.";
    });
};

btn.addEventListener("click", getFact);
getFact();