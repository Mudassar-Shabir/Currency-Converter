    const apiKey = "fca_live_b7KOr52794ZnVPHYLOAVEv55P2eRhPFdAYy6slbq";
    const from = document.getElementById("from");
    const to = document.getElementById("to");
    const amount = document.getElementById("amount");
    const btn = document.getElementById("convertBtn");
    const result = document.getElementById("result");

     function toggleMode() {
      document.body.classList.toggle('light-mode');
    }

    async function loadCurrencies() {
      try {
        const res = await fetch(`https://api.freecurrencyapi.com/v1/currencies?apikey=${apiKey}`);
        const data = await res.json();
        const currencies = data.data;

        for (const code in currencies) {
          const optionFrom = document.createElement("option");
          const optionTo = document.createElement("option");

          optionFrom.value = optionTo.value = code;
          optionFrom.textContent = `${code}`;
          optionTo.textContent = `${code}`;

          from.appendChild(optionFrom);
          to.appendChild(optionTo);
        }

        from.value = "USD";
        to.value = "EUR";

      } catch (error) {
        console.error("Error loading currencies:", error);
        result.textContent = "Failed to load currencies.";
      }
    }

    btn.addEventListener("click", async () => {
      const amountValue = parseFloat(amount.value);
      const fromCurrency = from.value;
      const toCurrency = to.value;

      if (!amountValue || amountValue <= 0) {
        result.textContent = "Please enter a valid amount.";
        return;
      }

      result.textContent = "Converting...";

      try {
        const url = `https://api.freecurrencyapi.com/v1/latest?apikey=${apiKey}&base_currency=${fromCurrency}&currencies=${toCurrency}`;
        const res = await fetch(url);
        const data = await res.json();

        const rate = data.data[toCurrency];

        if (rate) {
          const converted = amountValue * rate;
          result.textContent = `${amountValue} ${fromCurrency} = ${converted.toFixed(2)} ${toCurrency}`;
        } else {
          result.textContent = "Conversion failed.";
        }
      } catch (error) {
        console.error("Conversion error:", error);
        result.textContent = "Error during conversion.";
      }
    });

    window.addEventListener("DOMContentLoaded", loadCurrencies);



      