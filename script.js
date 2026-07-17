/* ============================================================
   THE HIVE BENCH — data
   Transcribed from the Bee Products Processing Manual.
   Each formula: id, title, category (extract | balm | herbal | soap | ferment),
   note (yield/cure context), variants[] (label, ingredients[], equipment[], procedure[])
   ============================================================ */
const CATEGORY_LABEL = {
  extract: "Extract",
  balm:    "Balm",
  herbal:  "Herbal oil",
  soap:    "Bar soap",
  ferment: "Fermented"
};

const FORMULAS = [
  {
    id: "propolis-extract",
    title: "Propolis Extract",
    category: "extract",
    meta: ["2 methods", "1 week cure (alcohol)"],
    variants: [
      {
        label: "A. Alcoholic Extract",
        ingredients: [
          { amt: "500 g", name: "Propolis Chips" },
          { amt: "1 L", name: "40% Alcohol" }
        ],
        equipment: [],
        procedure: [
          "Place all ingredients in a clean glass jar.",
          "Shake the mixture every morning and evening for one (1) week.",
          "Filter the mixture using a non-reactive filtering material.",
          "Store the extract in a clean, tightly sealed bottle."
        ]
      },
      {
        label: "B. Oil Extract",
        ingredients: [
          { amt: "500 g", name: "Propolis Chips" },
          { amt: "1 L", name: "Virgin Coconut Oil (VCO)" }
        ],
        equipment: [],
        procedure: [
          "Place all ingredients in a pan.",
          "Heat using a double boiler for approximately 30 minutes.",
          "Allow the mixture to cool.",
          "Filter using a non-reactive filtering material.",
          "Store in a clean bottle for future use."
        ]
      }
    ]
  },
  {
    id: "healing-balm",
    title: "Healing Balm",
    category: "balm",
    meta: ["1 batch"],
    variants: [
      {
        label: null,
        ingredients: [
          { amt: "400 g", name: "Virgin Coconut Oil (VCO)" },
          { amt: "30 g", name: "Propolis Chips" },
          { amt: "20 g", name: "Elemi Resin" },
          { amt: "100 g", name: "Beeswax" }
        ],
        equipment: ["Measuring cup", "Weighing scale", "Knife", "Double boiler", "Cheesecloth (Katcha)"],
        procedure: [
          "Slice the beeswax into small pieces.",
          "Pour the Virgin Coconut Oil (VCO) into a double boiler.",
          "Add the beeswax, elemi resin, and propolis chips.",
          "Cover and gently heat until the beeswax completely melts, stirring occasionally.",
          "Remove from heat.",
          "Pour the mixture into clean jars.",
          "Label each jar with the product name, date manufactured, and name of the maker."
        ]
      }
    ]
  },
  {
    id: "turmeric-oil",
    title: "Turmeric Oil",
    category: "herbal",
    meta: ["For balm & massage oil", "4 batches"],
    variants: [
      {
        label: null,
        ingredients: [
          { amt: "250 g", name: "Ground Fresh Turmeric (4 batches)" },
          { amt: "500 ml", name: "Virgin Coconut Oil (VCO)" }
        ],
        equipment: ["Weighing scale", "Knife", "Chopping board", "Mortar and pestle", "Dark glass bottle with tight-fitting cover", "Double boiler", "Cheesecloth (Katcha)"],
        procedure: [
          "Sterilize the glass bottle by steaming.",
          "Place the Virgin Coconut Oil (VCO) and freshly ground turmeric into a double boiler.",
          "Place a clean glass plate over the turmeric to keep it submerged in the oil.",
          "Gently boil for approximately 30 minutes while stirring occasionally.",
          "Repeat the extraction process for the 2nd, 3rd, and 4th batches.",
          "Strain using cheesecloth (Katcha).",
          "Store the oil in a sterilized glass bottle.",
          "Label the bottle with the product name and date of preparation."
        ]
      }
    ]
  },
  {
    id: "honey-papaya-soap",
    title: "Honey Papaya Bar Soap",
    category: "soap",
    meta: ["Whitening & anti-aging", "10 day cure"],
    variants: [
      {
        label: null,
        ingredients: [
          { amt: "1,162 g", name: "Coconut Oil" },
          { amt: "200 g", name: "Sodium Hydroxide (NaOH)" },
          { amt: "300 ml", name: "Distilled Water" },
          { amt: "100 g", name: "Papaya Enzyme" },
          { amt: "100 g", name: "Honey" }
        ],
        equipment: ["Plastic mixing vessel", "Stirrer", "Goggles", "Rubber hand gloves", "Basin with water and ice", "Two extra containers", "Soap mold"],
        procedure: [
          "Measure the coconut oil and pour it into the mixing vessel.",
          "In a separate container, pour the distilled water.",
          "Slowly add the sodium hydroxide (NaOH) to the water while gently stirring.",
          "Prepare a basin filled with water and ice to cool the lye solution.",
          "Pour the NaOH solution through a filter into the coconut oil to remove sediments.",
          "Stir continuously while slowly pouring.",
          "Mix in a circular \u201cS\u201d motion for about 30 minutes or until the mixture reaches the consistency of condensed milk.",
          "Add the papaya enzyme and honey.",
          "Mix thoroughly.",
          "Pour the mixture into soap molds.",
          "Cure (air dry) the soap for 10 days before packaging."
        ]
      }
    ],
    note: "Lye (NaOH) is caustic. Always wear goggles and gloves, work in a ventilated space, and add lye to water \u2014 never water to lye."
  },
  {
    id: "honey-propolis-soap",
    title: "Honey Propolis Bar Soap",
    category: "soap",
    meta: ["Pimples \u00b7 acne \u00b7 eczema \u00b7 psoriasis", "10 day cure"],
    variants: [
      {
        label: null,
        ingredients: [
          { amt: "1,162 g", name: "Coconut Oil" },
          { amt: "188 g", name: "Sodium Hydroxide (NaOH)" },
          { amt: "350 g", name: "Distilled Water" },
          { amt: "100 g", name: "Propolis Alcohol Extract" },
          { amt: "100 g", name: "Honey" }
        ],
        equipment: ["Plastic mixing vessel", "Stirrer", "Goggles", "Rubber hand gloves", "Basin with water and ice", "Two extra containers", "Soap mold"],
        procedure: [
          "Measure the coconut oil and pour it into the mixing vessel.",
          "In another container, slowly add sodium hydroxide to distilled water while stirring gently.",
          "Cool the lye solution using an ice-water bath.",
          "Pour the lye solution through a filter into the coconut oil while stirring continuously.",
          "Mix in a circular \u201cS\u201d motion for about 30 minutes or until the mixture becomes as thick as condensed milk.",
          "Add the propolis alcohol extract and honey.",
          "Mix thoroughly until well blended.",
          "Pour into soap molds.",
          "Cure (air dry) the soap for approximately 10 days before wrapping and use."
        ]
      }
    ],
    note: "Lye (NaOH) is caustic. Always wear goggles and gloves, work in a ventilated space, and add lye to water \u2014 never water to lye."
  },
  {
    id: "honey-cider-vinegar",
    title: "Honey Cider Vinegar",
    category: "ferment",
    meta: ["Ratio 5:1:10", "60 day ferment"],
    variants: [
      {
        label: null,
        ingredients: [
          { amt: "5 parts", name: "Bee Pollen" },
          { amt: "1 part", name: "Honey" },
          { amt: "10 parts", name: "Water" }
        ],
        equipment: ["Stainless steel basin", "Strainer", "Food-grade container or glass bottle"],
        procedure: [
          "Mix the bee pollen, honey, and water thoroughly.",
          "Strain the mixture to separate the wax and propolis from the bee pollen solution.",
          "Transfer the liquid into a food-grade container or glass bottle.",
          "Store in a cool, dry place.",
          "Allow the mixture to ferment for 60 days (approximately 2 months) before use."
        ]
      }
    ]
  }
];

