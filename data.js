/* =====================================================================
   Sri Mahaveer Metals — Structured Business, Design & Catalogue Data
   All business facts, sizes, reviews, GSTIN, hours & contacts match
   the existing Sri Mahaveer Metals website verbatim.
   ===================================================================== */

const SMM_DATA = {
  business: {
    name: "Sri Mahaveer Metals",
    tagline: "Strength • Quality • Trust",
    secondaryTagline: "Build to Last. Made to Trust.",
    subtitle: "Premium Stainless Steel Solutions • Bengaluru",
    category: "Steel fabricator — Stainless Steel & HPL Sheets, Kalasipalyam, Bengaluru",
    address: "12, 4th Cross Rd, Kalasipalyam New Extension, Kalasipalya, Bengaluru, Karnataka 560002",
    gstin: "29AWHPS9852R2Z3",
    mapsUrl: "https://maps.app.goo.gl/gjEmbLkM4zV2VaDA9",
    waChannelUrl: "https://whatsapp.com/channel/0029VbCqnDFBadmeCZ5oP111",
    rating: 4.6,
    reviewCount: 11,
    contacts: [
      { id: "sanjay", name: "Sanjay Sanghvi", phone: "+91 94487 09657", tel: "+919448709657", wa: "919448709657", hasWa: true, role: "Sales & Quotations" },
      { id: "vighyath", name: "Vighyath Sanghvi", phone: "+91 77602 09657", tel: "+917760209657", wa: "917760209657", hasWa: true, role: "Orders & Project Enquiries" },
      { id: "shop", name: "Shop Phone", phone: "+91 91874 39657", tel: "+919187439657", wa: null, hasWa: false, role: "Kalasipalyam Showroom" }
    ],
    defaultWa: "919448709657",
    primaryTel: "+919187439657",
    hours: [
      { day: 1, label: "Monday", open: 10 * 60 + 30, close: 20 * 60, text: "10:30 am – 8:00 pm" },
      { day: 2, label: "Tuesday", open: 10 * 60 + 30, close: 20 * 60, text: "10:30 am – 8:00 pm" },
      { day: 3, label: "Wednesday", open: 10 * 60 + 30, close: 20 * 60, text: "10:30 am – 8:00 pm" },
      { day: 4, label: "Thursday", open: 10 * 60 + 30, close: 20 * 60, text: "10:30 am – 8:00 pm" },
      { day: 5, label: "Friday", open: 10 * 60 + 30, close: 20 * 60, text: "10:30 am – 8:00 pm" },
      { day: 6, label: "Saturday", open: 10 * 60 + 30, close: 20 * 60, text: "10:30 am – 8:00 pm" },
      { day: 0, label: "Sunday", open: null, close: null, text: "Closed" }
    ]
  },

  finishes: [
    { id: "mirror-ss", group: "Stainless Steel", name: "Mirror SS", short: "Mirror", swatch: "linear-gradient(135deg,#f8fafc 0%,#aeb6bf 46%,#eef2f5 68%,#7c858f 100%)", desc: "High-gloss buffed stainless finish for classic bright interiors and railings." },
    { id: "satin-ss", group: "Stainless Steel", name: "Satin / Hairline SS", short: "Hairline", swatch: "linear-gradient(135deg,#cfd4da 0%,#98a0a8 50%,#dde2e6 100%)", desc: "Refined brushed grain that resists fingerprints and suits modern facades." },
    { id: "pvd-gold", group: "PVD Coating", name: "PVD Titanium Gold", short: "PVD Gold", swatch: "linear-gradient(135deg,#f3d98b 0%,#b88a32 52%,#e9cb76 100%)", desc: "Vacuum-deposited titanium gold tone with durable metallic sheen." },
    { id: "pvd-rosegold", group: "PVD Coating", name: "PVD Rose Gold", short: "Rose Gold", swatch: "linear-gradient(135deg,#f0c2ae 0%,#b6725a 52%,#e5b09a 100%)", desc: "Warm architectural copper-rose finish for duplex staircases and trims." },
    { id: "pvd-bronze", group: "PVD Coating", name: "PVD Champagne Bronze", short: "Bronze", swatch: "linear-gradient(135deg,#cbb69a 0%,#7d6548 54%,#b59e80 100%)", desc: "Muted luxury champagne-bronze tone pairing effortlessly with walnut HPL." },
    { id: "pvd-black", group: "PVD Coating", name: "PVD Obsidian Black", short: "PVD Black", swatch: "linear-gradient(135deg,#4f565f 0%,#15191f 52%,#373d46 100%)", desc: "Sleek smoked metallic black finish with refined directional reflection." },
    { id: "pc-charcoal", group: "Powder Coating", name: "Matte Charcoal Powder Coat", short: "Matte Charcoal", swatch: "linear-gradient(135deg,#353a40 0%,#22262b 100%)", desc: "Baked matte exterior-grade coating for gates, grills and weather-exposed railings." },
    { id: "pc-arch-bronze", group: "Powder Coating", name: "Architectural Bronze Powder Coat", short: "Powder Bronze", swatch: "linear-gradient(135deg,#5b4a3a 0%,#3a2e23 100%)", desc: "Low-glare textured bronze powder coat matching window frames and stone." },
    { id: "pc-custom-ral", group: "Powder Coating", name: "Custom RAL Shade Powder Coat", short: "Custom RAL", swatch: "conic-gradient(from 90deg,#262b30,#6b5b49,#3e4d5c,#73787d,#262b30)", desc: "Made-to-order matte or textured RAL colour matched to your elevation theme." }
  ],

  premiumDesigns: [
    {
      id: "staircase-slot-glass",
      category: "staircase",
      categoryLabel: "Staircase Railing",
      title: "Signature Slot-Pipe & Glass Staircase",
      subtitle: "Brushed SS balusters · PVD Titanium Gold collar accents · Clear tempered glass",
      image: "assets/design-staircase.jpg",
      webp: "assets/design-staircase.webp",
      alt: "Modern staircase railing with stainless steel vertical balusters, clear glass panels and PVD titanium gold accents",
      recommendedFinish: "pvd-gold",
      compatibleFinishes: ["mirror-ss", "satin-ss", "pvd-gold", "pvd-rosegold", "pvd-bronze", "pvd-black", "pc-charcoal"],
      highlights: [
        "Rectangular slot / guru pipe handrail with neat mitred bends",
        "Slim vertical balusters with concealed base plates on stone or marble",
        "PVD coating or custom powder coating available on posts & collars",
        "Fabricated to exact stair tread pitch and landing geometry"
      ],
      applications: "Independent homes, duplex stairs, interior feature staircases, boutique offices."
    },
    {
      id: "balcony-spigot-glass",
      category: "balcony",
      categoryLabel: "Balcony Railing",
      title: "Frameless Spigot Glass Balcony",
      subtitle: "Heavy-duty SS 304 spigots · Low-iron laminated glass · Slim coated top rail",
      image: "assets/design-balcony.jpg",
      webp: "assets/design-balcony.webp",
      alt: "Minimalist luxury villa balcony railing with frameless toughened glass, stainless steel spigots and matte charcoal top rail",
      recommendedFinish: "pc-charcoal",
      compatibleFinishes: ["satin-ss", "mirror-ss", "pc-charcoal", "pc-arch-bronze", "pvd-black", "pvd-bronze"],
      highlights: [
        "Available with 4\", 6\", 8\" or 12\" spigot full sets (6 mm / 8 mm glass options)",
        "Weather-resistant powder-coated or hairline SS slim handrail profile",
        "Clean sightlines suited for balconies, terraces & sit-outs",
        "Pairable with 6 mm double-sided HPL soffit & parapet panelling"
      ],
      applications: "Villa balconies, apartment sit-outs, rooftop terraces, garden decks."
    },
    {
      id: "duplex-curved-atrium",
      category: "duplex",
      categoryLabel: "Duplex Homes",
      title: "Curved Duplex Mezzanine & Atrium",
      subtitle: "Sweeping curved handrail · PVD Rose Gold satin finish · Standoff glass studs",
      image: "assets/design-duplex.jpg",
      webp: "assets/design-duplex.webp",
      alt: "Double-height duplex living room featuring a curved mezzanine and staircase glass railing with PVD rose gold handrails",
      recommendedFinish: "pvd-rosegold",
      compatibleFinishes: ["pvd-rosegold", "pvd-gold", "pvd-bronze", "mirror-ss", "satin-ss", "pvd-black"],
      highlights: [
        "Precision bent continuous handrail wrapping curved staircases and mezzanines",
        "Point fittings (38 mm / 50 mm) or slim clamp balusters for airy openness",
        "Custom PVD Rose Gold, Gold, Bronze or natural Mirror/Hairline SS",
        "Built to coordinate seamlessly across ground, first-floor & bridge spans"
      ],
      applications: "Double-height duplex homes, penthouses, villas, luxury showrooms."
    },
    {
      id: "main-gate-ss-hpl",
      category: "gates",
      categoryLabel: "Main Gate Design",
      title: "SS 304 & Walnut HPL Sliding Gate",
      subtitle: "Heavy-duty stainless frame · 6 mm double-sided HPL infill · Architectural pull handle",
      image: "assets/design-main-gate-hpl.jpg",
      webp: "assets/design-main-gate-hpl.webp",
      alt: "Modern sliding main entrance gate combining brushed stainless steel frame with walnut wood-grain 6mm HPL cladding panels",
      recommendedFinish: "satin-ss",
      compatibleFinishes: ["satin-ss", "pc-charcoal", "pc-arch-bronze", "pvd-bronze", "pvd-gold", "pc-custom-ral"],
      highlights: [
        "Built using heavy-gauge SS rectangular sections with smooth gate wheels & rollers",
        "Inlaid with weather-resistant 6 mm double-sided HPL (12-year warranty)",
        "Available in sliding, single-leaf or double-leaf configurations",
        "Custom wood-grain HPL shades including 9907 Elernity Pine & 9908 Natura Walnut"
      ],
      applications: "Bungalows, villa driveways, gated plots, commercial entrances."
    },
    {
      id: "main-gate-louver-pvd",
      category: "gates",
      categoryLabel: "Main Gate Design",
      title: "Vertical Louver Double-Leaf Main Gate",
      subtitle: "Matte charcoal powder coat · Vertical privacy bars · PVD Gold accent strips",
      image: "assets/design-main-gate-louver.jpg",
      webp: "assets/design-main-gate-louver.webp",
      alt: "Luxury double-leaf swing main entrance gate with matte charcoal powder coated steel frame, vertical bars and PVD gold accent strips",
      recommendedFinish: "pc-charcoal",
      compatibleFinishes: ["pc-charcoal", "pc-arch-bronze", "pc-custom-ral", "pvd-gold", "pvd-bronze", "pvd-black"],
      highlights: [
        "Balanced airflow and visual privacy with evenly spaced vertical sections",
        "Optional PVD Gold, Rose Gold or Bronze accent inlays against matte black frame",
        "Equipped with heavy-duty lorry hinges, tower bolts, aldrops & gate supporters",
        "Made to exact compound pillar opening width and height"
      ],
      applications: "Modern residences, corner-plot villas, architectural offices, boutique complexes."
    },
    {
      id: "baluster-pvd-series",
      category: "balusters",
      categoryLabel: "Baluster Designs",
      title: "Designer PVD & Powder-Coat Baluster Series",
      subtitle: "16 catalogue designs + custom profiles · Round & square · All coating options",
      image: "assets/design-balusters-pvd.jpg",
      webp: "assets/design-balusters-pvd.webp",
      alt: "Studio lineup of six designer stainless steel railing balusters in mirror silver, satin steel, PVD gold, rose gold, champagne bronze and matte black",
      recommendedFinish: "pvd-gold",
      compatibleFinishes: ["mirror-ss", "satin-ss", "pvd-gold", "pvd-rosegold", "pvd-bronze", "pvd-black", "pc-charcoal", "pc-custom-ral"],
      highlights: [
        "Standard profiles in 1 1/2\" Round, 2\" Round & 40 × 40 Square",
        "16 ready catalogue designs with full customisation on clamps & base plates",
        "Finish options span Mirror SS, Hairline, PVD metallic tones & matte powder coats",
        "Matching conceal bases, bends, foldable bends & glass studs stocked in-house"
      ],
      applications: "Staircase posts, balcony glass railings, duplex mezzanines, commercial guardrails."
    }
  ],

  fabricationServices: [
    {
      title: "Stainless Steel Railings",
      desc: "Staircase, balcony & terrace railings — with balusters & fittings.",
      tag: "Railings"
    },
    {
      title: "SS Main Gates & HPL Sheet Gates",
      desc: "Strong, stylish entry gates in stainless steel and HPL sheet designs.",
      tag: "Main Gates"
    },
    {
      title: "Window Grills & Safety Grills",
      desc: "Secure grills for windows, balconies and ventilators.",
      tag: "Safety Grills"
    },
    {
      title: "SS Doors & Door Frames",
      desc: "Durable stainless steel doors and frames for homes and commercial spaces.",
      tag: "Doors & Frames"
    },
    {
      title: "SS Furniture",
      desc: "Tables, chairs, stools & counters — built to last.",
      tag: "Furniture"
    },
    {
      title: "Kitchen & Commercial SS Work",
      desc: "Counters, shelves & trolleys for kitchens, hotels and shops.",
      tag: "Commercial"
    },
    {
      title: "HPL Cladding Work",
      desc: "Facade, balcony panelling & fences in 6 mm HPL sheets.",
      tag: "Exterior Cladding"
    },
    {
      title: "Custom Fabrication",
      desc: "Cutting, bending, welding & polishing / buffing finishing — made to size & design.",
      tag: "Bespoke Work"
    }
  ],

  catalogueCategories: [
    { id: "all", label: "All Products" },
    { id: "pipes", label: "SS Pipes" },
    { id: "slot-pipes", label: "Slot / Guru Pipes" },
    { id: "rods", label: "SS Rods" },
    { id: "angle", label: "SS Angle" },
    { id: "flat", label: "SS Flat" },
    { id: "sheets", label: "Sheets & Coils" },
    { id: "balusters", label: "SS Balusters" },
    { id: "fittings", label: "SS Fittings (51)" },
    { id: "hpl", label: "HPL Sheets" }
  ],

  fittingGroups: [
    { id: "all", label: "All Fittings" },
    { id: "bases", label: "Bases & Conceal Sets" },
    { id: "balls", label: "Balls & Finials" },
    { id: "glass", label: "Glass & Spigots" },
    { id: "bends-brackets", label: "Bends, Brackets & Jhulas" },
    { id: "gate-hardware", label: "Gate Hardware & Locks" },
    { id: "wheels", label: "Wheels & Finishing" },
    { id: "decorative", label: "Decorative Inserts" }
  ],

  /* Sections 1–7 & 9 items (core catalogue) */
  coreProducts: [
    {
      id: "round-pipe",
      cat: "pipes",
      catName: "1. SS Pipes",
      title: "Round Shape Pipe",
      unitNote: "Sizes in inches",
      img: "assets/catalogue/round-pipe.jpg",
      webp: "assets/catalogue/round-pipe.webp",
      sizes: ["1/2", "5/8", "3/4", "7/8", "1", "1 1/4", "1 1/2", "2", "2 1/2", "3", "4", "5", "6", "8"],
      moreNote: "And many more sizes available",
      keywords: "pipe round tube jindal ss handrail inch"
    },
    {
      id: "quadrangle-pipe",
      cat: "pipes",
      catName: "1. SS Pipes",
      title: "Quadrangle Shape Pipe",
      unitNote: "Square & rectangular pipes (sizes in mm / inches as stocked)",
      img: "assets/catalogue/quadrangle-pipe.jpg",
      webp: "assets/catalogue/quadrangle-pipe.webp",
      sizes: ["10 × 10", "12 1/2 × 12 1/2", "15 × 15", "10 × 20", "10 × 30", "10 × 40", "10 × 50", "13 × 26", "20 × 20", "25 × 25", "30 × 30", "40 × 40", "50 × 50", "20 × 40", "25 × 50", "40 × 60", "40 × 80", "25 × 75", "25 × 100", "50 × 100", "80 × 80", "100 × 100", "50 × 150", "150 × 150", "75 × 150", "15 × 30", "60 × 120"],
      moreNote: "And many more sizes available",
      keywords: "square rectangular box section pipe quadrangle gate railing"
    },
    {
      id: "oval-pipe",
      cat: "pipes",
      catName: "1. SS Pipes",
      title: "Oval Shape Pipe",
      unitNote: "Sizes in mm / catalogue profile",
      img: "assets/catalogue/oval-pipe.jpg",
      webp: "assets/catalogue/oval-pipe.webp",
      sizes: ["13 × 25", "13 × 33", "19 × 45", "25 × 65"],
      moreNote: "And many more sizes available",
      keywords: "oval elliptical handrail pipe"
    },
    {
      id: "round-slot-pipe",
      cat: "slot-pipes",
      catName: "2. Slot / Guru Pipes",
      title: "Round Slot Pipe",
      unitNote: "Slotted pipes for glass railings (inches)",
      img: "assets/catalogue/round-slot-pipe.jpg",
      webp: "assets/catalogue/round-slot-pipe.webp",
      sizes: ["1", "1 1/2", "2", "2 1/2"],
      keywords: "slot guru groove pipe round glass railing"
    },
    {
      id: "quad-slot-pipe",
      cat: "slot-pipes",
      catName: "2. Slot / Guru Pipes",
      title: "Quadrangle Slot Pipe",
      unitNote: "Square & rectangular slotted handrail profiles",
      img: "assets/catalogue/quad-slot-pipe.jpg",
      webp: "assets/catalogue/quad-slot-pipe.webp",
      sizes: ["25 × 25", "25 × 50", "40 × 40", "50 × 50", "40 × 60", "40 × 80"],
      keywords: "slot guru square rectangular glass railing handrail"
    },
    {
      id: "double-slot-pipe",
      cat: "slot-pipes",
      catName: "2. Slot / Guru Pipes",
      title: "Double Slot Pipe",
      unitNote: "Dual-channel slot pipes for frameless glass dividers",
      img: "assets/catalogue/double-slot-pipe.jpg",
      webp: "assets/catalogue/double-slot-pipe.webp",
      sizes: ["2 Inches Round", "40 × 40 Inches Square", "50 × 50 Inches Square"],
      moreNote: "And many more sizes available",
      keywords: "double slot guru pipe two side glass"
    },
    {
      id: "round-rod",
      cat: "rods",
      catName: "3. SS Rods",
      title: "Round Shape Rod",
      unitNote: "Solid stainless steel rods (mm)",
      img: "assets/catalogue/round-rod.jpg",
      webp: "assets/catalogue/round-rod.webp",
      sizes: ["3 MM", "4 MM", "5 MM", "6 MM", "8 MM", "10 MM", "12 MM", "14 MM", "16 MM", "20 MM"],
      moreNote: "And many more sizes available",
      keywords: "round rod bar solid mm grill shaft"
    },
    {
      id: "square-rod",
      cat: "rods",
      catName: "3. SS Rods",
      title: "Square Shape Rod",
      unitNote: "Solid square bars (mm)",
      img: "assets/catalogue/square-rod.jpg",
      webp: "assets/catalogue/square-rod.webp",
      sizes: ["4 × 4 MM", "6 × 6 MM", "8 × 8 MM", "10 × 10 MM", "12 × 12 MM", "14 × 14 MM", "20 × 20 MM"],
      moreNote: "And many more sizes available",
      keywords: "square rod solid bar mm"
    },
    {
      id: "hexagon-rod",
      cat: "rods",
      catName: "3. SS Rods",
      title: "Hexagon Shape Rod",
      unitNote: "Hex solid bars (mm)",
      img: "assets/catalogue/hexagon-rod.jpg",
      webp: "assets/catalogue/hexagon-rod.webp",
      sizes: ["12 MM", "14 MM", "16 MM", "19 MM", "25 MM"],
      moreNote: "And many more sizes available",
      keywords: "hexagon hex rod solid bar mm"
    },
    {
      id: "ss-angle",
      cat: "angle",
      catName: "4. SS Angle",
      title: "SS Angle (MM)",
      unitNote: "Equal angles — leg × leg, 3 / 5 / 6 mm thickness",
      img: "assets/catalogue/ss-angle.jpg",
      webp: "assets/catalogue/ss-angle.webp",
      sizes: ["20 × 20 × 3/5/6", "25 × 25 × 3/5/6", "30 × 30 × 3/5/6", "40 × 40 × 3/5/6", "50 × 50 × 3/5/6"],
      moreNote: "And many more sizes available",
      keywords: "angle equal l-section mm 3mm 5mm 6mm"
    },
    {
      id: "ss-flat",
      cat: "flat",
      catName: "5. SS Flat",
      title: "SS Flat (MM)",
      unitNote: "Widths 20–100 mm in 3 / 5 / 6 / 8 / 10 / 12 mm thicknesses",
      img: "assets/catalogue/ss-flat.jpg",
      webp: "assets/catalogue/ss-flat.webp",
      sizes: ["20 × 3/5/6/8/10/12", "25 × 3/5/6/8/10/12", "30 × 3/5/6/8/10/12", "40 × 3/5/6/8/10/12", "50 × 3/5/6/8/10/12", "65 × 3/5/6/8/10/12", "75 × 3/5/6/8/10/12", "100 × 3/5/6/8/10/12"],
      moreNote: "And many more sizes available",
      keywords: "flat bar patti strip mm 3 5 6 8 10 12"
    },
    {
      id: "ss-coils",
      cat: "sheets",
      catName: "6. Sheets & Coils",
      title: "SS Coils",
      unitNote: "Sizes and gauges confirmed on enquiry",
      img: "assets/catalogue/ss-coils.jpg",
      webp: "assets/catalogue/ss-coils.webp",
      sizes: [],
      note: "Sizes and gauges are confirmed on enquiry — tell us your requirement and our team will guide you to the right material.",
      keywords: "coils sheet roll gauge industrial commercial"
    },
    {
      id: "ss-sheets",
      cat: "sheets",
      catName: "6. Sheets & Coils",
      title: "SS Sheets",
      unitNote: "Sizes and gauges confirmed on enquiry",
      img: "assets/catalogue/ss-sheets.jpg",
      webp: "assets/catalogue/ss-sheets.webp",
      sizes: [],
      note: "Sizes and gauges are confirmed on enquiry — tell us your requirement and our team will guide you to the right material.",
      keywords: "sheet plate mirror matte hairline gauge"
    },
    {
      id: "ss-balusters-16",
      cat: "balusters",
      catName: "7. SS Balusters",
      title: "SS Balusters — 16 Designs",
      unitNote: "Designer railing posts with customisation",
      img: "assets/catalogue/ss-balusters.jpg",
      webp: "assets/catalogue/ss-balusters.webp",
      sizes: ["1 1/2 Round", "2 Rounds", "40 × 40 Square", "Customisation Available"],
      note: "All 16 designs shown in the catalogue photo, with PVD coating & powder coating finish options.",
      keywords: "baluster pillar post railing staircase 16 designs custom"
    },
    {
      id: "hpl-9907",
      cat: "hpl",
      catName: "9. HPL Sheets",
      title: "9907 Elernity Pine",
      unitNote: "ThunderX Laminate Sheets · 12-Year Warranty",
      img: "assets/catalogue/hpl-9907-pine.jpg",
      webp: "assets/catalogue/hpl-9907-pine.webp",
      sizes: ["6 mm Double Sided HPL"],
      keywords: "hpl laminate exterior cladding wood 9907 elernity pine thunderx"
    },
    {
      id: "hpl-9908",
      cat: "hpl",
      catName: "9. HPL Sheets",
      title: "9908 Natura Walnut",
      unitNote: "ThunderX Laminate Sheets · 12-Year Warranty",
      img: "assets/catalogue/hpl-9908-walnut.jpg",
      webp: "assets/catalogue/hpl-9908-walnut.webp",
      sizes: ["6 mm Double Sided HPL"],
      keywords: "hpl laminate exterior cladding wood 9908 natura walnut thunderx"
    }
  ],

  /* Section 8: Complete 51 SS Fittings & Architectural Hardware items.
     Note: 40 items use verified watermark-free studio photos from the catalogue.
     11 items use bespoke minimalist CAD-style SVG technical diagrams (icon key)
     so zero third-party watermarks appear anywhere on the website. */
  fittings: [
    // Wheels & Finishing
    { id: "fit-wheels", group: "wheels", title: "Cutting, Grinding & Buffing Wheels", img: "assets/fittings/cutting-grinding-wheels.jpg", webp: "assets/fittings/cutting-grinding-wheels.webp", sizes: [], note: "Cutting Wheel · Grinding Wheel · Buffing Wheel · White Wheel — part of the fittings range." },
    { id: "fit-brushes", group: "wheels", title: "Wire Cup Brushes", img: "assets/fittings/wire-cup-brushes.jpg", webp: "assets/fittings/wire-cup-brushes.webp", sizes: [], note: "Red-wheel wire cup brushes for cleaning, deburring and surface finishing." },
    { id: "fit-gate-rollers", group: "gate-hardware", title: "Gate Rollers", img: "assets/fittings/gate-rollers.jpg", webp: "assets/fittings/gate-rollers.webp", sizes: [], note: "Heavy-duty gate rollers from the fittings range — see also the Gate-Wheel sizes." },

    // Bases & Conceal Sets
    { id: "fit-round-conceal-base", group: "bases", title: "Round Conceal Base", img: "assets/fittings/round-conceal-base.jpg", webp: "assets/fittings/round-conceal-base.webp", sizes: ["1/2", "5/8", "3/4", "1", "1.25", "1.5", "2", "2.5", "3", "4"] },
    { id: "fit-square-conceal-base", group: "bases", title: "Square Conceal Base", img: "assets/fittings/square-conceal-base.jpg", webp: "assets/fittings/square-conceal-base.webp", sizes: ["1/2×1/2", "5/8×5/8", "3/4×3/4", "1×1", "1.25×1.25", "1.5×1.5", "2×2", "2.5×2.5", "3×3", "4×4"] },
    { id: "fit-round-stepbase", group: "bases", title: "Round StepBase", img: "assets/fittings/round-stepbase.jpg", webp: "assets/fittings/round-stepbase.webp", sizes: ["1/2", "5/8", "3/4", "1", "1.25", "1.5", "2", "2.5", "3", "4"] },
    { id: "fit-round-pattibase", group: "bases", title: "Round Pattibase", img: "assets/fittings/round-pattibase.jpg", webp: "assets/fittings/round-pattibase.webp", sizes: ["1/2", "5/8", "3/4", "1", "1.25", "1.5", "2", "2.5", "3", "4"] },
    { id: "fit-total-square-base", group: "bases", title: "Total Square Base", img: "assets/fittings/total-square-base.jpg", webp: "assets/fittings/total-square-base.webp", sizes: ["1/2×1/2", "5/8×5/8", "3/4×3/4", "1×1", "1.25×1.25", "1.5×1.5", "2×2", "2.5×2.5", "3×3", "4×4"] },
    { id: "fit-l-square-conceal-base", group: "bases", title: "L-Square Conceal Base", cad: "l-base", sizes: ["10×40", "10×50", "12×40", "12×50", "12×25", "20×40", "25×40", "25×50", "28×40", "32×40", "40×60", "40×80"] },
    { id: "fit-round-conceal-set", group: "bases", title: "Round Conceal Set", img: "assets/fittings/round-conceal-set.jpg", webp: "assets/fittings/round-conceal-set.webp", sizes: ["1/2", "5/8", "3/4", "1", "1.25", "1.5", "2", "2.5", "3"] },
    { id: "fit-square-conceal-set", group: "bases", title: "Square Conceal Set", cad: "sq-conceal-set", sizes: ["1/2×1/2", "5/8×5/8", "3/4×3/4", "1×1", "1.25×1.25", "1.5×1.5", "2×2", "2.5×2.5", "3×3"] },

    // Balls & Finials
    { id: "fit-round-ball", group: "balls", title: "Round Ball", img: "assets/fittings/round-ball.jpg", webp: "assets/fittings/round-ball.webp", sizes: ["1", "1.5", "2", "2.5", "3", "3.5", "4", "5", "6"] },
    { id: "fit-con-ball", group: "balls", title: "Con Ball", img: "assets/fittings/con-ball.jpg", webp: "assets/fittings/con-ball.webp", sizes: ["2", "2.5", "3", "3.5", "4"] },
    { id: "fit-hollow-ball", group: "balls", title: "SS Hollow and One Side Ball", img: "assets/fittings/hollow-one-side-ball.jpg", webp: "assets/fittings/hollow-one-side-ball.webp", sizes: ["1×1/2", "1.25×5/8", "1.25×3/4", "1.5×1/2", "1.5×5/8", "1.5×3/4", "1.5×1", "2×1/2", "2×3/4", "2×1", "2×1.25", "2.5×1.5", "3.5×2", "3.5×2.5", "4×3"] },
    { id: "fit-round-ballbase", group: "balls", title: "Round Ballbase", img: "assets/fittings/round-ballbase.jpg", webp: "assets/fittings/round-ballbase.webp", sizes: ["1", "1.25", "1.50", "2", "2.5", "3", "4"] },
    { id: "fit-square-ballbase", group: "balls", title: "Square Ballbase", img: "assets/fittings/square-ballbase.jpg", webp: "assets/fittings/square-ballbase.webp", sizes: ["1×1", "1.25×1.25", "1.5×1.5", "2×2", "2.5×2.5", "3×3", "4×4"] },
    { id: "fit-half-ball", group: "balls", title: "Half Ball", img: "assets/fittings/half-ball.jpg", webp: "assets/fittings/half-ball.webp", sizes: ["1/2", "5/8", "3/4", "1", "1.25", "1.5", "2", "2.5", "3", "4"] },
    { id: "fit-half-hollow-ball", group: "balls", title: "Half Hollow Ball", img: "assets/fittings/half-hollow-ball.jpg", webp: "assets/fittings/half-hollow-ball.webp", sizes: ["1.25×5/8", "1.25×3/4", "1.5×5/8", "1.5×3/4", "2×5/8", "2×3/4", "2×1"] },
    { id: "fit-square-hollow-ball", group: "balls", title: "Square Hollow Ball", img: "assets/fittings/square-hollow-ball.jpg", webp: "assets/fittings/square-hollow-ball.webp", sizes: ["1.25×5/8×5/8\"", "1.5×3/4×3/4\"", "2×1×1\""] },

    // Glass Hardware & Spigots
    { id: "fit-couple-set", group: "glass", title: "Couple Set", img: "assets/fittings/couple-set.jpg", webp: "assets/fittings/couple-set.webp", sizes: ["1/2", "5/8", "3/4", "1"] },
    { id: "fit-round-rv-set", group: "glass", title: "Round RV-Set", cad: "rv-round", sizes: ["1/2", "5/8", "3/4", "1"] },
    { id: "fit-square-rv-set", group: "glass", title: "Square RV-Set", img: "assets/fittings/square-rv-set.jpg", webp: "assets/fittings/square-rv-set.webp", sizes: ["1/2×1/2", "5/8×5/8", "3/4×3/4", "1×1"] },
    { id: "fit-round-glass-stud", group: "glass", title: "Round Glass-Stud", img: "assets/fittings/round-glass-stud.jpg", webp: "assets/fittings/round-glass-stud.webp", sizes: ["1/2", "5/8", "3/4", "1"] },
    { id: "fit-square-glass-stud", group: "glass", title: "Square Glass-Stud", cad: "sq-stud", sizes: ["1/2×1/2", "5/8×5/8", "3/4×3/4", "1×1"] },
    { id: "fit-point-fittings", group: "glass", title: "Point Fittings", img: "assets/fittings/point-fittings.jpg", webp: "assets/fittings/point-fittings.webp", sizes: ["38 mm", "50 mm"] },
    { id: "fit-glass-patti", group: "glass", title: "Glass-Patti", img: "assets/fittings/glass-patti.jpg", webp: "assets/fittings/glass-patti.webp", sizes: ["4\" inch", "6\" inch", "8\" inch"] },
    { id: "fit-round-spigot", group: "glass", title: "Round Spigot FullSet", img: "assets/fittings/round-spigot.jpg", webp: "assets/fittings/round-spigot.webp", sizes: ["4\"", "8\""] },
    { id: "fit-patti-spigot", group: "glass", title: "Patti Spigot FullSet", img: "assets/fittings/patti-spigot.jpg", webp: "assets/fittings/patti-spigot.webp", sizes: ["12\""] },
    { id: "fit-spigot-fullset", group: "glass", title: "Spigot FullSet (Height × Glass Thickness)", img: "assets/fittings/spigot-fullset.jpg", webp: "assets/fittings/spigot-fullset.webp", sizes: ["4\" 6mm", "4\" 8mm", "6\" 6mm", "6\" 8mm", "8\" 8mm", "8\" 6mm", "6\" 8mm PVD Gold / Rose-Gold"] },

    // Bends, Brackets & Jhulas
    { id: "fit-bend", group: "bends-brackets", title: "Bend", cad: "bend", sizes: ["1/2", "5/8", "3/4", "1", "1.25", "1.5", "2", "2.5", "3"] },
    { id: "fit-foldable-bend", group: "bends-brackets", title: "Foldable Bend — Mirror / Gold / Rose-Gold", cad: "fold-bend", sizes: ["1.5\" SS Finish", "2\" SS Finish", "1.5×1.5\" SS Finish", "1.5\" PVD Gold Finish", "2\" PVD Gold Finish", "1.5×1.5\" PVD Gold Finish", "1.5\" PVD Rose-Gold Finish", "2\" PVD Rose-Gold Finish", "1.5×1.5\" PVD Rose-Gold Finish"] },
    { id: "fit-d-bracket", group: "bends-brackets", title: "D-Bracket", img: "assets/fittings/d-bracket.jpg", webp: "assets/fittings/d-bracket.webp", sizes: ["1×1", "2×1.25", "2×1.5", "2×2", "2×3"] },
    { id: "fit-china-u-bracket", group: "bends-brackets", title: "China U-Bracket", img: "assets/fittings/china-u-bracket.jpg", webp: "assets/fittings/china-u-bracket.webp", sizes: [], note: "Ask us for available sizes and stock." },
    { id: "fit-l-jhula", group: "bends-brackets", title: "L-Jhula", cad: "l-jhula", sizes: [], note: "Ask us for available sizes and stock." },
    { id: "fit-l-connector", group: "bends-brackets", title: "L-Connector", img: "assets/fittings/l-connector.jpg", webp: "assets/fittings/l-connector.webp", sizes: [], note: "Ask us for available sizes and stock." },
    { id: "fit-cross-jhula", group: "bends-brackets", title: "Cross-Jhula", cad: "cross-jhula", sizes: [], note: "Ask us for available sizes and stock." },
    { id: "fit-hockey-jhula", group: "bends-brackets", title: "Hockey Jhula", cad: "hockey-jhula", sizes: [], note: "Ask us for available sizes and stock." },
    { id: "fit-wall-jhula-1", group: "bends-brackets", title: "Wall-Jhula Type-1", img: "assets/fittings/wall-jhula-1.jpg", webp: "assets/fittings/wall-jhula-1.webp", sizes: [], note: "Ask us for available sizes and stock." },
    { id: "fit-wall-jhula-2", group: "bends-brackets", title: "Wall-Jhula Type-II", cad: "wall-jhula-2", sizes: [], note: "Ask us for available sizes and stock." },

    // Gate Hardware & Locks
    { id: "fit-star-handle", group: "gate-hardware", title: "Star Handle", img: "assets/fittings/star-handle.jpg", webp: "assets/fittings/star-handle.webp", sizes: [], note: "Ask us for available sizes and stock." },
    { id: "fit-holpis", group: "gate-hardware", title: "Holpis", img: "assets/fittings/holpis.jpg", webp: "assets/fittings/holpis.webp", sizes: [], note: "Ask us for available sizes and stock." },
    { id: "fit-aldrop-patti", group: "gate-hardware", title: "Aldrop-Patti", img: "assets/fittings/aldrop-patti.jpg", webp: "assets/fittings/aldrop-patti.webp", sizes: [], note: "Ask us for available sizes and stock." },
    { id: "fit-gate-supporter", group: "gate-hardware", title: "Gate Supporter", cad: "gate-supporter", sizes: [], note: "Ask us for available sizes and stock." },
    { id: "fit-lorry-hinges", group: "gate-hardware", title: "Lorry Hinges", img: "assets/fittings/lorry-hinges.jpg", webp: "assets/fittings/lorry-hinges.webp", sizes: ["40×40", "50×50", "60×60", "70×70"] },
    { id: "fit-gate-wheel", group: "gate-hardware", title: "Gate-Wheel", img: "assets/fittings/gate-wheel.jpg", webp: "assets/fittings/gate-wheel.webp", sizes: ["40\"mm", "50\"mm", "60\"mm", "70\"mm", "40\"mm With Bearing", "50\"mm With Bearing"] },
    { id: "fit-aldrop-1", group: "gate-hardware", title: "Aldrop Type-1", img: "assets/fittings/aldrop-type-1.jpg", webp: "assets/fittings/aldrop-type-1.webp", sizes: ["6\"", "8\""] },
    { id: "fit-aldrop-2", group: "gate-hardware", title: "Aldrop Type-II", img: "assets/fittings/aldrop-type-2.jpg", webp: "assets/fittings/aldrop-type-2.webp", sizes: ["9\"", "13\""] },
    { id: "fit-tower-bolt", group: "gate-hardware", title: "Tower Bolt Type-1", img: "assets/fittings/tower-bolt-1.jpg", webp: "assets/fittings/tower-bolt-1.webp", sizes: ["4\"", "6\"", "8\"", "10\"", "12\"", "14\"", "18\"", "24\""] },

    // Decorative Inserts
    { id: "fit-butterfly", group: "decorative", title: "Butterfly (Decorative Grill Insert)", img: "assets/fittings/butterfly-insert.jpg", webp: "assets/fittings/butterfly-insert.webp", sizes: [], note: "Decorative stainless steel grill & railing insert." },
    { id: "fit-starwindow", group: "decorative", title: "Starwindow (Decorative Railing / Window Insert)", img: "assets/fittings/starwindow-insert.jpg", webp: "assets/fittings/starwindow-insert.webp", sizes: [], note: "Decorative stainless steel railing & window insert." },
    { id: "fit-star-pattern", group: "decorative", title: "Decorative Insert (Star Pattern)", img: "assets/fittings/star-pattern-insert.jpg", webp: "assets/fittings/star-pattern-insert.webp", sizes: [], note: "Star-pattern decorative stainless steel insert." }
  ],

  extraFittingsTags: [
    "Base Cup", "Bends", "Red Wheels", "White Wheel", "Buffing Wheel",
    "Cutting Wheel", "Grinding Wheel", "Pin Inches", "Lorry Inches",
    "Gate Wheel", "Welding Rod", "BOSTICS", "And Many More"
  ],

  hpl: {
    brand: "ThunderX Laminate Sheets",
    motto: "Looks Beautiful, Stays Strong",
    product: "6 mm Double Sided HPL Sheets",
    warranty: "12 Years Warranty",
    swatches: [
      { title: "9907 Elernity Pine", img: "assets/catalogue/hpl-9907-pine.jpg", webp: "assets/catalogue/hpl-9907-pine.webp", spec: "6 mm Double Sided HPL" },
      { title: "9908 Natura Walnut", img: "assets/catalogue/hpl-9908-walnut.jpg", webp: "assets/catalogue/hpl-9908-walnut.webp", spec: "6 mm Double Sided HPL" },
      { title: "Wood-Finish Design Panel I", img: "assets/catalogue/hpl-wood-panel-1.jpg", webp: "assets/catalogue/hpl-wood-panel-1.webp", spec: "6 mm Double Sided HPL" },
      { title: "Wood-Finish Design Panel II", img: "assets/catalogue/hpl-wood-panel-2.jpg", webp: "assets/catalogue/hpl-wood-panel-2.webp", spec: "6 mm Double Sided HPL" }
    ],
    features: [
      "Weather Resistance", "Graffiti Resistance", "Moisture Resistance", "Corrosion Free",
      "UV Resistance", "Termite Resistance", "Impact Resistance", "Easy to Install",
      "Climatic Shock Resistance", "Easy To Clean", "Double Hardened"
    ],
    applications: [
      "Facade Cladding",
      "Balcony Panelling or Cladding",
      "External Cladding of Commercial or Residential Buildings",
      "Fences, Balcony Railing & Compound Wall Railing",
      "Entry Gates for Bungalows, Commercial Buildings, Factories, etc",
      "Knock-down shops, offices & cabins",
      "External walls in prefabricated buildings",
      "External Cladding for Shopping Malls, Multiplexes, Schools, Stadiums, Theatres, Auditoriums etc.",
      "Traffic Kiosks",
      "Bus Shelters",
      "Outdoor Furniture"
    ],
    packing: [
      "Higher Micron Thickness of Masking film for Extra safety in transit",
      "Extra Bleed of Masking Film for Edge Safety"
    ]
  },

  reviews: {
    rating: 4.6,
    total: 11,
    written: [
      {
        name: "Dhruv Jain",
        initial: "D",
        time: "a year ago • Google review",
        stars: 5,
        text: "Good service and Really happy with their SS fabrication work. The finishing came out neat, they delivered on time, and the team was easy to talk to. Would definitely recommend them"
      },
      {
        name: "Mukarram Pasha",
        initial: "M",
        time: "9 months ago • Google review",
        stars: 5,
        text: "Best quality perfect time to delivery"
      },
      {
        name: "Abhishek Singh",
        initial: "A",
        time: "7 months ago • Google review",
        stars: 5,
        text: "Very good service Good Quallity"
      }
    ],
    othersNote: "Also rated on Google (star ratings): Prince Jain ★5, Nasir ★5, Nasib Ali ★5, Mainu Ddin ★5, Mubarak Shaikh ★5, Vedant Jain ★5, mahavir ★5, Sajith KP ★1 — 11 reviews in total."
  },

  faqs: [
    {
      q: "Which brands and stainless steel products do you supply?",
      a: "Sri Mahaveer Metals deals in Jindal SS Pipes and ThunderX Laminate Sheets, along with SS round, quadrangle, oval and slot/guru pipes, round/square/hexagon rods, SS equal angles, SS flats, sheets & coils, balusters, and a full range of 50+ SS architectural fittings and hardware."
    },
    {
      q: "What is the difference between PVD coating and powder coating for railings and gates?",
      a: "PVD (Physical Vapour Deposition) coating creates a metallic titanium-bonded finish such as Gold, Rose Gold, Champagne Bronze or Obsidian Black with high lustre and scratch resistance—ideal for luxury staircase railings, duplex homes, handrails and hardware. Powder coating applies a baked matte or textured colour layer (such as Matte Charcoal, Architectural Bronze or custom RAL shades) well suited for weather-exposed main gates, safety grills and exterior balconies."
    },
    {
      q: "Do you undertake custom stainless steel fabrication in Bengaluru?",
      a: "Yes. Through our fabrication team (Fabrication by Sahjad), we carry out custom SS fabrication made to your exact site dimensions and design—covering staircase, balcony & terrace railings, SS main gates & HPL sheet gates, window/safety grills, SS doors & frames, furniture, commercial kitchen work and HPL exterior cladding, complete with cutting, bending, welding and polishing/buffing."
    },
    {
      q: "What sizes and warranty apply to your HPL sheets?",
      a: "We supply 6 mm double-sided HPL sheets (ThunderX Laminate Sheets) backed by a 12-year warranty. They feature 11 performance properties including weather, UV, moisture, termite, impact and graffiti resistance, making them suitable for building facades, balconies, main gates and compound fences."
    },
    {
      q: "Do you provide GST billing for contractors, builders and commercial orders?",
      a: "Yes, proper GST invoicing is provided for all retail, wholesale and project supplies. Our GSTIN is 29AWHPS9852R2Z3."
    },
    {
      q: "Can I order stainless steel pipes or fittings that are not listed in the online size chips?",
      a: "Absolutely. Our catalogue highlights the most requested stock sizes, and many more sizes and gauges are available. Message us on WhatsApp or call +91 94487 09657 / +91 77602 09657 with your exact dimensions and quantity for live availability."
    },
    {
      q: "What are your shop timings and where are you located?",
      a: "We are open Monday to Saturday from 10:30 am to 8:00 pm (closed on Sunday). Visit us at 12, 4th Cross Rd, Kalasipalyam New Extension, Kalasipalya, Bengaluru, Karnataka 560002."
    },
    {
      q: "How do I get a quick quotation for a railing, main gate or bulk material list?",
      a: "You can click any size chip in the searchable catalogue to add it to your Quote List and send the complete list straight to WhatsApp—or select any Premium Design with your preferred PVD/powder coating finish and tap WhatsApp Enquiry. Sharing rough measurements or photos helps us reply faster."
    }
  ]
};
