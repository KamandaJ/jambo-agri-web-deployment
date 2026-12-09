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
import headerImage from "@assets/generated_images/optimized/tissue_culture_header.jpg";

type VarietyProfile = {
  summary: string;
  facts: { label: string; value: string }[];
  sourceLabel?: string;
  sourceUrl?: string;
};

const missingVarietyProfile =
  "No reliable cited profile or likely spelling match is available for this listed name yet. Confirm the exact cultivar or clone name with the supplier; traits from similarly named varieties should not be assumed.";

const herbsAndSpices = [
  {
    id: "rosemary",
    name: "Rosemary",
    description: "A fragrant evergreen herb used to season meats, breads, soups, and oils.",
    varieties: ["Arp", "Tuscan Blue", "Barbecue"],
    plantingMaterial: "Herb seedlings or rooted cuttings",
    benefits: [
      "Rosemary contains antioxidant plant compounds, including rosmarinic acid. Laboratory activity does not establish a medical benefit from ordinary culinary portions.",
      "Its strong aroma adds flavor to meals; traditional digestive uses are not a substitute for clinical evidence or medical care.",
    ],
  },
  {
    id: "tarragon",
    name: "Tarragon",
    description: "A delicate, anise-flavored herb commonly used in sauces, dressings, eggs, and fish.",
    varieties: ["French Tarragon", "Russian Tarragon"],
    plantingMaterial: "Herb plants or cuttings",
    benefits: [
      "Tarragon contains aromatic plant compounds; there is limited clinical evidence for specific health effects from culinary amounts.",
      "Its anise-like flavor can season food, helping add taste without relying only on salt or rich sauces.",
    ],
  },
  {
    id: "sage",
    name: "Sage",
    description: "An earthy, aromatic herb used in teas and in seasoning poultry, vegetables, and soups.",
    varieties: ["Common Garden Sage", "Berggarten", "Purple Sage"],
    plantingMaterial: "Herb seedlings or cuttings",
    benefits: [
      "Sage contains rosmarinic acid and other plant compounds with antioxidant activity; this does not prove a health treatment effect from food use.",
      "Research into sage and cognition or mouth health is preliminary and does not establish benefits from ordinary servings.",
    ],
  },
  {
    id: "mint",
    name: "Mint",
    description: "A cooling aromatic herb used in tea, drinks, sauces, desserts, and savory dishes.",
    varieties: ["Spearmint", "Peppermint", "Chocolate Mint"],
    plantingMaterial: "Mint runners or rooted cuttings",
    benefits: [
      "Mint leaves add aroma and flavor with little energy. Evidence about concentrated peppermint oil should not be assumed to apply to mint eaten in food.",
      "Mint can freshen the taste of drinks and meals; it is not a proven treatment for digestive conditions.",
    ],
  },
  {
    id: "oregano",
    name: "Oregano",
    description: "A pungent Mediterranean herb used in tomato dishes, marinades, breads, and spice blends.",
    varieties: ["Greek Oregano", "Italian Oregano", "Hot & Spicy Oregano"],
    plantingMaterial: "Herb seedlings or rooted cuttings",
    benefits: [
      "Oregano contains aromatic compounds with antioxidant activity in laboratory studies; the effects of normal food portions are not established as medical treatment.",
      "Its robust flavor can season foods, and laboratory antimicrobial findings do not mean culinary oregano treats infections.",
    ],
  },
  {
    id: "turmeric",
    name: "Turmeric",
    description: "A golden rhizome used in curries, rice, drinks, and spice blends.",
    varieties: ["Alleppey", "Lakadong", "Madras"],
    plantingMaterial: "Disease-free turmeric rhizomes",
    benefits: [
      "Turmeric contains curcumin, which is being studied for antioxidant and inflammatory pathways; culinary use has not been shown to treat disease.",
      "It adds color and flavor to meals. Curcumin is not readily absorbed, and supplement-level effects should not be inferred from food portions.",
    ],
  },
  {
    id: "lemongrass",
    name: "Lemongrass",
    description: "A citrus-scented grass used in soups, teas, curries, marinades, and herbal infusions.",
    varieties: ["East Indian Lemongrass", "West Indian Lemongrass"],
    plantingMaterial: "Healthy slips or established clumps",
    benefits: [
      "Lemongrass provides aromatic plant compounds, but specific clinical health effects from ordinary food or tea portions are not established.",
      "Its citrus flavor can be used in drinks and meals; concentrated extracts or essential oils are different from culinary use.",
    ],
  },
  {
    id: "stevia",
    name: "Stevia",
    description: "A naturally sweet leaf used as a food sweetener and in herbal drinks.",
    varieties: ["Morita II", "Morita III", "Eirete"],
    plantingMaterial: "Stevia seedlings or rooted cuttings",
    benefits: [
      "Purified steviol glycosides provide sweetness with little or no energy and can replace added sugar; the effect depends on what they replace.",
      "Reducing added sugar can support dietary goals, but stevia leaf, extracts, and approved sweetener products are not interchangeable.",
    ],
  },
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
      "A Kenyan-selected Arabica variety noted for drought tolerance and exceptional high-altitude cup-quality potential.",
    facts: [
      { label: "Quality potential", value: "Exceptional at high altitude" },
      { label: "Disease note", value: "Susceptible to coffee leaf rust and coffee berry disease" },
    ],
    sourceLabel: "World Coffee Research variety catalog",
    sourceUrl: "https://varieties.worldcoffeeresearch.org/varieties/sl28",
  },
  SL34: {
    summary:
      "A tall Kenyan Arabica selection adapted to high-altitude areas with good rainfall and valued for cup quality.",
    facts: [
      { label: "Quality potential", value: "Exceptional at high altitude" },
      { label: "Disease note", value: "Susceptible to coffee leaf rust and coffee berry disease" },
    ],
    sourceLabel: "World Coffee Research variety catalog",
    sourceUrl: "https://varieties.worldcoffeeresearch.org/varieties/sl34",
  },
  Batian: {
    summary:
      "A Kenyan-bred Arabica variety that combines good cup quality with resistance to coffee berry disease.",
    facts: [
      { label: "Quality potential", value: "Very good at high altitude" },
      { label: "Disease note", value: "Resistant to coffee berry disease; intermediate resistance to coffee leaf rust" },
      { label: "First production", value: "Year 2 in the catalog's agronomic profile" },
    ],
    sourceLabel: "World Coffee Research variety catalog",
    sourceUrl: "https://varieties.worldcoffeeresearch.org/varieties/batian",
  },
  Shangi: {
    summary:
      "A Kenyan potato cultivar with yellow skin and yellow flesh, grown for table use and processing.",
    facts: [
      { label: "Skin and flesh", value: "Yellow skin and yellow flesh in the study" },
      { label: "Processing", value: "Tuber length exceeded 50 mm, a cited French-fry processing threshold; eye depth was a limitation" },
    ],
    sourceLabel: "African Journal of Food Science study",
    sourceUrl: "https://academicjournals.org/journal/AJFS/article-abstract/C672AA965794",
  },
  "Dutch Robijn": {
    summary:
      "A potato cultivar with a documented nutritional profile and use as a food crop.",
    facts: [
      { label: "Protein", value: "1.76% in the study's sample" },
      { label: "Other reported nutrients", value: "The study measured carbohydrate, ash, crude fibre, iron, thiamine, niacin, pyridoxine, and folic acid in its sample" },
    ],
    sourceLabel: "African Journal of Food Science study",
    sourceUrl: "https://academicjournals.org/journal/AJFS/article-abstract/C672AA965794",
  },
  Unica: {
    summary:
      "A Kenyan potato cultivar with red skin and yellow flesh, suitable for table use and processing.",
    facts: [
      { label: "Skin and flesh", value: "Red skin and yellow flesh in the study" },
      { label: "Nutrients", value: "The study sample contained 0.41 mg/100 g zinc and 8.51 mg/100 g calcium" },
      { label: "Processing", value: "Tuber length exceeded 50 mm, a cited French-fry processing threshold; eye depth was a limitation" },
    ],
    sourceLabel: "African Journal of Food Science study",
    sourceUrl: "https://academicjournals.org/journal/AJFS/article-abstract/C672AA965794",
  },
  "Kemb 10": {
    summary:
      "A Kenyan improved sweet potato cultivar grown for its edible storage roots and propagated from vine cuttings.",
    facts: [
      { label: "Planting material", value: "Establish with healthy vine cuttings; confirm root characteristics and maturity for the supplied plant material." },
    ],
    sourceLabel: "African Journal of Biotechnology study",
    sourceUrl: "https://academicjournals.org/journal/AJB/article-abstract/51D051C17872",
  },
  "SPK 004": {
    summary:
      "An improved sweet potato cultivar grown for edible roots and established from vine cuttings.",
    facts: [
      { label: "Planting material", value: "Use healthy vine cuttings and follow local guidance for planting time, spacing, and harvest." },
    ],
    sourceLabel: "African Journal of Biotechnology study",
    sourceUrl: "https://academicjournals.org/journal/AJB/article-abstract/51D051C17872",
  },
  "Smooth Cayenne": {
    summary:
      "A long-established pineapple cultivar producing fruit for fresh eating and processing.",
    facts: [
      { label: "Fruit quality", value: "Flavor and sweetness depend on fruit maturity and growing conditions" },
    ],
    sourceLabel: "Pineapple composition and nutrition review",
    sourceUrl: "https://doi.org/10.1002/9781118967355.ch12",
  },
  MD2: {
    summary:
      "A commercial pineapple hybrid known for sweet flavor and juicy pulp.",
    facts: [
      { label: "Type", value: "Hybrid variety" },
      { label: "Fruit quality", value: "Described in the cited review as sweet, flavorful, and juicy; actual quality varies with growing conditions" },
    ],
    sourceLabel: "Pineapple composition and nutrition review",
    sourceUrl: "https://doi.org/10.1002/9781118967355.ch12",
  },
  Tajirika: {
    summary:
      "A cassava cultivar grown in Kenya's coastal region for household food and processing.",
    facts: [
      { label: "Planting material", value: "Cassava is established from stem cuttings; roots must be properly processed before eating." },
    ],
    sourceLabel: "Prevalence and Distribution of Cassava Bacterial Blight in the Kenyan Coast",
    sourceUrl: "https://doi.org/10.30560/as.v3n1p7",
  },
  Kibandameno: {
    summary:
      "A coastal Kenyan cassava cultivar used for food and processed products.",
    facts: [
      { label: "Planting material", value: "Grown from stem cuttings; prepare roots thoroughly before using them as food." },
    ],
    sourceLabel: "Prevalence and Distribution of Cassava Bacterial Blight in the Kenyan Coast",
    sourceUrl: "https://doi.org/10.30560/as.v3n1p7",
  },
  P4: {
    summary:
      "A commercial pyrethrum cultivar grown for flower heads used in pyrethrin production.",
    facts: [
      { label: "Crop use", value: "Harvested flower heads are dried and used as a source of natural pyrethrins; the plant is not edible." },
    ],
    sourceLabel: "East African Journal of Agriculture and Biotechnology study",
    sourceUrl: "https://doi.org/10.37284/eajab.9.2.5611",
  },
  K218: {
    summary:
      "A commercial Kenyan pyrethrum cultivar grown for its insecticidal flower compounds.",
    facts: [
      {
        label: "Crop use",
        value:
          "Dried flower heads are processed for pyrethrins; pyrethrum is not a food crop.",
      },
    ],
    sourceLabel: "East African Journal of Agriculture and Biotechnology study",
    sourceUrl: "https://doi.org/10.37284/eajab.9.2.5611",
  },
  Vendela: {
    summary:
      "A florist hybrid tea rose with large, white double blooms, valued for cut-flower use and heat tolerance.",
    facts: [
      { label: "Flower", value: "White or white blend; large, double bloom" },
      { label: "Use", value: "Florist rose; listed as suitable for cut flowers" },
      { label: "Growing note", value: "Its heat-tolerant profile makes it suitable for warm production environments; good airflow and regular crop care support healthy growth." },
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
      "A premium cut-rose cultivar with attractive blooms and promising post-harvest quality.",
    facts: [
      {
        label: "Postharvest study",
        value:
          "GABA treatment studies reported improved freshness and vase life indicators for Red Naomi, supporting its value in cut-flower handling.",
      },
    ],
    sourceLabel: "ISHS Acta Horticulturae study",
    sourceUrl: "https://www.actahort.org/books/1131/1131_5.htm",
  },
};

