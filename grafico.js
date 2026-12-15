
 const ctx = document.getElementById('MeuGrafico');

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Janeiro-Março', 'Abril-Junho', 'Julho-Setembro', 'Outubro-Dezembro'],
      datasets: [{
        label: 'Desenvolvimento das Finanças',
        data: [12, 19, 15, 17],
         backgroundColor: [
        '#14FFB0'       
      ],
       barPercentage: 0.6,
        borderWidth: 1
      }]
    },
    options: {
         maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });