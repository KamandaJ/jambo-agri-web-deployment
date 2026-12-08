import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHeader from "@/components/sections/PageHeader";
import DataSaverImage from "@/components/ui/DataSaverImage";
import {
  ArrowLeftRight,
  ArrowUpRight,
  Bookmark,
  BookmarkCheck,
  Check,
  Search,
  Sprout,
} from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import PurchaseJourney from "@/components/sections/PurchaseJourney";
import { useSavedCrops } from "@/hooks/use-saved-crops";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// Reuse images
import bananaImg from "@assets/generated_images/optimized/fresh_banana_tree.jpg";
import bananaImg2 from "@assets/generated_images/optimized/banana_seedling.jpg";
import potatoImg from "@assets/generated_images/optimized/healthy_potato_plant_close_up..jpg";
import pineappleImg from "@assets/generated_images/optimized/healthy_pineapple_plant_close_up..jpg";
import cassavaImg from "@assets/generated_images/optimized/cassava_plant.jpg";
import pyrethrumImg from "@assets/generated_images/optimized/healthy_pyrethrum_flowers_close_up..jpg";
import coffeeImg from "@assets/generated_images/optimized/fresh_coffee_plant.jpg";
import roseflowerImg from "@assets/generated_images/optimized/rose_flower.jpg";
import sweetpotatoImg from "@assets/generated_images/optimized/sweet_potato_vines.jpg";

type VarietyProfile = {
  summary: string;
  facts: { label: string; value: string }[];
  sourceLabel: string;
  sourceUrl: string;
};

const missingVarietyProfile =
  "No reliable cited profile or likely spelling match is available for this listed name yet. Confirm the exact cultivar or clone name with the supplier; traits from similarly named varieties should not be assumed.";

const herbsAndSpices = [
  { id: "rosemary", name: "Rosemary" },
  { id: "tarragon", name: "Tarragon" },
  { id: "sage", name: "Sage" },
  { id: "mint", name: "Mint" },
  { id: "oregano", name: "Oregano" },
  { id: "turmeric", name: "Turmeric" },
  { id: "lemongrass", name: "Lemongrass" },
  { id: "stevia", name: "Stevia" },
] as const;

