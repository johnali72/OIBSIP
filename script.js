const tempInput = document.getElementById("tempInput");
const unitSelect = document.getElementById("unitSelect");
const convertBtn = document.getElementById("convertBtn");
const errorMsg = document.getElementById("errorMsg");
const resultBox = document.getElementById("resultBox");

const resC = document.getElementById("resC");
const resF = document.getElementById("resF");
const resK = document.getElementById("resK");

function convertTemperature() {
  const raw = tempInput.value.trim();
  const unit = unitSelect.value;

  errorMsg.textContent = "";

  if (raw === "" || isNaN(Number(raw))) {
    resultBox.classList.add("hidden");
    errorMsg.textContent = "Please enter a valid numeric temperature.";
    return;
  }

  const val = parseFloat(raw);
  let celsius;

  if (unit === "C") {
    celsius = val;
  } else if (unit === "F") {
    celsius = ((val - 32) * 5) / 9;
  } else {
    celsius = val - 273.15;
  }

  if (celsius < -273.15) {
    resultBox.classList.add("hidden");
    errorMsg.textContent =
      "Invalid input: Temperature cannot be below absolute zero (-273.15 °C / -459.67 °F / 0 K).";
    return;
  }

  const fahrenheit = (celsius * 9) / 5 + 32;
  const kelvin = celsius + 273.15;

  resC.textContent = `${celsius.toFixed(2)} °C`;
  resF.textContent = `${fahrenheit.toFixed(2)} °F`;
  resK.textContent = `${kelvin.toFixed(2)} K`;

  resultBox.classList.remove("hidden");
}

convertBtn.addEventListener("click", convertTemperature);
tempInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") convertTemperature();
});