const herbClimateProfiles: Record<string, string> = {
  rosemary:
    "Needs full sun and very free-draining soil; established plants tolerate dry spells. Warm, drier Kenyan highland and mid-altitude sites are better candidates than humid, waterlogged plots.",
  tarragon:
    "Prefers moderate temperatures and good drainage. Cooler Kenyan highland sites are generally more suitable; hot lowlands can challenge growth and leaf quality.",
  sage:
    "Prefers sun and well-drained soil and dislikes prolonged wet roots. Drier Kenyan highland and mid-altitude sites are promising; provide airflow in humid areas.",
  mint:
    "Prefers moisture and partial shade. It can grow in many Kenyan zones with reliable water; hot, dry sites need shade and irrigation. Contain runners to prevent spreading.",
  oregano:
    "Prefers full sun and free-draining soil and tolerates dry spells once established. Warm, drier Kenyan sites are promising; avoid waterlogging.",
  turmeric:
    "Needs warm, frost-free conditions, moisture during growth, and loose, well-drained soil. Warmer, wetter Kenyan lowland and mid-altitude areas are better candidates; irrigate if rainfall is unreliable.",
  lemongrass:
    "A warm-climate grass needing water while establishing, then tolerating some seasonal dryness. Sunny warm Kenyan lowland and mid-altitude sites are candidates.",
  stevia:
    "Prefers mild-to-warm temperatures, steady moisture, and good drainage. Trial in moderate Kenyan highland or mid-altitude sites; heat and drought can reduce growth.",
};

const cropClimateProfiles: Record<string, string> = {
  "bananas-1":
    "Best in warm, frost-free areas with reliable moisture and fertile, well-drained soil. Kenya's warm lowlands and mid-altitudes can suit bananas; dry areas need irrigation and wind protection.",
  coffee:
    "Generally suited to Kenya's cool tropical highlands, with rainfall, elevation, and disease pressure varying by site and cultivar. Avoid frost-prone locations and use local coffee-extension advice.",
  potatoes:
    "Prefer cool highland conditions, adequate moisture, and well-drained soil. Hotter lowlands are generally less suitable; planting season and disease pressure vary by county.",
  sweetpotatoes:
    "Adaptable to many warm, frost-free Kenyan zones and can tolerate some dry periods once established. Best performance still needs suitable soil, moisture during establishment, and locally adapted planting material.",
  pineapples:
    "Prefer warm, frost-free conditions, sunshine, and well-drained soil. Kenya's warmer lowlands and coastal areas are candidates; irrigation can help during dry spells.",
  cassava:
    "A warm-climate crop suited to frost-free areas and able to tolerate seasonal dryness once established. Avoid waterlogged soils and choose varieties recommended for local disease pressure.",
  pyrethrum:
    "Best suited to cool, higher-elevation Kenyan growing areas with well-drained soil. Warm lowlands are generally less suitable; confirm local altitude and rainfall guidance before planting.",
  roseflowers:
    "Roses perform best in mild conditions with good light, drainage, and airflow. Kenya's cooler highlands are common production areas; warmer sites may need protected cultivation and heat management.",
};

