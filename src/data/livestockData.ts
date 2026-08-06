import { LivestockItem, FarmService } from '../types';

import ghanaCowsPasture from '../assets/images/ghana_cows_pasture_1785911032337.jpg';
import ghanaSheepFlock from '../assets/images/ghana_sheep_flock_1785911044821.jpg';
import ghanaCowCloseUp from '../assets/images/ghana_cow_close_up_1785911057861.jpg';
import ghanaRamSheep from '../assets/images/ghana_ram_sheep_1785911074021.jpg';
import rezkFarmBanner from '../assets/images/grazeland_farm_banner_1785911085434.jpg';
import rezkFarmLogo from '../assets/images/rezk_farm_logo_motto_1785912477023.jpg';
import rekzFarmFullTeam from '../assets/images/rekz_farm_full_team_1785934548382.jpg';
import rekzFarmFieldManager from '../assets/images/rekz_farm_field_manager_1785934530982.jpg';

// Newly Generated Breed Images
import ndamaCattleImg from '../assets/images/ndama_cattle_ghana_1785935939912.jpg';
import redBororoBullImg from '../assets/images/red_bororo_bull_1785935954021.jpg';
import gudaliJabajabaImg from '../assets/images/gudali_cattle_jabajaba_1785935966719.jpg';
import kuriCattleImg from '../assets/images/kuri_cattle_lake_chad_1785935979411.jpg';
import azawakCattleImg from '../assets/images/azawak_cattle_sahel_1785935995001.jpg';
import westAfricanShorthornImg from '../assets/images/west_african_shorthorn_muturu_1785936008177.jpg';

import westAfricanDwarfGoatImg from '../assets/images/west_african_dwarf_goat_1785936021161.jpg';
import westAfricanDwarfSheepImg from '../assets/images/west_african_dwarf_sheep_1785936033633.jpg';
import balamiSheepRamImg from '../assets/images/balami_sheep_ram_1785936050991.jpg';
import udaSheepRamImg from '../assets/images/uda_sheep_ram_1785936062785.jpg';
import redSokotoGoatImg from '../assets/images/red_sokoto_goat_1785936075414.jpg';
import boerCrossBuckImg from '../assets/images/boer_cross_buck_1785936088463.jpg';
import rekzFarmCircularLogoImg from '../assets/images/rekz_farm_circular_logo_top_text_1785947282236.jpg';

export interface BreedCountInfo {
  breedId: string;
  name: string;
  localName: string;
  category: 'cows' | 'sheep' | 'goats';
  availableStock: number;
  averageWeightKg: string;
  priceRangeGHS: string;
  image: string;
  description: string;
  keyTrait: string;
}

