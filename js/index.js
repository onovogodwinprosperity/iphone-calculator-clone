    let calculation = localStorage.getItem('calculation') || '';

    // display first calculation when the page is loaded
    displayCalculation();

    function updateCalculation(value) {
      calculation += value;
      displayCalculation();
      localStorage.setItem('calculation', calculation)
    }

    function displayCalculation() {
      document.querySelector('.js-calculation').innerText = calculation
    }