const herbVarietyNotes: Record<string, string> = {
  Arp: "An upright rosemary selection with aromatic leaves and a spreading woody growth habit.",
  "Tuscan Blue": "Vigorous, upright rosemary selection with narrow aromatic leaves; useful as a culinary shrub or hedge.",
  Barbecue: "An upright rosemary selection with sturdy, woody stems and aromatic foliage.",
  "French Tarragon": "Fine-leaved tarragon prized for a sweet anise flavor. It is normally propagated by division or cuttings, not reliable seed.",
  "Russian Tarragon": "A robust, seed-grown tarragon type with anise-scented leaves.",
  "Common Garden Sage": "Standard culinary sage type with grey-green leaves and savory, earthy aroma.",
  Berggarten: "Compact culinary sage selection with broad, rounded grey-green leaves.",
  "Purple Sage": "Purple-leaved culinary sage selection with aromatic foliage for cooking.",
  Spearmint: "Mild, sweet mint commonly used in tea, sauces, and drinks.",
  Peppermint: "A mint type with a strong menthol aroma, commonly grown for teas and flavoring.",
  "Chocolate Mint": "Peppermint selection with a chocolate-like aroma, used in drinks and desserts.",
  "Greek Oregano": "Robust, strongly flavored oregano type commonly used dried in Mediterranean-style cooking.",
  "Italian Oregano": "A culinary oregano type used in sauces, vegetables, and seasoning blends.",
  "Hot & Spicy Oregano": "A pungent oregano selection with a peppery flavor for seasoning.",
  Alleppey: "Turmeric type associated with the Alleppey trade and valued for color and curcumin quality; those traits depend on the actual stock.",
  Lakadong: "Turmeric landrace from Meghalaya, India, noted for high curcumin content; origin traits should not be assumed for other stock.",
  Madras: "Commercial turmeric type associated with the Madras trade, often selected for bright color and culinary use.",
  "East Indian Lemongrass": "Usually Cymbopogon flexuosus, grown for citral-rich aromatic oil and also used in food; confirm the botanical name.",
  "West Indian Lemongrass": "Usually Cymbopogon citratus, a clump-forming culinary type used fresh in soups, teas, and curries.",
  "Morita II": "Named stevia selection used in commercial cultivation; sweetness and leaf quality depend on the planting stock and conditions.",
  "Morita III": "Named stevia selection grown for sweet-tasting leaves; leaf yield and sweetness vary with growing conditions.",
  Eirete: "Named stevia selection; performance and sweet-compound levels need confirmation from the specific supplier.",
};