export const CATTLE_BREED_INVENTORY: BreedCountInfo[] = [
  {
    breedId: 'dudoji',
    name: 'Dudoji Cattle (Djelli / Peul Zebu)',
    localName: 'Dudoji / Djelli Cattle',
    category: 'cows',
    availableStock: 120,
    averageWeightKg: '360 - 440 kg',
    priceRangeGHS: 'GHS 13,500 - 17,800',
    image: ghanaCowCloseUp,
    description: 'Slender, long-legged Sahelian pastoral Zebu known for high heat tolerance, fine bone structure, and premium lean beef.',
    keyTrait: '120 Cattle Available'
  },
  {
    breedId: 'berber',
    name: 'Berber Bull (Sahelian Heavy Zebu)',
    localName: 'Berber / Sahelian Bull',
    category: 'cows',
    availableStock: 50,
    averageWeightKg: '420 - 510 kg',
    priceRangeGHS: 'GHS 16,000 - 21,000',
    image: redBororoBullImg,
    description: 'Heavyweight desert-hardy bull with thick muscular quarters and strong shoulder frame, favored for festive events.',
    keyTrait: '50 Cattle Available'
  },
  {
    breedId: 'gudali',
    name: 'Gudali Beef Zebu (Jabajaba)',
    localName: 'Gudali / Sokoto Gudali / Jabajaba',
    category: 'cows',
    availableStock: 200,
    averageWeightKg: '400 - 490 kg',
    priceRangeGHS: 'GHS 15,000 - 19,500',
    image: gudaliJabajabaImg,
    description: 'Deep-bodied, short-horned beef cattle fattened in REKZ Farm pens. Maximum dressing yield for commercial beef.',
    keyTrait: '200 Cattle Available'
  },
  {
    breedId: 'white-fulani',
    name: 'White Fulani (Bunaji)',
    localName: 'Bunaji / White Fulani',
    category: 'cows',
    availableStock: 250,
    averageWeightKg: '380 - 460 kg',
    priceRangeGHS: 'GHS 14,000 - 18,000',
    image: ghanaCowsPasture,
    description: 'The most popular Zebu in West Africa. Pristine white coat with lyre-shaped horns, resilient on coastal pasture.',
    keyTrait: '250 Cattle Available'
  },
  {
    breedId: 'red-bororo',
    name: 'Red Bororo (Rahaji)',
    localName: 'Rahaji / Red Bororo',
    category: 'cows',
    availableStock: 180,
    averageWeightKg: '410 - 480 kg',
    priceRangeGHS: 'GHS 15,500 - 20,000',
    image: redBororoBullImg,
    description: 'Mahogany-coated giant Zebu with long crescent horns. Extremely prized for ceremonial slaughter.',
    keyTrait: '180 Cattle Available'
  },
  {
    breedId: 'ndama',
    name: "N'Dama Taurine Cattle",
    localName: "N'Dama Native",
    category: 'cows',
    availableStock: 140,
    averageWeightKg: '290 - 350 kg',
    priceRangeGHS: 'GHS 11,500 - 14,500',
    image: ndamaCattleImg,
    description: 'Indigenous trypano-tolerant breed thriving naturally on lush grass without chemical dependencies.',
    keyTrait: '140 Cattle Available'
  },
  {
    breedId: 'wash-muturu',
    name: 'West African Short-Horn (WASH / Muturu)',
    localName: 'Muturu / WASH Native Ghana',
    category: 'cows',
    availableStock: 90,
    averageWeightKg: '260 - 320 kg',
    priceRangeGHS: 'GHS 10,800 - 13,200',
    image: westAfricanShorthornImg,
    description: 'Traditional native Ghanaian short-horn cattle. Compact, docile, and produces flavorful grass-fed beef.',
    keyTrait: '90 Cattle Available'
  },
  {
    breedId: 'kuri',
    name: 'Kuri Bulbous-Horn Cattle',
    localName: 'Kuri Lake Chad Zebu',
    category: 'cows',
    availableStock: 60,
    averageWeightKg: '450 - 520 kg',
    priceRangeGHS: 'GHS 18,500 - 23,000',
    image: kuriCattleImg,
    description: 'Rare giant dual-purpose milk and beef cattle featuring unique buoyant spongy horns.',
    keyTrait: '60 Cattle Available'
  },
  {
    breedId: 'azawak',
    name: 'Azawak Sahelian Cow',
    localName: 'Azawak Fawn Zebu',
    category: 'cows',
    availableStock: 75,
    averageWeightKg: '320 - 390 kg',
    priceRangeGHS: 'GHS 12,800 - 16,000',
    image: azawakCattleImg,
    description: 'Smooth fawn-colored Sahelian cow renowned for fast calf rearing and resilience during dry season.',
    keyTrait: '75 Cattle Available'
  },
  {
    breedId: 'sanga',
    name: 'Sanga Crossbred Bull',
    localName: 'Sanga Native Hybrid',
    category: 'cows',
    availableStock: 110,
    averageWeightKg: '350 - 420 kg',
    priceRangeGHS: 'GHS 13,200 - 16,800',
    image: ghanaCowCloseUp,
    description: 'Balanced Ghanaian cross between Zebu and native Short-Horn, ideal for commercial meat and stud breeding.',
    keyTrait: '110 Cattle Available'
  },
  {
    breedId: 'boran',
    name: 'Boran Beef Cattle',
    localName: 'Boran Commercial Beef',
    category: 'cows',
    availableStock: 80,
    averageWeightKg: '390 - 470 kg',
    priceRangeGHS: 'GHS 14,800 - 18,500',
    image: rezkFarmBanner,
    description: 'Highly adaptable commercial beef breed with excellent feed conversion and rapid fattening response.',
    keyTrait: '80 Cattle Available'
  }
];

