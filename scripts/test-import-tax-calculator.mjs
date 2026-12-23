import assert from "node:assert/strict";
import { calculateImportTax } from "../src/lib/importTaxCalculator.mjs";

const scenarios = [
  ["US$ 800 com cota aérea", { iphoneValue: 800 }, 0],
  ["US$ 1.000 com cota aérea", { iphoneValue: 1000 }, 0],
  ["US$ 1.200 com cota aérea", { iphoneValue: 1200 }, 100],
  ["US$ 1.500 com cota aérea", { iphoneValue: 1500 }, 250],
  ["único celular pessoal", { iphoneValue: 1500, personalUseExemption: true }, 0],
  ["US$ 700 por via terrestre", { iphoneValue: 700, arrivalMode: "land-river-lake" }, 100],
  ["cota indisponível", { iphoneValue: 800, quotaAvailable: false }, 400],
  ["iPhone pessoal e outras compras", { iphoneValue: 1200, otherTaxablePurchases: 1200, personalUseExemption: true }, 100],
  ["uso pessoal sem cota mantém outras compras tributáveis", { iphoneValue: 1200, otherTaxablePurchases: 200, personalUseExemption: true, quotaAvailable: false }, 100],
  ["total terrestre abaixo da cota", { iphoneValue: 400, otherTaxablePurchases: 100, arrivalMode: "land-river-lake" }, 0],
  ["valor decimal", { iphoneValue: 1200.55 }, 100.28],
  ["vírgula decimal e segundo campo vazio", { iphoneValue: "1200,07", otherTaxablePurchases: "" }, 100.04],
  ["arredondamento de meio centavo", { iphoneValue: "1000.01" }, 0.01],
  ["apenas outras compras", { iphoneValue: "", otherTaxablePurchases: "1200" }, 100]
];

const simulation = (input) => calculateImportTax({ withinBaggageLimits: true, ...input });

for (const [name, input, expectedTax] of scenarios) {
  const result = simulation(input);
  assert.equal(result.estimatedTax, expectedTax, `${name}: imposto incorreto`);
}

assert.deepEqual(
  simulation({ iphoneValue: 800, otherTaxablePurchases: 300 }),
  {
    iphoneTaxableValue: 800,
    purchaseTotal: 1100,
    taxableTotal: 1100,
    applicableQuota: 1000,
    excess: 100,
    estimatedTax: 50,
    totalWithTax: 1150
  },
  "outras compras devem entrar no total tributável"
);

assert.equal(simulation({ iphoneValue: 1500, personalUseExemption: true }).totalWithTax, 1500);
const invalidInputs = [
  { withinBaggageLimits: false, iphoneValue: 800 },
  { arrivalMode: "unknown", iphoneValue: 800 },
  { arrivalMode: "constructor", iphoneValue: 800 },
  { iphoneValue: "-30" },
  { iphoneValue: "1200usd" },
  { iphoneValue: "1.200,50" },
  { iphoneValue: "1200.005" },
  { iphoneValue: "1200", otherTaxablePurchases: "invalido" },
  { iphoneValue: "999999999999999999999" }
];
for (const input of invalidInputs) {
  assert.equal(simulation(input), null, JSON.stringify(input));
}

console.log(`Calculadora validada em ${scenarios.length + invalidInputs.length + 2} cenários.`);