const herbVarietyUses: Record<string, string> = {
  Arp: "Use the leaves to season roasted vegetables, meats, breads, and infused oils.",
  "Tuscan Blue": "Harvest the leaves as a savory seasoning for soups, sauces, and grilled foods.",
  Barbecue: "Use the leaves with grilled foods; mature stems can also serve as aromatic skewers.",
  "French Tarragon": "A classic culinary herb for egg dishes, poultry, fish, and delicate sauces.",
  "Russian Tarragon": "Use young leaves in salads, soups, or sauces when a milder anise note is suitable.",
  "Common Garden Sage": "Use fresh or dried leaves to season beans, poultry, sausages, and stuffing.",
  Berggarten: "Broad leaves are convenient for cooking; use fresh or dried in savory dishes.",
  "Purple Sage": "Use leaves in the same way as common sage, including teas and savory dishes.",
  Spearmint: "Use fresh leaves in tea, salads, chutneys, sauces, and cool drinks.",
  Peppermint: "Use the strong menthol flavor in teas, sweets, and desserts.",
  "Chocolate Mint": "Use fresh leaves as a garnish or flavoring for fruit, cocoa, and desserts.",
  "Greek Oregano": "Use dried leaves in tomato sauces, pizza, marinades, and roasted vegetables.",
  "Italian Oregano": "Use the leaves in pasta sauces, bean dishes, and herb blends.",
  "Hot & Spicy Oregano": "Use sparingly in spicy sauces, marinades, and grilled dishes.",
  Alleppey: "Use the rhizome fresh or dried and ground to flavor curries, rice, and spice blends.",
  Lakadong: "Use fresh or dried rhizome in curries and drinks; its earthy flavor suits savory dishes.",
  Madras: "Use fresh rhizome or dried powder in curries, pickles, and seasoning mixes.",
  "East Indian Lemongrass": "Often grown for aromatic oil; the leaves can also flavor teas and cooked dishes.",
  "West Indian Lemongrass": "Use the lower stalk in soups, curries, marinades, and herbal infusions.",
  "Morita II": "Harvest leaves for a naturally sweet taste in drinks and food; sweetness varies with growing conditions.",
  "Morita III": "Use leaves as a sweetener in drinks or recipes, adjusting amount to taste.",
  Eirete: "Use the leaves to sweeten beverages and selected recipes; confirm the intended food-use form.",
};

const herbVarietyProfiles: Record<string, VarietyProfile> = Object.fromEntries(
  herbsAndSpices.flatMap(({ varieties }) =>
    varieties.map((variety) => [
      variety,
      {
        summary: herbVarietyNotes[variety],
        facts: [
          { label: "Type and use", value: herbVarietyUses[variety] },
        ],
      },
    ])
  )
);