const varietyProfiles: Record<string, VarietyProfile> = {
  "Grand Nain": {
    summary:
      "A dessert banana in the AAA Cavendish subgroup and one of the most important commercial banana cultivars worldwide.",
    facts: [
      { label: "Type", value: "AAA genome; Cavendish subgroup" },
      { label: "Use", value: "Dessert banana" },
    ],
    sourceLabel: "ProMusa cultivar profile",
    sourceUrl: "https://www.promusa.org/Grande+Naine",
  },
  William: {
    summary:
      "A widely grown commercial Cavendish cultivar. Published profiles describe it as medium-to-tall, with a large bunch; its heavy bunch may need support.",
    facts: [
      { label: "Type", value: "AAA genome; Cavendish subgroup" },
      { label: "Harvest timing", value: "About 12 months in the cited profile; conditions affect timing" },
      { label: "Disease note", value: "Susceptible to black leaf streak and Fusarium wilt race 4" },
    ],
    sourceLabel: "ProMusa cultivar profile",
    sourceUrl: "https://www.promusa.org/Williams",
  },
  "FHIA-17": {
    summary:
      "An FHIA-bred, Gros Michel-type dessert hybrid. ProMusa reports resistance to Mycosphaerella fungi and tolerance to Fusarium wilt and banana weevil.",
    facts: [
      { label: "Type", value: "AAAA synthetic hybrid; Gros Michel type" },
      { label: "Fruit", value: "Cream-colored pulp when ripe" },
      { label: "Disease note", value: "Reported resistance is specific to the pests and diseases documented in the source" },
    ],
    sourceLabel: "ProMusa cultivar profile",
    sourceUrl: "https://www.promusa.org/FHIA-17",
  },
  "FHIA-18": {
    summary:
      "An FHIA-bred AAAB dessert hybrid. The cited profile describes its ripe fruit as bittersweet, with an apple-like flavor.",
    facts: [
      { label: "Type", value: "AAAB synthetic hybrid" },
      { label: "Disease note", value: "Reported resistant to Fusarium wilt races 1 and 4 in field trials cited by ProMusa" },
    ],
    sourceLabel: "ProMusa cultivar profile",
    sourceUrl: "https://www.promusa.org/FHIA-18",
  },
  SL28: {
    summary:
      "A Kenyan-selected Arabica variety noted for drought tolerance and exceptional high-altitude cup-quality potential, but susceptible to major coffee diseases.",
    facts: [
      { label: "Yield potential", value: "Low (World Coffee Research rating)" },
      { label: "Quality potential", value: "Exceptional at high altitude" },
      { label: "Disease note", value: "Susceptible to coffee leaf rust and coffee berry disease" },
    ],
    sourceLabel: "World Coffee Research variety catalog",
    sourceUrl: "https://varieties.worldcoffeeresearch.org/varieties/sl28",
  },
  SL34: {
    summary:
      "A tall Kenyan Arabica selection adapted to high-altitude areas with good rainfall. It is valued for cup quality but is susceptible to coffee berry disease.",
    facts: [
      { label: "Yield potential", value: "Medium (World Coffee Research rating)" },
      { label: "Quality potential", value: "Exceptional at high altitude" },
      { label: "Disease note", value: "Susceptible to coffee leaf rust and coffee berry disease" },
    ],
    sourceLabel: "World Coffee Research variety catalog",
    sourceUrl: "https://varieties.worldcoffeeresearch.org/varieties/sl34",
  },
  Batian: {
    summary:
      "A Kenyan-bred Arabica variety that combines high yield potential and good cup quality with resistance to coffee berry disease.",
    facts: [
      { label: "Yield potential", value: "High (World Coffee Research rating)" },
      { label: "Quality potential", value: "Very good at high altitude" },
      { label: "Disease note", value: "Resistant to coffee berry disease; intermediate resistance to coffee leaf rust" },
      { label: "First production", value: "Year 2 in the catalog's agronomic profile" },
    ],
    sourceLabel: "World Coffee Research variety catalog",
    sourceUrl: "https://varieties.worldcoffeeresearch.org/varieties/batian",
  },
  Shangi: {
    summary:
      "A Kenyan potato variety compared with Unica and Dutch Robijn in a published study of tuber traits and nutritional composition.",
    facts: [
      { label: "Skin and flesh", value: "Yellow skin and yellow flesh in the study" },
      { label: "Processing", value: "Tuber length exceeded 50 mm, a cited French-fry processing threshold; eye depth was a limitation" },
    ],
    sourceLabel: "African Journal of Food Science study",
    sourceUrl: "https://academicjournals.org/journal/AJFS/article-abstract/C672AA965794",
  },
  "Dutch Robijn": {
    summary:
      "In a Kenyan comparison of Shangi, Unica, and Dutch Robijn, this variety had the highest measured protein and several other nutrient values.",
    facts: [
      { label: "Protein", value: "1.76% in the study's sample" },
      { label: "Other reported nutrients", value: "The study also found the highest carbohydrate, ash, crude fibre, iron, thiamine, niacin, pyridoxine, and folic acid values among the three varieties" },
    ],
    sourceLabel: "African Journal of Food Science study",
    sourceUrl: "https://academicjournals.org/journal/AJFS/article-abstract/C672AA965794",
  },
  Unica: {
    summary:
      "In a Kenyan comparison with Shangi and Dutch Robijn, Unica had red skin and yellow flesh and led the study for zinc and calcium content.",
    facts: [
      { label: "Skin and flesh", value: "Red skin and yellow flesh in the study" },
      { label: "Nutrients", value: "Highest zinc (0.41 mg/100 g) and calcium (8.51 mg/100 g) among the three varieties in the study" },
      { label: "Processing", value: "Tuber length exceeded 50 mm, a cited French-fry processing threshold; eye depth was a limitation" },
    ],
    sourceLabel: "African Journal of Food Science study",
    sourceUrl: "https://academicjournals.org/journal/AJFS/article-abstract/C672AA965794",
  },
  "Kemb 10": {
    summary:
      "A Kenyan improved sweet potato variety included in farmer-led trials across four agro-ecological zones in southwest Kenya.",
    facts: [
      { label: "Trial finding", value: "Ranked after Namaswakhe for yield across trial locations; farmers also rated it among the preferred varieties for consumption" },
      { label: "Context", value: "Participatory field trials in southwest Kenya; results reflect those locations and seasons" },
    ],
    sourceLabel: "African Journal of Biotechnology study",
    sourceUrl: "https://academicjournals.org/journal/AJB/article-abstract/51D051C17872",
  },
  "SPK 004": {
    summary:
      "A Kenyan improved sweet potato variety evaluated alongside Kemb 10 in farmer-led trials in southwest Kenya.",
    facts: [
      { label: "Trial finding", value: "Included among the varieties farmers evaluated for yield, taste, aroma, ease of cooking, and texture; it appeared among the preferred consumption entries" },
      { label: "Context", value: "Participatory field trials in southwest Kenya; the study does not establish a universal ranking" },
    ],
    sourceLabel: "African Journal of Biotechnology study",
    sourceUrl: "https://academicjournals.org/journal/AJB/article-abstract/51D051C17872",
  },
  "Smooth Cayenne": {
    summary:
      "A long-established, widely grown pineapple cultivar. Published literature describes it as increasingly replaced in commercial production by MD2.",
    facts: [
      { label: "Comparison", value: "The cited review contrasts the established Smooth Cayenne cultivar with the newer MD2 hybrid" },
      { label: "Fruit quality", value: "Taste and acceptability depend on soluble solids and growing conditions" },
    ],
    sourceLabel: "Pineapple composition and nutrition review",
    sourceUrl: "https://doi.org/10.1002/9781118967355.ch12",
  },
  MD2: {
    summary:
      "A commercially successful pineapple hybrid that has increasingly replaced Smooth Cayenne in some markets and is valued for its sweet flavor and juicy pulp.",
    facts: [
      { label: "Type", value: "Hybrid variety" },
      { label: "Fruit quality", value: "Described in the cited review as sweet, flavorful, and juicy; actual quality varies with growing conditions" },
    ],
    sourceLabel: "Pineapple composition and nutrition review",
    sourceUrl: "https://doi.org/10.1002/9781118967355.ch12",
  },
  Tajirika: {
    summary:
      "A commonly grown cassava cultivar in Kenya's coastal region. A coastal survey reported it susceptible to cassava bacterial blight.",
    facts: [
      { label: "Disease note", value: "Reported susceptible to cassava bacterial blight in a survey of coastal Kenya; this is not a nationwide resistance assessment" },
    ],
    sourceLabel: "Prevalence and Distribution of Cassava Bacterial Blight in the Kenyan Coast",
    sourceUrl: "https://doi.org/10.30560/as.v3n1p7",
  },
  Kibandameno: {
    summary:
      "A commonly grown cassava cultivar in Kenya's coastal region. A coastal survey reported it susceptible to cassava bacterial blight.",
    facts: [
      { label: "Disease note", value: "Reported susceptible to cassava bacterial blight in a survey of coastal Kenya; this is not a nationwide resistance assessment" },
    ],
    sourceLabel: "Prevalence and Distribution of Cassava Bacterial Blight in the Kenyan Coast",
    sourceUrl: "https://doi.org/10.30560/as.v3n1p7",
  },
  P4: {
    summary:
      "A commercial Kenyan pyrethrum cultivar evaluated in a recent propagation study against clone K218.",
    facts: [
      { label: "Propagation finding", value: "Showed higher greenhouse survival and lateral bud development than K218 in the study; these are propagation results, not a field-yield comparison" },
    ],
    sourceLabel: "East African Journal of Agriculture and Biotechnology study",
    sourceUrl: "https://doi.org/10.37284/eajab.9.2.5611",
  },
  K218: {
    summary:
      "A commercial Kenyan pyrethrum cultivar evaluated in a propagation study. The tested method was ex-vitro shoot cutting, which does not establish that tissue-culture stock is currently available for sale.",
    facts: [
      {
        label: "Propagation finding",
        value:
          "In the cited study, K218 had lower greenhouse survival and lateral bud development than P4 under the tested conditions; this was not a comparison of field yield or pyrethrin content.",
      },
      {
        label: "Growing context",
        value:
          "The study was conducted in Kenya and does not establish performance in other regions. Confirm local climate suitability, regulations, and planting-material availability before ordering.",
      },
    ],
    sourceLabel: "East African Journal of Agriculture and Biotechnology study",
    sourceUrl: "https://doi.org/10.37284/eajab.9.2.5611",
  },
  Vendela: {
    summary:
      "A florist hybrid tea rose with large, white double blooms. The rose database lists it as suitable for cut flowers and heat tolerant, while noting susceptibility to mildew.",
    facts: [
      { label: "Flower", value: "White or white blend; large, double bloom" },
      { label: "Use", value: "Florist rose; listed as suitable for cut flowers" },
      { label: "Growing note", value: "The source notes heat tolerance and susceptibility to mildew; local production conditions may differ" },
    ],
    sourceLabel: "HelpMeFind rose database",
    sourceUrl: "https://www.helpmefind.com/rose/l.php?l=2.24985.1",
  },
  Akito: {
    summary:
      "A florist hybrid tea rose. The cited profile describes white, medium-to-large double blooms with a high-centered to cupped form.",
    facts: [
      { label: "Flower", value: "White; medium-to-large, double blooms" },
      { label: "Form", value: "High-centered to cupped; blooms are mostly solitary in the cited profile" },
      { label: "Use", value: "Florist rose" },
    ],
    sourceLabel: "HelpMeFind rose database",
    sourceUrl: "https://www.helpmefind.com/rose/l.php?l=2.64254",
  },
  "Red Naomi": {
    summary:
      "A cut-rose cultivar studied for postharvest quality. Research reports treatment-specific vase-life findings, not a guaranteed performance advantage of the cultivar.",
    facts: [
      {
        label: "Postharvest study",
        value:
          "An ISHS study found that GABA treatment improved vase life to some extent and affected several quality indicators; effects were dose-dependent, and the authors recommended further trials.",
      },
    ],
    sourceLabel: "ISHS Acta Horticulturae study",
    sourceUrl: "https://www.actahort.org/books/1131/1131_5.htm",
  },
};

