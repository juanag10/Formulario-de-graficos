const form = document.getElementById("salesForm");
const monthInput = document.getElementById("month");
const salesInput = document.getElementById("sales");

const ctx = document.getElementById("salesChart").getContext("2d");

// Data proporcionada por la aplicación
let months = [];
let salesData = [];

const chart = new Chart(ctx, {
    type: 'bar',
    data: {
        labels: months,
        datasets: [{
            label: 'Ventas por mes',
            data: salesData,
            backgroundColor: '#4a90e2'
        }]
    },
    options: {
        responsive: true,
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const month = monthInput.value;
    const sales = Number(salesInput.value);

    // La app envía la data al gráfico
    months.push(month);
    salesData.push(sales);

    chart.update();

    form.reset();
});
