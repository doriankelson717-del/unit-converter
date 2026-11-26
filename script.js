const units = {
    length: {
        meter: 1,
        kilometer: 1000,
        centimeter: 0.01,
        mile: 1609.34,
        foot: 0.3048,
        inch: 0.0254,
    },
    weight: {
        kilogram: 1,
        gram: 0.001,
        pound: 0.453592,
        ounce: 0.0283495,
    }
};

const tempUnits = {
    celsius: { toC: (v) => v, fromC: (v) => v },
    fahrenheit: { toC: (v) => (v - 32) * (5 / 9), fromC: (v) => v * (9 / 5) + 32 },
    kelvin: { toC: (v) => v - 273.15, fromC: (v) => v + 273.15 },
};

const categoryEl = document.getElementById("category");
const valueEl = document.getElementById("value");
const fromEl = document.getElementById("fromUnit");
const toEl = document.getElementById("toUnit");
const resultEl = document.getElementById("result");
const swapBtn = document.getElementById("swapBtn");

function getUnitNames() {
    if (categoryEl.value === "temperature") return Object.keys(tempUnits);
    return Object.keys(units[categoryEl.value]);
}

function fillUnits() {
    const names = getUnitNames();
    fromEl.innerHTML = names.map((u) => `<option value="${u}">${u}</option>`).join("");
    toEl.innerHTML = fromEl.innerHTML;
    toEl.selectedIndex = 1;
    convert();
}

function formatNumber(n) {
  return String(Math.round(n * 10000) / 10000);
}

function convert() {
    const value = parseFloat(valueEl.value);
    if (Number.isNaN(value)) {
        resultEl.textContent = "-";
        return;
    }

    const from = fromEl.value;
    const to = toEl.value;
    let result;

    if (categoryEl.value === "temperature") {
        const inCelsius = tempUnits[from].toC(value);
        result = tempUnits[to].fromC(inCelsius);
    } else {
        result = value * (units[categoryEl.value][from] / units[categoryEl.value][to]);
    }

    resultEl.textContent = formatNumber(result);
}

categoryEl.addEventListener("change", fillUnits);
valueEl.addEventListener("input", convert);
fromEl.addEventListener("change", convert);
toEl.addEventListener("change", convert);

swapBtn.addEventListener("click", () => {
    const tmp = fromEl.value;
    fromEl.value = toEl.value;
    toEl.value = tmp;
    convert();
});

fillUnits();