function getVarietyProfileFacts(profile: VarietyProfile, cropId: string) {
  const facts = profile.facts.filter(
    (fact) => fact.label !== "Kenyan sourcing" && fact.label !== "Kenyan climate fit"
  );
  const climateFit =
    herbClimateProfiles[cropId] ?? cropClimateProfiles[cropId];

  if (climateFit) {
    facts.push({ label: "General climate fit in Kenya", value: climateFit });
  }

  return facts;
}

const crops = [
    {
      id: "bananas-1",
      name: "Tissue Culture Bananas",
      category: "Fruit crops",
      plantingMaterial: "Tissue-culture plantlets",
      intendedUses: ["Fresh fruit", "Dessert market"],
      image: bananaImg,
      description: "Banana is a tropical perennial that produces clusters of sweet fruit. Tissue-culture plantlets provide uniform planting material for home gardens and commercial farms.",
      benefits: [
        "Dessert bananas provide a familiar fresh-fruit crop, with plant and fruit characteristics determined by the selected cultivar.",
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
      description: "Arabica coffee is a perennial shrub grown for its cherries, which are processed for green coffee beans. Varieties differ in cup quality, yield potential, and disease response.",
      benefits: [
        "Arabica coffee provides cherries for green-bean production; cup quality and yield depend on cultivar, elevation, weather, and farm management.",
        "Published cultivar information describes distinct yield potential, cup quality, and disease responses for SL28, SL34, and Batian."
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
      description: "Potatoes are cool-season tubers eaten fresh or used for processing. Skin and flesh color, texture, cooking quality, and storage traits vary by variety.",
      benefits: [
        "Potato tubers are used for meals and processing, with cooking and storage characteristics depending on cultivar and harvest conditions.",
        "Published Kenyan research documents tuber traits and nutrient composition; study samples do not predict every harvest or seed lot."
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
      description: "Sweet potato is a warm-season root crop propagated from vine cuttings. Its edible roots vary in color, texture, and taste, while the leaves can also be used as a vegetable.",
      benefits: [
        "Sweet potato provides edible storage roots and leaves, with color, texture, and maturity depending on cultivar and growing conditions.",
        "Healthy vine cuttings and suitable local planting conditions support crop establishment."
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
      description: "Pineapple is a tropical rosette plant that produces sweet, aromatic fruit for fresh eating or processing. Cultivars differ in fruit shape, flavor, and production traits.",
      benefits: [
        "Pineapple is grown for fresh fruit and processing; fruit sweetness and texture depend on maturity and growing conditions.",
        "Cultivar characteristics influence fruit form, production cycle, and market suitability."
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
      description: "Cassava is a drought-tolerant tropical root crop used boiled or processed into flour and other foods. Roots must be properly prepared before eating.",
      benefits: [
        "Cassava roots are used as food and for processing into flour and other products; varieties should be selected for local conditions and intended use.",
        "Planting material and disease management influence crop establishment and root production."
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
      description: "Pyrethrum is a flowering highland crop grown for pyrethrins in its dried flower heads. The flowers are used for pest-control products, not as food.",
      benefits: [
        "Pyrethrum flower heads are harvested and dried for pyrethrin production.",
        "Flower development and quality depend on site conditions, crop care, harvest timing, and post-harvest handling."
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
      description: "Roses are grown for ornamental blooms and cut flowers. Varieties differ in flower color, form, fragrance, stem length, and post-harvest vase life.",
      benefits: [
        "Cut roses are grown for ornamental blooms; stem length, flower form, and post-harvest life are relevant to the florist market.",
        "Red Naomi is supported by post-harvest handling research that reported positive freshness and vase-life indicators."
      ],
      varieties: ["Red Naomi", "Vendela", "Akito"],
      planningNotes: [
        "Confirm the cultivar's flower characteristics and target market from a supplier specification before ordering.",
        "Check that the intended production system and local climate suit the cultivar; ask a local floriculture adviser.",
        "Agree on plant health documentation, handling, post-harvest expectations, and order terms with the supplier."
      ]
    },
    ...herbsAndSpices.map(({ id, name, description, varieties, plantingMaterial, benefits }) => ({
      id,
      name,
      category: "Herbs & spices",
      plantingMaterial,
      intendedUses: ["Culinary use", "Food and beverage use"],
      image: `/images/herbs/${id}.jpg`,
      description,
      benefits: [...benefits],
      varieties: [...varieties],
      planningNotes: [
        "Confirm the planting-material type, source, and any named variety or cultivar with the supplier.",
        "Check suitability for your county and growing conditions with a local agricultural extension officer.",
        "Ask about current availability, handling requirements, and buyer specifications before planning an order.",
      ],
    })),
];

export const cropOptions = crops.map(({ name, varieties }) => ({
  name,
  varieties,
}));

export default function Crops() {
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
          image={headerImage}
          imageAlt="Tissue culture plants growing in a nursery"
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
                <p className="mt-4 text-sm">
                  <Link
                    href="/contact"
                    className="font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    Ask our team for help finding a crop
                  </Link>
                </p>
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
                        alt={`${crop.name} plants growing for cultivation`}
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
                        <p className="mb-1 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-secondary">
                          <span className="inline-flex h-7 w-7 items-center justify-center rounded-xl bg-accent text-primary">
                            <Sprout aria-hidden="true" className="h-4 w-4" />
                          </span>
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
                    <p className="mb-4 line-clamp-3 leading-relaxed text-muted-foreground">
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
                        {crop.intendedUses.slice(0, 2).map((intendedUse) => (
                          <span
                            key={intendedUse}
                            className="rounded-full border border-border bg-card px-2.5 py-1 text-xs font-medium text-foreground"
                          >
                            {intendedUse}
                          </span>
                        ))}
                        {crop.intendedUses.length > 2 && (
                          <span className="self-center text-xs text-muted-foreground">
                            +{crop.intendedUses.length - 2} more
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mb-2">
                      <h3 className="mb-2 text-sm font-semibold text-foreground">
                        Listed varieties
                      </h3>
                      {crop.varieties.length > 0 ? (
                        <div className="flex flex-wrap gap-1.5">
                          {crop.varieties.slice(0, 4).map((variety) => (
                            <span
                              key={variety}
                              className="rounded-full border border-primary/10 bg-accent px-2.5 py-1 text-xs font-semibold text-accent-foreground sm:text-sm"
                            >
                              {variety}
                            </span>
                          ))}
                          {crop.varieties.length > 4 && (
                            <span className="self-center text-xs text-muted-foreground">
                              +{crop.varieties.length - 4} more
                            </span>
                          )}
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

            <DialogContent className="max-h-[calc(100dvh-1rem)] w-[calc(100%-1rem)] overflow-y-auto rounded-2xl border-border bg-card p-4 sm:max-h-[85dvh] sm:w-[calc(100%-2rem)] sm:max-w-4xl sm:p-8">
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
                          ? selectedCrop.category === "Herbs & spices"
                            ? "Human-body benefits with individual variety descriptions and growing details."
                            : "Crop benefits and details for each listed variety."
                          : "General planning considerations for this crop; variety-specific traits are not listed yet."
                        : selectedPanel === "guide"
                          ? "A practical checklist to help you plan for this crop."
                          : selectedCrop.category === "Herbs & spices"
                            ? "Compare each variety's typical use and general climate fit in Kenya. Suitability varies by county and site."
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
                          {selectedCrop.category === "Herbs & spices"
                            ? "Human body benefits"
                            : "Crop benefits and considerations"}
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
                            {selectedCrop.category === "Herbs & spices"
                              ? "Variety profiles for growing"
                              : "Benefits and traits by variety"}
                          </h3>
                          <div className="grid gap-3 sm:grid-cols-2">
                            {selectedCrop.varieties.map((variety) => {
                              const profile =
                                varietyProfiles[variety] ??
                                herbVarietyProfiles[variety];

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
                                        {getVarietyProfileFacts(
                                          profile,
                                          selectedCrop.id
                                        ).map((fact) => (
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
                                    </>
                                  )}
                                </article>
                              );
                            })}
                          </div>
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
                                const profile =
                                  varietyProfiles[variety] ??
                                  herbVarietyProfiles[variety];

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
                                        {getVarietyProfileFacts(
                                          profile,
                                          selectedCrop.id
                                        ).map((fact) => (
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
                                  </article>
                                );
                              })}
                            </div>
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
