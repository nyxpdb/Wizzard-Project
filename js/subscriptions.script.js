document.addEventListener('DOMContentLoaded', () => {

    const billingToggle = document.getElementById('billing-toggle');
    const priceElements = document.querySelectorAll('.price-value');

    function updatePrices() {
        const isAnnual = billingToggle.checked;
        
        priceElements.forEach(priceEl => {
            const monthlyPrice = priceEl.getAttribute('data-monthly');
            const annuallyPrice = priceEl.getAttribute('data-annually');
            
            priceEl.textContent = isAnnual ? annuallyPrice : monthlyPrice;
        });
    }

    if (billingToggle) {
        billingToggle.addEventListener('change', updatePrices);
    }

    // Inicializa os preços na primeira carga
    updatePrices();

});