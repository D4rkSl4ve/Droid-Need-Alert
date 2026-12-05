const BASE_DROIDS = [
  {
    "name": "Mouse",
    "classType": "Worker",
    "rarity": "Common"
  },
  {
    "name": "Pit",
    "classType": "Worker",
    "rarity": "Common"
  },
  {
    "name": "Gonk",
    "classType": "Worker",
    "rarity": "Common"
  },
  {
    "name": "Ion Probe",
    "classType": "Worker",
    "rarity": "Common"
  },
  {
    "name": "CB",
    "classType": "Astromech",
    "rarity": "Common"
  },
  {
    "name": "R3",
    "classType": "Astromech",
    "rarity": "Common"
  },
  {
    "name": "R5",
    "classType": "Astromech",
    "rarity": "Common"
  },
  {
    "name": "R8",
    "classType": "Astromech",
    "rarity": "Common"
  },
  {
    "name": "Quad Sentry",
    "classType": "Astromech",
    "rarity": "Common"
  },
  {
    "name": "Imperial Probe",
    "classType": "Battle",
    "rarity": "Common"
  },
  {
    "name": "B1 Battle",
    "classType": "Battle",
    "rarity": "Common"
  },
  {
    "name": "DRK-1 Probe",
    "classType": "Battle",
    "rarity": "Common"
  },
  {
    "name": "ID10",
    "classType": "Battle",
    "rarity": "Common"
  },
  {
    "name": "LFT-3R",
    "classType": "Battle",
    "rarity": "Common"
  },
  {
    "name": "BDX Explorer",
    "classType": "Worker",
    "rarity": "Rare"
  },
  {
    "name": "ARG",
    "classType": "Worker",
    "rarity": "Rare"
  },
  {
    "name": "Senate Hovercam",
    "classType": "Worker",
    "rarity": "Rare"
  },
  {
    "name": "B-U4D",
    "classType": "Worker",
    "rarity": "Rare"
  },
  {
    "name": "BAL-Core",
    "classType": "Worker",
    "rarity": "Rare"
  },
  {
    "name": "ROLL-R",
    "classType": "Worker",
    "rarity": "Rare"
  },
  {
    "name": "WHL-EX",
    "classType": "Worker",
    "rarity": "Rare"
  },
  {
    "name": "EG-58",
    "classType": "Worker",
    "rarity": "Rare"
  },
  {
    "name": "2BB",
    "classType": "Astromech",
    "rarity": "Rare"
  },
  {
    "name": "A-LT",
    "classType": "Astromech",
    "rarity": "Rare"
  },
  {
    "name": "R4",
    "classType": "Astromech",
    "rarity": "Rare"
  },
  {
    "name": "R9",
    "classType": "Astromech",
    "rarity": "Rare"
  },
  {
    "name": "ZRO-TEC",
    "classType": "Astromech",
    "rarity": "Rare"
  },
  {
    "name": "B1 Security",
    "classType": "Battle",
    "rarity": "Rare"
  },
  {
    "name": "NAV-EX",
    "classType": "Battle",
    "rarity": "Rare"
  },
  {
    "name": "Vect-Arm",
    "classType": "Battle",
    "rarity": "Rare"
  },
  {
    "name": "HOV-R",
    "classType": "Battle",
    "rarity": "Rare"
  },
  {
    "name": "BTL-R",
    "classType": "Battle",
    "rarity": "Rare"
  },
  {
    "name": "SA-5",
    "classType": "Protocol",
    "rarity": "Rare"
  },
  {
    "name": "Groundmech",
    "classType": "Worker",
    "rarity": "Epic"
  },
  {
    "name": "L0",
    "classType": "Worker",
    "rarity": "Epic"
  },
  {
    "name": "AMP Walker",
    "classType": "Worker",
    "rarity": "Epic"
  },
  {
    "name": "Sen-Tri",
    "classType": "Worker",
    "rarity": "Epic"
  },
  {
    "name": "Opti-Pod",
    "classType": "Worker",
    "rarity": "Epic"
  },
  {
    "name": "Gunrunner",
    "classType": "Worker",
    "rarity": "Epic"
  },
  {
    "name": "N-UL",
    "classType": "Worker",
    "rarity": "Epic"
  },
  {
    "name": "EGL",
    "classType": "Worker",
    "rarity": "Epic"
  },
  {
    "name": "KT",
    "classType": "Worker",
    "rarity": "Epic"
  },
  {
    "name": "STRD-3",
    "classType": "Worker",
    "rarity": "Epic"
  },
  {
    "name": "BB",
    "classType": "Astromech",
    "rarity": "Epic"
  },
  {
    "name": "R2",
    "classType": "Astromech",
    "rarity": "Epic"
  },
  {
    "name": "R6",
    "classType": "Astromech",
    "rarity": "Epic"
  },
  {
    "name": "Trak-R",
    "classType": "Astromech",
    "rarity": "Epic"
  },
  {
    "name": "Orb-Walker",
    "classType": "Astromech",
    "rarity": "Epic"
  },
  {
    "name": "Util-Tec",
    "classType": "Astromech",
    "rarity": "Epic"
  },
  {
    "name": "SCRP-R",
    "classType": "Astromech",
    "rarity": "Epic"
  },
  {
    "name": "MPH",
    "classType": "Battle",
    "rarity": "Epic"
  },
  {
    "name": "BI-Bit",
    "classType": "Battle",
    "rarity": "Epic"
  },
  {
    "name": "B1 Heavy",
    "classType": "Battle",
    "rarity": "Epic"
  },
  {
    "name": "B2 Super",
    "classType": "Battle",
    "rarity": "Epic"
  },
  {
    "name": "B2 Heavy",
    "classType": "Battle",
    "rarity": "Epic"
  },
  {
    "name": "Strike-Orb",
    "classType": "Battle",
    "rarity": "Epic"
  },
  {
    "name": "Haul-R",
    "classType": "Battle",
    "rarity": "Epic"
  },
  {
    "name": "LNG-Shot",
    "classType": "Battle",
    "rarity": "Epic"
  },
  {
    "name": "ARM-Core",
    "classType": "Battle",
    "rarity": "Epic"
  },
  {
    "name": "OPT-AR",
    "classType": "Battle",
    "rarity": "Epic"
  },
  {
    "name": "LOM",
    "classType": "Protocol",
    "rarity": "Epic"
  },
  {
    "name": "Proto-Roller",
    "classType": "Worker",
    "rarity": "Legendary"
  },
  {
    "name": "Mecha-Droid",
    "classType": "Worker",
    "rarity": "Legendary"
  },
  {
    "name": "Mono-WLKR",
    "classType": "Worker",
    "rarity": "Legendary"
  },
  {
    "name": "RO-TOR",
    "classType": "Worker",
    "rarity": "Legendary"
  },
  {
    "name": "FUS-3",
    "classType": "Worker",
    "rarity": "Legendary"
  },
  {
    "name": "JO9-4MN",
    "classType": "Worker",
    "rarity": "Legendary"
  },
  {
    "name": "PLNK",
    "classType": "Worker",
    "rarity": "Legendary"
  },
  {
    "name": "BB9",
    "classType": "Astromech",
    "rarity": "Legendary"
  },
  {
    "name": "R7",
    "classType": "Astromech",
    "rarity": "Legendary"
  },
  {
    "name": "QIK-Bit",
    "classType": "Astromech",
    "rarity": "Legendary"
  },
  {
    "name": "HV-EE",
    "classType": "Astromech",
    "rarity": "Legendary"
  },
  {
    "name": "B2-RP",
    "classType": "Battle",
    "rarity": "Legendary"
  },
  {
    "name": "Cyclo-Grav",
    "classType": "Battle",
    "rarity": "Legendary"
  },
  {
    "name": "Opti-STRK",
    "classType": "Battle",
    "rarity": "Legendary"
  },
  {
    "name": "ORB-XL",
    "classType": "Battle",
    "rarity": "Legendary"
  },
  {
    "name": "Tor-Q",
    "classType": "Battle",
    "rarity": "Legendary"
  },
  {
    "name": "PZ",
    "classType": "Protocol",
    "rarity": "Legendary"
  },
  {
    "name": "Snow Mouse",
    "classType": "Worker",
    "rarity": "Mythic"
  },
  {
    "name": "RIC",
    "classType": "Worker",
    "rarity": "Mythic"
  },
  {
    "name": "Loadlifter",
    "classType": "Worker",
    "rarity": "Mythic"
  },
  {
    "name": "LEP",
    "classType": "Worker",
    "rarity": "Mythic"
  },
  {
    "name": "RIC-1200",
    "classType": "Worker",
    "rarity": "Mythic"
  },
  {
    "name": "RIV-3T",
    "classType": "Worker",
    "rarity": "Mythic"
  },
  {
    "name": "LUG-G",
    "classType": "Worker",
    "rarity": "Mythic"
  },
  {
    "name": "LOW-MO",
    "classType": "Worker",
    "rarity": "Mythic"
  },
  {
    "name": "DRFT-R",
    "classType": "Astromech",
    "rarity": "Mythic"
  },
  {
    "name": "Cyclens",
    "classType": "Astromech",
    "rarity": "Mythic"
  },
  {
    "name": "MO-Trak",
    "classType": "Astromech",
    "rarity": "Mythic"
  },
  {
    "name": "TRI-TEK",
    "classType": "Astromech",
    "rarity": "Mythic"
  },
  {
    "name": "AXI-Pod",
    "classType": "Astromech",
    "rarity": "Mythic"
  },
  {
    "name": "ECG",
    "classType": "Astromech",
    "rarity": "Mythic"
  },
  {
    "name": "MO-TRO",
    "classType": "Astromech",
    "rarity": "Mythic"
  },
  {
    "name": "SKM-MR",
    "classType": "Astromech",
    "rarity": "Mythic"
  },
  {
    "name": "IG",
    "classType": "Battle",
    "rarity": "Mythic"
  },
  {
    "name": "KX",
    "classType": "Battle",
    "rarity": "Mythic"
  },
  {
    "name": "SRV-O",
    "classType": "Battle",
    "rarity": "Mythic"
  },
  {
    "name": "X-ONK",
    "classType": "Battle",
    "rarity": "Mythic"
  },
  {
    "name": "AX-L",
    "classType": "Battle",
    "rarity": "Mythic"
  },
  {
    "name": "TDA",
    "classType": "Protocol",
    "rarity": "Mythic"
  },
  {
    "name": "KL-NK",
    "classType": "Protocol",
    "rarity": "Mythic"
  },
  {
    "name": "DJ-R3X",
    "classType": "Worker",
    "rarity": "Iconic"
  },
  {
    "name": "D-0",
    "classType": "Worker",
    "rarity": "Iconic"
  },
  {
    "name": "BB-8",
    "classType": "Astromech",
    "rarity": "Iconic"
  },
  {
    "name": "R2-D2",
    "classType": "Astromech",
    "rarity": "Iconic"
  },
  {
    "name": "Chopper",
    "classType": "Astromech",
    "rarity": "Iconic"
  },
  {
    "name": "Mister Bones",
    "classType": "Battle",
    "rarity": "Iconic"
  },
  {
    "name": "IG-11 Marshal",
    "classType": "Battle",
    "rarity": "Iconic"
  },
  {
    "name": "WG-22",
    "classType": "Battle",
    "rarity": "Iconic"
  },
  {
    "name": "C-3P0",
    "classType": "Protocol",
    "rarity": "Iconic"
  },
  {
    "name": "Scourge Prime",
    "classType": "Protocol",
    "rarity": "Iconic"
  },
  {
    "name": "B1 Mercenary",
    "classType": "Battle",
    "rarity": "Iconic"
  },
  {
    "name": "C-3P0",
    "classType": "Protocol",
    "rarity": "Iconic"
  },
  {
    "name": "Scourge Prime",
    "classType": "Protocol",
    "rarity": "Iconic"
  }
];
