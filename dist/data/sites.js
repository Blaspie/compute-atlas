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
    "description": "The first Stargate campus is running frontier AI training and inference on Oracle Cloud Infrastructure. The campus is being built out in phases.",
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
      "date": null,
      "url": "https://www.oracle.com/data-centers/"
    },
    "aliases": "Stargate I Texas Lancium"
  },
  {
    "id": "colossus",
    "name": "Colossus 1",
    "operator": "SpaceXAI (xAI)",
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
    "aliases": "Colossus I Tennessee SpaceX Anthropic Grok"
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
        "planned": 1526
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/microsoft-fairwater-wisconsin",
      "note": "Epoch models 369 MW in the first facility, another 368 MW in the adjacent second facility, and 1,526 MW in the later nine-building buildout."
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
    "description": "Meta and BlackRock’s investment partners are developing a 1 GW campus for AI and other Meta workloads. Meta expects the first capacity to come online in 2028.",
    "scale": {
      "label": "Announced campus capacity",
      "value": "1 GW"
    },
    "power": {
      "mw": {
        "construction": 1000
      },
      "note": "Meta reports a 1 GW campus under construction."
    },
    "source": {
      "publisher": "Meta",
      "date": "2026-07-08",
      "url": "https://about.fb.com/news/2026/07/meta-announces-new-venture-with-blackrock-to-develop-data-center-in-el-paso/"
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
    "description": "Work is underway on the southern New Mexico Stargate campus near Santa Teresa. Oracle is the project’s AI tenant.",
    "source": {
      "publisher": "Oracle",
      "date": "2026-09-01",
      "url": "https://www.oracle.com/news/announcement/blog/the-work-came-home-2026-09-01/"
    },
    "aliases": "Stargate New Mexico Santa Teresa Doña Ana County Oracle OpenAI",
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
    "description": "Core Scientific is converting this former crypto mining campus to AI and high-performance computing. Its April filing reported four buildings in service, with additional capacity under development.",
    "scale": {
      "label": "Operational in April 2026",
      "value": "132 MW"
    },
    "power": {
      "mw": {
        "operational": 132,
        "construction": 130
      },
      "note": "The April 2026 filing lists about 132 MW operating and 262 MW in the initial conversion, leaving about 130 MW in construction."
    },
    "source": {
      "publisher": "Core Scientific SEC filing",
      "date": "2026-04-21",
      "url": "https://investors.corescientific.com/sec-filings/all-sec-filings/content/0001193125-26-165121/d149019dex992.htm"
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
    "place": "Milam County, TX",
    "country": "United States",
    "coords": [
      30.65,
      -97.05
    ],
    "status": "construction",
    "description": "SB Energy lists the Milam site as under construction. OpenAI selected the developer to build and operate the 1.2 GW campus at the former Sandow industrial site.",
    "scale": {
      "label": "Announced campus capacity",
      "value": "1.2 GW"
    },
    "power": {
      "mw": {
        "construction": 1200
      },
      "url": "https://openai.com/index/stargate-sb-energy-partnership/",
      "note": "OpenAI’s 1.2 GW capacity target for the Milam campus, which SB Energy lists as under construction."
    },
    "source": {
      "publisher": "SB Energy",
      "date": null,
      "url": "https://sbenergy.com/digital-infrastructure/"
    },
    "aliases": "Sandow Rockdale Texas"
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
    "description": "Nebius is serving Microsoft from its phased Vineland AI campus developed with DataOne. The design provides for expansion up to 300 MW.",
    "scale": {
      "label": "Announced expansion potential",
      "value": "300 MW"
    },
    "source": {
      "publisher": "Nebius",
      "date": "2026-05-13",
      "url": "https://assets.nebius.com/assets/6aba98d1-946c-4891-a420-d2f0aa60da95/Nebius%20SHL_Q1%202026.pdf"
    },
    "aliases": "New Jersey Microsoft",
    "power": {
      "mw": {
        "operational": 50
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/microsoft-nebius-new-jersey",
      "note": "Epoch’s estimated operating IT power for the initial installation. The published campus design allows expansion to 300 MW."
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
    "operator": "Nscale",
    "place": "Mason County, WV",
    "country": "United States",
    "coords": [
      38.9,
      -82.1
    ],
    "status": "construction",
    "description": "Nscale is building an AI campus near Point Pleasant. The developer has targeted early 2028 for completion of the initial phase.",
    "power": {
      "mw": {
        "construction": 1350
      },
      "url": "https://www.nscale.com/ai-infrastructure/monarch",
      "note": "Nscale’s published 1.35 GW design for Phase 1. The wider expansion potential is excluded."
    },
    "source": {
      "publisher": "Nscale",
      "date": "2026-08-25",
      "url": "https://www.nscale.com/press-releases/nscale-stem-skilled-trades-gift-mason-county"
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
    "operator": "SpaceXAI (xAI)",
    "place": "Memphis, TN / Southaven, MS",
    "country": "United States",
    "coords": [
      35.003,
      -90.05
    ],
    "status": "operational",
    "description": "The campus spans the Tennessee–Mississippi line and includes Macrohard, Macroharder, Minihard, the Gun Range training expansion, and the Project Spam inference retrofit.",
    "power": {
      "mw": {
        "operational": 946,
        "construction": 1465
      },
      "estimate": "Epoch AI and GPU-based estimates",
      "url": "https://epoch.ai/data/ai-data-centers/directory/colossus-2",
      "note": "Epoch AI estimates 946 MW in service and 1,531 MW through Building 3 in Q1 2027. Construction includes the 585 MW difference plus Gun Range (≈460 MW for 220,000 GB300 GPUs) and Project Spam (≈420 MW for about 200,000 GB300 GPUs). GPU estimates use 132 kW per 72-GPU rack plus 14% for other IT equipment."
    },
    "source": {
      "publisher": "SpaceXAI operator update",
      "date": "2026-10-31",
      "url": "https://x.com/elonmusk/status/2116587474021691629"
    },
    "aliases": "Colossus 2 Macrohard Macroharder Macrohardrr Minihard Gun Range Project Spam Hormel Tennessee Mississippi Tulane Stateline Grok Anthropic Cursor"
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
    "description": "SB Energy lists a Borden County data center campus in its digital infrastructure portfolio.",
    "power": {
      "mw": {
        "planned": 840
      },
      "note": "Approximate total site capacity published by the developer."
    },
    "source": {
      "publisher": "SB Energy",
      "date": null,
      "url": "https://sbenergy.com/digital-infrastructure/"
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
    "description": "Meta confirmed that this Ohio supercluster trained its Muse Wonder models. Prometheus uses high-density racks with closed-loop cooling.",
    "source": {
      "publisher": "Meta",
      "date": "2026-10-19",
      "url": "https://datacenters.atmeta.com/2026/10/new-albany-where-ohios-community-spirit-meets-the-frontier-of-ai/"
    },
    "aliases": "Ohio Columbus Muse Wonder supercluster",
    "power": {
      "mw": {
        "operational": 471,
        "construction": 269,
        "planned": 282
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/meta-prometheus",
      "note": "Epoch’s modeled 1,022 MW buildout includes 471 MW operating, 269 MW in the next identifiable buildout phases, and 282 MW in later phases."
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
    "description": "Nebius broke ground in May 2026 on the first phase of a four-building AI campus at Route 78 and Little Blue Parkway.",
    "power": {
      "mw": {
        "planned": 1200
      },
      "estimate": "Developer projection",
      "url": "https://nebius.com/independencemo",
      "note": "Full facility capacity across four buildings, including 800 MW from Independence Power and Light and a planned 400 MW of on-site generation."
    },
    "source": {
      "publisher": "Nebius",
      "date": "2026-05-12",
      "url": "https://nebius.com/newsroom/nebius-breaks-ground-on-gigawatt-scale-ai-factory-in-independence-missouri"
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
    "status": "construction",
    "description": "Applied Digital is building two facilities for AI and high-performance computing near Harwood. An unnamed hyperscaler leased the first 200 MW.",
    "power": {
      "mw": {
        "construction": 300
      },
      "note": "Total capacity of the two buildings under construction."
    },
    "source": {
      "publisher": "Applied Digital SEC filing",
      "date": "2026-10-07",
      "url": "https://ir.applieddigital.com/sec-filings/all-sec-filings/content/0001144879-26-000059/apld-20260831.htm"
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
    "description": "Applied Digital is building two high-density facilities for a hyperscale customer in Rapides Parish.",
    "power": {
      "mw": {
        "construction": 300
      },
      "note": "Critical IT load across the two buildings. The utility supply rating is 430 MW."
    },
    "source": {
      "publisher": "Applied Digital SEC filing",
      "date": "2026-10-07",
      "url": "https://ir.applieddigital.com/sec-filings/all-sec-filings/content/0001144879-26-000059/apld-20260831.htm"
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
    "description": "The city building permit log lists SpaceX as the applicant for a data center on its 444-acre Texas Highway 4 site. SemiAnalysis documented steel and roof work on the first data hall and preparations for another in late October 2026.",
    "source": {
      "publisher": "SemiAnalysis",
      "date": "2026-11-03",
      "url": "https://newsletter.semianalysis.com/p/elon-is-doing-it-again-spacex-will"
    },
    "aliases": "SpaceXAI xAI Cameron County Brownsville Boca Chica Garcia 40193 TX 4"
  },
  {
    "id": "cochise-191",
    "name": "Cochise 191 Data Center",
    "operator": "Tombstone Resources (applicant)",
    "place": "Cochise, AZ",
    "country": "United States",
    "coords": [
      32.067,
      -109.884
    ],
    "status": "planned",
    "description": "The proposal calls for up to nine AI computing buildings in four phases near the Apache Generating Station. The applicant named SpaceX as the host of its community meeting. The application is pending county review.",
    "source": {
      "publisher": "Cochise County Development Services",
      "date": "2026-11-04",
      "url": "https://cochise.az.gov/1014/Data-Centers"
    },
    "aliases": "SU26-22 supercompute campus Willcox Playa Apache Generating Station SpaceX",
    "power": {
      "mw": {
        "planned": 6000
      },
      "estimate": "Applicant projection",
      "url": "https://cochise.az.gov/DocumentCenter/View/28998",
      "note": "The application projects 6,000 MW of total campus electrical demand at full buildout. This includes facility loads. The IT-only capacity is undisclosed."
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
    "description": "OpenAI plans to use this multi-phase AI campus at the U.S. Department of Energy’s Portsmouth site. SB Energy is the developer and operator.",
    "power": {
      "mw": {
        "planned": 8000
      },
      "url": "https://sbenergy.com/nvidia-ai-compute-ports-pike-ohio/",
      "note": "Target IT capacity across all phases. The initial 4.25 GW design and later 3.75 GW option are included in the total."
    },
    "source": {
      "publisher": "OpenAI",
      "date": "2026-08-17",
      "url": "https://openai.com/index/openai-joins-ports-pike-project/"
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
    "description": "The Shackelford County Stargate development is building an AI campus with a dedicated power microgrid.",
    "power": {
      "mw": {
        "construction": 1400
      },
      "url": "https://vantage-dc.com/data-center-locations/north-america/shackelford-county-tx",
      "note": "Vantage’s design capacity for the ten-building Frontier campus. Buildings will be delivered in phases."
    },
    "source": {
      "publisher": "Oracle",
      "date": null,
      "url": "https://www.oracle.com/data-centers/shackelford-county/"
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
    "description": "QTS is building a multi-building hyperscale campus at the Big Cedar Industrial Center.",
    "power": {
      "mw": {
        "construction": 1133
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/qts-cedar-rapids",
      "note": "Projected IT capacity across the seven buildings in Epoch’s construction timeline."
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
    "status": "construction",
    "description": "Google’s Fort Wayne campus is part of its Indiana data center investment. Epoch’s timeline tracks several buildings coming online in phases.",
    "power": {
      "mw": {
        "construction": 345,
        "planned": 518
      },
      "estimate": "Epoch AI estimate",
      "url": "https://epoch.ai/data/ai-data-centers/directory/google-fort-wayne",
      "note": "Estimated IT load for the two buildings with visible work, plus the balance of the projected buildout."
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
    "description": "Galaxy hosts CoreWeave at the Helios campus in West Texas. Phase I is delivering capacity, and the second phase is under construction.",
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
      "publisher": "Galaxy",
      "date": "2026-10-27",
      "url": "https://investor.galaxy.com/news-releases/news-release-details/galaxy-announces-third-quarter-2026-financial-results"
    },
    "aliases": "CoreWeave Helios Texas Dickens County"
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
    "description": "OpenAI is developing a phased AI campus at the Savannah Gateway Industrial Hub. The proposed Georgia Power service would come online in stages from 2028 through 2032.",
    "power": {
      "mw": {
        "planned": 3200
      },
      "note": "Planned Georgia Power electric service to the campus. OpenAI has not published a separate IT load."
    },
    "source": {
      "publisher": "OpenAI",
      "date": "2026-07-22",
      "url": "https://openai.com/index/building-ai-infrastructure-with-the-effingham-county-community/"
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
    "description": "TeraWulf is building an AI campus at the former Hawesville aluminum smelter. The Anthropic leases target deliveries from late 2027 through the first half of 2028.",
    "power": {
      "mw": {
        "construction": 401
      },
      "note": "Approximately 401 MW of leased critical IT capacity. The utility agreement covers up to 482 MW of electric service."
    },
    "source": {
      "publisher": "TeraWulf (SEC filing)",
      "date": "2026-11-06",
      "url": "https://investors.terawulf.com/sec-filings/all-sec-filings/content/0001628280-26-071671/wulf-20260930.htm"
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
    "description": "The campus near Narvik was initially announced as Stargate Norway. Aker confirmed construction and later reported that Microsoft expanded its commitment at Kvandal.",
    "power": {
      "mw": {
        "construction": 230
      },
      "url": "https://www.nscale.com/press-releases/nscale-microsoft-norway",
      "note": "Nscale reports 230 MW for the Narvik campus covered by its expanded Microsoft agreement."
    },
    "source": {
      "publisher": "Aker",
      "date": "2026-05-08",
      "url": "https://www.akerasa.com/investors/shareholder-letters/2026/first-quarter-2026"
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
    "operator": "G42 / OpenAI",
    "place": "Abu Dhabi",
    "country": "United Arab Emirates",
    "coords": [
      24.43,
      54.45
    ],
    "status": "construction",
    "description": "G42 is building a 1 GW Stargate cluster within the larger UAE–U.S. AI Campus. The first phase was announced at 200 MW.",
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
      "note": "The 200 MW first cluster is part of the announced 1 GW Stargate build-out. The other 800 MW is planned capacity."
    },
    "source": {
      "publisher": "G42",
      "date": null,
      "url": "https://www.g42.ai/resources/news/g42-receives-us-approval-advanced-ai-chip-exports-enabling-full-scale-deployment-trusted-ai-infrastructure"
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
    "description": "O’Leary Digital proposes an off-grid AI data center park at the Greenview Industrial Gateway south of Grande Prairie. Alberta lists the first phase as proposed.",
    "source": {
      "publisher": "Alberta Major Projects",
      "date": null,
      "url": "https://majorprojects.alberta.ca/details/Wonder-Valley-AI-Data-Centre-Park/11477"
    },
    "aliases": "Greenview Industrial Gateway Grande Prairie O'Leary Oleary",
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
    "description": "Meta broke ground on its first Canadian data center in July 2026. The Alberta campus is designed for AI workloads.",
    "power": {
      "mw": {
        "construction": 1000
      },
      "note": "Meta’s announced capacity for the campus."
    },
    "source": {
      "publisher": "Meta",
      "date": "2026-07-08",
      "url": "https://about.fb.com/news/2026/07/breaking-ground-on-metas-first-data-center-in-canada/"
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
    "scale": {
      "label": "Potential campus capacity",
      "value": "Up to 310 MW"
    },
    "source": {
      "publisher": "City of Lappeenranta",
      "date": "2026-03-31",
      "url": "https://www.lappeenranta.fi/fi/ajankohtaista/exceptional-data-center-investment-in-lappeenranta-nebius-to-construct-ai-factory-to-pajarila"
    },
    "aliases": "Finland Pajarila"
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
    "description": "Start Campus has opened SIN01 and is developing five additional buildings. Nscale selected Sines for a Microsoft AI accelerator deployment.",
    "power": {
      "mw": {
        "operational": 37.5
      },
      "note": "Capacity reported for SIN01. Start Campus lists five further buildings of 200 MW each in various stages of development and construction."
    },
    "source": {
      "publisher": "Start Campus",
      "date": null,
      "url": "https://www.startcampus.pt/sustainability_update_2025"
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
    "description": "Nscale lists a high-density AI campus near London designed for liquid-cooled accelerator deployments.",
    "power": {
      "mw": {
        "planned": 90
      },
      "note": "Potential power allocation at full buildout."
    },
    "source": {
      "publisher": "Nscale",
      "date": null,
      "url": "https://www.nscale.com/ai-infrastructure"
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
    "description": "Quantum DC proposes an AI and cloud campus with dedicated energy infrastructure on Collins Road east of Adelaide. A development application is pending submission.",
    "power": {
      "mw": {
        "planned": 1200
      },
      "estimate": "Developer projection",
      "note": "Approximate hyperscale data center capacity in Quantum DC’s proposal. The developer has not published a separate IT load."
    },
    "source": {
      "publisher": "Quantum DC",
      "date": "2026-11-05",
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
    "status": "planned",
    "description": "EverWind plans an AI data center campus at Point Tupper with Anthropic as the first tenant. The first phase is targeted for late 2027.",
    "power": {
      "mw": {
        "planned": 420
      },
      "estimate": "Developer projection",
      "note": "The campus plan includes a 95 MW initial facility and 325 MW of later expansion, subject to grid and regulatory approvals."
    },
    "source": {
      "publisher": "EverWind",
      "date": "2026-10-16",
      "url": "https://everwindfuels.com/2026/10/everwind-announces-10-billion-investment-in-point-tupper-data-centre-campus-and-renewable-energy-portfolio-across-nova-scotia/"
    },
    "aliases": "Port Hawkesbury Strait of Canso EverWind Data Centres"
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
    "name": "CtrlS Bodh Gaya AI Factory",
    "operator": "CtrlS Datacenters",
    "place": "Bodh Gaya, Bihar",
    "country": "India",
    "coords": [
      24.7,
      84.99
    ],
    "status": "planned",
    "description": "CtrlS signed a letter of intent with the Bihar government for a hyperscale AI factory in Bodh Gaya. This is a separate project from its operating Patna data center.",
    "power": {
      "mw": {
        "planned": 150
      },
      "estimate": "Developer projection",
      "note": "Capacity proposed in the letter of intent. The operator has not published a separate IT load."
    },
    "source": {
      "publisher": "CtrlS Datacenters",
      "date": "2026-10-13",
      "url": "https://www.ctrls.com/press-release-ctrls-plan-to-invest-rs-10000-crore-bihar-patna-datacenter/"
    },
    "aliases": "Bodhgaya Gaya Patna Bihar CtrlS"
  }
];
