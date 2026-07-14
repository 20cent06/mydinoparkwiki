/* =========================================================
   WIKI DATA — MY DINO PARK
   =========================================================
   This is the ONLY file you need to edit to add, change, or
   remove a dinosaur or egg. The site updates itself — nothing
   else needs to be touched.

   Valid rarities: "Common", "Uncommon, " "Rare", "Epic", "Legendary", "Mythic" , "Limited"

   Each dinosaur only tracks what's shown on the wiki: which
   egg(s) it hatches from, its name, its rarity, and how much
   money it earns per visitor. A dinosaur can list more than
   one egg in "hatchesFrom" if several eggs can produce it.

   To ADD a dinosaur: copy an existing { ... } object in the
   DINOSAURS array, paste it, and change the values.
   Same for an egg in the EGGS array — "odds" lists which
   dinosaurs can hatch from it and at what chance.

   "icon" accepts an emoji (quick) or an image path,
   e.g. "img/dinos/trex.png" if you add your own images
   in the img/ folder.
   ========================================================= */

const DINOSAURS = [
  {
    id: "galimimus",
    name: "Galimimus",
    icon: "🦤",
    image: "img/Dinos/galimimus.png",
    rarity: "Common",
    hatchesFrom: ["dino-egg", "big-egg"],
    money: 20
  },
  {
    id: "dilofosaur",
    name: "Dilofosaur",
    icon: "🦎",
    image: "img/Dinos/dilofosaur.png",
    rarity: "Common",
    hatchesFrom: ["dino-egg"],
    money: 14
  },
  {
    id: "dodo",
    name: "Dodo",
    icon: "🐦",
    image: "img/Dinos/Dodo.png",
    rarity: "Common",
    hatchesFrom: ["dino-egg"],
    money: 14
  },
  {
    id: "compsognathus",
    name: "Compsognathus",
    icon: "🦎",
    image: "img/Dinos/Compsognathus.png",
    rarity: "Common",
    hatchesFrom: ["dino-egg"],
    money: 14
  },
  {
    id: "brachiosaur",
    name: "Brachiosaur",
    icon: "🦒",
    image: "img/Dinos/Brachiosaur.png",
    rarity: "Common",
    hatchesFrom: ["big-egg"],
    money: 30
  },
  {
    id: "triceratops",
    name: "Triceratops",
    icon: "🦕",
    image: "img/Dinos/Triceratops.png",
    rarity: "Common",
    hatchesFrom: ["big-egg"],
    money: 30
  },
  {
    id: "ankylosaurus",
    name: "Ankylosaurus",
    icon: "🦔",
    image: "img/Dinos/Ankylosaurus.png",
    rarity: "Common",
    hatchesFrom: ["rare-egg", "swamp-egg"],
    money: 85
  },
  {
    id: "parasaur",
    name: "Parasaur",
    icon: "🦌",
    image: "img/Dinos/Parasaur.png",
    rarity: "Uncommon",
    hatchesFrom: ["rare-egg"],
    money: 40
  },
  {
    id: "stegosaur",
    name: "Stegosaur",
    icon: "🦕",
    image: "img/Dinos/Stegosaur.png",
    rarity: "Uncommon",
    hatchesFrom: ["rare-egg"],
    money: 40
  },
  {
    id: "therezinosaur",
    name: "Therezinosaur",
    icon: "🦖",
    image: "img/Dinos/Therezinosaur.png",
    rarity: "Rare",
    hatchesFrom: ["rare-egg", "frozen-egg"],
    money: 180
  },
  {
    id: "baryonyx",
    name: "Baryonyx",
    icon: "🐊",
    image: "img/Dinos/Baryonyx.png",
    rarity: "Uncommon",
    hatchesFrom: ["swamp-egg", "spike-egg"],
    money: 120
  },
  {
    id: "velociraptor",
    name: "Velociraptor",
    icon: "🦎",
    image: "img/Dinos/Velociraptor.png",
    rarity: "Uncommon",
    hatchesFrom: ["swamp-egg"],
    money: 160
  },
  {
    id: "smilodon",
    name: "Smilodon",
    icon: "🐅",
    image: "img/Dinos/Smilodon.png",
    rarity: "Rare",
    hatchesFrom: ["frozen-egg"],
    money: 280
  },
  {
    id: "mammooth",
    name: "Mammooth",
    icon: "🦣",
    image: "img/Dinos/Mammooth.png",
    rarity: "Rare",
    hatchesFrom: ["frozen-egg"],
    money: 260
  },
  {
    id: "carnotaurus",
    name: "Carnotaurus",
    icon: "🦖",
    image: "img/Dinos/Carnotaurus.png",
    rarity: "Rare",
    hatchesFrom: ["spike-egg"],
    money: 520
  },
  {
    id: "ceratosaur",
    name: "Ceratosaur",
    icon: "🦖",
    image: "img/Dinos/Ceratosaur.png",
    rarity: "Epic",
    hatchesFrom: ["spike-egg", "desert-egg"],
    money: 565
  },
  {
    id: "quetzal",
    name: "Quetzal",
    icon: "🦅",
    image: "img/Dinos/quetzal.png",
    rarity: "Rare",
    hatchesFrom: ["winged-egg"],
    money: 830
  },
  {
    id: "ptero",
    name: "Ptero",
    icon: "🐉",
    image: "img/Dinos/Ptero.png",
    rarity: "Rare",
    hatchesFrom: ["winged-egg"],
    money: 710
  },
  {
    id: "trilobite",
    name: "Trilobite",
    icon: "🦐",
    image: "img/Dinos/Trilobite.png",
    rarity: "Epic",
    hatchesFrom: ["aquarium-egg"],
    money: 630
  },
  {
    id: "megalodon",
    name: "Megalodon",
    icon: "🦈",
    image: "img/Dinos/Megalodon.png",
    rarity: "Epic",
    hatchesFrom: ["aquarium-egg"],
    money: 960
  },
  {
    id: "mosasaur",
    name: "Mosasaur",
    icon: "🐊",
    image: "img/Dinos/Mosasaur.png",
    rarity: "Epic",
    hatchesFrom: ["aquarium-egg"],
    money: 1100
  },
  {
    id: "plesiosaur",
    name: "Plesiosaur",
    icon: "🐢",
    image: "img/Dinos/Plesiosaur.png",
    rarity: "Epic",
    hatchesFrom: ["aquarium-egg"],
    money: 910
  },
  {
    id: "spinosaur",
    name: "Spinosaur",
    icon: "🐊",
    image: "img/Dinos/Spinosaur.png",
    rarity: "Epic",
    hatchesFrom: ["desert-egg"],
    money: 1900
  },
  {
    id: "t-rex",
    name: "T-rex",
    icon: "🦖",
    image: "img/Dinos/Trex.png",
    rarity: "Epic",
    hatchesFrom: ["desert-egg"],
    money: 1900
  },
  {
    id: "black-raptor",
    name: "Black Raptor",
    icon: "🦅",
    image: "img/Dinos/BlackRaptor.png",
    rarity: "Epic",
    hatchesFrom: ["indo-egg"],
    money: 3000
  },
  {
    id: "white-raptor",
    name: "White Raptor",
    icon: "🦅",
    image: "img/Dinos/WhiteRaptor.png",
    rarity: "Epic",
    hatchesFrom: ["indo-egg"],
    money: 2900
  },
  {
    id: "d-rex",
    name: "D-Rex",
    icon: "🦖",
    image: "img/Dinos/Drex.png",
    rarity: "Legendary",
    hatchesFrom: ["mystic-egg"],
    money: 4520
  },
  {
    id: "vastatossaurus-rex",
    name: "Vastatossaurus-Rex",
    icon: "🦖",
    image: "img/Dinos/vastatossaurusRex.png",
    rarity: "Legendary",
    hatchesFrom: ["island-egg"],
    money: 9470
  },
  {
    id: "tapejara",
    name: "Tapejara",
    icon: "🦅",
    image: "img/Dinos/Tapejara.png",
    rarity: "Legendary",
    hatchesFrom: ["island-egg"],
    money: 7280
  },
  {
    id: "dryosaur",
    name: "Dryosaur",
    icon: "🦕",
    image: "img/Dinos/Dryosaur.png",
    rarity: "Legendary",
    hatchesFrom: ["island-egg"],
    money: 7800
  },
  {
    id: "styracosaur",
    name: "Styracosaur",
    icon: "🦏",
    image: "img/Dinos/Styracosaur.png",
    rarity: "Legendary",
    hatchesFrom: ["defensive-egg"],
    money: 12300
  },
  {
    id: "pachycephalosaurus",
    name: "Pachycephalosaurus",
    icon: "🐐",
    image: "img/Dinos/Pachycephalosaurus.png",
    rarity: "Legendary",
    hatchesFrom: ["defensive-egg"],
    money: 12000
  },
  {
    id: "diplodoco",
    name: "Diplodoco",
    icon: "🦕",
    image: "img/Dinos/Diplodoco.png",
    rarity: "Legendary",
    hatchesFrom: ["defensive-egg"],
    money: 10000
  },
  {
    id: "corytossaurus",
    name: "Corytossaurus",
    icon: "🦕",
    image: "img/Dinos/Corytossaurus.png",
    rarity: "Legendary",
    hatchesFrom: ["cave-egg"],
    money: 16400
  },
  {
    id: "majungasaurus",
    name: "Majungasaurus",
    icon: "🦖",
    image: "img/Dinos/Majungasaurus.png",
    rarity: "Legendary",
    hatchesFrom: ["cave-egg"],
    money: 18100
  },
  {
    id: "iguanodon",
    name: "Iguanodon",
    icon: "🦕",
    image: "img/Dinos/Iguanodon.png",
    rarity: "Legendary",
    hatchesFrom: ["cave-egg"],
    money: 15200
  },
  {
    id: "giganotosaurus",
    name: "Giganotosaurus",
    icon: "🦖",
    image: "img/Dinos/Giganotosaurus.png",
    rarity: "Legendary",
    hatchesFrom: ["giga-egg"],
    money: 21000
  },
  {
    id: "carcharodontosaurus",
    name: "Carcharodontosaurus",
    icon: "🦖",
    image: "img/Dinos/Carcharodontosaurus.png",
    rarity: "Legendary",
    hatchesFrom: ["giga-egg"],
    money: 25000
  },
  {
    id: "shantungosaurus",
    name: "shatungosaurus",
    icon: "🦕",
    image: "img/Dinos/Shantungosaurus.png",
    rarity: "Legendary",
    hatchesFrom: ["giga-egg"],
    money: 15000
  },
  {
    id: "giganotoraptor",
    name: "Gigantoraptor",
    icon: "🦅",
    image: "img/Dinos/Gigantoraptor.png",
    rarity: "Legendary",
    hatchesFrom: ["giganto-egg"],
    money: 42000
  },
  {
    id: "suchomimus",
    name: "Suchomimus",
    icon: "🐊",
    image: "img/Dinos/Suchomimus.png",
    rarity: "Legendary",
    hatchesFrom: ["giganto-egg"],
    money: 34000
  },
  {
    id: "allosaur",
    name: "Allosaur",
    icon: "🦖",
    image: "img/Dinos/Allosaur.png",
    rarity: "Legendary",
    hatchesFrom: ["giganto-egg"],
    money: 36000
  },
  {
    id: "kong",
    name: "Kong",
    icon: "🦍",
    image: "img/Dinos/Kong.png",
    rarity: "Mythic",
    hatchesFrom: ["winter-egg"],
    money: 49000
  },
  {
    id: "yutyrannus",
    name: "Yutyrannus",
    icon: "🦖",
    image: "img/Dinos/Yutyrannus.png",
    rarity: "Mythic",
    hatchesFrom: ["winter-egg"],
    money: 44000
  },
  {
    id: "apatosaur",
    name: "Apatosaur",
    icon: "🦕",
    image: "img/Dinos/Apatosaur.png",
    rarity: "Mythic",
    hatchesFrom: ["winter-egg"],
    money: 42000
  },
  {
    id: "siats",
    name: "Siats",
    icon: "🦖",
    image: "img/Dinos/Siats.png",
    rarity: "Mythic",
    hatchesFrom: ["siats-egg"],
    money: 62000
  },
  {
    id: "cryolophosaurus",
    name: "Cryolophosaurus",
    icon: "🦖",
    image: "img/Dinos/Cryolophosaurus.png",
    rarity: "Mythic",
    hatchesFrom: ["siats-egg"],
    money: 63000
  },
  {
    id: "acrocanthosaurus",
    name: "Acrocanthosaurus",
    icon: "🦖",
    image: "img/Dinos/Acrocanthosaurus.png",
    rarity: "Mythic",
    hatchesFrom: ["siats-egg"],
    money: 71000
  },
  {
    id: "diplocaulus",
    name: "Diplocaulus",
    icon: "🦎",
    image: "img/Dinos/Diplocaulus.png",
    rarity: "Mythic",
    hatchesFrom: ["bug-egg"],
    money: 102000
  },
  {
    id: "titanoboa",
    name: "Titanoboa",
    icon: "🐍",
    image: "img/Dinos/Titanoboa.png",
    rarity: "Mythic",
    hatchesFrom: ["bug-egg"],
    money: 91000
  },
  {
    id: "arthopleura",
    name: "Arthopleura",
    icon: "🐛",
    image: "img/Dinos/Arthopleura.png",
    rarity: "Mythic",
    hatchesFrom: ["bug-egg"],
    money: 97000
  },
  {
    id: "microraptor",
    name: "Microraptor",
    icon: "🦅",
    image: "img/Dinos/MicroRaptor.png",
    rarity: "Mythic",
    hatchesFrom: ["raptor-egg"],
    money: 128000
  },
  {
    id: "utahraptor",
    name: "Utahraptor",
    icon: "🦅",
    image: "img/Dinos/UtahRaptor.png",
    rarity: "Mythic",
    hatchesFrom: ["raptor-egg"],
    money: 120000
  },
  {
    id: "dakotaraptor",
    name: "Dakotaraptor",
    icon: "🦅",
    image: "img/Dinos/DakotaRaptor.png",
    rarity: "Mythic",
    hatchesFrom: ["raptor-egg"],
    money: 110000
  },
  {
    id: "kraken",
    name: "Kraken",
    icon: "🐙",
    image: "img/Dinos/Kraken.png",
    rarity: "Mythic",
    hatchesFrom: ["abyssal-egg"],
    money: 180000
  },
  {
    id: "ammonite",
    name: "Ammonite",
    icon: "🐚",
    image: "img/Dinos/Ammonite.png",
    rarity: "Mythic",
    hatchesFrom: ["abyssal-egg"],
    money: 135000
  },
  {
    id: "dunkleosteus",
    name: "Dunkleosteus",
    icon: "🐟",
    image: "img/Dinos/Dunkleosteus.png",
    rarity: "Mythic",
    hatchesFrom: ["abyssal-egg"],
    money: 150000
  },
  {
    id: "skull-crawler",
    name: "Skull Crawler",
    icon: "💀",
    image: "img/Dinos/SkullCrawler.png",
    rarity: "Mythic",
    hatchesFrom: ["skull-egg"],
    money: 270000
  },
  {
    id: "scary-rex",
    name: "Scary Rex",
    icon: "👹",
    image: "img/Dinos/ScaryRex.png",
    rarity: "Mythic",
    hatchesFrom: ["skull-egg"],
    money: 240000
  },
  {
    id: "prime-rex",
    name: "Prime Rex",
    icon: "🦖",
    image: "img/Dinos/PrimeRex.png",
    rarity: "Mythic",
    hatchesFrom: ["skull-egg"],
    money: 210000
  },
  {
    id: "ultimasaur",
    name: "Ultimasaur",
    icon: "🦖",
    image: "img/Dinos/Ultimasaur.png",
    rarity: "Limited",
    hatchesFrom: ["ultimate-egg"],
    money: 270000
  },
  {
    id: "storm-dragon",
    name: "Storm Dragon",
    icon: "🐉",
    image: "img/Dinos/StormDragon.png",
    rarity: "Limited",
    hatchesFrom: ["kaiju-egg"],
    money: 310000
  },
  {
    id: "atomic-titan",
    name: "Atomic Titan",
    icon: "☢️",
    image: "img/Dinos/AtomicTitan.png",
    rarity: "Limited",
    hatchesFrom: ["kaiju-egg"],
    money: 310000
  },
  {
    id: "tallneck",
    name: "Tallneck",
    icon: "☢️",
    image: "img/Dinos/Tallneck.png",
    rarity: "Limited",
    hatchesFrom: ["store"],
    money: 385000
  },
  {
    id: "jawstrider",
    name: "Jawstrider",
    icon: "☢️",
    image: "img/Dinos/Jawstrider.png",
    rarity: "Limited",
    hatchesFrom: ["store"],
    money: 385000
  },
];

