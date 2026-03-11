const PENCIL_PRICE = 1.00;
const NOTEBOOK_PRICE = 2.50;

function processData() {
    const params = new URLSearchParams(window.location.search);

    const name = params.get('name');
    const pencils = parseInt(params.get('pencils')) || 0;
    const notebooks = parseInt(params.get('notebooks')) || 0;
    const budget = parseFloat(params.get('budget')) || 0;
    document.getElementById('greetings').innerText = `Hello, ${name}!`;


    const totalCost = (pencils * PENCIL_PRICE) + (notebooks * NOTEBOOK_PRICE);
    document.getElementById('totalCost').innerText = totalCost.toFixed(2);

    document.getElementById('details').innerHTML = `
        Pencils: ${pencils} 
        <br>
        Notebooks: ${notebooks} 
        <br>
        Budget: $${budget.toFixed(2)}
    `;

    const resultElement = document.getElementById('resultMessage');

    if (budget < totalCost) {
        resultElement.innerText = "You don't have enough money.";
    } else {
        const change = budget - totalCost;
        resultElement.innerText = `Your change is: $${change.toFixed(2)}`;
    }
}