export const SHEEP_GOAT_BREED_INVENTORY: BreedCountInfo[] = [
  {
    breedId: 'djallonke',
    name: 'Djallonke West African Dwarf Sheep',
    localName: 'Djallonke Native Ghana Sheep',
    category: 'sheep',
    availableStock: 150,
    averageWeightKg: '32 - 42 kg',
    priceRangeGHS: 'GHS 1,700 - 2,400',
    image: westAfricanDwarfSheepImg,
    description: 'Ghana’s indigenous sheep breed, celebrated for succulent, tender mutton and twin births.',
    keyTrait: '150 Sheep Available'
  },
  {
    breedId: 'wad-goat',
    name: 'West African Dwarf Goat (Aponkye)',
    localName: 'Aponkye / Local Ghana Goat',
    category: 'goats',
    availableStock: 120,
    averageWeightKg: '25 - 34 kg',
    priceRangeGHS: 'GHS 1,350 - 1,800',
    image: westAfricanDwarfGoatImg,
    description: 'Authentic local Ghanaian goat (Aponkye) for traditional soups, light soup, and festive occasions.',
    keyTrait: '120 Goats Available'
  },
  {
    breedId: 'sahelian-ram',
    name: 'Sahelian Giant Ram (Yankasa Cross)',
    localName: 'Sahelian / Festival Ram',
    category: 'sheep',
    availableStock: 180,
    averageWeightKg: '60 - 78 kg',
    priceRangeGHS: 'GHS 3,500 - 4,800',
    image: ghanaRamSheep,
    description: 'Stately ram with large curved horns and broad body frame, selected for Eid and major celebrations.',
    keyTrait: '180 Rams Available'
  },
  {
    breedId: 'red-sokoto',
    name: 'Red Sokoto Goat (Maradi Goat)',
    localName: 'Red Sokoto / Maradi Chevon',
    category: 'goats',
    availableStock: 140,
    averageWeightKg: '35 - 45 kg',
    priceRangeGHS: 'GHS 1,950 - 2,600',
    image: redSokotoGoatImg,
    description: 'Mahogany reddish goat renowned for world-class tender chevon meat and high fertility.',
    keyTrait: '140 Goats Available'
  },
  {
    breedId: 'balami-ram',
    name: 'Balami Giant Roman-Nosed Ram',
    localName: 'Balami White Desert Ram',
    category: 'sheep',
    availableStock: 90,
    averageWeightKg: '75 - 90 kg',
    priceRangeGHS: 'GHS 4,200 - 5,500',
    image: balamiSheepRamImg,
    description: 'The largest sheep breed in West Africa with convex Roman nose, droopy ears, and massive physique.',
    keyTrait: '90 Rams Available'
  },
  {
    breedId: 'uda-ram',
    name: 'Uda Bi-Color Desert Ram',
    localName: 'Uda Long-Legged Ram',
    category: 'sheep',
    availableStock: 110,
    averageWeightKg: '65 - 80 kg',
    priceRangeGHS: 'GHS 3,600 - 4,600',
    image: udaSheepRamImg,
    description: 'Eye-catching bi-color coat (half brown, half white) with long legs suited to pasture grazing.',
    keyTrait: '110 Rams Available'
  },
  {
    breedId: 'yankasa-ram',
    name: 'Yankasa White Ram',
    localName: 'Yankasa Pastoral Ram',
    category: 'sheep',
    availableStock: 95,
    averageWeightKg: '55 - 72 kg',
    priceRangeGHS: 'GHS 3,200 - 4,200',
    image: ghanaRamSheep,
    description: 'Clean white fleece ram with black eye patches, highly sought after for festive feasts.',
    keyTrait: '95 Rams Available'
  },
  {
    breedId: 'boer-cross',
    name: 'Boer Cross Stud Buck',
    localName: 'Boer Hybrid Buck',
    category: 'goats',
    availableStock: 85,
    averageWeightKg: '50 - 68 kg',
    priceRangeGHS: 'GHS 3,100 - 4,200',
    image: boerCrossBuckImg,
    description: 'Muscular hybrid buck engineered for fast-growing offspring and commercial meat production.',
    keyTrait: '85 Buck Available'
  },
  {
    breedId: 'kano-brown',
    name: 'Kano Brown Goat',
    localName: 'Kano Brown Dairy & Meat',
    category: 'goats',
    availableStock: 130,
    averageWeightKg: '32 - 42 kg',
    priceRangeGHS: 'GHS 1,800 - 2,400',
    image: westAfricanDwarfGoatImg,
    description: 'Golden-brown coat goat with excellent milk yield for kids and tender meat texture.',
    keyTrait: '130 Goats Available'
  },
  {
    breedId: 'sahelian-goat',
    name: 'Sahelian Desert Goat',
    localName: 'Long-Legged Desert Goat',
    category: 'goats',
    availableStock: 100,
    averageWeightKg: '38 - 48 kg',
    priceRangeGHS: 'GHS 2,100 - 2,800',
    image: redSokotoGoatImg,
    description: 'Tall, agile goat breed capable of browsing tree tops and thriving in dry weather.',
    keyTrait: '100 Goats Available'
  },
  {
    breedId: 'fattened-mutton',
    name: 'Fattened Mutton Batch (Market Ready)',
    localName: 'REKZ Fattened Mutton Batch',
    category: 'sheep',
    availableStock: 160,
    averageWeightKg: '48 - 62 kg',
    priceRangeGHS: 'GHS 2,400 - 3,200',
    image: ghanaSheepFlock,
    description: '90-day grain & grass fattened sheep batch prepared for immediate catering or bulk orders.',
    keyTrait: '160 Batch Available'
  }
];