const EGGS = [
  {
    id: "dino-egg",
    name: "Dino Egg",
    icon: "🥚",
    rarity: "Common",
    price: "$100",
    odds: [
      { dino: "Galimimus", chance: "25%" },
      { dino: "Dilofosaur", chance: "25%" },
      { dino: "Dodo", chance: "25%" },
      { dino: "Compsognathus", chance: "25%" }
    ]
  },
  {
    id: "big-egg",
    name: "Big Egg",
    icon: "🥚",
    rarity: "Common",
    price: "$200",
    odds: [
      { dino: "Brachiosaur", chance: "20%" },
      { dino: "Triceratops", chance: "40%" },
      { dino: "Galimimus", chance: "40%" }
    ]
  },
  {
    id: "rare-egg",
    name: "Rare Egg",
    icon: "🥚",
    rarity: "Uncommon",
    price: "$2,000",
    odds: [
      { dino: "Ankylosaurus", chance: "15%" },
      { dino: "Parasaur", chance: "30%" },
      { dino: "Stegosaur", chance: "35%" },
      { dino: "Therezinosaur", chance: "20%" }
    ]
  },
  {
    id: "swamp-egg",
    name: "Swamp Egg",
    icon: "🥚",
    rarity: "Uncommon",
    price: "$6,500",
    odds: [
      { dino: "Ankylosaurus", chance: "15%" },
      { dino: "Baryonyx", chance: "40%" },
      { dino: "Velociraptor", chance: "45%" }
    ]
  },
  {
    id: "frozen-egg",
    name: "Frozen Egg",
    icon: "🥚",
    rarity: "Rare",
    price: "$30,000",
    odds: [
      { dino: "Smilodon", chance: "30%" },
      { dino: "Therezinosaur", chance: "35%" },
      { dino: "Mammooth", chance: "35%" }
    ]
  },
  {
    id: "spike-egg",
    name: "Spike Egg",
    icon: "🥚",
    rarity: "Rare",
    price: "$150,000",
    odds: [
      { dino: "Baryonyx", chance: "20%" },
      { dino: "Carnotaurus", chance: "30%" },
      { dino: "Ceratosaur", chance: "50%" }
    ]
  },
  {
    id: "winged-egg",
    name: "Winged Egg",
    icon: "🥚",
    rarity: "Rare",
    price: "$450,000",
    odds: [
      { dino: "Quetzal", chance: "35%" },
      { dino: "Ptero", chance: "65%" }
    ]
  },
  {
    id: "aquarium-egg",
    name: "Aquarium Egg",
    icon: "🥚",
    rarity: "Epic",
    price: "$1,200,000",
    odds: [
      { dino: "Trilobite", chance: "15%" },
      { dino: "Megalodon", chance: "25%" },
      { dino: "Mosasaur", chance: "25%" },
      { dino: "Plesiosaur", chance: "35%" }
    ]
  },
  {
    id: "desert-egg",
    name: "Desert Egg",
    icon: "🥚",
    rarity: "Epic",
    price: "$3,700,000",
    odds: [
      { dino: "Ceratosaur", chance: "25%" },
      { dino: "Spinosaur", chance: "35%" },
      { dino: "T-rex", chance: "40%" }
    ]
  },
  {
    id: "indo-egg",
    name: "Indo Egg",
    icon: "🥚",
    rarity: "Epic",
    price: "$10,000,000",
    odds: [
      { dino: "Black Raptor", chance: "45%" },
      { dino: "White Raptor", chance: "55%" }
    ]
  },
  {
    id: "mystic-egg",
    name: "Mystic Egg",
    icon: "🥚",
    rarity: "Legendary",
    price: "$35,000,000",
    odds: [
      { dino: "D-Rex", chance: "100%" }
    ]
  },
  {
    id: "island-egg",
    name: "Island Egg",
    icon: "🥚",
    rarity: "Legendary",
    price: "$75,000,000",
    odds: [
      { dino: "Vastatossaurus-Rex", chance: "25%" },
      { dino: "Tapejara", chance: "35%" },
      { dino: "Dryosaur", chance: "40%" }
    ]
  },
  {
    id: "defensive-egg",
    name: "Defensive Egg",
    icon: "🥚",
    rarity: "Legendary",
    price: "$310,000,000",
    odds: [
      { dino: "Styracosaur", chance: "30%" },
      { dino: "Pachycephalosaurus", chance: "30%" },
      { dino: "Diplodoco", chance: "40%" }
    ]
  },
  {
    id: "cave-egg",
    name: "Cave Egg",
    icon: "🥚",
    rarity: "Legendary",
    price: "$750,000,000",
    odds: [
      { dino: "Corytossaurus", chance: "20%" },
      { dino: "Majungasaurus", chance: "40%" },
      { dino: "Iguanodon", chance: "40%" }
    ]
  },
  {
    id: "giga-egg",
    name: "Giga Egg",
    icon: "🥚",
    rarity: "Legendary",
    price: "$1,500,000,000",
    odds: [
      { dino: "Giganotosaurus", chance: "20%" },
      { dino: "Carcharodontosaurus", chance: "35%" },
      { dino: "shatungosaurus", chance: "45%" }
    ]
  },
  {
    id: "giganto-egg",
    name: "Giganto Egg",
    icon: "🌋",
    rarity: "Legendary",
    price: "$3,000,000,000",
    odds: [
      { dino: "Gigantoraptor", chance: "20%" },
      { dino: "Suchomimus", chance: "40%" },
      { dino: "Allosaur", chance: "40%" }
    ]
  },
  {
    id: "winter-egg",
    name: "Winter Egg",
    icon: "🌋",
    rarity: "Mythic",
    price: "$10,000,000,000",
    odds: [
      { dino: "Kong", chance: "20%" },
      { dino: "Yutyrannus", chance: "35%" },
      { dino: "Apatosaur", chance: "45%" }
    ]
  },
  {
    id: "siats-egg",
    name: "Siats Egg",
    icon: "🌋",
    rarity: "Mythic",
    price: "$50,000,000,000",
    odds: [
      { dino: "Siats", chance: "20%" },
      { dino: "Cryolophosaurus", chance: "40%" },
      { dino: "Acrocanthosaurus", chance: "40%" }
    ]
  },
  {
    id: "bug-egg",
    name: "Bug Egg",
    icon: "🌋",
    rarity: "Mythic",
    price: "$150,000,000,000",
    odds: [
      { dino: "Diplocaulus", chance: "20%" },
      { dino: "Titanoboa", chance: "40%" },
      { dino: "Arthopleura", chance: "40%" }
    ]
  },
  {
    id: "raptor-egg",
    name: "Raptor Egg",
    icon: "🌋",
    rarity: "Mythic",
    price: "$250,000,000,000",
    odds: [
      { dino: "Microraptor", chance: "20%" },
      { dino: "Utahraptor", chance: "35%" },
      { dino: "Dakotaraptor", chance: "45%" }
    ]
  },
  {
    id: "abyssal-egg",
    name: "Abyssal Egg",
    icon: "☄️",
    rarity: "Mythic",
    price: "$1,000,000,000,000",
    odds: [
      { dino: "Kraken", chance: "20%" },
      { dino: "Ammonite", chance: "45%" },
      { dino: "Dunkleosteus", chance: "45%" }
    ]
  },
  {
    id: "skull-egg",
    name: "Skull Egg",
    icon: "☄️",
    rarity: "Mythic",
    price: "$3,000,000,000,000",
    odds: [
      { dino: "Skull Crawler", chance: "20%" },
      { dino: "Scary Rex", chance: "35%" },
      { dino: "Prime Rex", chance: "45%" }
    ]
  },
  {
    id: "ultimate-egg",
    name: "Ultimate Egg",
    icon: "☄️",
    rarity: "Limited",
    price: "419 Robux",
    odds: [
      { dino: "Ultimasaur", chance: "100%" }
    ]
  },
  {
    id: "kaiju-egg",
    name: "Kaiju Egg",
    icon: "☄️",
    rarity: "Limited",
    price: "539 Robux",
    odds: [
      { dino: "Storm Dragon", chance: "50%" },
      { dino: "Atomic Titan", chance: "50%" }
    ]
  },
  {
    id: "store",
    name: "Store",
    icon: "☄️",
    rarity: "Limited",
    price: "749 Robux",
    odds: [
      { dino: "Tallneck", chance: "50%" },
      { dino: "Jawstrider", chance: "50%" }
    ]
  },
];

/* Display order of rarities (weakest to strongest) — used for sorting */
const RARITY_ORDER = ["Common", "Rare", "Epic", "Legendary", "Mythic"];
