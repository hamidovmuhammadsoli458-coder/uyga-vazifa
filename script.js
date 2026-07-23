
const convertBtn = document.getElementById("convertBtn");
const amount = document.getElementById("amount");
const from = document.getElementById("from");
const to = document.getElementById("to");
const result = document.getElementById("result");

convertBtn.addEventListener("click", async () => {
    const res = await fetch(`https://open.er-api.com/v6/latest/${from.value}`);
    const data = await res.json();

    const rate = data.rates[to.value];
    const converted = (amount.value * rate).toFixed(2);

    result.innerHTML = `
        <h2>${amount.value} ${from.value} = ${converted} ${to.value}</h2>
    `;
});