export const REZK_FARM_LOGO_IMG = rezkFarmLogo;
export const REKZ_FARM_CIRCULAR_LOGO_IMG = rekzFarmCircularLogoImg;
export const REKZ_FARM_TEAM_IMG = rekzFarmFullTeam;
export const REZK_FARM_TEAM_IMG = rekzFarmFullTeam;
export const REKZ_FARM_TEAM_FULL_IMG = rekzFarmFullTeam;
export const REKZ_FARM_FIELD_MANAGER_IMG = rekzFarmFieldManager;
export const FARM_BANNER_IMG = rezkFarmBanner;
export const COWS_HERD_IMG = ghanaCowsPasture;
export const SHEEP_HERD_IMG = ghanaSheepFlock;
export const COW_PORTRAIT_IMG = ghanaCowCloseUp;
export const RAM_PORTRAIT_IMG = ghanaRamSheep;

export const FARM_INFO = {
  name: "REKZ Farm",
  englishName: "REKZ Farm",
  tagline: "Classic Livestock Farming, Small Ruminants & Premium Fattening",
  size: "150+ Acres",
  district: "Shai Osudoku District",
  region: "Greater Accra Region, Ghana",
  locationName: "REKZ Farm, Mangochonya Agomeda, Shai Osudoku District",
  googleMapsUrl: "https://maps.app.goo.gl/V2kZNzwzcRJVDcMW7",
  distanceFromAccra: "Mangochonya Agomeda, Shai Osudoku District",
  primaryFocus: "Goats, Sheep, Cattle Fattening, Organic Crops & Sustainable Agriculture",
  phoneNumbers: ["+233 54 466 7933", "+233 55 820 3056", "+233 55 393 4137"],
  whatsappNumber: "233544667933",
  whatsappUrl: "https://wa.me/233544667933?text=Hello%20REKZ%20Farm,%20I%20am%20interested%20in%20your%20livestock%20and%20farm%20services.",
  emails: {
    general: "Rekzanimalfarm@gmail.com",
    info: "Rekzanimalfarm@gmail.com",
    partner: "Rekzanimalfarm@gmail.com",
    invest: "Rekzanimalfarm@gmail.com"
  },
  coordinates: {
    lat: 5.8667,
    lng: 0.0833,
  }
};

