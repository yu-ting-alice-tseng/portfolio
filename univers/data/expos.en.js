window.EXPOS_EN=[
 {
  "id": "xhs-dashboard",
  "cat": "01 · Dashboard · Excel",
  "titre": "Excel Dashboard – Rednote Performance",
  "resume": "Built a comprehensive Excel dashboard to track 11 daily metrics for Engoo's Rednote account: KPIs overview, time-series trends and A/B period comparison.",
  "stats": [
   [
    "11",
    "Metrics / day"
   ],
   [
    "+93.3%",
    "Views · 3 months"
   ],
   [
    "A/B",
    "Dynamic A/B Comparison"
   ]
  ],
  "tags": [
   "Excel",
   "Dashboard",
   "Pivot Tables",
   "A/B Testing",
   "KPI Tracking",
   "Advanced Formulas"
  ],
  "source": "",
  "note": "⚠ I took over the account, previously inactive, from 12/2024 to 02/2025: the 3-month growth figures cover this period. Data from 01/10/2024 to 13/02/2025 is real. Data after 13/02/2025 is simulated to demonstrate the dashboard's features.",
  "blocs": [
   {
    "type": "epilogue",
    "parts": [
     {
      "t": "Context & Research Question",
      "p": [
       "No structured tracking tool for Engoo's Rednote account (DMM.com Group). Content decisions driven entirely by intuition. Objective: objectively measure the impact of editorial choices across 11 KPIs, with no public API on Rednote and without relying on paid third-party solutions."
      ]
     },
     {
      "t": "Approach & Methodology",
      "p": [
       "3-part Excel workbook:",
       "Raw data: daily entry of 11 metrics (views, total watch time, likes, saves, comments, shares, profile visits, new followers, engagement, engagement rate, brand awareness). Conditional formatting to highlight key changes.",
       "Dynamic dashboard (PivotTables): KPI time-series.",
       "Dynamic A/B module: two drop-down selectors to compare any two periods: automatic % variance calculation per KPI."
      ]
     },
     {
      "t": "Results & Impact",
      "p": [
       "All results documented via the dashboard, whose A/B module compares any two periods on every KPI. The dashboard cut daily data processing and charting time by 30%, becoming the team's weekly editorial decision tool."
      ]
     }
    ],
    "imgs": []
   }
  ],
  "refs": []
 },
 {
  "id": "xhs-weekly",
  "cat": "02 · Reporting · Data Storytelling",
  "titre": "Engoo – Rednote Weekly Report",
  "resume": "Weekly report on Engoo's Rednote account for the week of 01/27 to 02/02/2025, built from the Excel dashboard: 3,063 views (+50%), the best week since tracking began (10/2024). The rise follows the Chinese New Year days, and the dip flagged at the end of the report was confirmed the following week.",
  "stats": [
   [
    "3,063",
    "Views · +50% WoW"
   ],
   [
    "47",
    "New followers · +147%"
   ],
   [
    "5.5%",
    "Engagement rate · +0.4 pt"
   ]
  ],
  "tags": [
   "Excel",
   "PowerPoint",
   "Data Storytelling",
   "Reporting",
   "KPI Tracking",
   "Rednote"
  ],
  "source": "",
  "note": "",
  "blocs": [
   {
    "type": "salle",
    "parts": [
     {
      "t": "",
      "p": []
     }
    ],
    "imgs": [
     "assets/Engoo_Weekly%20Report_EN/Diapositive1.JPG",
     "assets/Engoo_Weekly%20Report_EN/Diapositive2.JPG",
     "assets/Engoo_Weekly%20Report_EN/Diapositive3.JPG",
     "assets/Engoo_Weekly%20Report_EN/Diapositive5.JPG",
     "assets/Engoo_Weekly%20Report_EN/Diapositive6.JPG",
     "assets/Engoo_Weekly%20Report_EN/Diapositive7.JPG"
    ]
   }
  ],
  "refs": []
 },
 {
  "id": "ma-risque-politique",
  "cat": "03 · Statistical Analysis · R",
  "titre": "Risky Deals: Cross-Border M&A & Political Risk in Latin America",
  "resume": "Latin America attracts foreign acquirers despite chronic instability. Over 2000 – 2024, the study tests in R, with three indices (WGI, POLCON III, FSI), whether political risk reduces the number of cross-border M&A deals (H1), leads to their abandonment (H2) or lowers the premium (H3). It mainly affects whether deals close (H2 confirmed), partly their number (H1); its effect on premiums remains inconclusive (H3).",
  "stats": [
   [
    "3",
    "Hypotheses tested"
   ],
   [
    "2000 – 2024",
    "Period analysed"
   ],
   [
    "WGI · FSI · POLCON",
    "Political indices"
   ]
  ],
  "tags": [
   "R",
   "M&A",
   "OLS Regression",
   "Logit",
   "Quantitative Finance",
   "Political Risk",
   "LSEG · Refinitiv"
  ],
  "source": "Data sources: deals, LSEG Workspace (LSEG, 2026; licensed access) and IMAA Institute (n.d.); political risk, Worldwide Governance Indicators (World Bank, 2025), POLCON (Henisz, 2025) and Fragile States Index (Fund for Peace, 2025).",
  "note": "",
  "blocs": [
   {
    "type": "mur",
    "parts": [
     {
      "t": "Introduction",
      "p": [
       "Latin America presents a paradox for acquirers: its natural resources and growth potential attract foreign capital, yet chronic political instability generates risk that is difficult to quantify. How does political instability concretely influence cross-border M&A decisions?"
      ]
     },
     {
      "t": "Literature Review & Hypotheses",
      "p": [
       "The relationship between political instability and cross-border M&A flows builds on institutional theory (Henisz, 2000) and on research into electoral uncertainty (Cao, Li and Liu, 2017): weak checks and balances make policy less predictable and raise transaction costs and valuation uncertainty. The literature, however, contrasts a deterrence logic with an opportunity logic, as some acquirers treat instability as a bargaining lever. Three complementary indices measure political risk:",
       "WGI-PV (Worldwide Governance Indicators, World Bank): the “Political Stability and Absence of Violence” dimension, scored from −2.5 to +2.5 (higher = more stable country). Measures perceived political stability, averaged across the region each year.",
       "POLCON III (Political Constraint Index, Henisz): measures the degree of institutional constraint on the executive, i.e. how many effective veto players exist in the political system. On a 0 to 1 scale, a high POLCON score means greater policy predictability and a lower risk of abrupt policy reversal.",
       "FSI (Fragile States Index, Fund for Peace): measures state fragility on a 0 to 120 scale (higher = more fragile state) through social, economic and security indicators (social cohesion, inequality, human rights, external intervention). Captures deep instability risks that WGI or POLCON alone do not fully cover.",
       "The three indices cover distinct dimensions of political risk (perceived stability, institutional predictability and structural fragility): each one is tested separately, so that what each dimension explains can be compared. Three hypotheses are tested:",
       "H1 – Volume: Political instability (WGI-PV ↓ · POLCON III ↓ · FSI ↑) reduces the annual number of M&A deals targeting Latin America.",
       "H2 – Abandonment: Political instability increases the abandonment rate of announced deals, as acquirers withdraw when conditions deteriorate mid-process.",
       "H3 – Premium: Political instability is associated with lower acquisition premiums: acquirers would pay less to compensate for uncertainty (Schipperus, 2025)."
      ]
     },
     {
      "t": "Methodology",
      "p": [
       "Unit of analysis: the year. Each index is averaged across the region's countries and matched with annual M&A aggregates, giving 8 to 35 observations depending on the index and variable.",
       "H1 – Volume: Pearson correlation (cor.test) and simple linear regression between each index and the annual number of deals.",
       "H2 – Abandonment: Pearson correlation and binomial logistic regression (GLM, logit link) of the annual abandonment rate (abandoned / announced deals) on each index.",
       "H3 – Premium: Pearson correlation and simple linear regression of the 4-week acquisition premium (%) on each index.",
       "Limitations: bivariate, exploratory analyses with no control variables (GDP growth, commodity cycles, global M&A conditions): the results describe associations, not causal effects. Deals abandoned before announcement do not appear in any database.",
       "Data sources: LSEG Workspace / Refinitiv (LSEG, 2026) and IMAA Institute (n.d.) for deals (2000 – 2024), World Bank (2025) for WGI, Henisz (2025) for POLCON III, Fund for Peace (2025) for FSI (2006 – 2024). Analyses run in R. Full references at the end of the study."
      ]
     }
    ],
    "imgs": []
   },
   {
    "type": "salle",
    "parts": [
     {
      "t": "Results – Visualisations",
      "p": []
     }
    ],
    "imgs": [
     "assets/R_M%26A%20Deal%20Analysis/H1_results.webp"
    ]
   },
   {
    "type": "salle",
    "parts": [
     {
      "t": "Results – Visualisations",
      "p": []
     }
    ],
    "imgs": [
     "assets/R_M%26A%20Deal%20Analysis/H2_results.webp"
    ]
   },
   {
    "type": "salle",
    "parts": [
     {
      "t": "Results – Visualisations",
      "p": []
     }
    ],
    "imgs": [
     "assets/R_M%26A%20Deal%20Analysis/H3_results.webp"
    ]
   },
   {
    "type": "epilogue",
    "parts": [
     {
      "t": "",
      "p": [
       "H1 partially confirmed: only perceived stability (WGI-PV) is significantly linked to the number of deals (r = 0.545, p = 0.007), explaining about 30% of its year-to-year variation; POLCON III and FSI point in the expected direction without being significant.",
       "H2 confirmed by the structural indicators: state fragility (FSI, r = 0.867) and weak checks and balances (POLCON III, r = −0.512) are associated with more deal abandonment; perceived stability (WGI) has no effect (r = 0.002).",
       "H3 inconclusive: none of the three relationships with the acquisition premium is significant, and their direction contradicts the hypothesis (higher premiums in riskier settings), on samples of 8 to 22 observations.",
       "Business implication: political risk shapes deals more than it prevents them: it weighs mainly on completion and is negotiated through contract terms (MAC clauses, earn-outs, phased ownership transfer) rather than the headline price."
      ]
     },
     {
      "t": "Discussion",
      "p": [
       "The indicators act at different stages of the process: perceived stability (WGI) goes hand in hand with deal initiation (H1), while structural fragility (FSI) and checks and balances (POLCON III) weigh on completion (H2). Political due diligence should therefore track FSI and POLCON III through to signing, not only at the screening stage.",
       "The headline premium is a poor gauge of political risk in Latin America: scarce assets (oil, mining, energy, infrastructure) keep high premiums regardless of instability, and the risk adjustment happens through MAC clauses, earn-outs and phased ownership transfers that do not show in the announced price.",
       "For M&A teams and investment funds, the ability to manage this risk (legal structuring, political intelligence, regional experience) becomes a competitive advantage: these acquirers gain access to deals that more cautious competitors abandon. These conclusions remain exploratory (bivariate analyses with no control variables)."
      ]
     }
    ],
    "imgs": []
   }
  ],
  "refs": [
   [
    "Cao, X., Li, Y., & Liu, X. (2017). Electoral cycles and cross-border acquisitions. Journal of Corporate Finance, 43, 271–294.",
    "https://doi.org/10.1016/j.jcorpfin.2017.01.006",
    "https://doi.org/10.1016/j.jcorpfin.2017.01.006"
   ],
   [
    "Fund for Peace. (2025). Fragile States Index 2025 annual report.",
    "https://fragilestatesindex.org",
    "https://fragilestatesindex.org"
   ],
   [
    "Henisz, W. J. (2000). The institutional environment for economic growth. Economics & Politics, 12(1), 1–31.",
    "https://doi.org/10.1111/1468-0343.00066",
    "https://doi.org/10.1111/1468-0343.00066"
   ],
   [
    "Henisz, W. J. (2025). POLCON dataset 2025 [Data set]. University of Pennsylvania, Wharton School.",
    "https://mgmt.wharton.upenn.edu/faculty/heniszpolcon/polcondataset/",
    "https://mgmt.wharton.upenn.edu/faculty/heniszpolcon/polcondataset/"
   ],
   [
    "IMAA Institute. (n.d.). M&A Latin America [Data set]. Institute for Mergers, Acquisitions and Alliances.",
    "https://imaa-institute.org/mergers-and-acquisitions-statistics/",
    "https://imaa-institute.org/mergers-and-acquisitions-statistics/"
   ],
   [
    "LSEG. (2026). Mergers & Acquisitions dataset [Data set]. LSEG Workspace.",
    "https://www.lseg.com/en/data-analytics/products/sdc-platinum-financial-securities",
    "https://www.lseg.com/en/data-analytics/products/sdc-platinum-financial-securities"
   ],
   [
    "Schipperus, R. (2025). Country risk and acquisition premiums: Evidence from cross-border M&A [Unpublished working paper]. emlyon business school."
   ],
   [
    "World Bank. (2025). Worldwide governance indicators [Data set].",
    "https://www.worldbank.org/en/publication/worldwide-governance-indicators",
    "https://www.worldbank.org/en/publication/worldwide-governance-indicators"
   ]
  ]
 },
 {
  "id": "chocolat-fmcg",
  "cat": "04 · Personal project · Commercial Analysis · Python · Tableau",
  "titre": "Chocolate Sales — Commercial Diagnostic 2023 – 2024",
  "resume": "Diagnostic of 990,236 transactions (4 channels, 6 countries, 2023 – 2024). Before any recommendation, a consistency check: identical indicators across all 4 channels, every margin at 40%, no peak at Christmas or Valentine's Day. They confirm what the dataset's description says (synthetic data): the findings describe the dataset, and each recommendation remains a hypothesis to validate on real data.",
  "stats": [
   [
    "$25.2M",
    "Revenue 2023 – 2024"
   ],
   [
    "40%",
    "Gross margin · 4 channels"
   ],
   [
    "160/200",
    "SKUs for 80% of revenue (Pareto)"
   ],
   [
    "4",
    "Data quality flags"
   ]
  ],
  "tags": [
   "Commercial Intelligence",
   "Pareto Analysis",
   "Seasonality",
   "Channel Analytics",
   "SKU Portfolio",
   "Python",
   "Tableau"
  ],
  "source": "Personal project · Data source: public Kaggle dataset “Chocolate Sales Dataset 2023 - 2024” (Nguyen, n.d.), synthetic data according to its description.",
  "note": "",
  "blocs": [
   {
    "type": "mur",
    "parts": [
     {
      "t": "Contexte & Problématique",
      "p": [
       "A confectionery company operates across 4 channels (Airport, Mall, Online, Retail) in 6 countries (Canada, UK, USA, France, Germany, Australia) with a 200-SKU portfolio and 6 brands (Cadbury, Ferrero, Godiva, Hershey, Lindt, Mars). Over 2 fiscal years 2023 – 2024: $25.2M in revenue at a 40% consolidated gross margin. On the surface, solid. Question: where are the growth levers, and is this data reliable enough to decide on?"
      ]
     }
    ],
    "imgs": []
   },
   {
    "type": "mur",
    "parts": [
     {
      "t": "Data Quality Check · 4 flags",
      "p": [
       "Identical channels: average order value (~$25.50), units per transaction (3.0) and gross margin (40%) are exactly the same in Airport, Mall, Online and Retail, although these channels have neither the same prices nor the same costs.",
       "Uniform margins: all 200 SKUs have a margin of about 40%, and none exceeds 0.52% of revenue.",
       "No seasonality: the index stays between 93 and 103 over 12 months: February is below average and December barely above it, the opposite of any confectionery market.",
       "Competing brands under one roof: Cadbury, Ferrero, Godiva, Hershey, Lindt and Mars belong to competing groups, not to a single company.",
       "Conclusion: such regularities are typical of randomly generated data. I therefore present the findings as a description of the dataset, and the recommendations as hypotheses to test before any decision."
      ]
     }
    ],
    "imgs": []
   },
   {
    "type": "salle",
    "parts": [
     {
      "t": "Diagnostic · 3 Findings to Validate",
      "p": [
       "Uncaptured seasonality: February (Valentine's) is below the annual average and December (Christmas) only 1.6% above it. If this held on real data, the business would be missing the two strongest peaks in confectionery."
      ]
     }
    ],
    "imgs": [
     "assets/Tableau_Chocolate/images/V10/constat-1-en.webp"
    ]
   },
   {
    "type": "salle",
    "parts": [
     {
      "t": "Diagnostic · 3 Findings to Validate",
      "p": [
       "No hero product: it takes 160 of 200 SKUs to reach 80% of revenue, vs. about 20% of references under the Pareto rule. Over-extended portfolio with no identifiable hero product."
      ]
     }
    ],
    "imgs": [
     "assets/Tableau_Chocolate/images/V10/constat-2-en.webp"
    ]
   },
   {
    "type": "salle",
    "parts": [
     {
      "t": "Diagnostic · 3 Findings to Validate",
      "p": [
       "Undifferentiated channels: revenue share ranges from 19.1% (Retail) to 29.9% (Airport), but the offer is the same everywhere: no premium assortment in Airport, no online bundle, no Retail loyalty. Germany accounts for 12% of revenue, the lowest share of the 6 countries. The weight of each channel, however, changes from one country to another: Germany has no Mall sales and makes 66.8% of its revenue in Airport, against 11.6% in the USA."
      ]
     }
    ],
    "imgs": [
     "assets/Tableau_Chocolate/images/V10/constat-3-en.webp"
    ]
   },
   {
    "type": "epilogue",
    "parts": [
     {
      "t": "",
      "p": [
       "Total revenue: $25.2M · Transactions: 990,236 · Units: 2.97M · Gross margin: 40.0%",
       "AOV: $25.49 · UPT: 3.0, identical across all 4 channels",
       "Channels: Airport 29.9% · Mall 26.0% · Online 25.1% · Retail 19.1%",
       "Countries: Canada 20% · UK 18.9% · USA 17% · France 17% · Australia 15% · Germany 12% (under-penetrated)",
       "Top categories: Praline 26.4% · White 24.1% · Dark 21.0%, Milk trails at 13%"
      ]
     },
     {
      "t": "Prioritised Recommendations · Hypotheses to Test",
      "p": [
       "Priority 1, validate the data: before acting, compare these figures with the company's real data (margins by channel, monthly sales). Without this step, none of the following decisions can be defended.",
       "Priority 2, seasonal peaks: the fastest lever if the missing peaks are confirmed. Test gift boxes and limited editions for Valentine's Day and Christmas, with trade budget shifted to Q4 and supply chain preparation from October. Indicator: February and December index well above 100.",
       "Priority 3, the portfolio: remove ranks 161 to 200 of the Pareto curve and focus shelf space on a few hero references per brand. A heavier decision (contracts, shelf space): to take only after a test in one channel.",
       "Priority 4, channel differentiation: premium assortment in Airport, online bundles, Retail loyalty, and a dedicated diagnostic for Germany (12% of revenue). Indicator: average order value gap between channels."
      ]
     },
     {
      "t": "Limitations",
      "p": [
       "Synthetic data (according to the dataset's description): the figures demonstrate the method (Pareto, seasonality index, channel comparison), not a real company. The dataset contains neither marketing costs nor competitor data: the financial impact of the recommendations cannot be quantified here."
      ]
     }
    ],
    "imgs": []
   }
  ],
  "refs": [
   [
    "Nguyen, T. N. (n.d.). Chocolate Sales Dataset 2023 - 2024 [Data set]. Kaggle.",
    "https://www.kaggle.com/datasets/ssssws/chocolate-sales-dataset-2023-2024",
    "https://www.kaggle.com/datasets/ssssws/chocolate-sales-dataset-2023-2024"
   ]
  ]
 },
 {
  "id": "boutique-mode",
  "cat": "05 · Personal project · Retail Analysis · Python",
  "titre": "Fashion Boutique — Markdown, Stock & Returns Diagnostic 2024 – 2025",
  "resume": "Multi-brand fashion boutique: 12% of potential revenue lost to markdowns, granted with no link to stock levels (38.5% of near sold-out items are discounted). Analysis of 2,176 SKUs to better target markdowns and returns.",
  "stats": [
   [
    "$25,461",
    "Markdown loss"
   ],
   [
    "12%",
    "Margin erosion"
   ],
   [
    "94",
    "Near sold-out items still discounted"
   ],
   [
    "$26,544",
    "Value of returned items"
   ]
  ],
  "tags": [
   "Retail Analytics",
   "Inventory Management",
   "Markdown Optimisation",
   "Returns Analysis",
   "Fashion Retail",
   "Pricing Analysis",
   "Data Cleaning",
   "Python",
   "pandas",
   "matplotlib"
  ],
  "source": "Personal project · Data source: public Kaggle dataset “Retail Fashion Boutique Data Sales Analytics 2025” (Puri, 2025), synthetic data.",
  "note": "",
  "blocs": [
   {
    "type": "mur",
    "parts": [
     {
      "t": "Context & Problem",
      "p": [
       "Multi-brand fashion boutique (Zara, H&M, Uniqlo, Mango, Gap, Banana Republic, Ann Taylor, Forever21): 2,176 SKUs across 6 categories (Outerwear, Tops, Bottoms, Dresses, Shoes, Accessories), purchases from 08/2024 to 08/2025. Markdowns eroded $25,461 of potential revenue, a 12% give-back against $211,508 of full-price value. Question: are markdowns granted where stock needs to move, and what do returns reveal?"
      ]
     }
    ],
    "imgs": []
   },
   {
    "type": "salle",
    "parts": [
     {
      "t": "Data Cleaning & Quality · Python",
      "p": [
       "The raw file (2,176 rows, 14 columns) is checked in Python (pandas): no row is deleted, each issue is flagged in a dedicated column.",
       "No issue: no duplicates or impossible values; the selling price always equals the original price minus the markdown.",
       "Purchase date: 1,641 items (75.4%) dated 06/08/2025, the file's last day, against 1 to 6 for each of the other 272 days: likely a default value, so no trend is drawn from dates.",
       "Size: missing on 491 rows (402 of them accessories) and shoes sized XS to XXL: not analysed.",
       "Customer rating: missing for 362 items (16.6%), equally among returned and kept items.",
       "Synthetic data: near-equal shares throughout; recommendations remain hypotheses to test."
      ]
     }
    ],
    "imgs": [
     "assets/Python_Fashion%20Boutique/charts/V2/1_data_quality_en.webp"
    ]
   },
   {
    "type": "salle",
    "parts": [
     {
      "t": "Diagnostic · 3 Findings",
      "p": [
       "Markdowns unrelated to stock: 878 items (40.3%) are discounted, by 30.1% on average and up to 59.9%. The share of discounted items does not depend on stock level: 38.5% of near sold-out items (5 units or fewer) versus 42.8% of the most stocked items (36 to 50 units), with a near-zero stock – markdown correlation (r = 0.01). Conversely, 252 of the 443 items with 40 units or more remain at full price."
      ]
     }
    ],
    "imgs": [
     "assets/Python_Fashion%20Boutique/charts/V2/2_stock_markdown_en.webp"
    ]
   },
   {
    "type": "salle",
    "parts": [
     {
      "t": "Diagnostic · 3 Findings",
      "p": [
       "Losses concentrated on expensive items: the most expensive quarter of the assortment (above $127.63) carries 41.6% of the markdown loss ($10,598). Average markdown is deepest on Bottoms (−13.2%), Dresses (−13.2%) and Shoes (−13.0%), and lightest on Outerwear (−10.8%)."
      ]
     }
    ],
    "imgs": [
     "assets/Python_Fashion%20Boutique/charts/V2/3_markdown_loss_en.webp"
    ]
   },
   {
    "type": "salle",
    "parts": [
     {
      "t": "Diagnostic · 3 Findings",
      "p": [
       "Returns: $26,544 in returned sales: 320 items returned (14.7%), mostly in Outerwear (16.2%) and Bottoms (15.8%); by brand, from 11.3% (Mango) to 19.8% (Ann Taylor). \"Changed Mind\" and \"Size Issue\" account for 40% of reasons. Discounted items are neither better rated (2.94 vs 3.02/5) nor less often returned (15.3% vs 14.3%)."
      ]
     }
    ],
    "imgs": [
     "assets/Python_Fashion%20Boutique/charts/V2/4_returns_en.webp"
    ]
   },
   {
    "type": "epilogue",
    "parts": [
     {
      "t": "",
      "p": [
       "Markdown loss: $25,461 (12.0% of $211,508)",
       "Discounted items: 878 (40.3%), average markdown of 30.1%",
       "Near sold-out yet discounted: 94 of 244 items",
       "Deepest average markdown: Bottoms −13.2% · Dresses −13.2% · Shoes −13.0%",
       "Average customer rating: 2.99/5 · Returned value: $26,544"
      ]
     },
     {
      "t": "Prioritised Recommendations · Hypotheses to Test",
      "p": [
       "Priority 1, reserve markdowns for stock that needs to move (finding 1): among low-stock items (15 units or fewer), 270 are discounted, costing $7,966, or 31.3% of the total; conversely, the 252 items with 40 units or more still at full price are the first candidates for targeted markdowns. First, because it is the clearest finding and the simplest rule to apply. Indicator: the share of discounted items should rise with stock (today 38.5% at 0 – 5 units vs 42.8% at 36 – 50 units).",
       "Priority 2, cap markdown depth on expensive items (finding 2): the most expensive quarter of the assortment carries 41.6% of the loss, and average markdown is deepest on Bottoms, Dresses and Shoes. Second, because without sales data there is no way to tell whether a shallower markdown would slow sell-through: test it on one category first (Bottoms, for instance). Indicator: share of the loss carried by the top price quartile and average markdown by category.",
       "Priority 3, reduce returns driven by a change of mind or sizing issues (finding 3): 40% of reasons, addressed at low cost with size guides and on-model visuals for Outerwear and Bottoms, the most returned categories, and monitoring of the brands with the highest return rate (Ann Taylor, 19.8%). Last, because $26,544 is the value of returned items, not a cost, and the dataset's sizes cannot be used. Indicator: return rate by category and share of these two reasons. Deeper discounts are not the answer: discounted items are neither better rated nor less often returned."
      ]
     },
     {
      "t": "Limitations & Next Step",
      "p": [
       "The data is synthetic and contains neither sales nor sell-through speed: there is no way to tell whether a markdown made an item sell faster. The $7,966 gain therefore assumes that low-stock items would have sold at full price. Purchase dates cannot be used (75.4% on 06/08/2025): no seasonal reading is possible. Likewise, $26,544 is the value of returned items, not a logistics cost.",
       "Next step: on real data, track the sell-through rate by markdown level, then test a shallower markdown on one category (Bottoms, for instance) before rolling it out."
      ]
     }
    ],
    "imgs": []
   }
  ],
  "refs": [
   [
    "Puri, P. (2025). Retail Fashion Boutique Data Sales Analytics 2025 [Data set]. Kaggle.",
    "https://www.kaggle.com/datasets/pratyushpuri/retail-fashion-boutique-data-sales-analytics-2025",
    "https://www.kaggle.com/datasets/pratyushpuri/retail-fashion-boutique-data-sales-analytics-2025"
   ]
  ]
 },
 {
  "id": "sephora-powerbi",
  "cat": "06 · Personal project · Dashboard · Power BI",
  "titre": "Sephora — Power BI Model: Catalogue, Segments and Customer Reviews",
  "resume": "How do you turn two raw datasets (8,494 product records and 1,094,411 reviews) into a tool that answers a product team's questions? I built a Power BI model (preparation in Power Query, relational model, DAX measures) in which each page answers one question, from catalogue structure to the themes of negative reviews.",
  "stats": [
   [
    "1,094,411",
    "Individual reviews modelled"
   ],
   [
    "8,494",
    "Product records"
   ],
   [
    "4",
    "Pages, one per question"
   ],
   [
    "7",
    "Themes detected in reviews"
   ]
  ],
  "tags": [
   "Power BI",
   "DAX",
   "Power Query",
   "Data Modelling",
   "Review Analytics",
   "Product Segmentation",
   "Sephora"
  ],
  "source": "Personal project · Data source: public Kaggle dataset “Sephora Products and Skincare Reviews” (Inky, 2023).",
  "note": "",
  "blocs": [
   {
    "type": "mur",
    "parts": [
     {
      "t": "Context & Data",
      "p": [
       "Two sources: a product table (8,494 products, 304 brands, price, rating, review count, loves, and flags for exclusivity, online-only, limited edition, out of stock and new) and five skincare review files (1,094,411 reviews: rating, recommendation, skin type, skin tone, title and text). Business question: how should this portfolio be managed? I split it into four questions, one per dashboard page, in reading order:",
       "What does Sephora sell?",
       "Which products should be defended, surfaced or fixed?",
       "Where do customer attention and satisfaction concentrate?",
       "What do customers say about skincare?"
      ]
     },
     {
      "t": "Preparation & Data Model",
      "p": [
       "Power Query: the five review files loaded from a folder and combined into one table, columns already in the product table removed, types set with en-US locale so decimals and dates read correctly.",
       "Review themes: each review's title and text combined and lower-cased, then searched for English keywords (“irritat”, “burn”, “breakout”… for irritation; “price”, “expensive”, “worth”… for price): 7 themes, each as a 0/1 column.",
       "Model: the review table linked to the product table (product ID) and to a calendar table built in DAX (2008 – 2023, quarters and seasons).",
       "DAX: calculated columns (segment, price tier, rating band) and measures (shares, medians, rating of new products, share of each theme in reviews below 4★), with category, brand and product filters on every page."
      ]
     }
    ],
    "imgs": []
   },
   {
    "type": "salle",
    "parts": [
     {
      "t": "Question 1 · What Does Sephora Sell?",
      "p": [
       "Method: shares computed with DAX measures and a four-level “price tier” column (under $25, $25 – 50, $50 – 100, over $100).",
       "Four categories make up most of the catalogue: skincare 28.5%, makeup 27.9%, hair 17.2%, fragrance 16.9% of products.",
       "Average price of $51.66, but $87.26 for fragrance, $60.51 for skincare and $32.76 for makeup.",
       "27.9% Sephora exclusives, 21.9% of products sold online only.",
       "Takeaway: price gaps between categories make any overall average misleading; each following page is read filtered by category."
      ]
     }
    ],
    "imgs": [
     "assets/PowerBI_Sephora/sephora-powerbi-1-en.webp"
    ]
   },
   {
    "type": "salle",
    "parts": [
     {
      "t": "Question 2 · Which Products to Defend, Surface or Fix?",
      "p": [
       "Method: a calculated “Segment” column comparing each product with the catalogue medians (122 reviews and 4.29★, fixed with ALL), unrated products set aside; scatter plot on a log scale.",
       "Hero 2,307 (27.2%), Hidden Gems 1,801 (21.2%), Risk 1,815 (21.4%), Underperformers 2,293 (27.0%), unrated 278.",
       "Hidden Gems: highest rating (4.63) but a median of 30 reviews against 416 for Heroes; more often online only (34.1% vs 11.9%), limited editions (11.4% vs 1.1%) or out of stock (9.2% vs 3.8%).",
       "Risk: average rating of 3.99 and the highest median loves (29K, against 21K for Heroes).",
       "Takeaway: the low traction of Hidden Gems also comes from distribution; Risk products are highly anticipated and disappoint."
      ]
     }
    ],
    "imgs": [
     "assets/PowerBI_Sephora/sephora-powerbi-2-en.webp"
    ]
   },
   {
    "type": "salle",
    "parts": [
     {
      "t": "Question 3 · Where Do Attention and Satisfaction Concentrate?",
      "p": [
       "Method: share of reviews compared with share of products for each category, over the 3,685,250 reviews counted on product pages; average rating by price tier; separate measures for new and existing products.",
       "Makeup: 43.1% of reviews for 27.9% of products. Hair: 9.8% of reviews for 17.2% of products; fragrance: 9.7% for 16.9%.",
       "25.7% of products rated below 4★.",
       "Rating of 4.08 under $25 against 4.27 above $100; new products at 4.40 against 4.18 for existing ones.",
       "Takeaway: review volume does not follow each category's weight; in hair and fragrance, ratings based on few reviews are less reliable."
      ]
     }
    ],
    "imgs": [
     "assets/PowerBI_Sephora/sephora-powerbi-3-en.webp"
    ]
   },
   {
    "type": "salle",
    "parts": [
     {
      "t": "Question 4 · What Do Customers Say About Skincare?",
      "p": [
       "Method: each theme's share computed twice, over all reviews and over reviews below 4★ only; the gap between the two shows what weighs in a poor rating.",
       "84.0% of reviews recommend the product, 17.9% are rated below 4★.",
       "In reviews below 4★: irritation 24.1% (19.4% overall), value for money 23.0% (15.9%), hydration 37.3% (44.9%).",
       "Takeaway: tolerance and price stand out in negative reviews. Keyword detection counts a mention, not a complaint: to be confirmed by reading a sample of reviews."
      ]
     }
    ],
    "imgs": [
     "assets/PowerBI_Sephora/sephora-powerbi-4-en.webp"
    ]
   },
   {
    "type": "epilogue",
    "parts": [
     {
      "t": "Prioritised Recommendations",
      "p": [
       "Priority 1, the 1,815 Risk products (questions 2 and 4): many reviews, so a low rating seen by many customers. Filter the dashboard on this segment, read first the below-4★ reviews of the most reviewed references (in skincare, those mentioning irritation or price), then decide on reformulation, product page or delisting. Indicator: the segment's average rating.",
       "Priority 2, the 1,801 Hidden Gems (question 2): already the best rated (4.63), with no reformulation needed. Fix availability first (online-only, out of stock), then test promotion on a sample against a control group. Indicator: new reviews per product.",
       "Priority 3, missing reviews (questions 2 and 3): the 278 unrated products, then lightly reviewed categories (hair, fragrance), through a review collection programme. Indicator: reviews per product in these categories.",
       "What not to do: delist the 2,293 Underperformers on reviews alone, without sales or margin."
      ]
     },
     {
      "t": "Limitations & Next Step",
      "p": [
       "An adapted BCG: review volume and rating replace market growth and market share; the thresholds are medians, not business thresholds.",
       "Detailed reviews for skincare only: the 1,094,411 reviews cover the Skincare category alone; the other pages use the review count per product (3,685,250).",
       "No sales: review volume is only an indirect proxy for demand.",
       "English keywords: a fixed list misses unlisted wordings and does not detect negation (“no irritation”).",
       "Next step: link a sales and margin table by product to the existing model, then track the ratings of the Risk and Hidden Gem segments by quarter using the calendar table."
      ]
     }
    ],
    "imgs": []
   }
  ],
  "refs": [
   [
    "Inky, N. (2023). Sephora Products and Skincare Reviews [Data set]. Kaggle.",
    "https://www.kaggle.com/datasets/nadyinky/sephora-products-and-skincare-reviews",
    "https://www.kaggle.com/datasets/nadyinky/sephora-products-and-skincare-reviews"
   ]
  ]
 }
];