export default function Crops() {
  const crops = [
    {
      id: "bananas-1",
      name: "Tissue Culture Bananas",
      category: "Fruit crops",
      plantingMaterial: "Tissue-culture plantlets",
      intendedUses: ["Fresh fruit", "Dessert market"],
      image: bananaImg,
      description: "Banana plantlets are listed in several cultivars. Ask us to confirm the cultivar, propagation method, hardening stage, batch information, and current availability for your enquiry.",
      benefits: [
        "The listed cultivars offer dessert-banana options with different fruit and plant traits.",
        "Published FHIA-17 and FHIA-18 profiles report resistance or tolerance to specific diseases; these are not guarantees for every location or planting batch."
      ],
      varieties: ["Grand Nain", "William", "FHIA-17", "FHIA-18"],
      planningNotes: [
        "Confirm the cultivar and intended market with the supplier.",
        "Ask whether plantlets are hardened and what handling instructions apply after collection.",
        "Seek local advice on spacing, water, soil fertility, and pest or disease management for the selected cultivar."
      ],
      isDoubleBanana: true
    },
    {
      id: "coffee",
      name: "Tissue Culture Coffee",
      category: "Cash crops",
      plantingMaterial: "Planting plants (method to confirm)",
      intendedUses: ["Coffee production", "Specialty coffee market"],
      image: coffeeImg,
      description: "Coffee varieties are listed in the catalogue. Confirm the variety, propagation method, batch documentation, and current availability before ordering.",
      benefits: [
        "The listed varieties have different published yield ratings, cup-quality potential, and disease-response profiles, giving growers traits to compare against local conditions.",
        "World Coffee Research profiles note Batian's coffee berry disease resistance and high yield rating; SL28 and SL34 have stronger high-altitude cup-quality ratings but important disease susceptibilities."
      ],
      varieties: ["SL28", "SL34", "Batian"],
      planningNotes: [
        "Check whether the variety suits the farm's elevation, rainfall pattern, and intended coffee market.",
        "Ask a local coffee extension officer about shade, spacing, nutrition, and disease management for the site.",
        "Confirm the plant's identity and propagation method with the supplier; yield and cup quality depend on site and management."
      ]
    },
    {
      id: "potatoes",
      name: "Seed Potatoes",
      category: "Roots & tubers",
      plantingMaterial: "Seed tubers",
      intendedUses: ["Food", "Processing"],
      image: potatoImg,
      description: "Seed potato varieties are listed in the catalogue. Ask for the offered lot's seed class, certification or inspection details, source, and current availability.",
      benefits: [
        "A Kenyan study compares tuber characteristics and nutritional composition for the listed varieties, which can help inform food-use and processing discussions.",
        "The study is a sample-based comparison, not a guarantee of field yield, quality, or certification for the seed lot offered."
      ],
      varieties: ["Shangi", "Dutch Robijn", "Unica"],
      planningNotes: [
        "Before purchase, request the current lot label and confirm the seed class and applicable certification or inspection.",
        "Use locally recommended seed rates, planting dates, and disease-management advice for the county and season.",
        "Plan storage and transport to protect seed quality; confirm handling requirements with the supplier."
      ]
    },
    {
      id: "sweetpotatoes",
      name: "Sweet Potato Vines",
      category: "Roots & tubers",
      plantingMaterial: "Vine cuttings",
      intendedUses: ["Food", "Planting material"],
      image: sweetpotatoImg,
      description: "Sweet potato vine varieties are listed in the catalogue. Confirm variety identity, vine condition, source, and availability for the batch offered.",
      benefits: [
        "Kemb 10 and SPK 004 were included in farmer-led trials that assessed yield and eating preferences in southwest Kenya.",
        "Those findings offer a local comparison, not a universal ranking; results depend on location, season, and management."
      ],
      varieties: ["SPK 004", "Kemb 10"],
      planningNotes: [
        "Choose a variety for the intended use and confirm its suitability with local extension advice.",
        "Ask about the vines' source, condition, and any available health or batch documentation.",
        "Check the locally suitable planting window and advice on vine handling, spacing, and weevil or virus management."
      ]
    },
    {
      id: "pineapples",
      name: "Pineapples",
      category: "Fruit crops",
      plantingMaterial: "Planting material (type to confirm)",
      intendedUses: ["Fresh fruit", "Processing"],
      image: pineappleImg,
      description: "Pineapple varieties are listed in the catalogue. Confirm the cultivar, planting-material type, batch details, intended market, and current availability.",
      benefits: [
        "The cited review contrasts the established Smooth Cayenne cultivar with MD2, which it describes as sweet and juicy.",
        "Fruit taste and acceptability depend on growing conditions; confirm market requirements before choosing a cultivar."
      ],
      varieties: ["Smooth Cayenne", "MD2"],
      planningNotes: [
        "Match the cultivar to the target fruit market and confirm the traits with a variety-specific source or supplier specification.",
        "Ask a local horticulture adviser about site preparation, planting density, water, and crop-cycle management.",
        "Confirm how the planting material should be handled and established before collection."
      ]
    },
    {
      id: "cassava",
      name: "Cassava",
      category: "Roots & tubers",
      plantingMaterial: "Planting material (type to confirm)",
      intendedUses: ["Food", "Processing"],
      image: cassavaImg,
      description: "Cassava varieties are listed in the catalogue. Confirm the variety, intended use, source, and current availability before ordering.",
      benefits: [
        "A coastal Kenya survey documents both listed cultivars in local production, offering a regional reference point for grower discussions.",
        "That survey also reported susceptibility to cassava bacterial blight in its study area; consult local extension advice rather than assuming resistance."
      ],
      varieties: ["Tajirika", "Kibandameno"],
      planningNotes: [
        "Check that the variety is suitable for the intended food or processing use and the local growing conditions.",
        "Ask about planting-material identity, source, and any available disease or batch information.",
        "Seek local advice on planting time, spacing, disease management, and harvest timing; these vary by location and variety."
      ]
    },
    {
      id: "pyrethrum",
      name: "Pyrethrum Seedlings",
      category: "Specialty crops",
      plantingMaterial: "Seedlings (method to confirm)",
      intendedUses: ["Pyrethrum flower production"],
      image: pyrethrumImg,
      description: "Pyrethrum clones are listed in the catalogue. Confirm clone identity, propagation stage, batch details, and current availability with the supplier.",
      benefits: [
        "In one greenhouse propagation study, P4 had higher survival and lateral bud development than clone K218.",
        "P4 and K218 are identified as commercial cultivars in the cited Kenyan study. It evaluated ex-vitro shoot cuttings, not tissue-culture stock for sale, field-yield differences, or guaranteed pyrethrin levels."
      ],
      varieties: ["P4", "K218"],
      planningNotes: [
        "Confirm clone identity, propagation method, batch source, and current availability with the supplier; the cited Kenyan study does not establish tissue-culture stock for sale.",
        "For planting outside the study area, check local climate suitability, agronomic guidance, and phytosanitary rules with an extension officer or buyer.",
        "Discuss flower harvesting, drying, grading, and delivery requirements with the intended buyer before planting."
      ]
    },
    {
      id: "roseflowers",
      name: "Tissue Culture Rose Flowers",
      category: "Floriculture",
      plantingMaterial: "Rose plants (stage to confirm)",
      intendedUses: ["Cut flowers", "Ornamental"],
      image: roseflowerImg,
      description: "Rose varieties are listed for floriculture and ornamental use. Confirm the variety, growing system, plant specification, and current availability.",
      benefits: [
        "A cited ISHS study on Red Naomi found that postharvest GABA treatment improved some vase-life and freshness indicators, with dose-dependent effects; this is not a guaranteed cultivar trait.",
        "The listed roses have documented cut-flower traits to compare. Confirm the offered cultivar and growing specifications with the supplier before selecting."
      ],
      varieties: ["Red Naomi", "Vendela", "Akito"],
      planningNotes: [
        "Confirm the cultivar's flower characteristics and target market from a supplier specification before ordering.",
        "Check that the intended production system and local climate suit the cultivar; ask a local floriculture adviser.",
        "Agree on plant health documentation, handling, post-harvest expectations, and order terms with the supplier."
      ]
    },
    ...herbsAndSpices.map(({ id, name }) => ({
      id,
      name,
      category: "Herbs & spices",
      plantingMaterial: "Planting material (type to confirm)",
      intendedUses: ["Culinary use", "Food and beverage use"],
      image: `/images/herbs/${id}.jpg`,
      description: `${name} is listed as a herb or spice crop. Ask our team to confirm the planting-material type, any named varieties, batch details, and current availability.`,
      benefits: [
        "Herbs and spices can offer an additional crop option for culinary and food-related markets. Confirm local demand and buyer requirements before planting.",
      ],
      varieties: [] as string[],
      planningNotes: [
        "Confirm the planting-material type, source, and any named variety or cultivar with the supplier.",
        "Check suitability for your county and growing conditions with a local agricultural extension officer.",
        "Ask about current availability, handling requirements, and buyer specifications before planning an order.",
      ],
    })),
  ];
  const categories = [
    "All crops",
    ...Array.from(new Set(crops.map((crop) => crop.category))),
  ];
  const plantingMaterialTypes = Array.from(
    new Set(crops.map((crop) => crop.plantingMaterial))
  );
  const intendedUses = Array.from(
    new Set(crops.flatMap((crop) => crop.intendedUses))
  ).sort();
  const [selectedCrop, setSelectedCrop] = useState<(typeof crops)[number] | null>(
    null
  );
  const [selectedCategory, setSelectedCategory] = useState("All crops");
  const [selectedMaterialType, setSelectedMaterialType] = useState("All material types");
  const [selectedIntendedUse, setSelectedIntendedUse] = useState("All intended uses");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVarieties, setSelectedVarieties] = useState<string[]>([]);
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [saveError, setSaveError] = useState("");
  const { savedCropIds, toggleSavedCrop } = useSavedCrops();
  const [selectedPanel, setSelectedPanel] = useState<
    "benefits" | "guide" | "varieties"
  >("guide");
  const normalizedSearch = searchQuery.trim().toLowerCase();
  const visibleCrops = crops.filter((crop) => {
    const matchesCategory =
      selectedCategory === "All crops" || crop.category === selectedCategory;
    const matchesMaterial =
      selectedMaterialType === "All material types" ||
      crop.plantingMaterial === selectedMaterialType;
    const matchesUse =
      selectedIntendedUse === "All intended uses" ||
      crop.intendedUses.includes(selectedIntendedUse);
    const matchesSaved = !showSavedOnly || savedCropIds.includes(crop.id);
    const searchableText = [
      crop.name,
      crop.category,
      crop.plantingMaterial,
      ...crop.varieties,
      ...crop.intendedUses,
      crop.description,
    ]
      .join(" ")
      .toLowerCase();

    return (
      matchesCategory &&
      matchesMaterial &&
      matchesUse &&
      matchesSaved &&
      (!normalizedSearch || searchableText.includes(normalizedSearch))
    );
  });
  const hasActiveFilters =
    selectedCategory !== "All crops" ||
    selectedMaterialType !== "All material types" ||
    selectedIntendedUse !== "All intended uses" ||
    searchQuery !== "" ||
    showSavedOnly;

  function clearFilters() {
    setSelectedCategory("All crops");
    setSelectedMaterialType("All material types");
    setSelectedIntendedUse("All intended uses");
    setSearchQuery("");
    setShowSavedOnly(false);
  }

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <Navbar />
      
      <main id="main-content" tabIndex={-1} className="flex-grow outline-none">
        <PageHeader
          eyebrow="Grown with care"
          title="Our Crops"
          description="Browse listed crops and varieties. Availability and farm suitability depend on the specific planting material and local conditions."
        />

        <section className="container mx-auto px-4 py-12 md:px-6 md:py-16">
          <div className="mb-8 max-w-2xl">
            <h2 className="mb-3 font-serif text-3xl font-bold text-primary md:text-4xl">
              Find the right crop for your farm
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Browse varieties and practical planning checks, or filter by
              crop type. Compare varieties within the same crop.
            </p>
          </div>

          <PurchaseJourney activeStep={1} />

          <div
            id="crop-catalogue"
            className="scroll-mt-24 rounded-3xl border border-border/70 bg-card p-5 shadow-sm md:p-7"
          >
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 className="font-serif text-2xl font-bold text-primary">
                  Browse planting materials
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Search crop names and varieties, then narrow by crop group,
                  material type, or intended use.
                </p>
              </div>
              <button
                type="button"
                aria-pressed={showSavedOnly}
                onClick={() => setShowSavedOnly((current) => !current)}
                className={`inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                  showSavedOnly
                    ? "border-primary bg-primary text-white"
                    : "border-primary/30 bg-background text-primary hover:bg-accent"
                }`}
              >
                <BookmarkCheck aria-hidden="true" className="h-4 w-4" />
                Saved crops ({savedCropIds.length})
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              <div className="xl:col-span-3">
                <label
                  htmlFor="crop-search"
                  className="mb-2 block text-sm font-semibold text-primary"
                >
                  Search crops and varieties
                </label>
                <div className="relative">
                  <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
                  />
                  <input
                    id="crop-search"
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Try Grand Nain, coffee, or food"
                    className="min-h-12 w-full rounded-lg border border-input bg-background py-3 pl-10 pr-4 text-base text-foreground"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="crop-material-filter"
                  className="mb-2 block text-sm font-semibold text-primary"
                >
                  Planting-material type
                </label>
                <select
                  id="crop-material-filter"
                  value={selectedMaterialType}
                  onChange={(event) =>
                    setSelectedMaterialType(event.target.value)
                  }
                  className="min-h-12 w-full rounded-lg border border-input bg-background px-3 py-2 text-base text-foreground"
                >
                  <option>All material types</option>
                  {plantingMaterialTypes.map((materialType) => (
                    <option key={materialType}>{materialType}</option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="crop-use-filter"
                  className="mb-2 block text-sm font-semibold text-primary"
                >
                  Intended use
                </label>
                <select
                  id="crop-use-filter"
                  value={selectedIntendedUse}
                  onChange={(event) =>
                    setSelectedIntendedUse(event.target.value)
                  }
                  className="min-h-12 w-full rounded-lg border border-input bg-background px-3 py-2 text-base text-foreground"
                >
                  <option>All intended uses</option>
                  {intendedUses.map((intendedUse) => (
                    <option key={intendedUse}>{intendedUse}</option>
                  ))}
                </select>
              </div>
              <div className="flex items-end">
                <p className="min-h-12 flex items-center text-sm text-muted-foreground">
                  {visibleCrops.length}{" "}
                  {visibleCrops.length === 1 ? "crop" : "crops"} found
                </p>
              </div>
            </div>

            <div
              role="group"
              aria-label="Filter crops by category"
              className="mt-5 flex flex-wrap gap-2 border-t border-border/70 pt-5"
            >
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-10 rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                    selectedCategory === category
                      ? "border-primary bg-primary text-white"
                      : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-primary"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 min-h-10 text-sm font-semibold text-primary underline underline-offset-4 hover:text-secondary"
              >
                Clear all filters
              </button>
            )}
          </div>
          {saveError && (
            <p role="alert" className="mt-4 text-sm font-medium text-destructive">
              {saveError}
            </p>
          )}
          {showSavedOnly && (
            <p className="mt-4 text-sm text-muted-foreground">
              Your saved crops are stored only in this browser, not in an
              account or shared across devices.
            </p>
          )}

          <Dialog
            open={selectedCrop !== null}
            onOpenChange={(open) => {
              if (!open) setSelectedCrop(null);
            }}
          >
            {visibleCrops.length === 0 ? (
              <div className="mt-6 rounded-2xl border border-dashed border-border bg-card px-6 py-12 text-center">
                <Sprout
                  aria-hidden="true"
                  className="mx-auto mb-4 h-10 w-10 text-primary/70"
                />
                <h3 className="font-serif text-xl font-bold text-primary">
                  {showSavedOnly
                    ? "No saved crops yet"
                    : "No crops match those filters"}
                </h3>
                <p className="mx-auto mt-2 max-w-xl leading-relaxed text-muted-foreground">
                  {showSavedOnly
                    ? "Save a crop from its card and it will be here when you return on this browser."
                    : "Try another search or clear some filters to see more planting materials."}
                </p>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-5 py-2 font-semibold text-white hover:bg-primary/90"
                  >
                    Show all crops
                  </button>
                )}
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
              {visibleCrops.map((crop, index) => (
                <article
                  key={crop.id}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                    {crop.isDoubleBanana ? (
                      <div className="grid h-full grid-cols-2 gap-1">
                        <DataSaverImage
                          src={bananaImg2}
                          alt="Tissue culture banana seedlings"
                          loading={index === 0 ? "eager" : "lazy"}
                          fetchPriority={index === 0 ? "high" : "auto"}
                          decoding="async"
                          className="h-full w-full object-cover saturate-[1.05] transition-transform duration-500 group-hover:scale-105"
                        />
                        <DataSaverImage
                          src={crop.image}
                          alt="Banana plants growing in a field"
                          loading={index === 0 ? "eager" : "lazy"}
                          fetchPriority={index === 0 ? "high" : "auto"}
                          decoding="async"
                          className="h-full w-full object-cover saturate-[1.05] transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    ) : (
                      <DataSaverImage
                        src={crop.image}
                        alt={crop.name}
                        loading={index === 0 ? "eager" : "lazy"}
                        fetchPriority={index === 0 ? "high" : "auto"}
                        decoding="async"
                        className="h-full w-full object-cover saturate-[1.05] transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="mb-3 flex items-start justify-between gap-3">
                      <div>
                        <p className="mb-1 text-xs font-bold uppercase tracking-wider text-secondary">
                          {crop.category}
                        </p>
                        <h2 className="font-serif text-xl font-bold leading-snug text-primary sm:text-2xl">
                          {crop.name}
                        </h2>
                      </div>
                      <button
                        type="button"
                        aria-pressed={savedCropIds.includes(crop.id)}
                        aria-label={
                          savedCropIds.includes(crop.id)
                            ? `Remove ${crop.name} from saved crops`
                            : `Save ${crop.name} for later`
                        }
                        onClick={() => {
                          setSaveError("");
                          try {
                            toggleSavedCrop(crop.id);
                          } catch {
                            setSaveError(
                              "This browser could not save your crop. Check your browser storage settings and try again."
                            );
                          }
                        }}
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-background text-primary transition-colors hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      >
                        {savedCropIds.includes(crop.id) ? (
                          <BookmarkCheck
                            aria-hidden="true"
                            className="h-5 w-5"
                          />
                        ) : (
                          <Bookmark aria-hidden="true" className="h-5 w-5" />
                        )}
                      </button>
                    </div>
                    <p className="mb-4 leading-relaxed text-muted-foreground">
                      {crop.description}
                    </p>

                    <div className="mb-4 rounded-xl bg-muted/50 p-3">
                      <p className="text-xs font-bold uppercase tracking-wide text-secondary">
                        Planting material
                      </p>
                      <p className="mt-1 text-sm font-medium leading-relaxed text-foreground">
                        {crop.plantingMaterial}
                      </p>
                      <p className="mt-3 text-xs font-bold uppercase tracking-wide text-secondary">
                        Intended use
                      </p>
                      <div className="mt-1 flex flex-wrap gap-1.5">
                        {crop.intendedUses.map((intendedUse) => (
                          <span
                            key={intendedUse}
                            className="rounded-full border border-border bg-card px-2.5 py-1 text-xs font-medium text-foreground"
                          >
                            {intendedUse}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mb-2">
                      <h3 className="mb-2 text-sm font-semibold text-foreground">
                        Listed varieties
                      </h3>
                      {crop.varieties.length > 0 ? (
                        <div className="flex flex-wrap gap-1.5">
                          {crop.varieties.map((variety) => (
                            <span
                              key={variety}
                              className="rounded-full border border-primary/10 bg-accent px-2.5 py-1 text-xs font-semibold text-accent-foreground sm:text-sm"
                            >
                              {variety}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-muted-foreground">
                          Variety details to be confirmed.
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      aria-haspopup="dialog"
                      aria-label={`View benefits for ${crop.name}`}
                      onClick={() => {
                        setSelectedCrop(crop);
                        setSelectedPanel("benefits");
                      }}
                      className="mt-5 flex w-full items-center gap-2 border-t border-border py-4 text-left text-sm font-semibold text-primary transition-colors hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      <Check className="h-4 w-4 shrink-0" />
                      View benefits
                    </button>
                    <button
                      type="button"
                      aria-haspopup="dialog"
                      aria-label={`View growing guide for ${crop.name}`}
                      onClick={() => {
                        setSelectedCrop(crop);
                        setSelectedPanel("guide");
                      }}
                      className="flex w-full items-center gap-2 pb-2 text-left text-sm font-semibold text-primary transition-colors hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      <Sprout className="h-4 w-4 shrink-0" />
                      Growing guide
                    </button>
                    {crop.varieties.length > 0 && (
                      <button
                        type="button"
                        aria-haspopup="dialog"
                        aria-label={`Compare varieties for ${crop.name}`}
                        onClick={() => {
                          setSelectedCrop(crop);
                          setSelectedVarieties([]);
                          setSelectedPanel("varieties");
                        }}
                        className="flex min-h-11 w-full items-center gap-2 pb-2 text-left text-sm font-semibold text-primary transition-colors hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      >
                        <ArrowLeftRight className="h-4 w-4 shrink-0" />
                        Compare varieties
                      </button>
                    )}

                    <div className="mt-auto pt-6">
                      <Link
                        href={`/contact?crop=${encodeURIComponent(crop.name)}`}
                        className="inline-flex min-h-10 w-full items-center justify-center rounded-full bg-primary px-8 py-2 text-sm font-medium text-white transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      >
                        Ask about {crop.name}
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
              </div>
            )}

            <p className="mt-5 text-right text-xs text-muted-foreground">
              <a
                href="/images/herbs/ATTRIBUTIONS.txt"
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-2 hover:text-primary"
              >
                Herb and spice photo credits
              </a>
            </p>

            <DialogContent className="max-h-[85dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-2xl border-border bg-card p-6 sm:p-8">
              {selectedCrop && (
                <>
                  <DialogHeader className="pr-8">
                    <DialogTitle className="font-serif text-2xl font-bold text-primary">
                      {selectedPanel === "benefits"
                        ? `${selectedCrop.name} benefits`
                        : selectedPanel === "guide"
                          ? `${selectedCrop.name} growing guide`
                          : `Compare ${selectedCrop.name} varieties`}
                    </DialogTitle>
                    <DialogDescription>
                      {selectedPanel === "benefits"
                        ? selectedCrop.varieties.length > 0
                          ? "Crop-level benefits and cited traits for each listed variety. Study findings are specific to their source and growing conditions."
                          : "General planning considerations for this crop; variety-specific traits are not listed yet."
                        : selectedPanel === "guide"
                          ? "A practical checklist to help you plan for this crop."
                          : "Select two or three varieties of this crop to compare published traits and trial findings. Results depend on location and growing conditions."}
                    </DialogDescription>
                  </DialogHeader>
                  {selectedPanel === "benefits" ? (
                    <div className="space-y-6">
                      <section aria-labelledby="crop-benefits-heading">
                        <h3
                          id="crop-benefits-heading"
                          className="mb-3 font-serif text-xl font-bold text-primary"
                        >
                          Crop benefits and considerations
                        </h3>
                        <ul className="space-y-3">
                          {selectedCrop.benefits.map((benefit) => (
                            <li
                              key={benefit}
                              className="flex items-start gap-3 rounded-xl bg-accent/50 p-3 text-sm leading-relaxed text-foreground sm:text-base"
                            >
                              <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </section>

                      {selectedCrop.varieties.length > 0 && (
                        <section aria-labelledby="variety-benefits-heading">
                          <h3
                            id="variety-benefits-heading"
                            className="mb-3 font-serif text-xl font-bold text-primary"
                          >
                            Benefits and traits by variety
                          </h3>
                          <div className="grid gap-3 sm:grid-cols-2">
                            {selectedCrop.varieties.map((variety) => {
                              const profile = varietyProfiles[variety];

                              return (
                                <article
                                  key={variety}
                                  className="rounded-xl border border-border bg-background p-4"
                                >
                                  <h4 className="font-serif text-lg font-bold text-primary">
                                    {variety}
                                  </h4>
                                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                    {profile?.summary ??
                                      missingVarietyProfile}
                                  </p>
                                  {profile && (
                                    <>
                                      <dl className="mt-4 space-y-3">
                                        {profile.facts.map((fact) => (
                                          <div
                                            key={fact.label}
                                            className="border-t border-border pt-3"
                                          >
                                            <dt className="text-xs font-bold uppercase tracking-wide text-secondary">
                                              {fact.label}
                                            </dt>
                                            <dd className="mt-1 text-sm leading-relaxed text-foreground">
                                              {fact.value}
                                            </dd>
                                          </div>
                                        ))}
                                      </dl>
                                      <a
                                        href={profile.sourceUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="mt-4 inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                                      >
                                        Source: {profile.sourceLabel}
                                        <ArrowUpRight className="h-4 w-4" />
                                      </a>
                                    </>
                                  )}
                                </article>
                              );
                            })}
                          </div>
                          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                            Linked traits come from published references, not
                            Jambo Agri on-farm trials. Results may vary by
                            location, season, management, and planting-stock
                            identity.
                          </p>
                        </section>
                      )}
                    </div>
                  ) : selectedPanel === "guide" ? (
                    <div className="space-y-5">
                      <div className="rounded-xl border border-border bg-muted/40 p-4">
                        <p className="mb-3 font-semibold text-primary">
                          Crop-specific planning checks
                        </p>
                        <ul className="space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                          {selectedCrop.planningNotes.map((note) => (
                            <li key={note} className="flex gap-3">
                              <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                              {note}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-xl border border-border bg-muted/40 p-4">
                        <p className="mb-3 font-semibold text-primary">
                          Before planting
                        </p>
                        <ul className="space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                          <li className="flex gap-3">
                            <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                            Confirm this crop and variety are suitable for your
                            county, elevation, soil, and water access.
                          </li>
                          <li className="flex gap-3">
                            <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                            Check the latest county forecast and agricultural
                            advisories before planning field work.
                          </li>
                          <li className="flex gap-3">
                            <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                            Ask a local agricultural extension officer for
                            variety-specific spacing, care, and maturity guidance.
                          </li>
                        </ul>
                      </div>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        Planting dates and crop requirements vary with location,
                        variety, and seasonal conditions. Use local, current
                        advice rather than a fixed national calendar.
                      </p>
                      <div className="flex flex-col gap-3 sm:flex-row">
                        <a
                          href="https://kalroerepository.kalro.org/communities/17bea01f-72da-4160-a98a-a57196e515f3"
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-primary px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                        >
                          Browse KALRO crop publications
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                        <Link
                          href={`/contact?crop=${encodeURIComponent(selectedCrop.name)}`}
                          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                        >
                          Ask us about this crop
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      <div
                        role="group"
                        aria-label={`Select varieties of ${selectedCrop.name}`}
                        className="flex flex-wrap gap-2"
                      >
                        {selectedCrop.varieties.map((variety) => {
                          const isSelected = selectedVarieties.includes(variety);
                          const isAtLimit =
                            selectedVarieties.length === 3 && !isSelected;

                          return (
                            <button
                              key={variety}
                              type="button"
                              aria-pressed={isSelected}
                              disabled={isAtLimit}
                              onClick={() =>
                                setSelectedVarieties((current) =>
                                  current.includes(variety)
                                    ? current.filter((item) => item !== variety)
                                    : current.length < 3
                                      ? [...current, variety]
                                      : current
                                )
                              }
                              className={`min-h-11 rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 ${
                                isSelected
                                  ? "border-primary bg-primary text-white"
                                  : "border-border bg-background text-foreground hover:border-primary/50"
                              }`}
                            >
                              {variety}
                            </button>
                          );
                        })}
                      </div>
                      <p aria-live="polite" className="text-sm text-muted-foreground">
                        {selectedVarieties.length} selected. Choose two or three
                        to compare.
                      </p>

                      {selectedVarieties.length >= 2 && (
                        <div className="space-y-5 border-t border-border pt-5">
                          <div>
                            <h3 className="mb-3 font-serif text-xl font-bold text-primary">
                              Selected varieties
                            </h3>
                            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                              {selectedVarieties.map((variety) => {
                                const profile = varietyProfiles[variety];

                                return (
                                  <article
                                    key={variety}
                                    className="rounded-xl border border-border bg-background p-4"
                                  >
                                    <h4 className="font-serif text-lg font-bold text-primary">
                                      {variety}
                                    </h4>
                                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                      {profile?.summary ??
                                        missingVarietyProfile}
                                    </p>
                                    {profile && (
                                      <dl className="mt-4 space-y-3">
                                        {profile.facts.map((fact) => (
                                          <div
                                            key={fact.label}
                                            className="border-t border-border pt-3"
                                          >
                                            <dt className="text-xs font-bold uppercase tracking-wide text-secondary">
                                              {fact.label}
                                            </dt>
                                            <dd className="mt-1 text-sm leading-relaxed text-foreground">
                                              {fact.value}
                                            </dd>
                                          </div>
                                        ))}
                                      </dl>
                                    )}
                                    {profile ? (
                                      <a
                                        href={profile.sourceUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="mt-4 inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                                      >
                                        Source: {profile.sourceLabel}
                                        <ArrowUpRight className="h-4 w-4" />
                                      </a>
                                    ) : (
                                      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                                        Ask the supplier to confirm the exact
                                        variety name and provide its written
                                        specification before selecting.
                                      </p>
                                    )}
                                    <Link
                                      href={`/contact?crop=${encodeURIComponent(selectedCrop.name)}&variety=${encodeURIComponent(variety)}`}
                                      className="mt-2 flex min-h-10 items-center text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                                    >
                                      Check availability for {variety}
                                    </Link>
                                  </article>
                                );
                              })}
                            </div>
                          </div>
                          <p className="text-xs leading-relaxed text-muted-foreground">
                            These are findings from the linked public sources,
                            not Jambo Agri on-farm trial results. Performance
                            can vary with location, season, management, and
                            planting-stock identity.
                          </p>
                          <div className="rounded-xl bg-accent/50 p-4">
                            <h3 className="font-semibold text-primary">
                              Shared {selectedCrop.name} information
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                              {selectedCrop.description}
                            </p>
                            <p className="mt-3 text-sm font-semibold text-foreground">
                              Practical planning checks
                            </p>
                            <ul className="mt-2 space-y-2 text-sm text-muted-foreground">
                              {selectedCrop.planningNotes.map((note) => (
                                <li key={note} className="flex gap-2">
                                  <Check
                                    aria-hidden="true"
                                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                                  />
                                  <span>{note}</span>
                                </li>
                              ))}
                            </ul>
                            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                              These are planning questions, not crop-specific
                              prescriptions or promises of performance. Confirm
                              details for the variety and batch you are
                              considering, and seek local extension advice.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}
            </DialogContent>
          </Dialog>

        </section>
        {/* Catalog CTA */}
        <div className="bg-muted/30 py-20 mt-12">
          <div className="container mx-auto px-4 text-center max-w-2xl">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-4">Don't see what you're looking for?</h2>
            <p className="text-muted-foreground mb-8">
              Looking for a crop or variety not shown? Send an enquiry with
              your county and intended use. Our team can confirm whether it is
              available and share the current options.
            </p>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center rounded-full border border-primary px-8 font-medium text-primary transition-colors hover:bg-primary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Enquire About Another Crop
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