export const LIVESTOCK_CATALOG: LivestockItem[] = [
  // ========================== COWS (CATTLE) BREEDS ==========================
  {
    id: "cow-01",
    name: "White Fulani Bull (Bunaji)",
    localBreedName: "Bunaji / White Fulani Cattle",
    category: "cows",
    typeLabel: "Local Cattle Breed",
    image: ghanaCowCloseUp,
    secondaryImages: [ghanaCowsPasture, rezkFarmBanner],
    priceGHS: 14500,
    weightKg: 380,
    ageMonths: 28,
    diet: "100% Organic Pasture & Rhodes Grass",
    healthStatus: "Fully vaccinated, dewormed & vet-checked",
    originLocation: "REKZ Farm, Mangochonya Agomeda, Ghana",
    description: "The iconic White Fulani (Bunaji) is renowned across West Africa for its high lean meat yield, heat tolerance, and magnificent lyre-shaped horns. Ideal for festive slaughter, corporate catering, or herd breeding.",
    keyFeatures: [
      "High dressing percentage (52-55% meat yield)",
      "Pasture-adapted to coastal savannah climate",
      "Robust resistance to local endemic diseases",
      "Low fat, highly nutritious tender beef"
    ],
    purpose: ["meat", "breeding", "fattening"],
    inStockQuantity: 12,
    featured: true
  },
  {
    id: "cow-02",
    name: "Gudali Beef Steer (Jabajaba)",
    localBreedName: "Gudali / Sokoto Gudali / Jabajaba",
    category: "cows",
    typeLabel: "Fattened Beef Steer",
    image: gudaliJabajabaImg,
    secondaryImages: [ghanaCowsPasture, ghanaCowCloseUp],
    priceGHS: 18000,
    weightKg: 460,
    ageMonths: 32,
    diet: "Mangochonya Agomeda Pasture & Organic Bran Supplement",
    healthStatus: "Vet-Certified & Fattening Batch Complete",
    originLocation: "REKZ Farm Fattening Unit, Ghana",
    description: "Heavily fleshed Gudali Zebu steer (known locally as Jabajaba) fattened specifically for high-capacity events, weddings, Eid, or commercial beef distribution in Accra & Greater Accra Region.",
    keyFeatures: [
      "Heavy weight class (450kg+)",
      "Fattened for 90 days on nutrient-dense forage",
      "Ideal for high-yielding carcass production",
      "Delivered live or professionally dressed"
    ],
    purpose: ["meat", "fattening"],
    inStockQuantity: 8,
    featured: true
  },
  {
    id: "cow-03",
    name: "N'Dama Taurine Cattle",
    localBreedName: "N'Dama Native West African",
    category: "cows",
    typeLabel: "Trypano-Tolerant Native Breed",
    image: ndamaCattleImg,
    secondaryImages: [rezkFarmBanner, ghanaCowsPasture],
    priceGHS: 12800,
    weightKg: 310,
    ageMonths: 26,
    diet: "Free-range savannah graze & legumes",
    healthStatus: "Immune-certified, active grazer",
    originLocation: "REKZ Farm Pastures, Shai Osudoku District",
    description: "The indigenous N'Dama cattle is West Africa's legendary trypano-tolerant breed. Extremely hardy, compact, and thrive naturally without heavy chemical interventions.",
    keyFeatures: [
      "Complete natural resistance to tsetse fly (Trypanosomiasis)",
      "Compact muscular frame with high quality red meat",
      "Low upkeep cost and high forage efficiency",
      "Excellent maternal instincts and easy calving"
    ],
    purpose: ["breeding", "meat"],
    inStockQuantity: 15,
    featured: true
  },
  {
    id: "cow-04",
    name: "Red Bororo Bull (Rahaji)",
    localBreedName: "Rahaji / Red Bororo Fulani",
    category: "cows",
    typeLabel: "Desert-Adapted Giant Bull",
    image: redBororoBullImg,
    secondaryImages: [ghanaCowCloseUp, gudaliJabajabaImg],
    priceGHS: 16500,
    weightKg: 420,
    ageMonths: 30,
    diet: "Rhodes grass forage & mineral salt licks",
    healthStatus: "Vaccinated, dewormed & stud-tested",
    originLocation: "REKZ Farm, Mangochonya Agomeda",
    description: "Stately Red Bororo (Rahaji) bull with deep mahogany red coat and huge lyre horns. Highly prized for heavy carcass output and majestic presence.",
    keyFeatures: [
      "Striking mahogany red coat & long curved horns",
      "Thrives in hot, dry tropical conditions",
      "Heavy bone structure and thick loin steaks",
      "Prestigious choice for royal & cultural feasts"
    ],
    purpose: ["meat", "breeding", "fattening"],
    inStockQuantity: 7,
    featured: false
  },
  {
    id: "cow-05",
    name: "West African Short-Horn (WASH / Muturu)",
    localBreedName: "Muturu / WASH Native Ghana",
    category: "cows",
    typeLabel: "Indigenous Ghanaian Breed",
    image: westAfricanShorthornImg,
    secondaryImages: [ndamaCattleImg, ghanaCowsPasture],
    priceGHS: 11200,
    weightKg: 280,
    ageMonths: 22,
    diet: "Native shrub browse & pasture grass",
    healthStatus: "Fully immunized, robust health",
    originLocation: "REKZ Farm, Shai Osudoku District",
    description: "Indigenous Ghanaian Short-Horn (Muturu) cow recognized for centuries as the traditional cattle of Southern Ghana. Compact, docile, and highly disease resistant.",
    keyFeatures: [
      "Natural immunity to coastal savannah tick diseases",
      "Tasty, tender grass-fed beef",
      "Small body footprint suitable for rotational grazing",
      "Highly adaptable to smallholder farm systems"
    ],
    purpose: ["breeding", "meat"],
    inStockQuantity: 10,
    featured: false
  },
  {
    id: "cow-06",
    name: "Kuri Cattle (Lake Chad Bulbous Horns)",
    localBreedName: "Kuri / White Horned Zebu",
    category: "cows",
    typeLabel: "Rare High-Milk & Beef Breed",
    image: kuriCattleImg,
    secondaryImages: [ghanaCowCloseUp, redBororoBullImg],
    priceGHS: 19500,
    weightKg: 490,
    ageMonths: 36,
    diet: "Water-grass forage & high protein bran",
    healthStatus: "Veterinary clearance complete",
    originLocation: "REKZ Farm Specialty Unit, Ghana",
    description: "Famous for its unique spongy bulbous horns that act as flotation devices in river pastures. Outstanding dual-purpose milk and heavy beef production.",
    keyFeatures: [
      "Unique bulbous horns and massive body frame",
      "High daily milk yield for tropical dairy production",
      "Gentle temperament and calm handling",
      "Extremely rare genetic line in Ghana"
    ],
    purpose: ["breeding", "dairy", "meat"],
    inStockQuantity: 4,
    featured: true
  },
  {
    id: "cow-07",
    name: "Azawak Sahelian Zebu Cow",
    localBreedName: "Azawak Dual-Purpose Zebu",
    category: "cows",
    typeLabel: "Milk & Meat Sahelian Breed",
    image: azawakCattleImg,
    secondaryImages: [ndamaCattleImg, ghanaCowsPasture],
    priceGHS: 13500,
    weightKg: 330,
    ageMonths: 25,
    diet: "Organic pasture grass & legume hay",
    healthStatus: "Vaccinated against anthrax & CBPP",
    originLocation: "REKZ Farm Pastures, Mangochonya Agomeda",
    description: "Smooth fawn-colored Azawak cow from the Sahelian borderlands. Renowned for heat tolerance, good milk supply for calves, and steady growth.",
    keyFeatures: [
      "Short smooth fawn coat reflecting tropical sun",
      "Strong maternal milk production",
      "Rapid recovery after calving season",
      "Resilient during dry season forage changes"
    ],
    purpose: ["breeding", "dairy"],
    inStockQuantity: 9,
    featured: false
  },
  {
    id: "cow-08",
    name: "Sanga Crossbred Bull",
    localBreedName: "Sanga (Short-Horn x Zebu Cross)",
    category: "cows",
    typeLabel: "Ghana Hybrid Cattle",
    image: ghanaCowCloseUp,
    secondaryImages: [westAfricanShorthornImg, gudaliJabajabaImg],
    priceGHS: 14000,
    weightKg: 360,
    ageMonths: 27,
    diet: "Grass & leguminous crop residue",
    healthStatus: "Vaccinated & Health Checked",
    originLocation: "REKZ Farm, Shai Osudoku District",
    description: "A well-balanced native Ghanaian Sanga bull combining the body weight of Zebu with the hardy disease resistance of the native Short-Horn.",
    keyFeatures: [
      "Hybrid vigor and rapid weight gain",
      "Docile temperament and easy handling",
      "Great carcass dressing ratio",
      "Ideal stud for cross-breeding small herds"
    ],
    purpose: ["meat", "breeding"],
    inStockQuantity: 11,
    featured: false
  },

  // ========================== SHEEP & GOAT BREEDS ==========================
  {
    id: "goat-01",
    name: "West African Dwarf Goat (Aponkye)",
    localBreedName: "Ghana Local Goat (Aponkye / WAD Goat)",
    category: "goats",
    typeLabel: "Indigenous Small Ruminant",
    image: westAfricanDwarfGoatImg,
    secondaryImages: [ghanaSheepFlock, redSokotoGoatImg],
    priceGHS: 1450,
    weightKg: 28,
    ageMonths: 13,
    diet: "Organic tree leaves, cassava peels & forage",
    healthStatus: "Fully vaccinated against PPR & dewormed",
    originLocation: "REKZ Farm, Mangochonya Agomeda",
    description: "Authentic Ghanaian organic goat (Aponkye) prized for traditional soups, pepper soup, light soup, naming ceremonies, and family celebrations.",
    keyFeatures: [
      "Rich, aromatic organic goat meat flavor",
      "Low fat content and tender meat fibers",
      "Standard choice for Ghanaian cultural events",
      "Responsibly pasture grazed on REKZ Farm"
    ],
    purpose: ["meat", "breeding"],
    inStockQuantity: 45,
    featured: true
  },
  {
    id: "sheep-01",
    name: "Djallonke West African Dwarf Sheep",
    localBreedName: "Djallonke Native Ghana Sheep",
    category: "sheep",
    typeLabel: "Indigenous West African Breed",
    image: westAfricanDwarfSheepImg,
    secondaryImages: [ghanaRamSheep, balamiSheepRamImg],
    priceGHS: 1900,
    weightKg: 36,
    ageMonths: 14,
    diet: "Natural savannah pasture & cassava peel silage",
    healthStatus: "Fully immunized, excellent health condition",
    originLocation: "REKZ Farm, Mangochonya Agomeda",
    description: "The classic Djallonke sheep is Ghana's native pride—famous for producing extraordinarily succulent, flavorful, low-cholesterol mutton.",
    keyFeatures: [
      "Highly prolific (frequent twin births)",
      "High natural immunity to humidity and parasites",
      "Finest flavor profile preferred by traditional chefs",
      "Compact hardy frame requiring low feed inputs"
    ],
    purpose: ["meat", "breeding"],
    inStockQuantity: 40,
    featured: true
  },
  {
    id: "sheep-02",
    name: "Sahelian Giant Ram (Yankasa Cross)",
    localBreedName: "Sahelian / Yankasa Ram",
    category: "sheep",
    typeLabel: "Premium Festival Ram",
    image: ghanaRamSheep,
    secondaryImages: [udaSheepRamImg, balamiSheepRamImg],
    priceGHS: 3800,
    weightKg: 68,
    ageMonths: 18,
    diet: "Concentrated maize bran, elephant grass & mineral lick",
    healthStatus: "Dewormed, vaccinated against PPR",
    originLocation: "REKZ Farm Ram Unit, Ghana",
    description: "Majestic Sahelian Ram with impressive spiraled horns and large body frame. Specially selected for Eid celebrations, weddings, and top-tier breeding studs.",
    keyFeatures: [
      "Tall stature with well-developed brisket",
      "Curled spiraled horns & pristine white/brown coat",
      "Ideal centerpiece for Eid-ul-Adha and festive feasts",
      "Proven stud quality for upgrading flock genetics"
    ],
    purpose: ["meat", "breeding", "fattening"],
    inStockQuantity: 25,
    featured: true
  },
  {
    id: "sheep-03",
    name: "Balami Giant Ram (Roman-Nosed Stud)",
    localBreedName: "Balami Large White Ram",
    category: "sheep",
    typeLabel: "Giant Desert Ram",
    image: balamiSheepRamImg,
    secondaryImages: [ghanaRamSheep, udaSheepRamImg],
    priceGHS: 4500,
    weightKg: 82,
    ageMonths: 22,
    diet: "High energy forage & grain ration",
    healthStatus: "Top stud health condition & vet cleared",
    originLocation: "REKZ Farm Ram Division, Ghana",
    description: "The largest sheep breed in West Africa. Features a convex Roman nose profile, long drooping ears, and massive muscular frame.",
    keyFeatures: [
      "Giant stature reaching 80kg+ live weight",
      "Prominent Roman nose profile & long drooping ears",
      "Dominant breeding stud for heavy offspring",
      "Highest mutton yield per animal"
    ],
    purpose: ["meat", "breeding", "fattening"],
    inStockQuantity: 12,
    featured: true
  },
  {
    id: "sheep-04",
    name: "Uda Bi-Color Desert Ram",
    localBreedName: "Uda Long-Legged Ram",
    category: "sheep",
    typeLabel: "Bi-Color Sahelian Ram",
    image: udaSheepRamImg,
    secondaryImages: [balamiSheepRamImg, ghanaRamSheep],
    priceGHS: 3900,
    weightKg: 72,
    ageMonths: 20,
    diet: "Natural grazing & sorghum straw supplements",
    healthStatus: "Fully vaccinated & parasite-free",
    originLocation: "REKZ Farm, Shai Osudoku District",
    description: "Famous for its striking bi-color pattern (front half dark brown or black, rear half pure white). Long legs and fast walking pace on pasture.",
    keyFeatures: [
      "Distinct half-brown, half-white coat pattern",
      "Long limbs adapted to long-distance pasture walking",
      "Lean, delicious high-protein meat profile",
      "High disease resistance"
    ],
    purpose: ["meat", "breeding"],
    inStockQuantity: 14,
    featured: false
  },
  {
    id: "goat-02",
    name: "Red Sokoto Goat (Maradi Goat)",
    localBreedName: "Red Sokoto / Maradi Leather Goat",
    category: "goats",
    typeLabel: "Premium Chevon & Leather Breed",
    image: redSokotoGoatImg,
    secondaryImages: [westAfricanDwarfGoatImg, boerCrossBuckImg],
    priceGHS: 2100,
    weightKg: 38,
    ageMonths: 15,
    diet: "Acacia leaves, shrubs & grass hay",
    healthStatus: "Vaccinated, active breeder",
    originLocation: "REKZ Farm Goat Breeding Unit",
    description: "Famous worldwide for producing 'Morocco Leather' and super tender goat meat. Deep mahogany reddish coat with short sharp horns.",
    keyFeatures: [
      "Uniform deep reddish-brown coat color",
      "Tender fine-grained goat meat (Chevon)",
      "Highly fertile with fast reproductive cycles",
      "High market value for skins and meat"
    ],
    purpose: ["meat", "breeding"],
    inStockQuantity: 20,
    featured: true
  },
  {
    id: "goat-03",
    name: "Boer Cross Buck (Stud Buck)",
    localBreedName: "Boer x Local Goat Hybrid",
    category: "goats",
    typeLabel: "High-Growth Meat Stud Buck",
    image: boerCrossBuckImg,
    secondaryImages: [redSokotoGoatImg, westAfricanDwarfGoatImg],
    priceGHS: 3400,
    weightKg: 58,
    ageMonths: 18,
    diet: "Legume forage & mineral block",
    healthStatus: "Top stud health condition",
    originLocation: "REKZ Farm Goat Division",
    description: "Superior Boer cross buck designed to pass fast growth rates and heavy muscle genes to local Ghanaian goat herds.",
    keyFeatures: [
      "Accelerated growth rate in kid offspring",
      "Deep chest and broad muscular hindquarters",
      "High libido and proven fertility",
      "Adapted to browse local shrubs & trees"
    ],
    purpose: ["breeding", "meat"],
    inStockQuantity: 10,
    featured: false
  },
  {
    id: "sheep-05",
    name: "Fattened Mutton Sheep (Batch Ready)",
    localBreedName: "Fattened Djallonke x Sahelian",
    category: "sheep",
    typeLabel: "Commercial Meat Sheep",
    image: ghanaSheepFlock,
    secondaryImages: [ghanaRamSheep, westAfricanDwarfSheepImg],
    priceGHS: 2500,
    weightKg: 52,
    ageMonths: 16,
    diet: "90-Day High Energy Grain & Forage Fattening",
    healthStatus: "Vet Certified Market Ready",
    originLocation: "REKZ Farm Fattening Pen #3",
    description: "Prime fattened crossbred sheep with thick muscle cover, ready for immediate slaughtering or restaurant bulk orders.",
    keyFeatures: [
      "Optimal flesh-to-bone ratio",
      "Cleaned & pre-inspected by veterinary officers",
      "Available with custom butchering service",
      "Bulk order discounts available"
    ],
    purpose: ["meat"],
    inStockQuantity: 30,
    featured: false
  }
];

