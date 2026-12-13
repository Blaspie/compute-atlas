window.atlasSites = [
  {
    "id": "stargate-abilene",
    "name": "Stargate Abilene",
    "operator": "OpenAI / Oracle / Crusoe",
    "place": "Abilene, TX",
    "country": "United States",
    "coords": [
      32.45,
      -99.74
    ],
    "status": "operational",
    "description": "Oracle says the original Stargate campus is nearly complete and was used to train Astra-6. Its November update did not give a new MW breakdown.",
    "power": {
      "mw": {
        "operational": 900,
        "construction": 300
      },
      "url": "https://www.crusoe.ai/resources/newsroom/crusoe-announces-new-900-mw-ai-factory-campus-in-abilene-texas-to-support-microsoft-ai-infrastructure",
      "note": "Oracle reported 75% of the original campus delivered in September 2026. The split applies that share to Crusoe’s 1.2 GW figure. The adjacent Microsoft project is separate."
    },
    "source": {
      "publisher": "Oracle",
      "date": "2026-11-20",
      "url": "https://www.oracle.com/news/announcement/oracle-statement-2026-11-20/"
    },
    "aliases": "Stargate I Texas Lancium Astra-6"
  },
  {
    "id": "colossus",
    "name": "Colossus 1",
    "operator": "SpaceXSI (xAI)",
    "place": "Memphis, TN",
    "country": "United States",
    "coords": [
      35.07,
      -90.08
    ],
    "status": "operational",
    "description": "The flagship Memphis training cluster powers Grok and provides computing capacity to Anthropic. SpaceX reported 1.7 GW of nameplate compute across its data centers at the end of September 2026, citing continued Colossus II buildout.",
    "scale": {
      "label": "Reported installed accelerators",
      "value": "220,000+ GPUs"
    },
    "power": {
      "mw": {
        "operational": 130
      },
      "url": "https://www.sec.gov/Archives/edgar/data/1181412/000162828026036936/spaceexplorationtechnologi.htm",
      "note": "The first cluster accounts for 130 MW of documented compute power. The 1.7 GW figure covers multiple sites and has no campus-level split."
    },
    "source": {
      "publisher": "SpaceX Q3 SEC filing",
      "date": "2026-10-20",
      "url": "https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm"
    },
    "aliases": "Colossus I Tennessee SpaceX Anthropic Grok SpaceXAI"
  },
  {
    "id": "hyperion",
    "name": "Hyperion",
    "operator": "Meta",
    "place": "Richland Parish, LA",
    "country": "United States",
    "coords": [
      32.47,
      -91.6
    ],
    "status": "construction",
    "description": "Meta is building a multibuilding campus in northeast Louisiana to support its AI infrastructure. The project is being developed with funds managed by Blue Owl Capital.",
    "power": {
      "mw": {
        "construction": 2000,
        "planned": 3000
      },
      "url": "https://www.hochtief.com/news-media/press-releases/press-release/expanded-meta-data-center-creates-more-jobs-and-opportunity-in-richland-parish-louisiana",
      "note": "The contractor reported an original build of roughly 2 GW of IT capacity and an expansion to 5 GW. The 3 GW increment is shown as planned."
    },
    "source": {
      "publisher": "Meta",
      "date": "2025-10-21",
      "url": "https://about.fb.com/news/2025/10/meta-blue-owl-capital-develop-hyperion-data-center/"
    },
    "aliases": "Louisiana Holly Ridge Rayville Delhi"
  },
  {
    "id": "fairwater-wi",
    "name": "Fairwater Wisconsin",
    "operator": "Microsoft",
    "place": "Mount Pleasant, WI",
    "country": "United States",
    "coords": [
      42.7,
      -87.92
    ],
    "status": "operational",
    "description": "The first Mount Pleasant Fairwater facility is operational. Microsoft is building an adjacent second facility and expects it to be completed in 2028.",
    "source": {
      "publisher": "Microsoft",
      "date": "2026-06-23",
      "url": "https://news.microsoft.com/source/2026/06/23/microsoft-completes-construction-on-first-datacenter-facility-in-mount-pleasant-wisconsin/"
    },
    "aliases": "Racine Wisconsin Azure",
    "power": {
      "mw": {
        "operational": 369,
        "construction": 368,
        "planned": 1610
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/microsoft-fairwater-wisconsin",
      "note": "Epoch projects 737 MW of IT capacity in the first two facilities and another 1,610 MW in buildings 3–9."
    }
  },
  {
    "id": "rainier",
    "name": "Project Rainier · Indiana",
    "operator": "Amazon Web Services",
    "place": "New Carlisle, IN",
    "country": "United States",
    "coords": [
      41.71,
      -86.51
    ],
    "status": "operational",
    "description": "New Carlisle hosts a major part of AWS’s distributed Trainium2 cluster, which Anthropic uses to train and serve Claude. AWS reports accelerator counts for Rainier as a whole.",
    "source": {
      "publisher": "AWS",
      "date": "2025-11-03",
      "url": "https://aws.amazon.com/blogs/aws/aws-weekly-roundup-project-rainier-online-amazon-nova-amazon-bedrock-and-more-november-3-2025/"
    },
    "aliases": "AWS Amazon Anthropic Claude Indiana Project Rainier New Carlisle",
    "power": {
      "mw": {
        "operational": 1037,
        "construction": 888
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/anthropic-amazon-new-carlisle",
      "note": "Epoch estimates 1,037 MW of operating IT load in New Carlisle and 888 MW more in its tracked expansion."
    }
  },
  {
    "id": "meta-el-paso",
    "name": "Meta El Paso",
    "operator": "Meta",
    "place": "El Paso, TX",
    "country": "United States",
    "coords": [
      31.81,
      -106.42
    ],
    "status": "construction",
    "description": "Texas regulators approved the neighboring McCloud power plant to supply Meta’s El Paso AI campus. Meta expects the first data center capacity in 2028.",
    "scale": {
      "label": "Announced campus capacity",
      "value": "1 GW"
    },
    "power": {
      "mw": {
        "construction": 1000
      },
      "url": "https://about.fb.com/news/2026/07/meta-announces-new-venture-with-blackrock-to-develop-data-center-in-el-paso/",
      "note": "Meta’s announced campus capacity. The 366 MW McCloud generation project supplies the campus and is excluded from the total."
    },
    "source": {
      "publisher": "Data Center Dynamics",
      "date": "2026-12-07",
      "url": "https://www.datacenterdynamics.com/en/news/texas-puc-approves-366mw-natural-gas-facility-for-up-to-1gw-meta-data-center-in-el-paso-texas/"
    },
    "aliases": "Texas"
  },
  {
    "id": "polaris-1",
    "name": "Polaris Forge 1",
    "operator": "Applied Digital / CoreWeave",
    "place": "Ellendale, ND",
    "country": "United States",
    "coords": [
      46,
      -98.53
    ],
    "status": "operational",
    "description": "The first two data center buildings are operational at Applied Digital’s Ellendale campus. A third building is under construction for CoreWeave.",
    "scale": {
      "label": "First operational building",
      "value": "100 MW"
    },
    "power": {
      "mw": {
        "operational": 250,
        "construction": 150
      },
      "url": "https://ir.applieddigital.com/sec-filings/all-sec-filings/content/0001144879-26-000059/apld-20260831.htm",
      "note": "In October 2026 Applied Digital reported that the first 100 MW building and second 150 MW building had reached capacity. A third 150 MW building was under construction."
    },
    "source": {
      "publisher": "Applied Digital",
      "date": "2026-10-07",
      "url": "https://ir.applieddigital.com/sec-filings/all-sec-filings/content/0001144879-26-000057/apldq127earningsrelease.htm"
    },
    "aliases": "North Dakota"
  },
  {
    "id": "stargate-michigan",
    "name": "Stargate Michigan",
    "operator": "Oracle / Related Digital / OpenAI",
    "place": "Saline Township, MI",
    "country": "United States",
    "coords": [
      42.13,
      -83.83
    ],
    "status": "construction",
    "description": "Construction is underway on a Stargate AI campus in Washtenaw County. OpenAI has described the campus as a project of more than one gigawatt.",
    "power": {
      "mw": {
        "construction": 1000
      },
      "url": "https://openai.com/index/expanding-stargate-to-michigan/",
      "note": "OpenAI described the campus as more than 1 GW. The map uses 1,000 MW as the disclosed lower bound."
    },
    "source": {
      "publisher": "Oracle",
      "date": "2026-09-28",
      "url": "https://www.oracle.com/news/announcement/blog/one-million-union-craft-hours-building-michigans-future-2026-09-28/"
    },
    "aliases": "Michigan Saline Washtenaw"
  },
  {
    "id": "fairwater-ga",
    "name": "Fairwater Atlanta",
    "operator": "Microsoft",
    "place": "Fayetteville, GA",
    "country": "United States",
    "coords": [
      33.46,
      -84.53
    ],
    "status": "operational",
    "description": "Microsoft’s Fairwater AI installation in Fayetteville connects to the Wisconsin site as part of a distributed training system.",
    "source": {
      "publisher": "Microsoft Azure",
      "date": "2025-12-09",
      "url": "https://azure.microsoft.com/en-us/blog/microsofts-commitment-to-supporting-cloud-infrastructure-demand-in-the-united-states/"
    },
    "aliases": "Georgia Atlanta metro Fayette County Azure",
    "power": {
      "mw": {
        "operational": 636
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/microsoft-fairwater-atlanta",
      "note": "Estimated operating IT capacity at the Fayetteville site. The figure covers this location within Microsoft’s distributed AI infrastructure."
    }
  },
  {
    "id": "project-jupiter",
    "name": "Project Jupiter",
    "operator": "Oracle / OpenAI",
    "place": "Santa Teresa, NM",
    "country": "United States",
    "coords": [
      31.9,
      -106.68
    ],
    "status": "construction",
    "description": "Clayco and Kiewit have finished the structural frames of three of the four data centers at Oracle’s Stargate campus near Santa Teresa. The first topped out in October, followed by buildings B and C.",
    "source": {
      "publisher": "Data Center Dynamics",
      "date": "2026-12-11",
      "url": "https://www.datacenterdynamics.com/en/news/two-more-buildings-topped-out-at-project-jupiter-campus-in-new-mexico/"
    },
    "aliases": "Stargate New Mexico Santa Teresa Doña Ana County Oracle OpenAI Project Miner STACK Clayco Kiewit",
    "power": {
      "mw": {
        "construction": 1750
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/openai-stargate-new-mexico",
      "note": "Epoch’s projected IT capacity for the campus development. This figure covers the data center equipment load."
    }
  },
  {
    "id": "meta-lebanon",
    "name": "Meta Lebanon",
    "operator": "Meta",
    "place": "Lebanon, IN",
    "country": "United States",
    "coords": [
      40.05,
      -86.47
    ],
    "status": "construction",
    "description": "Meta broke ground on a campus designed for AI and other workloads at the LEAP district in Boone County.",
    "scale": {
      "label": "Design capacity",
      "value": "1 GW"
    },
    "power": {
      "mw": {
        "construction": 1000
      },
      "note": "Meta’s design capacity for the campus under construction."
    },
    "source": {
      "publisher": "Meta",
      "date": "2026-02-11",
      "url": "https://about.fb.com/news/2026/02/metas-new-data-center-lebanon-indiana-marks-milestone-ai-investment/"
    },
    "aliases": "Indiana LEAP"
  },
  {
    "id": "core-scientific-denton",
    "name": "Core Scientific Denton",
    "operator": "Core Scientific / CoreWeave",
    "place": "Denton, TX",
    "country": "United States",
    "coords": [
      33.21,
      -97.2
    ],
    "status": "operational",
    "description": "Core Scientific reported that its conversion of the Denton mining campus for CoreWeave was substantially complete. It was billing for about 260 MW by November 5.",
    "power": {
      "mw": {
        "operational": 260
      },
      "note": "Approximate capacity in billing for the initial CoreWeave conversion, as reported by Core Scientific in November."
    },
    "source": {
      "publisher": "Core Scientific (SEC filing)",
      "date": "2026-11-05",
      "url": "https://www.sec.gov/Archives/edgar/data/1839341/000183934126000028/q3fy26earningsdeckvfinal.htm"
    },
    "aliases": "Texas Dallas"
  },
  {
    "id": "meta-tulsa",
    "name": "Meta Tulsa",
    "operator": "Meta",
    "place": "Tulsa, OK",
    "country": "United States",
    "coords": [
      36.16,
      -95.96
    ],
    "status": "construction",
    "description": "Meta broke ground on its first Oklahoma data center, a campus designed to support AI workloads.",
    "source": {
      "publisher": "Meta",
      "date": "2026-04-21",
      "url": "https://about.fb.com/news/2026/04/breaking-ground-new-ai-optimized-data-center-tulsa-oklahoma/"
    },
    "aliases": "Oklahoma"
  },
  {
    "id": "stargate-milam",
    "name": "Stargate Milam County",
    "operator": "SB Energy / OpenAI",
    "place": "Burlington, TX",
    "country": "United States",
    "coords": [
      31.01,
      -97.01
    ],
    "status": "construction",
    "description": "SB Energy started construction in April on two AI buildings leased to an OpenAI affiliate. The Milam County project is also known as Freebird.",
    "power": {
      "mw": {
        "construction": 753
      },
      "note": "SB Energy reports 308 MW and 445 MW of critical IT load for the two buildings. OpenAI’s earlier 1.2 GW announcement covered the broader campus."
    },
    "source": {
      "publisher": "SB Energy (SEC filing)",
      "date": "2026-11-19",
      "url": "https://www.sec.gov/Archives/edgar/data/2133037/000162828026075026/sbenergy-sx1a3.htm"
    },
    "aliases": "Burlington Freebird Rockdale Texas Milam County Stargate"
  },
  {
    "id": "stratos",
    "name": "Wonder Valley Utah · Stratos",
    "operator": "O’Leary Digital",
    "place": "Box Elder County, UT",
    "country": "United States",
    "coords": [
      41.82,
      -112.68
    ],
    "status": "planned",
    "description": "O’Leary Digital proposes a phased AI and cloud campus with dedicated on-site generation in the Stratos Project Area in Hansel Valley. The development is in planning and permitting.",
    "source": {
      "publisher": "Military Installation Development Authority",
      "date": null,
      "url": "https://www.midaut.org/stratos"
    },
    "aliases": "Stratos Project Hansel Valley MIDA O'Leary Oleary",
    "power": {
      "mw": {
        "planned": 5500
      },
      "estimate": "Developer projection",
      "url": "https://www.olearydigital.ai/",
      "note": "The developer’s full-buildout concept specifies 55 buildings per campus at 100 MW of IT load each. Phase 1 accounts for up to 1,000 MW of that load. The separate 7,500 MW figure describes on-site power generation."
    }
  },
  {
    "id": "google-wilbarger",
    "name": "Google Wilbarger County",
    "operator": "Google",
    "place": "Wilbarger County, TX",
    "country": "United States",
    "coords": [
      34.09,
      -99.17
    ],
    "status": "construction",
    "description": "Google confirmed construction of a new data center near Vernon as part of its Texas cloud and AI infrastructure investment.",
    "source": {
      "publisher": "Google",
      "date": "2026-02-24",
      "url": "https://blog.google/innovation-and-ai/infrastructure-and-cloud/global-network/data-center-wilbarger-county/"
    },
    "aliases": "Texas Vernon"
  },
  {
    "id": "lighthouse",
    "name": "Project Lighthouse",
    "operator": "Vantage / Oracle / OpenAI",
    "place": "Port Washington, WI",
    "country": "United States",
    "coords": [
      43.42,
      -87.88
    ],
    "status": "construction",
    "description": "Vantage is building the Wisconsin Stargate campus for Oracle and OpenAI. The four-building campus is designed to provide close to one gigawatt of AI capacity.",
    "power": {
      "mw": {
        "construction": 902
      },
      "url": "https://vantage-dc.com/data-center-locations/north-america/port-washington-wisconsin",
      "note": "Vantage reports a combined 902 MW for the four buildings in this development."
    },
    "source": {
      "publisher": "Vantage Data Centers",
      "date": "2026-04-27",
      "url": "https://vantage-dc.com/news/port-washington-saukville-education-foundation-finds-new-life-with-225000-commitment-from-vantage-data-centers-oracle-and-openai/"
    },
    "aliases": "Wisconsin Stargate"
  },
  {
    "id": "nebius-vineland",
    "name": "Nebius Vineland",
    "operator": "Nebius / DataOne",
    "place": "Vineland, NJ",
    "country": "United States",
    "coords": [
      39.47,
      -74.99
    ],
    "status": "operational",
    "description": "Nebius delivered additional capacity to Microsoft through November. The remaining deliveries are now scheduled for Q2 2027.",
    "scale": {
      "label": "Announced expansion potential",
      "value": "300 MW"
    },
    "source": {
      "publisher": "Nebius (SEC filing)",
      "date": "2026-11-12",
      "url": "https://www.sec.gov/Archives/edgar/data/1513845/000110465926126008/tm2629571d1_ex99-2.htm"
    },
    "aliases": "New Jersey Microsoft",
    "power": {
      "mw": {
        "operational": 50
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/microsoft-nebius-new-jersey",
      "note": "Epoch’s 50 MW estimate covers the initial installation. Nebius has not disclosed MW for the latest deliveries. The 300 MW design is an expansion ceiling."
    }
  },
  {
    "id": "condor-galaxy-1",
    "name": "Condor Galaxy 1",
    "operator": "Cerebras / G42",
    "place": "Santa Clara, CA",
    "country": "United States",
    "coords": [
      37.35,
      -121.96
    ],
    "status": "operational",
    "description": "Cerebras brought the first Condor Galaxy system online at the Colovore facility in Santa Clara and made it available to customers training generative models.",
    "source": {
      "publisher": "Cerebras",
      "date": "2023-07-20",
      "url": "https://www.cerebras.ai/blog/introducing-condor-galaxy-1-a-4-exaflop-supercomputer-for-generative-ai"
    },
    "aliases": "CG-1 California Bay Area Colovore"
  },
  {
    "id": "monarch",
    "name": "Monarch Compute Campus",
    "operator": "Nscale / Anthropic",
    "place": "Mason County, WV",
    "country": "United States",
    "coords": [
      38.9,
      -82.1
    ],
    "status": "construction",
    "description": "Nscale announced a staged construction pause on December 9 while it seeks financing. Crews had already begun work on the campus near Point Pleasant, where Anthropic has contracted for GPU capacity.",
    "power": {
      "mw": {
        "construction": 1370
      },
      "estimate": "Developer projection",
      "url": "https://www.sec.gov/Archives/edgar/data/2110365/000119312526458722/ck0002110365-20261112.htm",
      "note": "Phase one remains in Building during the staged pause. Nscale specifies 1,370 MW of IT capacity within 2 GW of gross power. Later expansion is excluded."
    },
    "source": {
      "publisher": "WV MetroNews",
      "date": "2026-12-09",
      "url": "https://wvmetronews.com/2026/12/09/nscale-temporarily-pausing-construction-at-sprawling-monarch-compute-campus-as-company-seeks-to-finalize-financing-for-data-centers/"
    },
    "aliases": "West Virginia Point Pleasant"
  },
  {
    "id": "tembo",
    "name": "Project Tembo",
    "operator": "Google",
    "place": "Laramie County, WY",
    "country": "United States",
    "coords": [
      41.07,
      -104.83
    ],
    "status": "planned",
    "description": "Google has filed site plans for a large campus south of Cheyenne. Work on separate power infrastructure does not establish a start on the data center itself.",
    "power": {
      "mw": {
        "planned": 590
      },
      "note": "The signed utility agreement covers up to 590 MW of dedicated grid service. This figure covers only the grid-connected portion of the proposed campus."
    },
    "source": {
      "publisher": "Black Hills Corp.",
      "date": "2026-10-06",
      "url": "https://ir.blackhillscorp.com/news-releases/news-release-details/black-hills-corp-executes-definitive-agreements-serve-googles"
    },
    "aliases": "Wyoming Cheyenne Project Jade"
  },
  {
    "id": "stack-hillsboro",
    "name": "STACK Hillsboro POR03",
    "operator": "STACK Infrastructure",
    "place": "Hillsboro, OR",
    "country": "United States",
    "coords": [
      45.55,
      -122.93
    ],
    "status": "operational",
    "description": "STACK operates three buildings at its Hillsboro campus for AI, machine learning, and cloud workloads. Two more buildings are planned.",
    "scale": {
      "label": "Operating critical capacity",
      "value": "72 MW"
    },
    "power": {
      "mw": {
        "operational": 72,
        "planned": 96
      },
      "note": "Buildings A–C provide 72 MW of operating critical capacity. Buildings E and F add 96 MW of planned critical capacity. STACK lists another 25 MW at Building D with near-term availability."
    },
    "source": {
      "publisher": "STACK Infrastructure",
      "date": null,
      "url": "https://www.stackinfra.com/locations/americas/portland/por03/"
    },
    "aliases": "Portland Oregon"
  },
  {
    "id": "colossus-2",
    "name": "Colossus II",
    "operator": "SpaceXSI (xAI)",
    "place": "Memphis, TN / Southaven, MS",
    "country": "United States",
    "coords": [
      35.003,
      -90.05
    ],
    "status": "operational",
    "description": "The Memphis–Southaven campus now receives grid power directly from the Tennessee Valley Authority. It includes Macrohard, Macroharder, Minihard, Gun Range and Project Spam.",
    "power": {
      "mw": {
        "operational": 1246,
        "construction": 530
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/colossus-2",
      "note": "Epoch AI estimates 1,246 MW of IT capacity in service and another 265 MW each for Gun Range and Project Spam. Its 1,776 MW projection includes all five buildings. The grid connection adds no separate IT load."
    },
    "source": {
      "publisher": "Data Center Dynamics",
      "date": "2026-12-01",
      "url": "https://www.datacenterdynamics.com/en/news/tennessee-valley-authority-connects-spacexsis-12gw-colossus-2-data-center-to-its-grid/"
    },
    "aliases": "Colossus 2 Macrohard Macroharder Macrohardrr Minihard Gun Range Project Spam Hormel Tennessee Mississippi Tulane Stateline Grok Anthropic Cursor SpaceXAI Reflection TVA"
  },
  {
    "id": "crusoe-microsoft-abilene",
    "name": "Crusoe Abilene · Microsoft",
    "operator": "Crusoe / Microsoft",
    "place": "Abilene, TX",
    "country": "United States",
    "coords": [
      32.48,
      -99.75
    ],
    "status": "construction",
    "description": "Crusoe is building a dedicated Microsoft AI campus on land next to the original Stargate Abilene campus.",
    "power": {
      "mw": {
        "construction": 900
      },
      "url": "https://www.crusoe.ai/resources/newsroom/crusoe-announces-new-900-mw-ai-factory-campus-in-abilene-texas-to-support-microsoft-ai-infrastructure",
      "note": "Announced capacity of the second Abilene campus."
    },
    "source": {
      "publisher": "Crusoe",
      "date": "2026-07-15",
      "url": "https://www.crusoe.ai/resources/newsroom/crusoe-and-lancium-announce-1-gigawatt-ai-data-center-campus-in-childress-texas"
    },
    "aliases": "Texas Azure Lancium"
  },
  {
    "id": "crusoe-childress",
    "name": "Childress AI Campus",
    "operator": "Crusoe / Lancium",
    "place": "Childress, TX",
    "country": "United States",
    "coords": [
      34.43,
      -100.23
    ],
    "status": "planned",
    "description": "Crusoe and Lancium announced a 270-acre campus for training or inference with an expected construction start in the third quarter of 2026.",
    "power": {
      "mw": {
        "planned": 1000
      },
      "note": "Grid-connected capacity at full buildout."
    },
    "source": {
      "publisher": "Crusoe",
      "date": "2026-07-15",
      "url": "https://www.crusoe.ai/resources/newsroom/crusoe-and-lancium-announce-1-gigawatt-ai-data-center-campus-in-childress-texas"
    },
    "aliases": "Texas AI factory"
  },
  {
    "id": "google-armstrong",
    "name": "Project Llano",
    "operator": "Google / Crusoe",
    "place": "Claude, TX",
    "country": "United States",
    "coords": [
      35.11,
      -101.36
    ],
    "status": "construction",
    "description": "Crusoe broke ground on Google’s Armstrong County AI campus in June 2025. The site is designed to connect directly to the Serena Goodnight wind farm.",
    "power": {
      "mw": {
        "construction": 900
      },
      "url": "https://www.crusoe.ai/resources/blog/crusoes-2025-impact-report",
      "note": "Crusoe’s published capacity for its Claude campus."
    },
    "source": {
      "publisher": "Crusoe",
      "date": "2026-10-09",
      "url": "https://www.crusoe.ai/resources/blog/building-community-in-texas"
    },
    "aliases": "Armstrong County Amarillo Texas Goodnight Project Llano"
  },
  {
    "id": "stargate-lordstown",
    "name": "Stargate Lordstown",
    "operator": "SoftBank / OpenAI",
    "place": "Lordstown, OH",
    "country": "United States",
    "coords": [
      41.17,
      -80.86
    ],
    "status": "construction",
    "description": "SoftBank broke ground on this Ohio Stargate site, where it plans to deploy an advanced data center design.",
    "source": {
      "publisher": "SoftBank Group",
      "date": "2025-09-23",
      "url": "https://group.softbank/en/news/press/20250924"
    },
    "aliases": "Ohio Trumbull County",
    "power": {
      "mw": {
        "construction": 214
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/openai-stargate-lordstown",
      "note": "Epoch’s projected IT load for the Lordstown development underway."
    }
  },
  {
    "id": "sbenergy-borden",
    "name": "SB Energy Borden County",
    "operator": "SB Energy",
    "place": "Borden County, TX",
    "country": "United States",
    "coords": [
      32.74,
      -101.43
    ],
    "status": "planned",
    "description": "SB Energy has secured land and a grid connection agreement for the Borden County campus. Permitting and lease negotiations are underway.",
    "power": {
      "mw": {
        "planned": 836
      },
      "estimate": "Developer projection",
      "note": "Proposed critical IT load in SB Energy’s November filing. The developer has yet to announce a tenant."
    },
    "source": {
      "publisher": "SB Energy (SEC filing)",
      "date": "2026-11-19",
      "url": "https://www.sec.gov/Archives/edgar/data/2133037/000162828026075026/sbenergy-sx1a3.htm"
    },
    "aliases": "Texas"
  },
  {
    "id": "meta-prometheus",
    "name": "Prometheus",
    "operator": "Meta",
    "place": "New Albany, OH",
    "country": "United States",
    "coords": [
      40.08,
      -82.76
    ],
    "status": "operational",
    "description": "Meta trained its Muse Wonder models at this Ohio supercluster. Epoch’s November update attributes the latest increase in operating capacity to additional halls served by the Socrates power plants.",
    "source": {
      "publisher": "Meta",
      "date": "2026-10-19",
      "url": "https://datacenters.atmeta.com/2026/10/new-albany-where-ohios-community-spirit-meets-the-frontier-of-ai/"
    },
    "aliases": "Ohio Columbus Muse Wonder supercluster",
    "power": {
      "mw": {
        "operational": 676,
        "construction": 64,
        "planned": 282
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/meta-prometheus",
      "note": "Epoch estimates 676 MW of IT capacity in service and 64 MW for building 13. Later deliveries account for the remaining 282 MW."
    }
  },
  {
    "id": "meta-cheyenne",
    "name": "Meta Cheyenne",
    "operator": "Meta",
    "place": "Cheyenne, WY",
    "country": "United States",
    "coords": [
      41.12,
      -104.74
    ],
    "status": "operational",
    "description": "Meta broke ground on the Cheyenne AI campus in 2024. Epoch estimates the first two buildings are now operating.",
    "source": {
      "publisher": "Meta",
      "date": "2024-07-02",
      "url": "https://datacenters.atmeta.com/2024/07/hello-cheyenne/"
    },
    "aliases": "Wyoming Laramie County",
    "power": {
      "mw": {
        "operational": 152,
        "planned": 55
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/meta-cheyenne",
      "note": "Estimated IT load of the first two buildings and the projected increase from further buildings."
    }
  },
  {
    "id": "nebius-independence",
    "name": "Nebius Independence",
    "operator": "Nebius",
    "place": "Independence, MO",
    "country": "United States",
    "coords": [
      39.087,
      -94.34
    ],
    "status": "construction",
    "description": "Nebius broke ground in May on the first of four buildings. In November it reported a 300 MW increase to 1.1 GW of contracted power, with first capacity expected in 2027.",
    "power": {
      "mw": {
        "planned": 1200
      },
      "estimate": "Developer projection",
      "url": "https://nebius.com/independencemo",
      "note": "The full facility design combines 800 MW of utility power with 400 MW of planned on-site generation. The 1.1 GW contracted figure overlaps this design. Phase sizes are undisclosed."
    },
    "source": {
      "publisher": "Nebius (SEC filing)",
      "date": "2026-11-12",
      "url": "https://www.sec.gov/Archives/edgar/data/1513845/000110465926126008/tm2629571d1_ex99-2.htm"
    },
    "aliases": "Missouri Kansas City Jackson County"
  },
  {
    "id": "polaris-2",
    "name": "Polaris Forge 2",
    "operator": "Applied Digital",
    "place": "Harwood, ND",
    "country": "United States",
    "coords": [
      46.98,
      -96.88
    ],
    "status": "operational",
    "description": "Applied Digital completed the fit-out of its first 25 MW hall and declared it ready for service in November. The remaining halls are still in development.",
    "power": {
      "mw": {
        "operational": 25,
        "construction": 275
      },
      "url": "https://ir.applieddigital.com/sec-filings/all-sec-filings/content/0001144879-26-000059/apld-20260831.htm",
      "note": "Online counts the 25 MW ready for customer use. It is part of the 75 MW that passed base building tests. The campus has two 150 MW buildings."
    },
    "source": {
      "publisher": "Applied Digital",
      "date": "2026-11-24",
      "url": "https://ir.applieddigital.com/news-events/press-releases/detail/166/applied-digital-achieves-initial-25-mw-ready-for-service-in"
    },
    "aliases": "North Dakota Fargo"
  },
  {
    "id": "delta-forge-1",
    "name": "Delta Forge 1",
    "operator": "Applied Digital",
    "place": "Boyce, LA",
    "country": "United States",
    "coords": [
      31.39,
      -92.67
    ],
    "status": "construction",
    "description": "Applied Digital priced $1.49 billion in financing for one of the two 150 MW buildings under construction for a hyperscale customer in Rapides Parish.",
    "power": {
      "mw": {
        "construction": 300
      },
      "note": "Critical IT load across the two buildings. The utility supply rating is 430 MW.",
      "url": "https://ir.applieddigital.com/sec-filings/all-sec-filings/content/0001144879-26-000059/apld-20260831.htm"
    },
    "source": {
      "publisher": "Applied Digital",
      "date": "2026-12-08",
      "url": "https://ir.applieddigital.com/news-events/press-releases/detail/168/applied-digital-announces-pricing-of-1-49-billion-of"
    },
    "aliases": "Louisiana Alexandria Rapides Parish"
  },
  {
    "id": "spacex-starbase",
    "name": "SpaceX Starbase",
    "operator": "SpaceX",
    "place": "Starbase, TX",
    "country": "United States",
    "coords": [
      25.927,
      -97.371
    ],
    "status": "construction",
    "description": "SpaceX says its conventional AI training cluster is under construction. Its November filing describes a separate proposed cluster called Starmind for training with space-optimized GPUs. Neither has a published IT load.",
    "source": {
      "publisher": "SpaceX permit filing",
      "date": "2026-11-13",
      "url": "https://assets.bwbx.io/documents/users/iqjWHBFdfxIU/rH57J6twEXVQ/v0"
    },
    "aliases": "SpaceXAI xAI Cameron County Brownsville Boca Chica Garcia 40193 TX 4 Starmind SpaceXSI",
    "scale": {
      "label": "Proposed fuel cell generation",
      "value": "4.3 GW"
    }
  },
  {
    "id": "cochise-191",
    "name": "SpaceX Cochise Supercompute Campus",
    "operator": "SpaceX / Tombstone Resources",
    "place": "Cochise, AZ",
    "country": "United States",
    "coords": [
      32.067,
      -109.884
    ],
    "status": "planned",
    "description": "On December 9, Cochise County granted conditional special use approval for the original 747 acres near the Apache Generating Station. A development agreement and building permits are still required.",
    "source": {
      "publisher": "Cochise County",
      "date": "2026-12-11",
      "url": "https://www.cochise.az.gov/1014/Data-Centers"
    },
    "aliases": "SU26-22 supercompute campus Willcox Playa Apache Generating Station SpaceX Cochise 191 Data Center Colossus III Colossus 3 Arizona SpaceXSI",
    "power": {
      "mw": {
        "planned": 6000
      },
      "estimate": "Applicant projection",
      "url": "https://cochise.az.gov/DocumentCenter/View/29426/SU26-22-Application-November-30-2026-PDF?bidId=#page=22",
      "note": "SpaceX proposes about 1,500 MW in phase one and 6,000 MW of peak facility demand across all four phases. The full proposal extends beyond the acreage approved in December."
    }
  },
  {
    "id": "ports-pike",
    "name": "PORTS-Pike Technology Campus",
    "operator": "SB Energy / OpenAI / NVIDIA",
    "place": "Piketon, OH",
    "country": "United States",
    "coords": [
      38.99,
      -83.01
    ],
    "status": "planned",
    "description": "An OpenAI affiliate has signed a lease for the 17-building PORTS-Pike campus at the former Portsmouth uranium enrichment site. SB Energy is still pursuing permits.",
    "power": {
      "mw": {
        "planned": 8024
      },
      "note": "SB Energy lists 4,248 MW of critical IT load in buildings 1–9 and 3,776 MW in buildings 10–17. Delivery is scheduled in stages through 2032."
    },
    "source": {
      "publisher": "SB Energy (SEC filing)",
      "date": "2026-11-19",
      "url": "https://www.sec.gov/Archives/edgar/data/2133037/000162828026075026/sbenergy-sx1a3.htm"
    },
    "aliases": "Ohio Portsmouth Pike County SoftBank Stargate"
  },
  {
    "id": "stargate-shackelford",
    "name": "Stargate Shackelford · Frontier",
    "operator": "Vantage / Oracle / OpenAI",
    "place": "Shackelford County, TX",
    "country": "United States",
    "coords": [
      32.61,
      -99.53
    ],
    "status": "construction",
    "description": "Oracle confirmed that its next Stargate campus is fully permitted. The first NVIDIA Vera Rubin racks are due for handover as construction continues.",
    "power": {
      "mw": {
        "construction": 1400
      },
      "url": "https://vantage-dc.com/data-center-locations/north-america/shackelford-county-tx",
      "note": "Vantage’s design capacity for the ten-building Frontier campus. Buildings will be delivered in phases."
    },
    "source": {
      "publisher": "Oracle",
      "date": "2026-11-20",
      "url": "https://www.oracle.com/news/announcement/oracle-statement-2026-11-20/"
    },
    "aliases": "Texas Vantage Frontier Abilene"
  },
  {
    "id": "polaris-3",
    "name": "Polaris Forge 3",
    "operator": "Applied Digital",
    "place": "Center, ND",
    "country": "United States",
    "coords": [
      47.18,
      -101.32
    ],
    "status": "construction",
    "description": "Two buildings are under construction in Oliver County for an unnamed hyperscaler’s AI and high-performance computing workloads.",
    "power": {
      "mw": {
        "construction": 300
      },
      "note": "Critical IT load across the two buildings."
    },
    "source": {
      "publisher": "Applied Digital SEC filing",
      "date": "2026-10-07",
      "url": "https://ir.applieddigital.com/sec-filings/all-sec-filings/content/0001144879-26-000059/apld-20260831.htm"
    },
    "aliases": "North Dakota Oliver County Hannover"
  },
  {
    "id": "nebius-highridge",
    "name": "Nebius Highridge",
    "operator": "Nebius",
    "place": "Butler Township, PA",
    "country": "United States",
    "coords": [
      40.74,
      -76.35
    ],
    "status": "planned",
    "description": "Nebius proposed an owned AI factory at Highridge Business Park in Schuylkill County and announced that it secured land and power.",
    "power": {
      "mw": {
        "planned": 1200
      },
      "note": "Up to 1.2 GW of power secured for the proposed campus."
    },
    "source": {
      "publisher": "Nebius",
      "date": "2026-05-13",
      "url": "https://nebius.com/newsroom/nebius-reports-first-quarter-2026-financial-results"
    },
    "aliases": "Pennsylvania Schuylkill County Highridge Business Park"
  },
  {
    "id": "aws-falls-township",
    "name": "AWS Keystone Trade Center",
    "operator": "Amazon Web Services",
    "place": "Falls Township, PA",
    "country": "United States",
    "coords": [
      40.15,
      -74.76
    ],
    "status": "construction",
    "description": "Amazon identified Falls Township as part of its Pennsylvania cloud and AI investment. The township confirmed construction at the Keystone Trade Center.",
    "source": {
      "publisher": "Falls Township",
      "date": "2026-07-28",
      "url": "https://fallstwp.com/resources/news/article/?id=11671"
    },
    "aliases": "Pennsylvania Bucks County"
  },
  {
    "id": "aws-salem-township",
    "name": "AWS Salem Township Innovation Campus",
    "operator": "Amazon Web Services",
    "place": "Salem Township, PA",
    "country": "United States",
    "coords": [
      41.09,
      -76.15
    ],
    "status": "operational",
    "description": "Amazon operates this campus near the Susquehanna nuclear station and reports additional construction. Talen Energy supplies power for AI and cloud workloads.",
    "source": {
      "publisher": "Amazon Web Services",
      "date": null,
      "url": "https://www.amazoninnovationinpa.com/salem-township-innovation-campus/"
    },
    "aliases": "Pennsylvania Luzerne County Susquehanna Cumulus Berwick",
    "power": {
      "mw": {
        "operational": 108,
        "construction": 61
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/aws-berwick",
      "note": "Epoch estimates current IT capacity and the increase from the next building in the Salem Township buildout."
    }
  },
  {
    "id": "coreweave-lancaster",
    "name": "CoreWeave Lancaster",
    "operator": "Chirisa Technology Parks / CoreWeave",
    "place": "Lancaster, PA",
    "country": "United States",
    "coords": [
      40.05,
      -76.29
    ],
    "status": "construction",
    "description": "Chirisa Technology Parks is redeveloping former printing facilities for CoreWeave’s AI infrastructure. Machine Investment Group and Blue Owl joined the development venture.",
    "power": {
      "mw": {
        "construction": 100,
        "planned": 200
      },
      "url": "https://investors.coreweave.com/financials/quarterly-results/",
      "note": "Initial 100 MW project with an option to expand to 300 MW total."
    },
    "source": {
      "publisher": "Chirisa Technology Parks",
      "date": "2025-08-25",
      "url": "https://chirisatechnologyparks.com/blue-owl-and-chirisa-technology-parks-close-4-billion-joint-venture-partnership-including-machine-investment-group-for-lancaster-campus/"
    },
    "aliases": "Pennsylvania Lancaster County"
  },
  {
    "id": "qts-cedar-rapids",
    "name": "QTS Cedar Rapids",
    "operator": "QTS Data Centers",
    "place": "Cedar Rapids, IA",
    "country": "United States",
    "coords": [
      41.9,
      -91.71
    ],
    "status": "construction",
    "description": "QTS is building seven facilities at the Big Cedar Industrial Center. Epoch’s latest review shows three buildings with cooling equipment installed. Google has a separate campus nearby.",
    "power": {
      "mw": {
        "construction": 1133
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/qts-cedar-rapids",
      "note": "Epoch projects 448 MW of IT capacity in buildings 1–3 and a further 685 MW in buildings 4–7. Customer handover is unconfirmed."
    },
    "source": {
      "publisher": "QTS Data Centers",
      "date": null,
      "url": "https://qtsdatacenters.com/?jet_download=a61fdd80da7828f0eb7422da99880b5dd80f2b64"
    },
    "aliases": "Iowa Big Cedar Fairfax"
  },
  {
    "id": "google-fort-wayne",
    "name": "Google Fort Wayne",
    "operator": "Google",
    "place": "Fort Wayne, IN",
    "country": "United States",
    "coords": [
      41.03,
      -85.05
    ],
    "status": "operational",
    "description": "Epoch AI estimates that the first 173 MW hall entered service in December. Google has not confirmed the opening date.",
    "power": {
      "mw": {
        "operational": 173,
        "construction": 172,
        "planned": 518
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/google-fort-wayne",
      "note": "Estimated IT capacity. Epoch projects 345 MW across the first two halls and 863 MW at full buildout."
    },
    "source": {
      "publisher": "Google",
      "date": null,
      "url": "https://datacenters.google/locations/indiana/"
    },
    "aliases": "Indiana Allen County"
  },
  {
    "id": "aws-ridgeland",
    "name": "AWS Ridgeland",
    "operator": "Amazon Web Services",
    "place": "Ridgeland, MS",
    "country": "United States",
    "coords": [
      32.4,
      -90.12
    ],
    "status": "operational",
    "description": "This AWS campus has operating data halls and a multi-building expansion tracked by Epoch.",
    "power": {
      "mw": {
        "operational": 228,
        "construction": 56,
        "planned": 556
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/amazon-ridgeland",
      "note": "Epoch models four operating buildings, a fifth being built, and later projected capacity."
    },
    "source": {
      "publisher": "Epoch AI",
      "date": null,
      "url": "https://epoch.ai/data/ai-data-centers/directory/amazon-ridgeland"
    },
    "aliases": "Amazon Mississippi Madison County Anthropic"
  },
  {
    "id": "aws-madison-mega",
    "name": "AWS Madison Mega Site",
    "operator": "Amazon Web Services",
    "place": "Canton, MS",
    "country": "United States",
    "coords": [
      32.59,
      -90.06
    ],
    "status": "operational",
    "description": "Amazon is expanding its AWS data center campus at the Madison County Mega Site near Canton.",
    "power": {
      "mw": {
        "operational": 284,
        "construction": 399
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/amazon-madison-mega-site",
      "note": "Epoch’s estimates for operating IT load and the additional capacity in the buildout underway."
    },
    "source": {
      "publisher": "Amazon",
      "date": null,
      "url": "https://www.aboutamazon.com/news/company-news/amazon-25-billion-mississippi-data-centers"
    },
    "aliases": "Amazon Mississippi Canton Anthropic"
  },
  {
    "id": "helios-afton",
    "name": "CoreWeave Helios",
    "operator": "Galaxy / CoreWeave",
    "place": "Afton, TX",
    "country": "United States",
    "coords": [
      33.75,
      -100.77
    ],
    "status": "operational",
    "description": "Galaxy is delivering capacity to CoreWeave in phase one and building phase two. Texas registered Helios 5 for phase three on November 23, with completion targeted for June 2028.",
    "power": {
      "mw": {
        "operational": 133,
        "construction": 260,
        "planned": 133
      },
      "url": "https://investor.galaxy.com/static-files/040b6ab8-8c2b-42d9-8355-c073517953e1",
      "note": "Galaxy reports 526 MW of contracted critical IT load across the three Helios I phases. Helios II is a separate expansion opportunity."
    },
    "source": {
      "publisher": "Texas Department of Licensing and Regulation",
      "date": "2026-11-23",
      "url": "https://www.tdlr.texas.gov/TABS/Search/Project/TABS2027006560"
    },
    "aliases": "CoreWeave Helios Texas Dickens County Helios 5"
  },
  {
    "id": "meta-bowling-green",
    "name": "Meta Bowling Green",
    "operator": "Meta",
    "place": "Bowling Green, OH",
    "country": "United States",
    "coords": [
      41.37,
      -83.63
    ],
    "status": "construction",
    "description": "Meta is building an AI-optimized data center campus near Bowling Green in Wood County.",
    "power": {
      "mw": {
        "construction": 422
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/meta-bowling-green",
      "note": "Projected IT load of the four buildings that Epoch identifies in the buildout."
    },
    "source": {
      "publisher": "Meta",
      "date": "2025-04-09",
      "url": "https://datacenters.atmeta.com/2025/04/hello-bowling-green/"
    },
    "aliases": "Ohio Wood County Middleton Township"
  },
  {
    "id": "google-omaha",
    "name": "Google Omaha",
    "operator": "Google",
    "place": "Omaha, NE",
    "country": "United States",
    "coords": [
      41.34,
      -96.09
    ],
    "status": "operational",
    "description": "Epoch tracks the State Street campus in Omaha separately from Google’s Papillion and Lincoln sites.",
    "power": {
      "mw": {
        "operational": 237,
        "planned": 158
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/google-omaha",
      "note": "Modeled IT power of three operating buildings and two projected additions."
    },
    "source": {
      "publisher": "Google",
      "date": null,
      "url": "https://www.datacenters.google/locations/nebraska/"
    },
    "aliases": "Nebraska State Street"
  },
  {
    "id": "google-columbus",
    "name": "Google Columbus",
    "operator": "Google",
    "place": "Columbus, OH",
    "country": "United States",
    "coords": [
      39.86,
      -82.99
    ],
    "status": "operational",
    "description": "The South High Street campus is part of Google’s central Ohio footprint and has an additional building underway.",
    "power": {
      "mw": {
        "operational": 303,
        "construction": 83
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/google-columbus",
      "note": "Epoch’s IT estimates for four operating buildings and the expansion building."
    },
    "source": {
      "publisher": "Epoch AI",
      "date": null,
      "url": "https://epoch.ai/data/ai-data-centers/directory/google-columbus"
    },
    "aliases": "Ohio South High Street Franklin County"
  },
  {
    "id": "lake-mariner",
    "name": "Lake Mariner Data Campus",
    "operator": "TeraWulf / Fluidstack / Core42",
    "place": "Barker, NY",
    "country": "United States",
    "coords": [
      43.37,
      -78.49
    ],
    "status": "operational",
    "description": "TeraWulf hosts high-performance compute for Fluidstack and Core42 at its Lake Mariner campus.",
    "power": {
      "mw": {
        "operational": 102,
        "construction": 336
      },
      "note": "TeraWulf reported 102 MW delivered by July 2026 and another 336 MW under construction in CB-4 and CB-5. The figures cover Fluidstack and Core42 across the campus."
    },
    "source": {
      "publisher": "TeraWulf",
      "date": "2026-08-05",
      "url": "https://investors.terawulf.com/news-events/press-releases/detail/144/terawulf-reports-second-quarter-2026-results"
    },
    "aliases": "Anthropic New York Niagara County"
  },
  {
    "id": "google-pryor-north",
    "name": "Google Pryor North",
    "operator": "Google",
    "place": "Pryor, OK",
    "country": "United States",
    "coords": [
      36.22,
      -95.27
    ],
    "status": "operational",
    "description": "The northern Pryor installation is part of Google’s Mayes County data center footprint. Epoch tracks two buildings in this portion of the site.",
    "power": {
      "mw": {
        "operational": 368
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/google-pryor-north",
      "note": "Epoch’s estimated operating IT capacity for the north site."
    },
    "source": {
      "publisher": "Google",
      "date": null,
      "url": "https://www.datacenters.google/locations/oklahoma/"
    },
    "aliases": "Oklahoma Mayes County"
  },
  {
    "id": "meta-montgomery",
    "name": "Meta Montgomery",
    "operator": "Meta",
    "place": "Montgomery, AL",
    "country": "United States",
    "coords": [
      32.34,
      -86.2
    ],
    "status": "operational",
    "description": "Meta is expanding its AI-optimized Montgomery campus with additional buildings.",
    "power": {
      "mw": {
        "operational": 153,
        "construction": 205
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/meta-montgomery",
      "note": "Estimated IT capacity of the operating buildings and the additional buildout tracked by Epoch."
    },
    "source": {
      "publisher": "Meta",
      "date": null,
      "url": "https://datacenters.atmeta.com/2025/09/montgomery-were-growing/"
    },
    "aliases": "Alabama"
  },
  {
    "id": "stack-nva02",
    "name": "STACK NVA02",
    "operator": "STACK Infrastructure",
    "place": "Manassas, VA",
    "country": "United States",
    "coords": [
      38.75,
      -77.54
    ],
    "status": "operational",
    "description": "STACK’s Prince William County campus supports dense compute workloads. Epoch identifies six buildings in the AI portion.",
    "scale": {
      "label": "Published full-campus capacity",
      "value": "420 MW"
    },
    "power": {
      "mw": {
        "operational": 85,
        "construction": 263
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/stack-infrastructure-nva02",
      "note": "Epoch estimates the AI portion. STACK’s published 420 MW design capacity covers the broader campus."
    },
    "source": {
      "publisher": "STACK Infrastructure",
      "date": null,
      "url": "https://www.stackinfra.com/locations/americas/northern-virginia/nva02/"
    },
    "aliases": "Northern Virginia Prince William County"
  },
  {
    "id": "aws-new-albany",
    "name": "AWS New Albany",
    "operator": "Amazon Web Services",
    "place": "New Albany, OH",
    "country": "United States",
    "coords": [
      40.09,
      -82.77
    ],
    "status": "operational",
    "description": "Amazon operates data centers in New Albany. Epoch treats the neighboring AWS developments as one cluster.",
    "power": {
      "mw": {
        "operational": 213,
        "construction": 125
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/aws-new-albany",
      "note": "Epoch estimates the AI share of operating capacity and the remaining buildings. Other cloud workloads are outside this estimate."
    },
    "source": {
      "publisher": "Epoch AI",
      "date": null,
      "url": "https://epoch.ai/data/ai-data-centers/directory/aws-new-albany"
    },
    "aliases": "Amazon Ohio Miller Road"
  },
  {
    "id": "google-new-albany",
    "name": "Google New Albany",
    "operator": "Google",
    "place": "New Albany, OH",
    "country": "United States",
    "coords": [
      40.07,
      -82.75
    ],
    "status": "operational",
    "description": "Google operates this Beech Road site in central Ohio, separate from its Columbus campus.",
    "power": {
      "mw": {
        "operational": 333
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/google-new-albany",
      "note": "Epoch’s modeled operating IT power."
    },
    "source": {
      "publisher": "Epoch AI",
      "date": null,
      "url": "https://epoch.ai/data/ai-data-centers/directory/google-new-albany"
    },
    "aliases": "Ohio Beech Road"
  },
  {
    "id": "qts-eagle-mountain",
    "name": "QTS Eagle Mountain",
    "operator": "QTS Data Centers",
    "place": "Eagle Mountain, UT",
    "country": "United States",
    "coords": [
      40.36,
      -112.01
    ],
    "status": "construction",
    "description": "QTS is developing a large campus in Eagle Mountain. Epoch’s timeline identifies two buildings underway and a third in the buildout plan.",
    "power": {
      "mw": {
        "construction": 203,
        "planned": 101
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/qts-eagle-mountain",
      "note": "Modeled IT power for the first two buildings and the projected third building."
    },
    "source": {
      "publisher": "QTS Data Centers",
      "date": null,
      "url": "https://q.com/data-centers/eagle-mountain/"
    },
    "aliases": "Utah Utah County"
  },
  {
    "id": "google-storey",
    "name": "Google Storey County",
    "operator": "Google",
    "place": "Storey County, NV",
    "country": "United States",
    "coords": [
      39.53,
      -119.48
    ],
    "status": "operational",
    "description": "Google is building additional capacity at its Storey County site near Reno.",
    "power": {
      "mw": {
        "operational": 161,
        "construction": 139
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/google-storey-county",
      "note": "Epoch’s operating IT estimate plus the next building with a modeled power figure."
    },
    "source": {
      "publisher": "Google",
      "date": null,
      "url": "https://datacenters.google/locations/storey-county-nevada/"
    },
    "aliases": "Nevada Reno Tahoe Reno Industrial Center"
  },
  {
    "id": "lambda-red-clay",
    "name": "Lambda Red Clay",
    "operator": "Lambda / Cloverleaf Infrastructure",
    "place": "Lowndes County, AL",
    "country": "United States",
    "coords": [
      32.27,
      -86.51
    ],
    "status": "planned",
    "description": "Lambda announced a $33.1 billion AI data center campus near Burkville on a site developed by Cloverleaf Infrastructure. Construction is targeted for early 2027.",
    "power": {
      "mw": {
        "planned": 1000
      },
      "estimate": "Developer projection",
      "url": "https://redclaydatacenter.com/wp-content/uploads/2026/10/Commissioner-Packet_Combined-PDF.pdf",
      "note": "Cloverleaf’s 1,000 MW base case for the campus. The briefing packet describes expansion to 1,500 MW as potential."
    },
    "source": {
      "publisher": "Lambda",
      "date": "2026-11-04",
      "url": "https://lambda.com/blog/lambda-to-invest-33-billion-in-alabama-with-new-data-center"
    },
    "aliases": "Project Red Clay Technology Center Campus Sandstone Cliffs Burkville Alabama"
  },
  {
    "id": "riot-corsicana",
    "name": "Riot Corsicana",
    "operator": "Riot Platforms / Anthropic",
    "place": "Corsicana, TX",
    "country": "United States",
    "coords": [
      31.96,
      -96.51
    ],
    "status": "planned",
    "description": "Riot signed a powered-land lease with Anthropic for a three-phase AI data center buildout at its Corsicana campus. The lease targets first delivery in June 2027.",
    "power": {
      "mw": {
        "planned": 910
      },
      "note": "Critical IT capacity in the Anthropic lease: 400 MW, 200 MW and 310 MW across three phases."
    },
    "source": {
      "publisher": "Riot Platforms (SEC filing)",
      "date": "2026-11-04",
      "url": "https://www.sec.gov/Archives/edgar/data/1167419/000110465926122417/riot-20260930x10q.htm"
    },
    "aliases": "Navarro County Texas Corsicana Anthropic"
  },
  {
    "id": "openai-project-camellia",
    "name": "OpenAI Project Camellia",
    "operator": "OpenAI",
    "place": "Effingham County, GA",
    "country": "United States",
    "coords": [
      32.25,
      -81.29
    ],
    "status": "planned",
    "description": "Effingham County commissioners approved the site plan for OpenAI’s campus at the Savannah Gateway Industrial Hub on November 17. Power delivery is scheduled in stages.",
    "power": {
      "mw": {
        "planned": 3200
      },
      "url": "https://www.georgiapower.com/news-hub/press-releases/contract-openai-approved-part-portfolio-delivering-950-million-annual-savings.html",
      "note": "Approved Georgia Power service for the campus. The contract’s flexible demand provision covers part of that service."
    },
    "source": {
      "publisher": "WTOC",
      "date": "2026-11-17",
      "url": "https://www.wtoc.com/2026/11/18/effingham-county-commissioners-vote-approve-project-camellia-site-plan/"
    },
    "aliases": "Rincon Georgia Savannah Gateway Hodgeville Research Forest"
  },
  {
    "id": "terawulf-justified",
    "name": "TeraWulf Justified",
    "operator": "TeraWulf / Anthropic",
    "place": "Hawesville, KY",
    "country": "United States",
    "coords": [
      37.92,
      -86.76
    ],
    "status": "construction",
    "description": "TeraWulf has begun erecting structural steel for its first building at the former Hawesville aluminum smelter. The Anthropic leases target deliveries from late 2027 through the first half of 2028.",
    "power": {
      "mw": {
        "construction": 401
      },
      "note": "Approximately 401 MW of leased critical IT capacity. The utility agreement covers up to 482 MW of electric service.",
      "url": "https://investors.terawulf.com/sec-filings/all-sec-filings/content/0001628280-26-071671/wulf-20260930.htm"
    },
    "source": {
      "publisher": "Data Center Dynamics",
      "date": "2026-11-20",
      "url": "https://www.datacenterdynamics.com/en/news/terawulf-starts-construction-at-kentucky-data-center-campus/"
    },
    "aliases": "Justified Data Campus Hancock County Century Aluminum Kentucky"
  },
  {
    "id": "creekstone-delta",
    "name": "Creekstone Delta Gigasite",
    "operator": "Creekstone Energy",
    "place": "Delta, UT",
    "country": "United States",
    "coords": [
      39.32,
      -112.54
    ],
    "status": "construction",
    "description": "Creekstone is developing a high-density AI campus in Millard County. The developer reports work on the site’s power and gas infrastructure.",
    "power": {
      "mw": {
        "planned": 4610
      },
      "estimate": "Developer projection",
      "url": "https://www.creekstone.energy/ai-infrastructure",
      "note": "Creekstone models 4,610 MW of full-build IT load and 220 MW of initial IT load. Its separate facility power headline exceeds 10 GW."
    },
    "source": {
      "publisher": "Creekstone Energy",
      "date": "2026-07-15",
      "url": "https://www.creekstone.energy/progress"
    },
    "aliases": "Delta Millard County Utah Gigasite HPC"
  },
  {
    "id": "msb-matrix-sulphur-springs",
    "name": "MSB Matrix",
    "operator": "MSB Global",
    "place": "Sulphur Springs, TX",
    "country": "United States",
    "coords": [
      33.13,
      -95.6
    ],
    "status": "construction",
    "description": "MSB Global plans a three-phase AI training and HPC campus at Matrix Business Reserve. The developer reports that substation construction is underway.",
    "power": {
      "mw": {
        "planned": 3000
      },
      "estimate": "Developer projection",
      "note": "The 3,000 MW buildout design calls for 30 buildings rated at 100 MW of critical IT load each."
    },
    "source": {
      "publisher": "MSB Global",
      "date": null,
      "url": "https://msbglobalservices.com/sulphur-springs/"
    },
    "aliases": "Matrix Business Reserve Hopkins County Sulphur Springs Texas"
  },
  {
    "id": "fluidstack-heartland",
    "name": "Fluidstack Heartland",
    "operator": "Fluidstack / Potentia",
    "place": "Sullivan County, IN",
    "country": "United States",
    "coords": [
      38.94,
      -87.53
    ],
    "status": "construction",
    "description": "Fluidstack is developing a data center for its AI cloud at Heartland Industrial Park near Merom. Potentia reports construction underway at the park and publishes capacity for the entire park.",
    "scale": {
      "label": "Heartland Industrial Park planned capacity",
      "value": "2.1+ GW"
    },
    "source": {
      "publisher": "Potentia",
      "date": null,
      "url": "https://www.potentia.inc/parks/"
    },
    "aliases": "Heartland Industrial Park Merom New Lebanon Sullivan Indiana"
  },
  {
    "id": "iren-sweetwater",
    "name": "IREN Sweetwater Hub",
    "operator": "IREN",
    "place": "Nolan & Fisher counties, TX",
    "country": "United States",
    "coords": [
      32.47,
      -100.4
    ],
    "status": "construction",
    "description": "IREN’s Sweetwater Hub includes the Sweetwater 1 and Sweetwater 2 developments. IREN reports construction of liquid-cooled data centers underway at Sweetwater 1.",
    "power": {
      "mw": {
        "planned": 2000
      },
      "note": "Combined gross grid capacity for the two developments: 1,400 MW at Sweetwater 1 and 600 MW at Sweetwater 2."
    },
    "source": {
      "publisher": "IREN (SEC filing)",
      "date": "2026-11-05",
      "url": "https://www.sec.gov/Archives/edgar/data/1878848/000187884826000065/irenreportsq1-fy27result.htm"
    },
    "aliases": "Sweetwater 1 Sweetwater 2 Iris Energy Nolan Fisher Texas"
  },
  {
    "id": "joule-holden",
    "name": "Joule Energy and Data Center Campus",
    "operator": "Joule Capital Partners",
    "place": "Holden, UT",
    "country": "United States",
    "coords": [
      39.11,
      -112.17
    ],
    "status": "construction",
    "description": "Joule is building an AI and HPC campus near Holden with dedicated on-site generation. The project has a conditional use permit from Millard County.",
    "power": {
      "mw": {
        "construction": 1400
      },
      "url": "https://d36oiwf74r1rap.cloudfront.net/wp-content/uploads/2026/04/Data-Center-Growth-FS-Apr2026.pdf",
      "note": "The University of Utah’s Gardner Policy Institute lists 1,400 MW of nameplate capacity for the phase under construction. The Caterpillar power supply initiative has a broader 4 GW target."
    },
    "source": {
      "publisher": "Joule Capital Partners",
      "date": null,
      "url": "https://joulepower.ai/"
    },
    "aliases": "Joule HP Compute Campus Millard County Caterpillar Holden Delta Utah"
  },
  {
    "id": "pax-pennsylvania-digital-i",
    "name": "PAX Pennsylvania Digital I",
    "operator": "Pennsylvania Data Center Partners / PowerHouse Data Centers",
    "place": "Middlesex Township, PA",
    "country": "United States",
    "coords": [
      40.25,
      -77.16
    ],
    "status": "construction",
    "description": "Pennsylvania Data Center Partners and PowerHouse are developing three campuses for AI and cloud workloads near Carlisle. The developer targets the first utility delivery for late 2027.",
    "power": {
      "mw": {
        "construction": 450,
        "planned": 900
      },
      "estimate": "Developer projection",
      "note": "Planned utility service is 450 MW for the first campus and 450 MW for each of the two later campuses, totaling 1,350 MW."
    },
    "source": {
      "publisher": "Pennsylvania Data Center Partners",
      "date": null,
      "url": "https://www.padatacenters.com/campus"
    },
    "aliases": "PAX-1 Carlisle Cumberland County Pennsylvania Digital 1"
  },
  {
    "id": "prometheus-hyperscale-evanston",
    "name": "Prometheus Hyperscale Evanston",
    "operator": "Prometheus Hyperscale",
    "place": "Evanston, WY",
    "country": "United States",
    "coords": [
      41.28,
      -110.81
    ],
    "status": "planned",
    "description": "Prometheus plans a hyperscale AI campus in Uinta County. The county approved a conditional use permit for the site in June 2026.",
    "power": {
      "mw": {
        "planned": 1250
      },
      "estimate": "Developer projection",
      "note": "Capacity in the initial phased campus design. The developer describes expansion to 5 GW as a possible later buildout."
    },
    "source": {
      "publisher": "Prometheus Hyperscale",
      "date": "2026-06-17",
      "url": "https://www.prnewswire.com/news-releases/prometheus-hyperscale-secures-unanimous-conditional-use-permit-approval-from-uinta-county-commissioners-302803665.html"
    },
    "aliases": "Atlas Industrial Park Uinta County Wyoming Hyperscale Whitebox"
  },
  {
    "id": "zenith-volts-roswell",
    "name": "Zenith Volts Roswell",
    "operator": "Zenith Volts",
    "place": "Chaves County, NM",
    "country": "United States",
    "coords": [
      33.1,
      -104.52
    ],
    "status": "planned",
    "description": "Zenith Volts proposes a data center for AI, cloud, and HPC south of Roswell. Chaves County approved a special use permit for the associated solar project.",
    "power": {
      "mw": {
        "planned": 1250
      },
      "estimate": "Developer projection",
      "note": "The developer’s target for power capacity supported by the site design. The county’s solar generation permit covers a separate 1,265 MW figure."
    },
    "source": {
      "publisher": "Zenith Volts",
      "date": "2025-08-25",
      "url": "https://www.prnewswire.com/news-releases/zenith-volts-corp-secures-county-approval-for-scalable-data-center-20-miles-south-of-roswell-nm-targeting-operation-by-november-2027-302537746.html"
    },
    "aliases": "Roswell Chaves County New Mexico"
  },
  {
    "id": "cloudburst-san-marcos",
    "name": "CloudBurst San Marcos GigaCenter",
    "operator": "CloudBurst Data Centers / Evolve",
    "place": "San Marcos, TX",
    "country": "United States",
    "coords": [
      29.82,
      -97.91
    ],
    "status": "construction",
    "description": "CloudBurst and Evolve broke ground in November 2025 on an AI and HPC campus in the San Marcos–New Braunfels corridor.",
    "power": {
      "mw": {
        "construction": 50,
        "planned": 1150
      },
      "estimate": "Developer projection",
      "note": "The first 50 MW is included in the 1,200 MW AI and HPC campus plan. The remaining 1,150 MW is planned for later phases."
    },
    "source": {
      "publisher": "Evolve",
      "date": "2025-11-05",
      "url": "https://evolveincorporated.com/company-news/cloudburst-and-evolve-break-ground-on-1-2gw-flagship-ai-data-center-campus-incentral-texas"
    },
    "aliases": "San Marcos Data Center I Hays Guadalupe New Braunfels Texas"
  },
  {
    "id": "t5-chicago-iv",
    "name": "T5 Chicago IV",
    "operator": "T5 Data Centers",
    "place": "Grayslake, IL",
    "country": "United States",
    "coords": [
      42.33,
      -88.04
    ],
    "status": "construction",
    "description": "T5 is developing its Grayslake campus for cloud and AI workloads. The village issued the first building permit in 2026.",
    "power": {
      "mw": {
        "planned": 1200
      },
      "estimate": "Developer projection",
      "url": "https://t5datacenters.com/resources/t5-data-centers-expands-chicago-footprint-with-acquisition-of-fifth-data-center-chi-v/",
      "note": "T5’s expanded Grayslake campus plan is 1,200 MW. The earlier 480 MW critical IT design was for a smaller footprint."
    },
    "source": {
      "publisher": "Village of Grayslake",
      "date": null,
      "url": "https://www.villageofgrayslake.com/datacenterinfo"
    },
    "aliases": "CHI IV Grayslake T5 at Chicago IV Lake County Illinois"
  },
  {
    "id": "core-scientific-muskogee",
    "name": "Core Scientific Muskogee",
    "operator": "Core Scientific / CoreWeave / AMD",
    "place": "Muskogee, OK",
    "country": "United States",
    "coords": [
      35.78,
      -95.28
    ],
    "status": "operational",
    "description": "Core Scientific’s first Muskogee building is serving CoreWeave. A second building is under construction and was included in Core Scientific’s AMD agreement.",
    "power": {
      "mw": {
        "operational": 70,
        "construction": 82.5,
        "planned": 847.5
      },
      "url": "https://investors.corescientific.com/sec-filings/all-sec-filings/content/0001628280-26-030918/exhibit991polarispressre.htm",
      "note": "About 70 MW is billable to CoreWeave and 82.5 MW is under construction. Planned MW are the remaining share of the company’s approximate 1,000 MW leasable buildout target, which corresponds to about 1,500 MW gross."
    },
    "source": {
      "publisher": "Core Scientific (SEC filing)",
      "date": "2026-07-28",
      "url": "https://investors.corescientific.com/sec-filings/all-sec-filings/content/0001839341-26-000013/q2fy26earningsdeck728am.htm"
    },
    "aliases": "Port Muskogee Polaris DS CoreWeave AMD Oklahoma"
  },
  {
    "id": "google-columbia-ga",
    "name": "Google Columbia County",
    "operator": "Google",
    "place": "Appling, GA",
    "country": "United States",
    "coords": [
      33.48,
      -82.3
    ],
    "status": "construction",
    "description": "Google announced a $17 billion campus in Columbia County on December 2. Construction is underway near Augusta. Google has not published the share of capacity devoted to AI.",
    "power": {
      "mw": {
        "planned": 1900
      },
      "estimate": "Reported utility projection",
      "url": "https://www.gpb.org/news/2026/12/03/google-says-they-will-spend-17-billion-on-their-columbia-county-data-center",
      "note": "Georgia Public Broadcasting reports that Georgia Power approved 1.9 GW of campus demand. Google did not confirm the figure. The phase breakdown and IT load are unknown."
    },
    "source": {
      "publisher": "Google",
      "date": "2026-12-02",
      "url": "https://blog.google/innovation-and-ai/infrastructure-and-cloud/global-network/columbia-county-georgia/"
    },
    "aliases": "Georgia Augusta Appling White Oak"
  },
  {
    "id": "fluidstack-cameron",
    "name": "Fluidstack Cameron County",
    "operator": "Fluidstack",
    "place": "Harlingen, TX",
    "country": "United States",
    "coords": [
      26.19,
      -97.64
    ],
    "status": "construction",
    "description": "Fluidstack has started its first phase in the Rio Grande Valley. The December filings cover two buildings, HRL 101 and HRL 102, on the same campus.",
    "power": {
      "mw": {
        "construction": 1500
      },
      "estimate": "Developer projection",
      "url": "https://fluidstack.io/community/building-compute-in-cameron-county",
      "note": "Fluidstack projects up to 1.5 GW in the first phase. It has not specified a separate IT load or committed to further phases."
    },
    "source": {
      "publisher": "Data Center Dynamics",
      "date": "2026-12-04",
      "url": "https://www.datacenterdynamics.com/en/news/fluidstack-files-for-two-data-center-buildings-in-cameron-county-texas/"
    },
    "aliases": "Texas Rio Grande Valley Confluence Compute HRL 101 HRL 102"
  },
  {
    "id": "stn-landman",
    "name": "Project Landman",
    "operator": "STN / ChronoScale",
    "place": "Odessa, TX",
    "country": "United States",
    "coords": [
      31.85,
      -102.37
    ],
    "status": "construction",
    "description": "STN is installing modular AI data halls in West Texas. ChronoScale has a confirmed 65 MW order for an AI lab, with further orders contingent on the customer.",
    "power": {
      "mw": {
        "construction": 400,
        "planned": 1000
      },
      "estimate": "Developer projection",
      "url": "https://www.stninc.com/project-landman",
      "note": "STN describes a 400 MW initial deployment and a 1.4 GW campus plan. ChronoScale’s potential 350 MW deployment, including its initial 65 MW order, is part of that footprint."
    },
    "source": {
      "publisher": "STN",
      "date": "2026-11-18",
      "url": "https://www.stninc.com/newsroom/stn-and-chronoscale-form-partnership-to-develop-odessa-ai-campus"
    },
    "aliases": "Texas Ector County AI campus West Texas Mod42"
  },
  {
    "id": "sbenergy-scurry",
    "name": "SB Energy Scurry County",
    "operator": "SB Energy",
    "place": "Scurry County, TX",
    "country": "United States",
    "coords": [
      32.74,
      -100.92
    ],
    "status": "planned",
    "description": "SB Energy has secured land and interconnection rights in Scurry County for a campus designed for AI workloads. Permitting and lease negotiations are underway.",
    "power": {
      "mw": {
        "planned": 900
      },
      "estimate": "Developer projection",
      "note": "Critical IT capacity for the proposed campus. SB Energy has not announced a tenant."
    },
    "source": {
      "publisher": "SB Energy (SEC filing)",
      "date": "2026-11-19",
      "url": "https://www.sec.gov/Archives/edgar/data/2133037/000162828026075026/sbenergy-sx1a3.htm"
    },
    "aliases": "Texas Snyder SoftBank ERCOT"
  },
  {
    "id": "terawulf-muskie",
    "name": "Muskie Data Campus",
    "operator": "TeraWulf",
    "place": "Boyd and Greenup counties, KY",
    "country": "United States",
    "coords": [
      38.42,
      -82.81
    ],
    "status": "planned",
    "description": "TeraWulf is developing an AI and high-performance computing campus in eastern Kentucky. The state regulator suspended the proposed power agreement through May 13, 2027 for review.",
    "power": {
      "mw": {
        "planned": 800
      },
      "estimate": "Developer projection",
      "url": "https://www.terawulf.com/our-sites",
      "note": "TeraWulf lists 800 MW of critical IT capacity in planning and permitting. None was under contract at the time of review. The utility proposal is for 1 GW."
    },
    "source": {
      "publisher": "Kentucky Public Service Commission",
      "date": "2026-12-10",
      "url": "https://psc.ky.gov/pscscf/2026%20Cases/2026-00323/20261210_PSC_ORDER.pdf"
    },
    "aliases": "Kentucky EastPark Ashland Kentucky Power"
  },
  {
    "id": "hut8-beacon-point",
    "name": "Beacon Point",
    "operator": "Hut 8",
    "place": "Nueces County, TX",
    "country": "United States",
    "coords": [
      27.75,
      -97.69
    ],
    "status": "construction",
    "description": "Hut 8 leased both phases of this AI campus to the same customer. It reports foundation and underground utility work for phase one and civil design for phase two.",
    "power": {
      "mw": {
        "construction": 352,
        "planned": 352
      },
      "url": "https://www.sec.gov/Archives/edgar/data/1964789/000110465926122347/tm2628741d1_ex99-1.htm",
      "note": "Each lease covers 352 MW of critical IT capacity. Phase two stays in Planned until physical work is confirmed. The 1 GW utility connection serves both phases."
    },
    "source": {
      "publisher": "Hut 8 investor presentation",
      "date": "2026-12-01",
      "url": "https://cdn.sanity.io/files/2iccs2ie/production/638bef261a18be7d015f5eac4589cb02f9ba66c8.pdf"
    },
    "aliases": "Hut8 Texas Corpus Christi Nueces"
  },
  {
    "id": "google-cedar-rapids",
    "name": "Google Cedar Rapids",
    "operator": "Google",
    "place": "Cedar Rapids, IA",
    "country": "United States",
    "coords": [
      41.9,
      -91.69
    ],
    "status": "construction",
    "description": "Google is building a campus in the Big Cedar Industrial Center, separate from QTS. Epoch AI identified three buildings with roofs in place and a lot reserved for a fourth.",
    "power": {
      "mw": {
        "construction": 436,
        "planned": 146
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/google-cedar-rapids",
      "note": "Epoch’s December review projects 436 MW of IT capacity in the first three buildings and another 146 MW in building four."
    },
    "source": {
      "publisher": "City of Cedar Rapids",
      "date": null,
      "url": "https://economicdevelopmentcr.com/data-centers/"
    },
    "aliases": "Iowa Big Cedar Industrial Center Heaviside"
  },
  {
    "id": "soluna-kati-2",
    "name": "Project Kati 2",
    "operator": "Soluna / Metrobloks",
    "place": "Willacy County, TX",
    "country": "United States",
    "coords": [
      26.48,
      -97.69
    ],
    "status": "construction",
    "description": "Soluna began construction in October and signed a nonbinding letter of intent for 118 MW in November. The second phase depends on acquiring additional land.",
    "power": {
      "mw": {
        "construction": 100,
        "planned": 250
      },
      "estimate": "Developer projection",
      "url": "https://www.sec.gov/Archives/edgar/data/64463/000162828026074138/slnh-20260930.htm",
      "note": "Soluna’s two-phase design specifies about 100 MW and 250 MW of critical IT load. The prospective lease falls within that design. The Kati 1 mining facility is separate."
    },
    "source": {
      "publisher": "Soluna (SEC filing)",
      "date": "2026-11-16",
      "url": "https://www.sec.gov/Archives/edgar/data/64463/000149315226052332/ex99-1.htm"
    },
    "aliases": "Texas Kati II Willacy"
  },
  {
    "id": "bitdeer-weathersfield",
    "name": "Bitdeer Weathersfield",
    "operator": "Bitdeer",
    "place": "Weathersfield Township, OH",
    "country": "United States",
    "coords": [
      41.18,
      -80.77
    ],
    "status": "planned",
    "description": "Bitdeer owns land and has a transmission line extension agreement for this colocation and AI cloud project. It targets grid connection in late 2028.",
    "power": {
      "mw": {
        "planned": 300
      },
      "estimate": "Developer projection",
      "note": "Planned grid capacity for the development. The operator has not specified a separate IT load."
    },
    "source": {
      "publisher": "Bitdeer (SEC filing)",
      "date": "2026-11-10",
      "url": "https://www.sec.gov/Archives/edgar/data/1899123/000121390026117797/ea031140301ex99-1.htm"
    },
    "aliases": "Ohio Niles Trumbull County"
  },
  {
    "id": "nebius-birmingham",
    "name": "Nebius Birmingham",
    "operator": "Nebius",
    "place": "Birmingham, AL",
    "country": "United States",
    "coords": [
      33.44,
      -86.85
    ],
    "status": "construction",
    "description": "Nebius is developing an AI factory on the former Regions Bank operations site in Oxmoor. Its November shareholder letter targets the first deployment in 2027.",
    "power": {
      "mw": {
        "planned": 300
      },
      "estimate": "Reported campus projection",
      "url": "https://www.wbhm.org/local-news/2026-07-17/court-hearing-in-case-challenging-birmingham-data-center-to-resume-next-month",
      "note": "WBHM reports a 300 MW campus proposal. The amount expected in the first delivery is undisclosed, so the full figure stays in Planned."
    },
    "source": {
      "publisher": "Nebius (SEC filing)",
      "date": "2026-11-12",
      "url": "https://www.sec.gov/Archives/edgar/data/1513845/000110465926126008/tm2629571d1_ex99-2.htm"
    },
    "aliases": "Alabama BHM01 Birmingham Oxmoor Jefferson County Regions Bank Lakeshore Flagship"
  },
  {
    "id": "hut8-river-bend",
    "name": "River Bend",
    "operator": "Hut 8 / Fluidstack / Anthropic",
    "place": "St. Francisville, LA",
    "country": "United States",
    "coords": [
      30.78,
      -91.38
    ],
    "status": "construction",
    "description": "Hut 8 completed foundations and structural steel across four halls for Fluidstack. The first handover is targeted for the second quarter of 2027.",
    "power": {
      "mw": {
        "construction": 245
      },
      "url": "https://www.hut8.com/data-centers/river-bend",
      "note": "Hut 8 reports 245 MW of contracted IT capacity for phase one. The larger utility reservation and possible later phases are excluded."
    },
    "source": {
      "publisher": "Epoch AI",
      "date": "2026-11-27",
      "url": "https://epoch.ai/data/ai-data-centers/directory/anthropic-river-bend"
    },
    "aliases": "Hut8 West Feliciana Parish Louisiana Saint Francisville Riverbend"
  },
  {
    "id": "delta-forge-2",
    "name": "Delta Forge 2",
    "operator": "Applied Digital",
    "place": "Brookwood, AL",
    "country": "United States",
    "coords": [
      33.26,
      -87.32
    ],
    "status": "construction",
    "description": "Applied Digital confirmed construction of its Alabama AI campus in November. The customer is a hyperscaler with delivery targeted for the first half of 2028.",
    "power": {
      "mw": {
        "construction": 210
      },
      "url": "https://www.sec.gov/Archives/edgar/data/1144879/000114487926000069/apldpresentation11232026.htm",
      "note": "Contracted critical IT capacity for the Brookwood campus."
    },
    "source": {
      "publisher": "Applied Digital (SEC filing)",
      "date": "2026-11-30",
      "url": "https://www.sec.gov/Archives/edgar/data/1144879/000149315226054701/formposasr.htm"
    },
    "aliases": "Alabama Tuscaloosa County DF2"
  },
  {
    "id": "iren-childress",
    "name": "IREN Childress · Horizon",
    "operator": "IREN / Microsoft",
    "place": "Childress, TX",
    "country": "United States",
    "coords": [
      34.43,
      -100.2
    ],
    "status": "operational",
    "description": "Microsoft accepted the first liquid-cooled Horizon deployment in August. IREN reports construction on the next three. This campus is separate from Crusoe and Lancium’s Childress project.",
    "power": {
      "mw": {
        "operational": 50,
        "construction": 150
      },
      "url": "https://www.sec.gov/Archives/edgar/data/1878848/000114036126032638/ef20080141_ex99-1.htm",
      "note": "Four 50 MW IT deployments for Microsoft. The 750 MW gross campus rating includes other infrastructure and uses."
    },
    "source": {
      "publisher": "IREN",
      "date": "2026-12-01",
      "url": "https://iren.com/resources/blog/childress-texas-iren-growing-together"
    },
    "aliases": "Iris Energy Texas NVIDIA GB300"
  },
  {
    "id": "coreweave-indiantown",
    "name": "CoreWeave Indiantown",
    "operator": "CoreWeave / Fontainebleau Digital / Warfield 18",
    "place": "Indiantown, FL",
    "country": "United States",
    "coords": [
      27.03,
      -80.49
    ],
    "status": "planned",
    "description": "CoreWeave proposes an AI training and inference campus on the former Florida Steel mill property. Project Growler still needs utility review and permits.",
    "power": {
      "mw": {
        "planned": 192.5
      },
      "estimate": "Developer projection",
      "note": "Proposed compute capacity for the full campus."
    },
    "source": {
      "publisher": "CoreWeave",
      "date": "2026-12-10",
      "url": "https://www.coreweave.com/news/coreweave-joins-fontainebleau-digital-and-warfield-18-on-planned-development-in-indiantown-florida"
    },
    "aliases": "Project Growler Martin County Florida Steel"
  },
  {
    "id": "fluidstack-abernathy",
    "name": "Abernathy AI Campus",
    "operator": "Fluidstack",
    "place": "Abernathy, TX",
    "country": "United States",
    "coords": [
      33.83,
      -101.84
    ],
    "status": "construction",
    "description": "The Abernathy joint venture is building a high-density computing facility in the Texas Panhandle. Epoch AI identifies Anthropic as the likely customer.",
    "power": {
      "mw": {
        "construction": 168
      },
      "url": "https://www.sec.gov/Archives/edgar/data/1083301/000162828026071671/R9.htm",
      "note": "Critical IT capacity for the building under construction. No customer handover has been confirmed."
    },
    "source": {
      "publisher": "Epoch AI",
      "date": "2026-11-27",
      "url": "https://epoch.ai/data/ai-data-centers/directory/anthropic-abernathy"
    },
    "aliases": "Texas TeraWulf FS CS I Anthropic Hale County"
  },
  {
    "id": "google-red-oak",
    "name": "Google Red Oak",
    "operator": "Google",
    "place": "Red Oak, TX",
    "country": "United States",
    "coords": [
      32.53,
      -96.8
    ],
    "status": "operational",
    "description": "Epoch AI tracks two buildings at Google’s Red Oak campus south of Dallas. It estimates the second entered service in December.",
    "power": {
      "mw": {
        "operational": 154
      },
      "estimate": "Epoch AI estimate",
      "note": "Modeled IT capacity of 77 MW per building. The second building’s opening date is an estimate."
    },
    "source": {
      "publisher": "Epoch AI",
      "date": "2026-12-01",
      "url": "https://epoch.ai/data/ai-data-centers/directory/google-red-oak"
    },
    "aliases": "Texas Ellis County TPU"
  },
  {
    "id": "soluna-dorothy-3",
    "name": "Project Dorothy 3",
    "operator": "Soluna / Applied Digital / ChronoScale",
    "place": "Silverton, TX",
    "country": "United States",
    "coords": [
      34.47,
      -101.3
    ],
    "status": "construction",
    "description": "Construction began in October next to the Briscoe wind farm. ChronoScale signed a ten-year lease for the first AI facility in December.",
    "power": {
      "mw": {
        "construction": 52.8,
        "planned": 50
      },
      "note": "The lease covers 52.8 MW of critical IT load. A further 50 MW is under power review. The longer-term 300 MW campus target is excluded."
    },
    "source": {
      "publisher": "Soluna (SEC filing)",
      "date": "2026-12-11",
      "url": "https://www.sec.gov/Archives/edgar/data/64463/000149315226056297/ex99-1.htm"
    },
    "aliases": "Texas Briscoe County Dorothy III"
  },
  {
    "id": "giga-clay",
    "name": "Project Clay",
    "operator": "Giga Energy",
    "place": "Hunt County, TX",
    "country": "United States",
    "coords": [
      33.12,
      -96.09
    ],
    "status": "construction",
    "description": "Giga Energy broke ground in July and signed a ten-year lease with an AI cloud provider in November. It expects to deliver the facility in spring 2027.",
    "power": {
      "mw": {
        "construction": 60
      },
      "note": "Giga Energy’s published capacity for the GigaBase data center. The developer does not specify the IT share."
    },
    "source": {
      "publisher": "Giga Energy",
      "date": "2026-11-17",
      "url": "https://www.gigaenergy.com/news/giga-news-hunt-county-deal"
    },
    "aliases": "Texas GigaBase Greenville"
  },
  {
    "id": "aib-clt1",
    "name": "AIB CLT1",
    "operator": "AIB Data Centers / Nebius",
    "place": "Moore, SC",
    "country": "United States",
    "coords": [
      34.83,
      -81.99
    ],
    "status": "planned",
    "description": "Spartanburg County approved a development agreement for the conversion of a former cryptocurrency site. Nebius contracted for two 25 MW halls, with delivery targeted for late 2027 and early 2028.",
    "power": {
      "mw": {
        "planned": 50
      },
      "url": "https://www.sec.gov/Archives/edgar/data/2070542/000121390026120948/ea031247901ex99-1.htm",
      "note": "The 12-year agreement covers 50 MW of critical IT capacity. Utility service has started, but the AI halls are still in permitting."
    },
    "source": {
      "publisher": "FOX Carolina",
      "date": "2026-11-18",
      "url": "https://www.foxcarolina.com/2026/11/18/spartanburg-co-council-gives-final-approval-3-data-center-agreements-advances-3-more/"
    },
    "aliases": "South Carolina Spartanburg County Tyger River Industrial Park"
  },
  {
    "id": "sbenergy-cosmos",
    "name": "Cosmos Research Campus",
    "operator": "SB Energy / SoftBank",
    "place": "Austin, TX",
    "country": "United States",
    "coords": [
      30.4,
      -97.85
    ],
    "status": "construction",
    "description": "SB Energy began construction in March on an AI research facility in Travis County. A SoftBank affiliate has leased the campus.",
    "power": {
      "mw": {
        "construction": 50
      },
      "note": "Approximate critical IT capacity under contract. Full service is targeted for 2027. Rent can start before customer delivery."
    },
    "source": {
      "publisher": "SB Energy (SEC filing)",
      "date": "2026-11-19",
      "url": "https://www.sec.gov/Archives/edgar/data/2133037/000162828026075026/sbenergy-sx1a3.htm"
    },
    "aliases": "Texas Travis County HighPoint 2222 Four Points"
  },
  {
    "id": "aws-wheatfield",
    "name": "AWS Project Rise",
    "operator": "Amazon Web Services",
    "place": "Wheatfield, IN",
    "country": "United States",
    "coords": [
      41.19,
      -87.05
    ],
    "status": "construction",
    "description": "AWS broke ground on its $7 billion Jasper County campus in November. Amazon’s 2.4 GW figure covers several northern Indiana campuses, with no separate figure for Wheatfield.",
    "source": {
      "publisher": "Data Center Dynamics",
      "date": "2026-11-16",
      "url": "https://www.datacenterdynamics.com/en/news/aws-breaks-ground-on-7bn-data-center-in-indiana/"
    },
    "aliases": "Indiana Jasper County Schahfer NIPSCO"
  },
  {
    "id": "google-journey",
    "name": "Google Project Journey",
    "operator": "Google",
    "place": "Haskell County, TX",
    "country": "United States",
    "coords": [
      33.21,
      -99.58
    ],
    "status": "construction",
    "description": "Google is building two cloud and AI facilities on Red Creek Road. Journey is the northern of two Haskell County campuses. Google has not disclosed power for this site.",
    "source": {
      "publisher": "The Dallas Morning News via Texas Metro News",
      "date": "2026-11-24",
      "url": "https://texasmetronews.com/a-rural-texas-county-was-shrinking-then-google-brought-two-hyperscale-data-center-campuses/"
    },
    "aliases": "Texas Red Creek Road"
  },
  {
    "id": "google-thelma",
    "name": "Google Project Thelma",
    "operator": "Google",
    "place": "Haskell County, TX",
    "country": "United States",
    "coords": [
      32.99,
      -99.58
    ],
    "status": "construction",
    "description": "Thelma is the southern of Google’s two Haskell County campuses. Two buildings are under construction on Loop Road. Site power remains undisclosed.",
    "source": {
      "publisher": "The Dallas Morning News via Texas Metro News",
      "date": "2026-11-24",
      "url": "https://texasmetronews.com/a-rural-texas-county-was-shrinking-then-google-brought-two-hyperscale-data-center-campuses/"
    },
    "aliases": "Texas Loop Road"
  },
  {
    "id": "fluidstack-solis-arx",
    "name": "Solis Arx",
    "operator": "Fluidstack",
    "place": "Wythe County, VA",
    "country": "United States",
    "coords": [
      36.95,
      -80.98
    ],
    "status": "construction",
    "description": "Fluidstack has started work on a phased AI campus at Progress Park. The developer has not published the capacity of the 99-acre site.",
    "source": {
      "publisher": "Data Center Dynamics",
      "date": "2026-11-10",
      "url": "https://www.datacenterdynamics.com/en/news/fluidstack-begins-construction-of-99-acre-data-center-campus-in-wythe-county-virginia/"
    },
    "aliases": "Virginia Wytheville Progress Park"
  },
  {
    "id": "softbank-southridge",
    "name": "Southridge Data Center",
    "operator": "SoftBank",
    "place": "Lee County, TX",
    "country": "United States",
    "coords": [
      30.42,
      -97.18
    ],
    "status": "planned",
    "description": "SoftBank applied for an air permit for AI infrastructure near Blue. This Sandow Lakes project is separate from SB Energy’s Freebird campus in Milam County. Published generation plans do not establish the data center load.",
    "source": {
      "publisher": "Data Center Dynamics",
      "date": "2026-12-04",
      "url": "https://www.datacenterdynamics.com/en/news/softbank-looks-to-develop-data-center-campus-outside-rockdale-texas/"
    },
    "aliases": "Texas Blue Lexington Sandow Lakes Alcoa"
  },
  {
    "id": "fermi-matador",
    "name": "Project Matador",
    "operator": "Fermi America",
    "place": "Amarillo area, TX",
    "country": "United States",
    "coords": [
      35.24,
      -101.68
    ],
    "status": "construction",
    "description": "Fermi reports site preparation and utility work at its AI campus. A hyperscaler committed funding for power development while lease talks continue. The 600 MW reservation describes supply, with no confirmed IT load.",
    "scale": {
      "label": "Reserved power development",
      "value": "600 MW"
    },
    "source": {
      "publisher": "Fermi (SEC filing)",
      "date": "2026-11-12",
      "url": "https://www.sec.gov/Archives/edgar/data/2071778/000121390026118351/ea031197701ex99-2.htm"
    },
    "aliases": "Texas Tech Panhandle Carson County"
  },
  {
    "id": "telus-rimouski",
    "name": "TELUS Sovereign AI Factory",
    "operator": "TELUS",
    "place": "Rimouski, Quebec",
    "country": "Canada",
    "coords": [
      48.45,
      -68.53
    ],
    "status": "operational",
    "description": "The Rimouski site serves AI workloads through TELUS’s sovereign compute service, with customer data processed in Canada.",
    "source": {
      "publisher": "TELUS",
      "date": "2025-09-24",
      "url": "https://www.telus.com/en/about/news-and-events/media-releases/telus-opens-canadas-first-fully-sovereign-ai-factory"
    }
  },
  {
    "id": "scala-ai-city",
    "name": "Scala AI City",
    "operator": "Scala Data Centers",
    "place": "Eldorado do Sul",
    "country": "Brazil",
    "coords": [
      -30.08,
      -51.62
    ],
    "status": "planned",
    "description": "The state announced an AI campus near Porto Alegre and a federal energy reservation. The initial plan calls for 54 MW of IT capacity, with options for much larger expansion.",
    "scale": {
      "label": "Planned initial IT load",
      "value": "54 MW"
    },
    "power": {
      "mw": {
        "planned": 54
      },
      "note": "The state announced 54 MW of IT load in the initial phase."
    },
    "source": {
      "publisher": "Rio Grande do Sul government",
      "date": null,
      "url": "https://estado.rs.gov.br/ministerio-de-minas-e-energia-autoriza-reserva-energetica-para-cidade-de-data-centers-no-rio-grande-do-sul"
    },
    "aliases": "Porto Alegre Rio Grande do Sul"
  },
  {
    "id": "kvandal",
    "name": "Kvandal AI Campus",
    "operator": "Nscale / Aker / Microsoft",
    "place": "Narvik, Nordland",
    "country": "Norway",
    "coords": [
      68.47,
      17.56
    ],
    "status": "construction",
    "description": "NTE Energi signed a five-year power purchase agreement for Nscale’s campus under construction near Narvik. Microsoft has contracted for capacity at the site originally announced as Stargate Norway.",
    "power": {
      "mw": {
        "construction": 230
      },
      "url": "https://www.nscale.com/press-releases/nscale-microsoft-norway",
      "note": "Nscale reports 230 MW for the Narvik campus covered by its expanded Microsoft agreement."
    },
    "source": {
      "publisher": "NTE Energi",
      "date": "2026-12-07",
      "url": "https://nte.no/blogg/nte-og-nscale-inngar-femarig-kraftavtale-for-datasenteret-i-narvik"
    },
    "aliases": "Stargate Norway"
  },
  {
    "id": "nebius-finland",
    "name": "Nebius Mäntsälä",
    "operator": "Nebius",
    "place": "Mäntsälä, Uusimaa",
    "country": "Finland",
    "coords": [
      60.64,
      25.32
    ],
    "status": "operational",
    "description": "Nebius expanded its Finnish facility to run high-density AI workloads. Its NVIDIA GB300 NVL72 deployment was serving production workloads in December 2025.",
    "power": {
      "mw": {
        "operational": 75
      },
      "url": "https://nebius.com/newsroom/nebius-to-construct-310-mw-ai-factory-in-finland",
      "note": "Nebius reported completion of the expansion at Mäntsälä to 75 MW in early 2026."
    },
    "source": {
      "publisher": "Nebius",
      "date": "2025-12-17",
      "url": "https://nebius.com/blog/posts/first-live-nvidia-gb300-nvl72-deployment-in-europe"
    }
  },
  {
    "id": "telekom-munich",
    "name": "Industrial AI Cloud",
    "operator": "Deutsche Telekom / Polarise",
    "place": "Munich, Bavaria",
    "country": "Germany",
    "coords": [
      48.16,
      11.6
    ],
    "status": "operational",
    "description": "Deutsche Telekom opened its Tucherpark AI factory with NVIDIA and Polarise. It provides accelerated computing to industrial, public sector and research customers.",
    "scale": {
      "label": "Published launch deployment",
      "value": "≈10,000 Blackwell GPUs"
    },
    "source": {
      "publisher": "Deutsche Telekom",
      "date": "2026-02-04",
      "url": "https://www.telekom.com/de/newsroom/aktuelles/medieninformationen/2026/02/deutschlands-erste-ki-fabrik-fuer-die-industrie"
    },
    "aliases": "Munchen Munich Tucherpark NVIDIA",
    "power": {
      "mw": {
        "operational": 16
      },
      "estimate": "GPU-based estimate",
      "url": "https://docs.nvidia.com/dgx/dgxb200-user-guide/introduction-to-dgxb200.html",
      "note": "About 10,000 mixed B200 and RTX PRO GPUs. The 600–1,000 W board ratings, DGX B200 server overhead and 14% allowance for other IT equipment give an indicative 12–20 MW range. The circle uses its midpoint."
    }
  },
  {
    "id": "stargate-uae",
    "name": "Stargate UAE",
    "operator": "G42 / Khazna / OpenAI",
    "place": "Abu Dhabi",
    "country": "United Arab Emirates",
    "coords": [
      24.43,
      54.45
    ],
    "status": "construction",
    "description": "Khazna finished construction of the first two buildings and announced the start of commissioning on December 8. Preparations for the next phase are underway.",
    "scale": {
      "label": "Announced Stargate capacity",
      "value": "1 GW"
    },
    "power": {
      "mw": {
        "construction": 200,
        "planned": 800
      },
      "url": "https://www.g42.ai/resources/news/global-tech-alliance-launches-stargate-uae",
      "note": "The first 200 MW remains in Building until commissioning is complete. Another 800 MW brings Stargate to 1 GW within the larger UAE–U.S. AI Campus."
    },
    "source": {
      "publisher": "Khazna Data Centers",
      "date": "2026-12-08",
      "url": "https://khaznadatacenters.com/press-release/g42-completes-major-construction-milestone-at-uae-us-ai-campus/"
    },
    "aliases": "UAE Middle East"
  },
  {
    "id": "google-vizag",
    "name": "Google AI Hub · Vizag",
    "operator": "Google / AdaniConneX",
    "place": "Visakhapatnam, Andhra Pradesh",
    "country": "India",
    "coords": [
      17.72,
      83.31
    ],
    "status": "construction",
    "description": "Google broke ground in April 2026 on the Visakhapatnam hub, which pairs a large AI data center with subsea connectivity and energy infrastructure.",
    "power": {
      "mw": {
        "construction": 1000
      },
      "url": "https://blog.google/intl/en-in/company-news/from-seed-to-scale-partnering-with-indias-startups-to-build-the-ai-future/",
      "note": "Google’s 1 GW target for the Vizag AI hub. The campus broke ground in April 2026."
    },
    "source": {
      "publisher": "Google",
      "date": "2026-04-28",
      "url": "https://blog.google/intl/en-in/google-ai-hub-scaling-indias-ai-infrastructure-and-community-impact/"
    },
    "aliases": "Vizag"
  },
  {
    "id": "meta-jamnagar",
    "name": "Meta–Reliance Jamnagar",
    "operator": "Reliance / Meta",
    "place": "Jamnagar, Gujarat",
    "country": "India",
    "coords": [
      22.36,
      69.85
    ],
    "status": "planned",
    "description": "Reliance and Meta announced a dedicated AI-enabled facility within Reliance’s Jamnagar campus. The pin marks the area; it represents the announced Meta facility within the wider development.",
    "scale": {
      "label": "Announced first phase",
      "value": "168 MW"
    },
    "power": {
      "mw": {
        "planned": 168
      },
      "note": "Reliance’s announced capacity for Meta’s facility within the Jamnagar campus."
    },
    "source": {
      "publisher": "Reliance Industries",
      "date": "2026-06-10",
      "url": "https://www.ril.com/sites/default/files/2026-06/SE_10062026.pdf"
    }
  },
  {
    "id": "airtrunk-jhb1",
    "name": "AirTrunk JHB1",
    "operator": "AirTrunk",
    "place": "Johor Bahru, Johor",
    "country": "Malaysia",
    "coords": [
      1.56,
      103.66
    ],
    "status": "operational",
    "description": "AirTrunk opened the first phase of its Johor Bahru hyperscale campus in 2024. It supports high-density computing with direct-to-chip liquid cooling.",
    "scale": {
      "label": "Announced campus scale",
      "value": "150+ MW"
    },
    "power": {
      "mw": {
        "operational": 50
      },
      "url": "https://airtrunk.com/wp-content/uploads/2024/10/AirTrunk-Liquid-Cooling-Report.pdf",
      "note": "50 MW is a lower bound for the initial commissioned tranche. The campus design is larger."
    },
    "source": {
      "publisher": "AirTrunk",
      "date": null,
      "url": "https://airtrunk.com/airtrunk-opens-ai-ready-data-centre-in-malaysia-accelerating-innovation-and-the-energy-transition/"
    },
    "aliases": "JHB1 Johor"
  },
  {
    "id": "softbank-tomakomai",
    "name": "Tomakomai AI Data Center",
    "operator": "SoftBank",
    "place": "Tomakomai, Hokkaido",
    "country": "Japan",
    "coords": [
      42.63,
      141.65
    ],
    "status": "construction",
    "description": "SoftBank is building an AI campus in Hokkaido, with an initial 50 MW phase and room to expand beyond 300 MW.",
    "scale": {
      "label": "Planned first phase",
      "value": "50 MW"
    },
    "power": {
      "mw": {
        "construction": 50,
        "planned": 250
      },
      "url": "https://www.softbank.jp/business/service/platform/datacenter/tomakomai",
      "note": "SoftBank expects 50 MW at opening and more than 300 MW of total receiving capacity at full scale. The expansion arc uses the 250 MW difference as a lower bound."
    },
    "source": {
      "publisher": "SoftBank",
      "date": "2026-02-25",
      "url": "https://www.softbank.jp/en/sbnews/entry/20260225_01"
    },
    "aliases": "Hokkaido"
  },
  {
    "id": "zhengzhou-ai4s",
    "name": "Zhengzhou AI4S Cluster",
    "operator": "National Supercomputing Network",
    "place": "Zhengzhou, Henan",
    "country": "China",
    "coords": [
      34.75,
      113.63
    ],
    "status": "operational",
    "description": "China’s national supercomputing network brought an AI-for-science cluster online in Zhengzhou. It supports scientific computing, model training and inference.",
    "scale": {
      "label": "Reported deployment",
      "value": "60,000 accelerators"
    },
    "source": {
      "publisher": "Xinhua",
      "date": "2026-04-15",
      "url": "https://govt.chinadaily.com.cn/s/202604/15/WS69df2698498e23165e06ec9b/china-activates-its-largest-scientific-intelligent-computing-cluster.html"
    },
    "aliases": "China national supercomputing network"
  },
  {
    "id": "qts-cambois",
    "name": "QTS Cambois Campus",
    "operator": "QTS / Blackstone",
    "place": "Cambois, Northumberland",
    "country": "United Kingdom",
    "coords": [
      55.15,
      -1.54
    ],
    "status": "construction",
    "description": "QTS is developing a large campus on the former Blyth Power Station site. The developer reports earthworks as part of the first phase.",
    "power": {
      "mw": {
        "construction": 144,
        "planned": 576
      },
      "url": "https://www.corgan.com/projects/qts-data-center-campus-cambois",
      "note": "The campus plan specifies 72 MW of IT capacity per building. Phase 1 includes two of the ten buildings."
    },
    "source": {
      "publisher": "QTS Data Centers",
      "date": null,
      "url": "https://q.com/data-centers/cambois/"
    },
    "aliases": "UK England Blyth"
  },
  {
    "id": "eclairion-essonne",
    "name": "Éclairion Bruyères-le-Châtel",
    "operator": "Éclairion",
    "place": "Bruyères-le-Châtel, Essonne",
    "country": "France",
    "coords": [
      48.59,
      2.19
    ],
    "status": "operational",
    "description": "Éclairion opened the first phase of its modular high-density computing campus south of Paris in 2025. The site hosts accelerated computing clusters.",
    "scale": {
      "label": "Published first phase",
      "value": "60 MW"
    },
    "power": {
      "mw": {
        "operational": 60
      },
      "note": "Éclairion reports 60 MW in its operational first phase."
    },
    "source": {
      "publisher": "Éclairion",
      "date": null,
      "url": "https://eclairion.com/en/sites/bruyeres-le-chatel"
    },
    "aliases": "Paris Eclairion"
  },
  {
    "id": "sk-ulsan",
    "name": "SK–AWS Ulsan AI Data Center",
    "operator": "SK Group / Amazon Web Services",
    "place": "Ulsan",
    "country": "South Korea",
    "coords": [
      35.5,
      129.33
    ],
    "status": "construction",
    "description": "SK broke ground on this AI-dedicated campus in August 2025. AWS plans to offer an AI Zone using the facility.",
    "power": {
      "mw": {
        "construction": 100,
        "planned": 900
      },
      "url": "https://www.ulsan.go.kr/u/rep/bbs/view.do?bbsId=BBS_0000000000000027&dataId=182204&mId=001004003001000000",
      "note": "Ulsan described about 100 MW under construction and a plan to expand the campus to 1 GW."
    },
    "source": {
      "publisher": "SK Group",
      "date": "2025-10-01",
      "url": "https://eng.sk.com/news/sk-group-partners-with-openai-to-advance-global-ai-infrastructure"
    },
    "aliases": "Korea AWS"
  },
  {
    "id": "nextdc-m3",
    "name": "NEXTDC M3 Melbourne",
    "operator": "NEXTDC",
    "place": "West Footscray, Victoria",
    "country": "Australia",
    "coords": [
      -37.8,
      144.87
    ],
    "status": "operational",
    "description": "The operating M3 campus provides colocation for cloud and AI workloads. NEXTDC lists 41,000 square metres of technical space for the campus.",
    "scale": {
      "label": "Published technical space",
      "value": "41,000 m²"
    },
    "power": {
      "mw": {
        "operational": 40,
        "construction": 185
      },
      "url": "https://www.nextdc.com/hubfs/ASX%20Announcements/1H26%20Results%20Presentation.pdf",
      "note": "NEXTDC’s first-half FY2026 presentation reports 40 MW operational and 185 MW in progress."
    },
    "source": {
      "publisher": "NEXTDC",
      "date": null,
      "url": "https://www.nextdc.com/data-centres/melbourne-data-centres-colocation"
    },
    "aliases": "Melbourne"
  },
  {
    "id": "firmus-tasmania",
    "name": "Project Southgate · Tasmania",
    "operator": "Firmus",
    "place": "Launceston, Tasmania",
    "country": "Australia",
    "coords": [
      -41.46,
      147.19
    ],
    "status": "construction",
    "description": "Firmus is building a modular, liquid-cooled campus in the Tasmanian AI Factory Zone. Southgate also includes separate mainland deployments.",
    "scale": {
      "label": "Planned Tasmania deployment",
      "value": "36,000 GPUs"
    },
    "power": {
      "mw": {
        "construction": 44
      },
      "url": "https://firmus.co/newsroom/tasmanian-world-first-ai-factory-zone-clears-path-for-firmus-project-southgate",
      "note": "Firmus announced 44 MW for Stage 1a. This excludes other Tasmanian and mainland developments."
    },
    "source": {
      "publisher": "Firmus",
      "date": null,
      "url": "https://firmus.co/newsroom/firmus-project-southgate-goes-on-net-with-megaport"
    },
    "aliases": "Green AI Factory Tasmania"
  },
  {
    "id": "ixafrica-nbox1",
    "name": "iXAfrica NBOX1",
    "operator": "iXAfrica Data Centres",
    "place": "Nairobi",
    "country": "Kenya",
    "coords": [
      -1.33,
      36.9
    ],
    "status": "operational",
    "description": "The first AI-ready phase of the Nairobi hyperscale campus has opened. The 4.5 MW facility forms part of a wider 22.5 MW campus.",
    "scale": {
      "label": "Operational first phase",
      "value": "4.5 MW"
    },
    "power": {
      "mw": {
        "operational": 4.5
      },
      "note": "iXAfrica’s 4.5 MW first phase in service at the Nairobi campus."
    },
    "source": {
      "publisher": "iXAfrica Data Centres",
      "date": "2025-02-26",
      "url": "https://ixafrica.co.ke/kenyas-cloud-ai-capability-expands-with-ixafrica-data-centres-4-5mw-hyperscale-facility/"
    },
    "aliases": "East Africa"
  },
  {
    "id": "wonder-valley-alberta",
    "name": "Wonder Valley Alberta",
    "operator": "O’Leary Digital",
    "place": "Greenview, Alberta",
    "country": "Canada",
    "coords": [
      54.812,
      -118.683
    ],
    "status": "planned",
    "description": "Canada’s Impact Assessment Agency is reviewing a request to designate the proposed AI park for federal assessment. O’Leary Digital proposes four phases at the Greenview Industrial Gateway.",
    "source": {
      "publisher": "Impact Assessment Agency of Canada",
      "date": "2026-11-17",
      "url": "https://iaac-aeic.gc.ca/050/evaluations/proj/90892?culture=en-CA"
    },
    "aliases": "Greenview Industrial Gateway Grande Prairie O'Leary Oleary",
    "power": {
      "mw": {
        "planned": 5500
      },
      "estimate": "Developer projection",
      "url": "https://www.olearydigital.ai/",
      "note": "The federal registry lists eleven 500 MW data center clusters. The separate proposal for up to 9 GW of gas generation is excluded."
    }
  },
  {
    "id": "meta-alberta",
    "name": "Meta Sturgeon County",
    "operator": "Meta",
    "place": "Sturgeon County, Alberta",
    "country": "Canada",
    "coords": [
      53.73,
      -113.42
    ],
    "status": "construction",
    "description": "Meta broke ground on its first Canadian AI data center in July. In November the federal assessment agency confirmed that substantial work had begun and closed the designation request.",
    "power": {
      "mw": {
        "construction": 1000
      },
      "note": "Meta’s announced capacity for the campus.",
      "url": "https://about.fb.com/news/2026/07/breaking-ground-on-metas-first-data-center-in-canada/"
    },
    "source": {
      "publisher": "Impact Assessment Agency of Canada",
      "date": "2026-11-10",
      "url": "https://iaac-aeic.gc.ca/050/evaluations/proj/90873"
    },
    "aliases": "Alberta Edmonton"
  },
  {
    "id": "firmus-tailem-bend",
    "name": "Project Southgate · Tailem Bend",
    "operator": "Firmus",
    "place": "Tailem Bend, South Australia",
    "country": "Australia",
    "coords": [
      -35.25,
      139.46
    ],
    "status": "planned",
    "description": "Firmus is seeking approvals for an AI factory near Murray Bridge as part of the Southgate program.",
    "power": {
      "mw": {
        "planned": 1000
      },
      "note": "Planned critical IT load at full buildout, subject to approval. The proposed power connection is 1.2 GW."
    },
    "source": {
      "publisher": "Firmus",
      "date": null,
      "url": "https://firmus.co/sa-community"
    },
    "aliases": "Murray Bridge"
  },
  {
    "id": "firmus-stirling-north",
    "name": "Project Southgate · Stirling North",
    "operator": "Firmus",
    "place": "Stirling North, South Australia",
    "country": "Australia",
    "coords": [
      -32.48,
      137.84
    ],
    "status": "planned",
    "description": "Firmus is seeking approvals for an AI factory near Port Augusta as part of the Southgate program.",
    "power": {
      "mw": {
        "planned": 1300
      },
      "note": "Planned critical IT load at full buildout, subject to approval. The proposed power connection is 1.5 GW."
    },
    "source": {
      "publisher": "Firmus",
      "date": null,
      "url": "https://firmus.co/sa-community"
    },
    "aliases": "Port Augusta"
  },
  {
    "id": "nscale-glomfjord",
    "name": "Nscale Glomfjord",
    "operator": "Nscale",
    "place": "Glomfjord, Nordland",
    "country": "Norway",
    "coords": [
      66.82,
      13.94
    ],
    "status": "operational",
    "description": "Nscale operates an AI data center in Glomfjord with capacity to expand.",
    "power": {
      "mw": {
        "operational": 30,
        "planned": 30
      },
      "note": "Nscale reports 30 MW of live compute capacity and potential to expand to 60 MW total."
    },
    "source": {
      "publisher": "Nscale",
      "date": null,
      "url": "https://www.nscale.com/ai-infrastructure"
    },
    "aliases": "Meløy"
  },
  {
    "id": "groq-dammam",
    "name": "GroqCloud Dammam",
    "operator": "Groq / HUMAIN",
    "place": "Dammam",
    "country": "Saudi Arabia",
    "coords": [
      26.42,
      50.09
    ],
    "status": "operational",
    "description": "GroqCloud confirmed AI inference service from its Dammam data center and announced funding for additional accelerator deployments in Saudi Arabia.",
    "source": {
      "publisher": "Groq / HUMAIN",
      "date": "2025-02-10",
      "url": "https://groq.humain.ai/saudi-arabia-announces-1-5-billion-expansion-to-fuel-ai-powered-economy-with-groq/"
    },
    "aliases": "Saudi Arabia LPU inference Aramco"
  },
  {
    "id": "airtrunk-jhb2",
    "name": "AirTrunk JHB2",
    "operator": "AirTrunk",
    "place": "Iskandar Puteri, Johor",
    "country": "Malaysia",
    "coords": [
      1.47,
      103.63
    ],
    "status": "construction",
    "description": "AirTrunk started building its second Johor campus during its 2025 financial year. The campus is designed for cloud and AI workloads.",
    "power": {
      "mw": {
        "construction": 270
      },
      "url": "https://airtrunk.com/location/jhb2-johor/",
      "note": "Published campus design capacity of over 270 MW. AirTrunk has not specified a phase breakdown."
    },
    "source": {
      "publisher": "AirTrunk",
      "date": null,
      "url": "https://airtrunk.com/wp-content/uploads/2025/10/AT_Sustainability-Report-2025-Final.pdf"
    },
    "aliases": "Johor Bahru"
  },
  {
    "id": "nebius-lappeenranta",
    "name": "Nebius Lappeenranta",
    "operator": "Nebius / Polarnode",
    "place": "Lappeenranta, South Karelia",
    "country": "Finland",
    "coords": [
      61.02,
      28.27
    ],
    "status": "construction",
    "description": "Nebius and Polarnode are building a multi-building AI factory in the Pajarila area. The first phase is expected to go live in 2027.",
    "source": {
      "publisher": "Nebius (SEC filing)",
      "date": "2026-11-12",
      "url": "https://www.sec.gov/Archives/edgar/data/1513845/000110465926126008/tm2629571d1_ex99-2.htm"
    },
    "aliases": "Finland Pajarila",
    "power": {
      "mw": {
        "planned": 310
      },
      "estimate": "Developer projection",
      "url": "https://nebius.com/newsroom/nebius-to-construct-310-mw-ai-factory-in-finland",
      "note": "Nebius projects up to 310 MW at full buildout. The first phase is under construction, but the developer has not specified its share of that total."
    }
  },
  {
    "id": "softbank-sakai",
    "name": "Osaka Sakai AI Data Center",
    "operator": "SoftBank",
    "place": "Sakai, Osaka",
    "country": "Japan",
    "coords": [
      34.59,
      135.43
    ],
    "status": "construction",
    "description": "SoftBank is adapting the former Sharp display factory into an AI campus with a target to open in its fiscal year ending March 2028.",
    "power": {
      "mw": {
        "construction": 140
      },
      "url": "https://www.softbank.jp/en/corp/sustainability/materiality/next-gen-infra/",
      "note": "SoftBank’s announced power capacity for the first opening milestone."
    },
    "source": {
      "publisher": "SoftBank",
      "date": "2026-05-11",
      "url": "https://www.softbank.jp/en/corp/news/press/sbkk/2026/20260511_01/"
    },
    "aliases": "Osaka Japan Sharp Brain Data Center"
  },
  {
    "id": "ecodatacenter-borlange",
    "name": "Kvarnsveden AI Campus",
    "operator": "EcoDataCenter / Mistral AI",
    "place": "Borlänge, Dalarna",
    "country": "Sweden",
    "coords": [
      60.51,
      15.39
    ],
    "status": "construction",
    "description": "EcoDataCenter started construction at the former Kvarnsveden paper mill in 2025. Mistral plans to deploy Vera Rubin GPUs at the campus.",
    "power": {
      "mw": {
        "construction": 24
      },
      "url": "https://ecodatacenter.tech/hubfs/Annual%20Report%202025_EcoDC%20Holding%20AB_ENG.pdf",
      "note": "Combined design capacity for buildings B1 and B2, as reported in the 2025 annual report."
    },
    "source": {
      "publisher": "EcoDataCenter",
      "date": "2026-02-11",
      "url": "https://ecodatacenter.tech/press/mistral-ai-and-ecodatacenter-partner-to-build-ai-focused-data-center-in-sweden-3431886"
    },
    "aliases": "Sweden Borlange EDC2"
  },
  {
    "id": "start-campus-sines",
    "name": "SINES Data Campus",
    "operator": "Start Campus / Nscale / Microsoft",
    "place": "Sines, Setúbal",
    "country": "Portugal",
    "coords": [
      37.96,
      -8.88
    ],
    "status": "operational",
    "description": "Start Campus operates SIN01. Nscale acquired the SIN02 site for a Microsoft deployment of more than 66,000 NVIDIA Vera Rubin GPUs starting in late 2027.",
    "power": {
      "mw": {
        "operational": 37.5,
        "planned": 200
      },
      "url": "https://www.startcampus.pt/sustainability_update_2025",
      "note": "SIN01 contributes 37.5 MW. Nscale confirmed a 200 MW expansion at SIN02. The other proposed buildings have no confirmed AI allocation."
    },
    "source": {
      "publisher": "Nscale (SEC filing)",
      "date": "2026-11-12",
      "url": "https://www.sec.gov/Archives/edgar/data/2110365/000119312526458722/ck0002110365-20261112.htm"
    },
    "aliases": "Sines Portugal SIN01 SIN02"
  },
  {
    "id": "nscale-loughton",
    "name": "Nscale Loughton",
    "operator": "Nscale",
    "place": "Loughton, Essex",
    "country": "United Kingdom",
    "coords": [
      51.65,
      0.06
    ],
    "status": "planned",
    "description": "The utility withdrew Loughton’s power allocation and connection date. The associated Microsoft order ended. Nscale says it is seeking alternative power for the project.",
    "power": {
      "mw": {
        "planned": 90
      },
      "estimate": "Developer projection",
      "url": "https://www.nscale.com/ai-infrastructure",
      "note": "The 90 MW design is contingent on a replacement power supply."
    },
    "source": {
      "publisher": "Nscale (SEC filing)",
      "date": "2026-11-12",
      "url": "https://www.sec.gov/Archives/edgar/data/2110365/000119312526458722/ck0002110365-20261112.htm"
    },
    "aliases": "England London Essex UK"
  },
  {
    "id": "airtrunk-jhb3",
    "name": "AirTrunk JHB3",
    "operator": "AirTrunk",
    "place": "Iskandar Puteri, Johor",
    "country": "Malaysia",
    "coords": [
      1.45,
      103.63
    ],
    "status": "planned",
    "description": "AirTrunk announced this campus alongside JHB4. It reports more than 280 MW of combined planned IT load across the two sites.",
    "source": {
      "publisher": "AirTrunk",
      "date": "2026-04-30",
      "url": "https://airtrunk.com/airtrunk-doubles-down-in-malaysia-with-two-new-hyperscale-campuses-in-johor-bahru/"
    },
    "aliases": "Johor Bahru"
  },
  {
    "id": "airtrunk-jhb4",
    "name": "AirTrunk JHB4",
    "operator": "AirTrunk",
    "place": "Iskandar Puteri, Johor",
    "country": "Malaysia",
    "coords": [
      1.45,
      103.63
    ],
    "status": "planned",
    "description": "AirTrunk announced this campus alongside JHB3. Its individual IT load has not been published.",
    "source": {
      "publisher": "AirTrunk",
      "date": "2026-04-30",
      "url": "https://airtrunk.com/airtrunk-doubles-down-in-malaysia-with-two-new-hyperscale-campuses-in-johor-bahru/"
    },
    "aliases": "Johor Bahru"
  },
  {
    "id": "coreweave-den01",
    "name": "atNorth DEN01",
    "operator": "atNorth / CoreWeave",
    "place": "Ballerup, Copenhagen",
    "country": "Denmark",
    "coords": [
      55.73,
      12.38
    ],
    "status": "operational",
    "description": "CoreWeave reported most of its AI computing capacity online at atNorth’s Copenhagen data center in October 2026. The site has a district heating agreement to reuse surplus heat.",
    "scale": {
      "label": "CoreWeave IT capacity target",
      "value": "22.5 MW"
    },
    "source": {
      "publisher": "CoreWeave",
      "date": "2026-10-27",
      "url": "https://coreweave.com/news/coreweave-expands-global-ai-cloud-platform-with-new-capacity-in-denmark-and-first-ai-network-backbone"
    },
    "aliases": "Denmark Copenhagen Ballerup"
  },
  {
    "id": "vnet-bayin",
    "name": "VNET Bayin Ulanqab",
    "operator": "VNET",
    "place": "Ulanqab, Inner Mongolia",
    "country": "China",
    "coords": [
      41.03,
      113.13
    ],
    "status": "operational",
    "description": "VNET is developing the Bayin AI campus in Ulanqab. Epoch tracks an operating eastern cluster and a later western buildout.",
    "power": {
      "mw": {
        "operational": 221,
        "construction": 479
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/vnet-bayin-ulanqab",
      "note": "Estimated IT power of the operating cluster and the additional buildings in the tracked nine-building buildout."
    },
    "source": {
      "publisher": "Epoch AI",
      "date": null,
      "url": "https://epoch.ai/data/ai-data-centers/directory/vnet-bayin-ulanqab"
    },
    "aliases": "Inner Mongolia Wulanchabu"
  },
  {
    "id": "dayone-nusajaya",
    "name": "DayOne Nusajaya",
    "operator": "DayOne",
    "place": "Iskandar Puteri, Johor",
    "country": "Malaysia",
    "coords": [
      1.44,
      103.63
    ],
    "status": "operational",
    "description": "DayOne operates its Nusajaya Tech Park campus in Johor. Epoch models the capacity of the site independently from DayOne Kempas.",
    "power": {
      "mw": {
        "operational": 473
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/dayone-nusajaya",
      "note": "Epoch’s site-level modeled IT capacity. DayOne publishes in-service capacity for the two Johor campuses together."
    },
    "source": {
      "publisher": "DayOne",
      "date": null,
      "url": "https://dayonedc.com/market/johor"
    },
    "aliases": "NTP Nusajaya Tech Park GDS Johor Bahru"
  },
  {
    "id": "envision-galaxy",
    "name": "Envision Galaxy Ulanqab",
    "operator": "Envision",
    "place": "Ulanqab, Inner Mongolia",
    "country": "China",
    "coords": [
      41.03,
      113.13
    ],
    "status": "operational",
    "description": "Envision commissioned the first phase of this renewable-powered AI campus in Ulanqab and plans further buildout.",
    "scale": {
      "label": "Developer’s long-term design",
      "value": "Over 2 GW"
    },
    "power": {
      "mw": {
        "operational": 118,
        "construction": 117,
        "planned": 235
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/envision-galaxy-ulanqab",
      "note": "The first building accounts for an estimated 118 MW. The next modeled milestone adds 117 MW and the later buildout adds another 235 MW."
    },
    "source": {
      "publisher": "Envision",
      "date": "2026-08-06",
      "url": "https://www.prnewswire.com/news-releases/envision-commissions-galaxy-campus-in-ulanqab-establishing-a-new-model-for-gigawatt-scale-ai-infrastructure-302844834.html"
    },
    "aliases": "Inner Mongolia Wulanchabu"
  },
  {
    "id": "huawei-wuhu",
    "name": "Huawei Wuhu",
    "operator": "Huawei Cloud",
    "place": "Wuhu, Anhui",
    "country": "China",
    "coords": [
      31.35,
      118.39
    ],
    "status": "operational",
    "description": "Huawei Cloud’s Wuhu development includes multiple zones. Epoch tracks eight buildings with AI infrastructure.",
    "power": {
      "mw": {
        "operational": 199,
        "construction": 165,
        "planned": 93
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/huawei-wuhu",
      "note": "The current five buildings account for an estimated 199 MW. The sixth adds 165 MW and the later buildings add another 93 MW."
    },
    "source": {
      "publisher": "Huawei Cloud",
      "date": null,
      "url": "https://activity.huaweicloud.com/events/east-china1.html"
    },
    "aliases": "Anhui Jiangbei Ascend"
  },
  {
    "id": "dayone-kempas",
    "name": "DayOne Kempas",
    "operator": "DayOne",
    "place": "Kempas, Johor",
    "country": "Malaysia",
    "coords": [
      1.56,
      103.73
    ],
    "status": "operational",
    "description": "Kempas Tech Park is DayOne’s second Johor campus and is tracked separately from Nusajaya.",
    "power": {
      "mw": {
        "operational": 422
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/dayone-kempas",
      "note": "Epoch’s modeled IT capacity rounded to the nearest MW. DayOne publishes in-service capacity for the two campuses together."
    },
    "source": {
      "publisher": "DayOne",
      "date": null,
      "url": "https://dayonedc.com/market/johor"
    },
    "aliases": "KTP Kempas Tech Park Johor Bahru GDS"
  },
  {
    "id": "huawei-horinger",
    "name": "Huawei Horinger",
    "operator": "Huawei Cloud",
    "place": "Horinger, Inner Mongolia",
    "country": "China",
    "coords": [
      40.38,
      111.82
    ],
    "status": "operational",
    "description": "Huawei’s Horinger campus near Hohhot has operating AI infrastructure and a building under construction in its eastern zone.",
    "power": {
      "mw": {
        "operational": 184.3,
        "construction": 162.1
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/huawei-horinger",
      "note": "Modeled operating IT capacity and incremental capacity of the new building tracked by Epoch."
    },
    "source": {
      "publisher": "Epoch AI",
      "date": null,
      "url": "https://epoch.ai/data/ai-data-centers/directory/huawei-horinger"
    },
    "aliases": "Helingeer Hohhot Inner Mongolia Ascend"
  },
  {
    "id": "quantum-dc-tungkillo",
    "name": "Tungkillo Compute and Energy Hub",
    "operator": "Quantum DC",
    "place": "Tungkillo, South Australia",
    "country": "Australia",
    "coords": [
      -34.83,
      139.1
    ],
    "status": "planned",
    "description": "Quantum DC paused its approvals process on November 12 to consult the community and South Australian government. It no longer expects to file a development application in 2026.",
    "power": {
      "mw": {
        "planned": 1200
      },
      "estimate": "Developer projection",
      "note": "Approximate hyperscale data center capacity in Quantum DC’s proposal. The developer has not published a separate IT load."
    },
    "source": {
      "publisher": "Quantum DC",
      "date": "2026-11-12",
      "url": "https://quantumdc.com.au/tungkillo"
    },
    "aliases": "Adelaide Hills Collins Road Quantum DC"
  },
  {
    "id": "gingerah-project-meridien",
    "name": "Gingerah Project Meridien",
    "operator": "Gingerah Energy / Karajarri Traditional Lands Association",
    "place": "La Grange, Western Australia",
    "country": "Australia",
    "coords": [
      -18.8,
      121.94
    ],
    "status": "planned",
    "description": "Gingerah Energy and the Karajarri Traditional Lands Association propose an off-grid AI training campus south of Broome. The project has been referred for federal environmental review.",
    "power": {
      "mw": {
        "planned": 1000
      },
      "estimate": "Developer projection",
      "note": "Proposed upper bound for IT load across the campus. The project has a separate generation and storage proposal."
    },
    "source": {
      "publisher": "WA Investments",
      "date": null,
      "url": "https://wainvestments.com.au/projects/gingerah-energy-hub/?project=view"
    },
    "aliases": "Gingerah Energy Hub Broome Bidyadanga La Grange Karajarri"
  },
  {
    "id": "iren-redbank",
    "name": "IREN Redbank",
    "operator": "IREN",
    "place": "Wagga Wagga, New South Wales",
    "country": "Australia",
    "coords": [
      -35.2,
      147.41
    ],
    "status": "planned",
    "description": "IREN has proposed a data center campus for high-performance computing west of the Gregadoo Waste Management Centre. Assessment and grid connection work are ongoing, with first power targeted for 2029.",
    "power": {
      "mw": {
        "planned": 900
      },
      "estimate": "Developer projection",
      "note": "IREN’s published total planned capacity for the campus. The grid connection is being pursued and the IT load is unspecified."
    },
    "source": {
      "publisher": "IREN",
      "date": null,
      "url": "https://redbankdatacentre.com.au/"
    },
    "aliases": "Redbank Data Centre Gregadoo Wagga NSW"
  },
  {
    "id": "drax-north-yorkshire",
    "name": "Drax North Yorkshire",
    "operator": "Drax / Brookfield / Radiant",
    "place": "Drax, North Yorkshire",
    "country": "United Kingdom",
    "coords": [
      53.74,
      -0.99
    ],
    "status": "planned",
    "description": "Drax, Brookfield and Radiant plan a data center campus for cloud and AI workloads at Drax Power Station. The first phase is targeted for early 2028.",
    "power": {
      "mw": {
        "planned": 100
      },
      "estimate": "Developer projection",
      "note": "First-phase capacity target. The partners describe 500 MW as a subsequent expansion ambition."
    },
    "source": {
      "publisher": "Drax",
      "date": "2026-11-03",
      "url": "https://www.drax.com/news/drax-brookfield-and-radiant-announce-20bn-partnership-to-deliver-gw-scale-data-centre-capacity-at-drax-power-station/"
    },
    "aliases": "Selby Drax Power Station England UK"
  },
  {
    "id": "everwind-point-tupper",
    "name": "EverWind Point Tupper",
    "operator": "EverWind / Anthropic",
    "place": "Point Tupper, Nova Scotia",
    "country": "Canada",
    "coords": [
      45.59,
      -61.37
    ],
    "status": "construction",
    "description": "EverWind selected Hypertec to build the first facility for Anthropic at Point Tupper. Site preparation, earthworks and crane work are underway.",
    "power": {
      "mw": {
        "construction": 95,
        "planned": 325
      },
      "estimate": "Developer projection",
      "url": "https://everwindfuels.com/2026/10/everwind-announces-10-billion-investment-in-point-tupper-data-centre-campus-and-renewable-energy-portfolio-across-nova-scotia/",
      "note": "The initial 95 MW facility is part of the 420 MW campus plan. Further expansion is subject to grid and regulatory approvals."
    },
    "source": {
      "publisher": "EverWind",
      "date": "2026-12-11",
      "url": "https://everwindfuels.com/2026/12/everwind-selects-canadian-technology-and-ai-infrastructure-leader-hypertec-to-build-phase-1-of-the-point-tupper-data-centre-campus/"
    },
    "aliases": "Port Hawkesbury Strait of Canso EverWind Data Centres Hypertec Kiewit"
  },
  {
    "id": "iren-badajoz",
    "name": "IREN Badajoz",
    "operator": "IREN",
    "place": "Badajoz, Extremadura",
    "country": "Spain",
    "coords": [
      38.88,
      -6.97
    ],
    "status": "planned",
    "description": "IREN secured grid-connected power and a civil works license for its Badajoz AI campus. It targets initial operations in 2028.",
    "power": {
      "mw": {
        "planned": 300
      },
      "estimate": "Developer projection",
      "note": "Approximate capacity of the proposed campus. IREN’s announcement does not specify a separate IT load."
    },
    "source": {
      "publisher": "IREN",
      "date": "2026-10-21",
      "url": "https://iren.gcs-web.com/news-releases/news-release-details/iren-advance-europes-sovereign-ai-ambitions-300mw-spanish-campus"
    },
    "aliases": "IREN Europe Iberia AI factory"
  },
  {
    "id": "neoai-pohang",
    "name": "NeoAI Cloud Pohang",
    "operator": "NeoAI Cloud",
    "place": "Pohang, North Gyeongsang",
    "country": "South Korea",
    "coords": [
      35.95,
      129.41
    ],
    "status": "construction",
    "description": "Hyundai E&C began construction of NeoAI Cloud’s GPU data center in the Gwangmyeong industrial complex in June 2026. Operations are targeted for the second half of 2027.",
    "power": {
      "mw": {
        "construction": 32
      },
      "note": "Hyundai E&C reports 32 MW of IT load and 40 MW of power intake for the first phase."
    },
    "source": {
      "publisher": "Hyundai E&C",
      "date": "2026-09-21",
      "url": "https://newsroom.hdec.kr/en/newsroom/news_view.aspx?NewsListType=news_list&NewsSeq=1569&NewsType=SOCIAL"
    },
    "aliases": "Ocheon-eup Gwangmyeong Korea SC Capital Partners"
  },
  {
    "id": "crusoe-araico-itaipu",
    "name": "Crusoe / Araico Itaipú",
    "operator": "Crusoe / Araico",
    "place": "Hernandarias, Alto Paraná",
    "country": "Paraguay",
    "coords": [
      -25.41,
      -54.61
    ],
    "status": "planned",
    "description": "Crusoe and Araico plan an AI cloud facility near the Itaipú substation. Crusoe targets an initial deployment in mid-2027.",
    "power": {
      "mw": {
        "planned": 106
      },
      "estimate": "Developer projection",
      "note": "The partnership plans to scale to 106 MW of IT capacity. Its longer-term option would bring total IT capacity to approximately 280 MW."
    },
    "source": {
      "publisher": "Crusoe",
      "date": "2026-10-22",
      "url": "https://www.crusoe.ai/resources/newsroom/crusoe-araico-hydroelectric-ai-infrastructure-partnership"
    },
    "aliases": "Itaipu Hydroelectric Dam Ciudad del Este Crusoe Cloud"
  },
  {
    "id": "ctrls-bodh-gaya",
    "name": "CtrlS Bihar AI Factory",
    "operator": "CtrlS Datacenters",
    "place": "Patna area, Bihar",
    "country": "India",
    "coords": [
      25.6,
      85.14
    ],
    "status": "planned",
    "description": "CtrlS signed a memorandum with Bihar for a 150 MW AI campus. It prefers a site near Patna and aims to open in 2029–30. The pin marks the preferred area while land selection continues.",
    "power": {
      "mw": {
        "planned": 150
      },
      "estimate": "Developer projection",
      "note": "Capacity proposed in the November agreement. CtrlS has not specified the IT share. Its existing Patna data center is separate."
    },
    "source": {
      "publisher": "CtrlS Datacenters",
      "date": "2026-11-20",
      "url": "https://www.ctrls.com/press-release-ctrls-signs-mou-bihar-150-mw-ai-datacenter"
    },
    "aliases": "Bodh Gaya Bodhgaya Patna Bihar CtrlS"
  },
  {
    "id": "cleanmax-kurnool",
    "name": "Green Compute Factory · Kurnool",
    "operator": "CleanMax / Neysa",
    "place": "Kurnool district, Andhra Pradesh",
    "country": "India",
    "coords": [
      15.83,
      78.04
    ],
    "status": "planned",
    "description": "CleanMax signed agreements with Andhra Pradesh and AI cloud provider Neysa to develop a renewable-powered compute campus in Kurnool district.",
    "power": {
      "mw": {
        "planned": 2000
      },
      "estimate": "Developer projection",
      "note": "The 2 GW proposal includes 1 GW for Neysa. CleanMax’s separate renewable generation and storage projects are excluded."
    },
    "source": {
      "publisher": "CleanMax",
      "date": "2026-11-12",
      "url": "https://www.cleanmax.com/external-communication-press-releases/cleanmax-signs-mou-with-andhra-pradesh-to-invest-50-000-crore-in-an-integrated-clean-energy-complex-to-power-a-2-gw-compute-factory"
    },
    "aliases": "Green Compute Factory Andhra Pradesh Neysa"
  },
  {
    "id": "western-downs",
    "name": "Western Downs Digital Park",
    "operator": "Zerra DC / Anthropic",
    "place": "Kogan, Queensland",
    "country": "Australia",
    "coords": [
      -27.04,
      150.76
    ],
    "status": "planned",
    "description": "Zerra has a long-term lease commitment from Anthropic. On November 27, Queensland directed the regional council to defer a decision on the application for 60 business days.",
    "power": {
      "mw": {
        "planned": 1440
      },
      "estimate": "Developer projection",
      "url": "https://zerradc.com/projects/western-downs-digital-park/",
      "note": "Zerra’s proposed IT capacity across four stages. The figure covers the entire park, beyond the initial tenant commitment."
    },
    "source": {
      "publisher": "Queensland Government Gazette",
      "date": "2026-11-27",
      "url": "https://www.publications.qld.gov.au/ckan-publications-attachments-prod/resources/c6c53a8d-8581-40e5-8c22-4f4c5f8399c1/27.11.26-72-extra-gazette.pdf?ETag=9c590794afb5e0d2531a263ee3f27090#page=2"
    },
    "aliases": "Dalby Kogan WDDP QLD"
  },
  {
    "id": "bell-sherwood",
    "name": "Bell AI Fabric Sherwood",
    "operator": "Bell Canada",
    "place": "Sherwood, Saskatchewan",
    "country": "Canada",
    "coords": [
      50.38,
      -104.65
    ],
    "status": "construction",
    "description": "Four buildings are taking shape outside Regina. Canada’s assessment agency is reviewing whether Bell’s proposed expansion constitutes a separate project.",
    "power": {
      "mw": {
        "construction": 300,
        "planned": 900
      },
      "url": "https://businessmarkets.bell.ca/regina/faq",
      "note": "The initial campus uses a 300 MW power allocation. The expansion would bring the total to 1.2 GW and remains subject to approvals."
    },
    "source": {
      "publisher": "MBC News",
      "date": "2026-12-09",
      "url": "https://www.mbcradio.com/2026/12/federal-regulators-launch-new-review-of-bell-ai-expansion-following-standing-buffalo-pushback"
    },
    "aliases": "AI Fabric Regina Saskatchewan"
  },
  {
    "id": "scala-tambore",
    "name": "Scala Tamboré",
    "operator": "Scala Data Centers / Cerebras",
    "place": "Barueri, São Paulo",
    "country": "Brazil",
    "coords": [
      -23.5,
      -46.84
    ],
    "status": "operational",
    "description": "Scala signed an agreement for Cerebras to deploy 32.5 MW of inference equipment at its operating campus in Greater São Paulo. The new deployment has yet to enter service.",
    "power": {
      "mw": {
        "operational": 100,
        "planned": 900
      },
      "note": "The site has 100 MW of operating IT capacity and a campus target of up to 1 GW. The Cerebras agreement falls within those plans. The operating figure covers all tenants."
    },
    "source": {
      "publisher": "Cerebras / Scala",
      "date": "2026-12-07",
      "url": "https://www.cerebras.ai/press-release/scala-data-centers-to-host-cerebras-first-ai-inference-deployment-in-brazil"
    },
    "aliases": "Sao Paulo Brazil Tambore inference"
  },
  {
    "id": "china-mobile-horinger",
    "name": "China Mobile Horinger",
    "operator": "China Mobile",
    "place": "Horinger, Inner Mongolia",
    "country": "China",
    "coords": [
      40.45,
      111.81
    ],
    "status": "operational",
    "description": "China Mobile operates AI computing halls near Hohhot. Epoch’s December analysis identifies completed halls and multiple expansions with cooling equipment under installation.",
    "power": {
      "mw": {
        "operational": 72,
        "construction": 197,
        "planned": 485
      },
      "estimate": "Epoch AI estimate",
      "note": "Epoch models 72 MW of current AI IT load. Work on halls 3–8 would take the total to 269 MW. The balance of the 754 MW projection is assigned to later phases."
    },
    "source": {
      "publisher": "Epoch AI",
      "date": "2026-12-01",
      "url": "https://epoch.ai/data/ai-data-centers/directory/china-mobile-horinger"
    },
    "aliases": "Hohhot Helingeer Inner Mongolia Ascend"
  },
  {
    "id": "china-unicom-hohhot",
    "name": "China Unicom Hohhot",
    "operator": "China Unicom",
    "place": "Hohhot, Inner Mongolia",
    "country": "China",
    "coords": [
      40.81,
      111.67
    ],
    "status": "operational",
    "description": "Epoch identifies two operating AI halls at China Unicom’s Hohhot campus and cooling installation in a third. The pin marks the city area.",
    "power": {
      "mw": {
        "operational": 105,
        "construction": 42,
        "planned": 266
      },
      "estimate": "Epoch AI estimate",
      "note": "Estimated IT capacity in halls 6–7, another 42 MW for hall 8, and a projected increase to 413 MW with four later halls."
    },
    "source": {
      "publisher": "Epoch AI",
      "date": "2026-12-02",
      "url": "https://epoch.ai/data/ai-data-centers/directory/china-unicom-hohhot"
    },
    "aliases": "Ascend Inner Mongolia Huhehaote"
  },
  {
    "id": "airtrunk-greater-tokyo",
    "name": "AirTrunk Greater Tokyo",
    "operator": "AirTrunk",
    "place": "Greater Tokyo",
    "country": "Japan",
    "coords": [
      35.68,
      139.76
    ],
    "status": "planned",
    "description": "AirTrunk announced a new Tokyo-area campus for cloud and AI customers. It expects to deliver the first capacity from 2029. The pin marks the metro area.",
    "power": {
      "mw": {
        "planned": 360
      },
      "estimate": "Developer projection",
      "note": "Lower bound of AirTrunk’s announced IT capacity for this new campus. Existing Tokyo sites are excluded."
    },
    "source": {
      "publisher": "AirTrunk",
      "date": "2026-12-04",
      "url": "https://airtrunk.com/airtrunk-plans-us20b-for-new-developments-in-japan-under-its-us30b-roadmap/"
    },
    "aliases": "Japan Kanto"
  },
  {
    "id": "datagrid-makarewa",
    "name": "Datagrid Makarewa",
    "operator": "Datagrid",
    "place": "Makarewa, Southland",
    "country": "New Zealand",
    "coords": [
      -46.32,
      168.35
    ],
    "status": "planned",
    "description": "Datagrid signed a development agreement with Transpower for the substation that will connect its Southland AI campus to the grid.",
    "power": {
      "mw": {
        "planned": 300
      },
      "note": "Datagrid specifies 300 MW of IT capacity within a total facility load of up to 350 MW."
    },
    "source": {
      "publisher": "Datagrid",
      "date": "2026-12-09",
      "url": "https://www.datagrid.nz/pr1-rc/datagrid-signs-agreement-with-transpower-to-deliver-grid-connection-for-its-300mw-clean-ai-data-centre-in-southland"
    },
    "aliases": "Invercargill South Island Transpower"
  },
  {
    "id": "ebbsfleet-ai",
    "name": "Ebbsfleet AI Campus",
    "operator": "Clearstone Energy",
    "place": "Southfleet, Kent",
    "country": "United Kingdom",
    "coords": [
      51.42,
      0.32
    ],
    "status": "planned",
    "description": "Clearstone is conducting early surveys for a proposed AI campus in Dartford. Neighboring Gravesham Borough Council announced plans to object in November.",
    "power": {
      "mw": {
        "planned": 300
      },
      "estimate": "Developer projection",
      "url": "https://www.clearstoneenergy.com/project/ebbsfleet-ai-data-centre/",
      "note": "Proposed network connection capacity. The operator has not specified the IT share."
    },
    "source": {
      "publisher": "Gravesham Borough Council",
      "date": "2026-11-27",
      "url": "https://www.gravesham.gov.uk/news/article/300/read-our-position-on-the-proposed-ebbsfleet-ai-data-campus-near-southfleet"
    },
    "aliases": "England Dartford Kent UK Gravesham"
  },
  {
    "id": "ytl-johor",
    "name": "YTL Johor",
    "operator": "YTL Green Data Center Park",
    "place": "Kulai, Johor",
    "country": "Malaysia",
    "coords": [
      1.66,
      103.6
    ],
    "status": "operational",
    "description": "Epoch estimates that two AI buildings are in service in Kulai. It observed construction on the third and fourth buildings and equipment on the fifth plot.",
    "power": {
      "mw": {
        "operational": 113,
        "planned": 171
      },
      "estimate": "Epoch AI estimate",
      "note": "Epoch estimates 113 MW in service and 284 MW at full buildout. The additional 171 MW remains in Planned because the estimate combines active work and a later building."
    },
    "source": {
      "publisher": "Epoch AI",
      "date": "2026-11-23",
      "url": "https://epoch.ai/data/ai-data-centers/directory/ytl-johor"
    },
    "aliases": "YTL Power Johor Bahru Kulai"
  },
  {
    "id": "vyoma-chennai",
    "name": "Vyoma.AI Chennai",
    "operator": "Larsen & Toubro / Vyoma.AI / LTN Compute",
    "place": "Chennai, Tamil Nadu",
    "country": "India",
    "coords": [
      13.08,
      80.27
    ],
    "status": "operational",
    "description": "Vyoma.AI broke ground on a second facility in October. In November, LTN Compute secured another order for NVIDIA B300 GPUs within its 10,000-GPU cluster.",
    "power": {
      "mw": {
        "operational": 30,
        "construction": 52,
        "planned": 168
      },
      "url": "https://www.larsentoubro.com/pressreleases/2026/2026-10-28-vyomaai-breaks-ground-on-52-mw-ai-ready-data-center-in-chennai",
      "note": "The 250 MW first-phase design includes the 30 MW facility already hosting AI workloads and the 52 MW building under construction. The remaining 168 MW is planned."
    },
    "source": {
      "publisher": "Larsen & Toubro",
      "date": "2026-11-23",
      "url": "https://www.larsentoubro.com/pressreleases/2026/2026-11-23-larsen-toubro-secures-large-order-for-deploying-ai-cluster"
    },
    "aliases": "L&T GPU Tamil Nadu AI Factory B300"
  },
  {
    "id": "hermes-sines",
    "name": "Hermes Data Center",
    "operator": "Fortitude Capital",
    "place": "Sines, Setúbal",
    "country": "Portugal",
    "coords": [
      37.95,
      -8.84
    ],
    "status": "planned",
    "description": "Fortitude Capital proposes a campus for high-density AI and high-performance computing in the Sines Industrial and Logistics Zone. It is separate from the Start Campus development.",
    "power": {
      "mw": {
        "planned": 202
      },
      "estimate": "Developer projection",
      "url": "https://www.fortitudecapital.pt/en/portfolio/",
      "note": "Proposed campus capacity. Fortitude has not disclosed a phase breakdown."
    },
    "source": {
      "publisher": "Data Center Dynamics",
      "date": "2026-11-26",
      "url": "https://www.datacenterdynamics.com/en/news/fortitude-capital-plans-a-202-mw-ai-campus-in-sines/"
    },
    "aliases": "ZILS Setubal Portugal"
  },
  {
    "id": "bitdeer-tydal",
    "name": "Bitdeer Tydal",
    "operator": "Bitdeer / Volta",
    "place": "Tydal, Trøndelag",
    "country": "Norway",
    "coords": [
      63.04,
      11.65
    ],
    "status": "construction",
    "description": "Bitdeer is building a GPU facility for an AI lab under a lease with Volta. The first handover is targeted for the end of 2026.",
    "power": {
      "mw": {
        "construction": 121,
        "planned": 42.7
      },
      "note": "The first two tranches each provide 60.5 MW of leased IT capacity. Two further halls are proposed for another 42.7 MW."
    },
    "source": {
      "publisher": "Bitdeer (SEC filing)",
      "date": "2026-11-10",
      "url": "https://www.sec.gov/Archives/edgar/data/1899123/000121390026117797/ea031140301ex99-1.htm"
    },
    "aliases": "Trondelag NVIDIA Norway"
  },
  {
    "id": "airtrunk-osaka",
    "name": "AirTrunk Osaka",
    "operator": "AirTrunk",
    "place": "Osaka area",
    "country": "Japan",
    "coords": [
      34.69,
      135.5
    ],
    "status": "planned",
    "description": "AirTrunk announced a new Osaka-area campus as part of its Japanese cloud and AI expansion. First deliveries are expected from 2029. The pin marks the metro area.",
    "power": {
      "mw": {
        "planned": 130
      },
      "estimate": "Developer projection",
      "note": "AirTrunk plans more than 130 MW of IT capacity at this new campus. The map uses the disclosed lower bound."
    },
    "source": {
      "publisher": "AirTrunk",
      "date": "2026-12-04",
      "url": "https://airtrunk.com/airtrunk-plans-us20b-for-new-developments-in-japan-under-its-us30b-roadmap/"
    },
    "aliases": "Japan Kansai"
  },
  {
    "id": "khazna-qaj1",
    "name": "Khazna QAJ1",
    "operator": "Khazna Data Centers / G42",
    "place": "Ajman",
    "country": "United Arab Emirates",
    "coords": [
      25.4,
      55.51
    ],
    "status": "construction",
    "description": "Khazna reported a construction milestone at its AI facility in Ajman. Customer handover is expected in the coming months. This development is separate from Stargate in Abu Dhabi.",
    "power": {
      "mw": {
        "construction": 100
      },
      "note": "Announced capacity of the AI facility awaiting handover."
    },
    "source": {
      "publisher": "Khazna Data Centers",
      "date": "2026-12-08",
      "url": "https://khaznadatacenters.com/press-release/g42-completes-major-construction-milestone-at-uae-us-ai-campus/"
    },
    "aliases": "UAE Ajman Khazna QAJ1"
  },
  {
    "id": "nebius-mantsala-2",
    "name": "Nebius Mäntsälä 2",
    "operator": "Nebius",
    "place": "Mäntsälä, Uusimaa",
    "country": "Finland",
    "coords": [
      60.63,
      25.29
    ],
    "status": "construction",
    "description": "Jatke began groundworks in summer 2026 at the Kapuli industrial park. Nebius expects to deploy capacity in 2027 at this second Mäntsälä site.",
    "power": {
      "mw": {
        "construction": 70
      },
      "note": "Jatke reports 70 MW for the new facility. The original 75 MW Mäntsälä site has its own entry."
    },
    "source": {
      "publisher": "Jatke",
      "date": "2026-11-23",
      "url": "https://jatke.fi/ajankohtaista/jatke-rakentaa-nebiukselle-datakeskusta-mantsalaan/"
    },
    "aliases": "Mantsala 2 Kapuli Finland Jatke"
  },
  {
    "id": "keppel-ansan",
    "name": "Keppel Ansan",
    "operator": "Keppel / kt cloud",
    "place": "Ansan, Gyeonggi",
    "country": "South Korea",
    "coords": [
      37.32,
      126.83
    ],
    "status": "construction",
    "description": "Keppel broke ground on its first Korean data center near Seoul. KT Cloud has committed to the full facility, which will use liquid cooling for high-density AI workloads.",
    "power": {
      "mw": {
        "construction": 60
      },
      "url": "https://www.keppel.com/media/keppel-data-centre-fund-iii-secures-kt-cloud-as-master-tenant-for-60-mw-south-korea-data-centre-/",
      "note": "Secured gross power capacity at the site. Keppel has not disclosed a separate IT load."
    },
    "source": {
      "publisher": "Data Center Dynamics",
      "date": "2026-11-30",
      "url": "https://www.datacenterdynamics.com/en/news/keppel-breaks-ground-on-60mw-data-center-outside-seoul-south-korea/"
    },
    "aliases": "Seoul Gyeonggi KDCF III"
  },
  {
    "id": "xtx-kajaani",
    "name": "XTX Markets Kajaani",
    "operator": "XTX Markets",
    "place": "Kajaani, Kainuu",
    "country": "Finland",
    "coords": [
      64.23,
      27.73
    ],
    "status": "operational",
    "description": "XTX opened its first facility for deep learning models that forecast financial prices. A second facility is due in 2027. Power for further expansion remains uncertain.",
    "power": {
      "mw": {
        "operational": 22.5
      },
      "note": "IT capacity of the first operating facility. Later buildings have no published MW breakdown."
    },
    "source": {
      "publisher": "XTX Markets",
      "date": "2026-11-24",
      "url": "https://www.xtxmarkets.com/news/2026-xtx-markets-opens-first-data-centre/"
    },
    "aliases": "Finland Kainuu"
  },
  {
    "id": "latos-carlisle",
    "name": "Latos Carlisle",
    "operator": "Latos / Kingmoor Park",
    "place": "Carlisle, Cumbria",
    "country": "United Kingdom",
    "coords": [
      54.93,
      -2.95
    ],
    "status": "planned",
    "description": "Latos proposes a dedicated AI facility in the Kingmoor Park Enterprise Zone. It targets a 2028 opening, subject to planning approval. Capacity is undisclosed.",
    "source": {
      "publisher": "Latos",
      "date": "2026-12-10",
      "url": "https://www.latosdc.co.uk/news/latos-carlisle-ai-facility/"
    },
    "aliases": "United Kingdom UK England Kingmoor Park Cumbria"
  }
];