/* ============================================================
   RENDER
   ============================================================ */
function renderNav(){
  const grid = document.getElementById("combGrid");
  grid.innerHTML = FORMULAS.map((f, i) => `
    <a class="hex-cell" href="#${f.id}" style="--accent: var(--${accentVar(f.category)})">
      <span class="hex-dot"></span>
      <span class="hex-num">${String(i + 1).padStart(2, "0")}</span>
      <span class="hex-title">${f.title}</span>
      <span class="hex-tag">${CATEGORY_LABEL[f.category]}</span>
    </a>
  `).join("");
}

function accentVar(category){
  switch(category){
    case "soap": return "plum";
    case "herbal": return "sage";
    case "ferment": return "rust";
    default: return "honey";
  }
}

function renderFormulas(){
  const main = document.getElementById("formulas");
  main.innerHTML = FORMULAS.map((f, i) => `
    <section class="formula" id="${f.id}" data-cat="${f.category}">
      <div class="formula-head">
        <div class="seal" style="--accent: var(--${accentVar(f.category)})">${String(i + 1).padStart(2, "0")}</div>
        <div>
          <h2>${f.title}</h2>
          <div class="formula-meta">
            <span>${CATEGORY_LABEL[f.category]}</span>
            ${f.meta.map(m => `<span>\u00b7 ${m}</span>`).join("")}
          </div>
        </div>
      </div>

      ${f.variants.map(v => `
        <div class="variant">
          ${v.label ? `<p class="variant-title">${v.label}</p>` : ""}
          <div class="cols">
            <div>
              <p class="block-label">Ingredients</p>
              <ul class="ingredients">
                ${v.ingredients.map(ing => `<li><span class="amt">${ing.amt}</span><span>${ing.name}</span></li>`).join("")}
              </ul>
            </div>
            ${v.equipment.length ? `
            <div>
              <p class="block-label">Equipment</p>
              <ul class="equipment">
                ${v.equipment.map(e => `<li>${e}</li>`).join("")}
              </ul>
            </div>` : ""}
          </div>
          <p class="block-label">Procedure</p>
          <ol class="procedure">
            ${v.procedure.map(s => `<li>${s}</li>`).join("")}
          </ol>
        </div>
      `).join("")}

      ${f.note ? `<div class="note">${f.note}</div>` : ""}
      <a class="back-top" href="#comb">\u2191 Back to the comb</a>
    </section>
  `).join("");
}

renderNav();
renderFormulas();