export const FARM_SERVICES: FarmService[] = [
  {
    id: "service-fattening",
    title: "Animal Fattening Center",
    shortDesc: "Specialized weight-gain programs for sheep, goats, and cattle before market or festive seasons.",
    fullDesc: "Our 150-acre facility in Shai Osudoku District operates dedicated fattening units. We take lean livestock and feed them balanced high-energy forage, grains, and mineral supplements under veterinary oversight for 60 to 120 days to achieve maximum body condition and market value.",
    iconName: "TrendingUp",
    image: ghanaCowsPasture,
    benefits: [
      "Average 25% - 40% weight increase in 90 days",
      "24/7 Veterinary monitoring and parasite control",
      "Formulated organic nutrition without synthetic steroids",
      "Guaranteed market buyer matching or return"
    ]
  },
  {
    id: "service-breeding",
    title: "Breeding Stock & Genetics Upgrade",
    shortDesc: "Acquire high-performing rams, bucks, and bulls to boost your farm's herd productivity.",
    fullDesc: "We breed carefully selected Sahelian rams, Boer goats, and White Fulani/Gudali bulls. By introducing our superior breeding stock into your local herds, you significantly increase offspring growth rates, twin birth frequencies, and meat carcass yields.",
    iconName: "Dna",
    image: ghanaRamSheep,
    benefits: [
      "Pedigree tracking & health history provided",
      "Acclimatized to Ghana's coastal savannah weather",
      "High fertility rate and strong libido guaranteed",
      "Free breeding consultation included with purchase"
    ]
  },
  {
    id: "service-slaughter",
    title: "Hygienic Slaughtering & Dressing",
    shortDesc: "On-farm humane slaughtering, skinning, portioning, and refrigerated transport.",
    fullDesc: "For clients hosting funerals, weddings, Eid, corporate events, or home freezing, REKZ Farm provides clean, certified halal and hygienic slaughtering facilities supervised by public health officers.",
    iconName: "ShieldCheck",
    image: ghanaCowCloseUp,
    benefits: [
      "Halal certified & vet health inspection",
      "Custom butchering (whole, half, cut-to-size portions)",
      "Vacuum packaging or ice-cooler delivery to Accra/Greater Accra Region",
      "Hassle-free event meat handling"
    ]
  },
  {
    id: "service-consultation",
    title: "Farm Setup & Agro-Consulting",
    shortDesc: "Expert advisory services in animal husbandry, pasture establishment, and farm maintenance.",
    fullDesc: "Whether starting a new livestock venture or improving an existing farm in Ghana, our team provides site assessments, pen construction designs, pasture grass planting (Brachiaria, Rhodes grass), and disease prevention protocols.",
    iconName: "BookOpen",
    image: rezkFarmBanner,
    benefits: [
      "On-site farm evaluation across Ghana",
      "Pasture grass & forage seed supply",
      "Staff training on small ruminant management",
      "Feasibility studies for livestock investors"
    ]
  },
  {
    id: "service-crops",
    title: "Crop Cultivation & Climate Trees",
    shortDesc: "Organic vegetables, fruits, and climate protection tree planting for environmental sustainability.",
    fullDesc: "In alignment with REKZ Farm's commitment to climate action, our 150+ acres integrate agroforestry with nitrogen-fixing trees, fruit orchards, and organic vegetable farming to combat soil erosion and promote biodiversity.",
    iconName: "Trees",
    image: ghanaSheepFlock,
    benefits: [
      "Fresh organic seasonal produce",
      "Tree planting initiatives for carbon offset",
      "Silvopasture shade for grazing animals",
      "Sustainable manure recycling system"
    ]
  }
];

export const TESTIMONIALS = [
  {
    quote: "REKZ Farm supplied 15 large Sahelian rams for our community Eid celebration. The animals were healthy, heavy, and delivered right on time to Accra. Highly recommended!",
    author: "Ibrahim K.",
    location: "East Legon, Accra",
    rating: 5
  },
  {
    quote: "We purchased White Fulani breeding bulls and Djallonke ewes for our farm in Accra. Their growth rate and health have been top tier. The fattening advice from REKZ Farm staff was invaluable.",
    author: "Mr. Kwesi Baidoo",
    location: "Shai Osudoku District",
    rating: 5
  },
  {
    quote: "Visiting their 150-acre farm in Mangochonya Agomeda opened my eyes to sustainable livestock farming in Ghana. The pasture management and animal care standards are impressive.",
    author: "Dr. Evelyn Mensah",
    location: "University of Ghana",
    rating: 5
  }
];
