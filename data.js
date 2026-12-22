window.DATA = {
 "assumptions": {
  "_note": "Every number here is an assumption of this project. The values were compared with the named sources on 2026-12-22; each _source line says what was found and what stayed a guess.",
  "stages": [
   "Infancy (0-2)",
   "Childhood (3-12)",
   "Adolescence (13-19)",
   "Young adulthood (20-39)",
   "Middle age (40-59)",
   "Old age (60+)"
  ],
  "stage_budget_class": [
   "infant",
   "child",
   "adult",
   "adult",
   "adult",
   "adult"
  ],
  "periods": {
   "Pleistocene (300 kya - 10,000 BCE)": {
    "forager": 1.0
   },
   "Early Holocene (10,000 - 3000 BCE)": {
    "forager": 0.5,
    "agrarian": 0.5
   },
   "Antiquity (3000 BCE - 500 CE)": {
    "agrarian": 1.0
   },
   "500 - 1500": {
    "agrarian": 1.0
   },
   "1500 - 1800": {
    "agrarian": 1.0
   },
   "1800 - 1950": {
    "industrial": 1.0
   },
   "1950 - 2026": {
    "modern": 1.0
   }
  },
  "eras": {
   "forager": {
    "_source": "Checked 2026-12-22. Age structure: stationary population in which half of newborns reach 15; Gurven & Kaplan 2007 give 57% for hunter-gatherers and Volk & Atkinson 2013 give 51%. Sleep is time in bed, 7.7 h (Yetish et al. 2015; 6.4 h asleep). Getting food: 4.1 h/day (Kraft et al. 2021). Housework, childcare and leisure agree with the Agta daytime proportions of Dyble et al. 2019. Children: Lew-Levy et al. 2022. Infant and child sleep: Galland et al. 2012.",
    "age_proportions": [
     0.083,
     0.207,
     0.131,
     0.306,
     0.196,
     0.077
    ],
    "budget_hours_per_day": {
     "infant": {
      "Sleep": 12.7,
      "Eating and drinking": 3,
      "Body care": 0.5,
      "Play, talk, ritual, rest": 7.8
     },
     "child": {
      "Sleep": 10,
      "Eating and drinking": 1.5,
      "Getting food and paid work": 1.0,
      "Housework, cooking, making things": 1.0,
      "Childcare": 0.5,
      "Body care": 0.3,
      "Travel": 0.2,
      "Play, talk, ritual, rest": 9.5
     },
     "adult": {
      "Sleep": 7.7,
      "Eating and drinking": 1.5,
      "Getting food and paid work": 4.0,
      "Housework, cooking, making things": 3.0,
      "Childcare": 1.0,
      "Body care": 0.5,
      "Travel": 0.5,
      "Play, talk, ritual, rest": 5.8
     }
    }
   },
   "agrarian": {
    "_source": "Partly checked 2026-12-22. Age structure: as foragers; England 1541-1871 had 6-10% aged 60+ (Cambridge Group). Work of 6 h plus 3 h of housework is close to the 8.8 h/day that a secondary page attributes to Sackett 1996 for intensive farmers; neither Sackett nor Minge-Klevana 1980 could be opened. Children's budget is a guess.",
    "age_proportions": [
     0.083,
     0.207,
     0.131,
     0.306,
     0.196,
     0.077
    ],
    "budget_hours_per_day": {
     "infant": {
      "Sleep": 12.7,
      "Eating and drinking": 3,
      "Body care": 0.5,
      "Play, talk, ritual, rest": 7.8
     },
     "child": {
      "Sleep": 10,
      "Eating and drinking": 1.5,
      "Getting food and paid work": 3.0,
      "Housework, cooking, making things": 1.5,
      "Childcare": 0.7,
      "School and study": 0.1,
      "Body care": 0.3,
      "Travel": 0.3,
      "Play, talk, ritual, rest": 6.6
     },
     "adult": {
      "Sleep": 7.7,
      "Eating and drinking": 1.5,
      "Getting food and paid work": 6.0,
      "Housework, cooking, making things": 3.0,
      "Childcare": 1.0,
      "Body care": 0.5,
      "Travel": 0.5,
      "Play, talk, ritual, rest": 3.8
     }
    }
   },
   "industrial": {
    "_source": "Partly checked 2026-12-22. Age structure: close to the UN world values of 1950 (35% under 15, 8% aged 60+). Full-time workers worked 3,131 h a year in 1870 and 2,132 in 1950 (Huberman & Minns 2007), but most of the world still farmed, so the agrarian work time is kept. The rest is a guess between the agrarian and modern budgets.",
    "age_proportions": [
     0.085,
     0.21,
     0.135,
     0.29,
     0.195,
     0.085
    ],
    "budget_hours_per_day": {
     "infant": {
      "Sleep": 12.7,
      "Eating and drinking": 3,
      "Body care": 0.7,
      "Play, talk, ritual, rest": 7.6
     },
     "child": {
      "Sleep": 10,
      "Eating and drinking": 1.5,
      "Getting food and paid work": 2.5,
      "Housework, cooking, making things": 1.3,
      "Childcare": 0.5,
      "School and study": 1.2,
      "Body care": 0.4,
      "Travel": 0.4,
      "Screens and media": 0.1,
      "Play, talk, ritual, rest": 6.1
     },
     "adult": {
      "Sleep": 7.7,
      "Eating and drinking": 1.5,
      "Getting food and paid work": 6.0,
      "Housework, cooking, making things": 3.0,
      "Childcare": 0.8,
      "School and study": 0.2,
      "Body care": 0.6,
      "Travel": 0.7,
      "Screens and media": 0.3,
      "Play, talk, ritual, rest": 3.2
     }
    }
   },
   "modern": {
    "_source": "Checked 2026-12-22. Age structure: UN World Population Prospects, average of 1950-2023. Budgets fitted so that the all-age average matches Fajzel et al. 2023 (The global human day, PNAS): sleep and bedrest 9.1 h, meals 1.6, schooling 1.07, travel 0.9, childcare 0.29, hygiene and health 1.25. Fajzel does not separate screens from other passive leisure (2.59 h); the screen time is a guess.",
    "age_proportions": [
     0.07,
     0.2,
     0.13,
     0.31,
     0.19,
     0.1
    ],
    "budget_hours_per_day": {
     "infant": {
      "Sleep": 12.7,
      "Eating and drinking": 2.5,
      "Body care": 1.0,
      "Screens and media": 0.3,
      "Play, talk, ritual, rest": 7.5
     },
     "child": {
      "Sleep": 10,
      "Eating and drinking": 1.5,
      "Getting food and paid work": 0.7,
      "Housework, cooking, making things": 0.7,
      "Childcare": 0.2,
      "School and study": 3.0,
      "Body care": 0.7,
      "Travel": 0.8,
      "Screens and media": 1.6,
      "Play, talk, ritual, rest": 4.8
     },
     "adult": {
      "Sleep": 8.4,
      "Eating and drinking": 1.5,
      "Getting food and paid work": 3.7,
      "Housework, cooking, making things": 2.3,
      "Childcare": 0.4,
      "School and study": 0.8,
      "Body care": 1.3,
      "Travel": 1.1,
      "Screens and media": 2.3,
      "Play, talk, ritual, rest": 2.2
     }
    }
   }
  },
  "overlays": {
   "_note": "These happen during the activities above, so they are not part of the 24 hours. Minutes per day for each life stage, the same in every era. 'range' divides and multiplies the central value.",
   "Crying": {
    "minutes_per_day": [
     30,
     5,
     0.4,
     0.4,
     0.4,
     0.4
    ],
    "range": 2,
    "_source": "Checked 2026-12-22. Infants: Wolke et al. 2017, fussing and crying 117-133 min/day in the first 6 weeks, 68 at 10-12 weeks; a Child Development meta-analysis of the first year gives 34-66 min/day of fussing and crying after week 11, and about 20 for crying alone. No source found for ages 1-2: 30 is the average over ages 0-2 with a guess for toddlers. Children 3-12: no source found, 5 is a guess. Adults: Vingerhoets & Bylsma 2007, women 2-5 times a month, men 0.5-1; episodes about 6 min (women) and 2-3 min (men), the durations read from a press summary only."
   },
   "Laughing": {
    "minutes_per_day": [
     1,
     2,
     1,
     1,
     1,
     1
    ],
    "range": 3,
    "_source": "Checked 2026-12-22, weak. Martin & Kuiper 1999: about 18 laughs a day (secondary page). Bachorowski et al. 2001: a laugh has about 4 calls of 0.1 s, so about 1 s (secondary page). That gives under 1 min/day; conversation counts (Vettin & Todt 2004, about 5 laughs per 10 min of talk) give several times more. No measured total per day was found. Children: no source; the '300 laughs a day' claim has none."
   },
   "Having sex": {
    "minutes_per_day": [
     0,
     0,
     1,
     3.7,
     2.7,
     0.7
    ],
    "range": 2,
    "_source": "Checked 2026-12-22. Frequency: Twenge et al. 2017, US, about 80 times a year in the 20s, 20 in the 60s (abstract), about 60 at 45 (press summary); NATSAL-3 UK medians of 3-4 per 4 weeks under 45 agree. Duration: 18 min, foreplay 11 plus intercourse 7, couples' own estimates in Miller & Byers 2004 (secondary page); Waldinger et al. 2005 measured intercourse alone at a median of 5.4 min. Adolescents: 1 is a guess. Modern Western rates are applied to all eras."
   }
  }
 },
 "person_years": {
  "low": {
   "Pleistocene (300 kya - 10,000 BCE)": 135998188379.21024,
   "Early Holocene (10,000 - 3000 BCE)": 53600728643.734146,
   "Antiquity (3000 BCE - 500 CE)": 247263477428.00043,
   "500 - 1500": 286960182938.76965,
   "1500 - 1800": 155546453512.94693,
   "1800 - 1950": 217712679035.1567,
   "1950 - 2026": 404182869869.5074
  },
  "central": {
   "Pleistocene (300 kya - 10,000 BCE)": 332924742245.2385,
   "Early Holocene (10,000 - 3000 BCE)": 107201457287.46829,
   "Antiquity (3000 BCE - 500 CE)": 430700674380.6373,
   "500 - 1500": 358700228673.46204,
   "1500 - 1800": 183161774104.49786,
   "1800 - 1950": 229171241089.6387,
   "1950 - 2026": 404853484658.7995
  },
  "high": {
   "Pleistocene (300 kya - 10,000 BCE)": 847027955487.6631,
   "Early Holocene (10,000 - 3000 BCE)": 214402914574.93658,
   "Antiquity (3000 BCE - 500 CE)": 774771460305.9929,
   "500 - 1500": 430440274408.1543,
   "1500 - 1800": 210649122769.75787,
   "1800 - 1950": 240629803144.12064,
   "1950 - 2026": 405512655496.5928
  }
 },
 "hours_per_year": 8765.82,
 "text": {
  "title": "Human experience in hours",
  "lede": "Between us, we’ve lived about 18 million billion hours since our species appeared roughly 300,000 years ago. We also had a go at estimating how we spent them.",
  "when_heading": "When we lived those hours",
  "when_text": "The last 76 years account for more human experience than the first 290,000 years. The more people alive at once, the more hours we live between us each day.",
  "what_heading": "How we spent our time",
  "what_text": "We spent more time asleep than on anything else. We spent more time playing, talking, taking part in rituals and resting than we spent getting food and doing paid work. We count crying, laughing and sex separately because they can happen during other activities.",
  "feel_heading": "Crying, laughing and sex",
  "feel_text": "We’ve spent about three times as long crying as laughing. Babies explain much of the difference. Children under three cry for about 30 minutes a day, while adults cry for less than half a minute. Laughter gives us the most uncertain estimate because nobody seems to have measured how long people spend laughing each day.",
  "ages_heading": "How old we were",
  "ages_text": "People under 20 account for 42% of human experience. For most of history, about half of all children died before they turned 15. That kept populations young.",
  "method_heading": "How we worked it out",
  "method_text": "We added up the world’s population over time and got about 2.0 trillion person-years. We used population estimates from Our World in Data from 10,000 BCE onwards. With no earlier data, we assumed steady growth from 100,000 people 300,000 years ago to 4.5 million by 10,000 BCE. We estimated a 24-hour day for infants, children and everyone aged 13 and over in each of four kinds of society. For days before 1900, we relied on a few studies of living foragers and farmers. We used modern time-use surveys and matched our modern day to the 2023 study ‘The global human day’ by Fajzel and colleagues. We applied modern rates for crying, laughing and sex to all of history.",
  "tinker_heading": "Try your own estimates",
  "tinker_text": "We guessed several of the inputs. You can change any of them in the full list below and watch the page update.",
  "projects_heading": "What it took",
  "projects_text": "Apollo took about 3 billion hours, a thousand times the roughly 3 million we spent on the first Oxford English Dictionary. Even Apollo accounts for less than one part in five million of our total, which counts all 24 hours of each day. Wikipedia, the Manhattan Project, the Great Pyramid, the Panama Canal and the International Space Station each took between 300 and 750 million hours. For the 8.3 billion of us alive today, Apollo equals about 22 minutes each and Wikipedia’s 300 million hours about 2 minutes each. Few projects have published hour counts, so our estimates below the chart could be off by a factor of two or three.",
  "whole_heading": "Pregnancy, television and war",
  "science_heading": "How long we have done research",
  "whole_text": "Pregnancy accounts for 3.3% of human experience, more than everything else on this chart combined. In 76 years, we’ve spent three times as long watching television as we’ve spent serving in armies throughout history. In 30 years, we’ve also spent more time online than we’ve ever spent as soldiers. Below the chart, we show how we multiplied the number of people by the time each spent. Most estimates could be off by a factor of 1.5 to 2.",
  "science_text": "We’ve spent about 1 in every 29,000 hours of human experience doing research. Those of us alive today live 620 billion hours between us in 3 days. Because the number of researchers grows by about 4% a year, we’ve done half of all research since 2009. We’ve spent about 380 times as long watching television as we’ve spent doing research. We spent 5 billion hours writing grant proposals, more than the 3 billion we spent on the Apollo programme. We spent almost as long reviewing papers as we spent on Apollo.",
  "timeline_heading": "A timeline of human invention",
  "timeline_text": "We lived about a fifth of all human experience before we invented writing. By the time we invented the printing press in the 1430s, we had lived 59% of all human experience. Different estimates of past population put that proportion between 47% and 71%. Of the 30 inventions on the list, 23 appeared between the steam engine in 1712 and the personal computer in the 1970s. We lived less than a fifth of all human experience in that time. Since the personal computer appeared, we’ve lived 16% of all human experience. We lived just as much in the 290,000 years before we began farming.",
  "timeline_caption": "The axis shows what proportion of all human experience we had lived before each landmark, not how much effort it took. The filled dots mark the first 30 inventions on The Atlantic’s 2013 list, “The 50 Greatest Breakthroughs Since the Wheel”. The 13 hollow dots mark earlier landmarks we added, with dates that give minimum ages based on the oldest accepted evidence."
 },
 "projects": {
  "_note": "Working hours that went into famous projects. Sources were read on 2026-12-22. Only Wikipedia, the Qin wall, the pyramid floor and the 2008 Linux kernel have a published labour total; every other total is this project's arithmetic from workforce, duration or cost. hours = person_years x hours_per_year. low and high are judgement, not error bars.",
  "world_population_today": 8300000000.0,
  "projects": [
   {
    "id": "apollo",
    "name": "Apollo programme",
    "when": "1961-1972",
    "person_years": 1500000,
    "hours_per_year": 2000,
    "low": 2000000000.0,
    "high": 4000000000.0,
    "basis": "NASA plus contractors employed 47,000 (1960) rising to 412,000 (1965) and falling to 218,000 (1969); summed over 1960-1969 that is about 2.4 million person-years for all of NASA. Apollo took about 60% of the budget at its peak, so about 1.5 million person-years.",
    "sources": [
     "Levine, Managing NASA in the Apollo Era, NASA SP-4102, https://www.nasa.gov/wp-content/uploads/2023/03/sp-4102.pdf",
     "NASA SP-350, https://www.nasa.gov/wp-content/uploads/static/history/SP-350/ch-1-7.html"
    ],
    "note": "We applied Apollo’s 60% of NASA’s budget to annual NASA and contractor headcounts across the 1960s to estimate 1.5 million person-years."
   },
   {
    "id": "panama",
    "name": "Panama Canal",
    "when": "US construction, 1904-1914",
    "person_years": 250000,
    "hours_per_year": 3000,
    "low": 600000000.0,
    "high": 900000000.0,
    "basis": "The Canal Authority lists the largest workforce of each year, from 3,500 (1904) to 39,962 (1913). The yearly maxima sum to about 300,000 person-years; the averages were lower, so 250,000. Ten-hour days, six days a week. The French attempt of 1881-1889 is not counted.",
    "sources": [
     "Panama Canal Authority, https://pancanal.com/en/work-force/",
     "Smithsonian Libraries, https://www.sil.si.edu/Exhibitions/Make-the-Dirt-Fly/zonelife.html"
    ],
    "note": "We used annual workforce figures for 1904 to 1914 and ten-hour days six days a week, excluding the earlier French attempt."
   },
   {
    "id": "manhattan",
    "name": "Manhattan Project",
    "when": "1942-1945",
    "person_years": 200000,
    "hours_per_year": 2750,
    "low": 400000000.0,
    "high": 800000000.0,
    "basis": "Employment peaked at 125,310 in mid-1944 and about 485,000 people were hired up to August 1945, with a turnover of 17% a month. No source gives the average workforce; 60,000 over 3.3 years is assumed, which gives 200,000 person-years. A 55-hour week is assumed.",
    "sources": [
     "Wellerstein, Restricted Data, https://blog.nuclearsecrecy.com/2013/11/01/many-people-worked-manhattan-project/"
    ],
    "note": "We assumed an average workforce to estimate 200,000 person-years because no source gives an average alongside the 1944 peak of 125,000 workers."
   },
   {
    "id": "iss",
    "name": "International Space Station",
    "when": "1984-2026",
    "person_years": 250000,
    "hours_per_year": 2000,
    "low": 300000000.0,
    "high": 1000000000.0,
    "basis": "A bound from cost only. The whole programme cost 100 to 150 billion US dollars. If half of it paid for labour at 250,000 dollars per person-year, that is 200,000 to 300,000 person-years. One designer's estimate is that about 100,000 people worked on it.",
    "sources": [
     "ESA, https://www.esa.int/Science_Exploration/Human_and_Robotic_Exploration/International_Space_Station/How_much_does_it_cost",
     "NASA OIG IG-22-005, https://oig.nasa.gov/docs/IG-22-005.pdf"
    ],
    "note": "We estimated 250,000 person-years solely from the cost of 100 to 150 billion dollars."
   },
   {
    "id": "pyramid",
    "name": "Great Pyramid of Giza",
    "when": "about 2560 BCE",
    "person_years": 140000,
    "hours_per_year": 3000,
    "low": 200000000.0,
    "high": 1500000000.0,
    "basis": "Smil: lifting the stone alone needs 5.3 million man-days, about 18,000 person-years, and fewer than 7,000 workers with support staff over 20 years, so up to 140,000 person-years. Smith's engineering study: an average of 14,567 workers over 10 years, about 146,000. The Egyptologists' 20,000 to 30,000 workers over 20 years would give 500,000. 300 days of 10 hours.",
    "sources": [
     "Smil, IEEE Spectrum, https://spectrum.ieee.org/how-many-people-did-it-take-to-build-the-great-pyramid",
     "https://en.wikipedia.org/wiki/Egyptian_pyramid_construction_techniques"
    ],
    "note": "We calculated 140,000 person-years from engineering estimates of 7,000 to 15,000 workers over 10 to 20 years."
   },
   {
    "id": "wikipedia",
    "name": "Wikipedia, all languages",
    "when": "2001-2026",
    "person_years": 150000,
    "hours_per_year": 2000,
    "low": 250000000.0,
    "high": 450000000.0,
    "basis": "Geiger and Halfaker measured 102.7 million hours of editing up to April 2012, over 1.29 billion edits: 4.8 minutes per edit. About 2.5 billion more edits were made up to late 2026 (Wikimedia statistics), which adds about 200 million hours at the same rate. Only time inside editing sessions counts, so this is a lower bound.",
    "sources": [
     "Geiger & Halfaker 2013, https://stuartgeiger.com/cscw13-labor-hours.pdf",
     "https://en.wikipedia.org/wiki/Wikipedia:Statistics"
    ],
    "note": "Editing sessions totalled 103 million hours through 2012, and we used later edit counts to estimate the rest, excluding reading time."
   },
   {
    "id": "linux",
    "name": "Linux kernel",
    "when": "1991-2026",
    "person_years": 40000,
    "hours_per_year": 2000,
    "low": 30000000.0,
    "high": 120000000.0,
    "basis": "A model, not a measurement. The Linux Foundation estimated 7,500 person-years for the kernel of 2008 (6.8 million lines) with the COCOMO cost model. The kernel now has about 40 million lines, six times more; scaled by lines that is about 40,000 person-years.",
    "sources": [
     "Linux Foundation 2008, https://www.linuxfoundation.org/press-release/linux-foundation-publishes-study-estimating-the-value-of-linux/"
    ],
    "note": "We scaled a software cost model to today’s 40 million lines of code to estimate 40,000 person-years."
   },
   {
    "id": "lhc",
    "name": "Large Hadron Collider",
    "when": "1994-2008",
    "person_years": 30000,
    "hours_per_year": 2000,
    "low": 20000000.0,
    "high": 120000000.0,
    "basis": "A bound from cost only. The machine and its detectors cost about 5.8 billion Swiss francs. At 150,000 francs per person-year, all of it as labour would be 39,000 person-years and a third of it 13,000. Physicists paid by their home institutes are not in that cost, so 30,000 is taken.",
    "sources": [
     "CERN, https://home.cern/science/accelerators/large-hadron-collider"
    ],
    "note": "We estimated 30,000 person-years from the cost of about 5.8 billion Swiss francs."
   },
   {
    "id": "qinwall",
    "name": "Great Wall of China",
    "when": "Qin section only, 214-212 BCE",
    "person_years": 20000,
    "hours_per_year": 3000,
    "low": 40000000.0,
    "high": 200000000.0,
    "basis": "Nobody has totalled the labour of the whole Great Wall. For the Qin walls alone, a 2025 study estimates 5.5 million person-days for the walls and 0.57 million for the beacon towers, read here from a news report and not from the paper. That is about 20,000 person-years. The people who carried the food are not counted.",
    "sources": [
     "Li, Fontana, Bevan & Li 2025, J. Archaeol. Sci. 181:106313, via https://www.eldiario.es/spin/defensa-china-perdicion-gran-muralla-debilito-imperio-alzo-pm_1_12505408.amp.html"
    ],
    "note": "A 2025 estimate covers only the Qin walls and excludes the people who carried food."
   },
   {
    "id": "chartres",
    "name": "Chartres Cathedral",
    "when": "1194-1260",
    "person_years": 10000,
    "hours_per_year": 2500,
    "low": 10000000.0,
    "high": 50000000.0,
    "basis": "About 300 men worked on site in the peak years (John James, read on secondary pages), over 66 years of seasonal campaigns. 300 men for 66 years is an upper bound of 20,000 person-years; half of it is taken.",
    "sources": [
     "https://www.catholicworldreport.com/2025/06/06/the-glory-of-chartres/",
     "https://www.medievalists.net/2013/11/the-contractors-of-chartres-revisited/"
    ],
    "note": "We halved the upper estimate of about 300 men working seasonally for 66 years because only peak years reached that workforce."
   },
   {
    "id": "hgp",
    "name": "Human Genome Project",
    "when": "1990-2003",
    "person_years": 10000,
    "hours_per_year": 2000,
    "low": 10000000.0,
    "high": 30000000.0,
    "basis": "A bound from cost only. US funding was about 2.7 billion dollars. At 150,000 to 250,000 dollars per person-year, with a third to all of it as labour, that is 5,000 to 15,000 person-years.",
    "sources": [
     "NHGRI, https://www.genome.gov/about-genomics/fact-sheets/Sequencing-Human-Genome-cost"
    ],
    "note": "We estimated 10,000 person-years solely from US funding of 2.7 billion dollars."
   },
   {
    "id": "oed",
    "name": "Oxford English Dictionary",
    "when": "first edition, 1857-1928",
    "person_years": 1500,
    "hours_per_year": 2000,
    "low": 2000000.0,
    "high": 6000000.0,
    "basis": "Four editors with about six assistants each at the end, over 49 years from 1879: at most about 1,400 person-years of paid staff. Volunteers sent in 5 million quotations; reading them alone, at a minute each, would take one person 32 years.",
    "sources": [
     "Examining the OED, https://oed.hertford.ox.ac.uk/quotations/oed1-quotation-collection/early-progress/",
     "https://blog.oup.com/2017/03/making-oxford-english-dictionary/"
    ],
    "note": "We counted about 28 editors and assistants over 49 years plus the work of volunteers who sent 5 million quotations."
   }
  ]
 },
 "whole": {
  "_note": "Person-years of human experience spent in each activity or state. low and high divide and multiply by a factor of judgement.",
  "total_person_years": 2046712514096.486,
  "activities": [
   {
    "id": "pregnant",
    "name": "Being pregnant",
    "when": "all of history",
    "person_years": 67500000000.0,
    "low": 51923076923.07692,
    "high": 87750000000.0,
    "proportion": 0.03297971724660981,
    "basis": "Between 71 billion births (our population curve divided by a life expectancy of 26 years before 1800) and 117 billion (Population Reference Bureau); 90 billion taken, times nine months. Pregnancies that did not end in a birth are not counted.",
    "sources": [
     "Kaneda & Haub, PRB 2022, https://www.prb.org/articles/how-many-people-have-ever-lived-on-earth/"
    ],
    "note": "We multiplied 90 billion births by nine months, with estimates of total births ranging from 71 billion to 117 billion."
   },
   {
    "id": "tv",
    "name": "Watching television",
    "when": "since 1950",
    "person_years": 26994632836.91193,
    "low": 17996421891.27462,
    "high": 40491949255.3679,
    "proportion": 0.013189264564998575,
    "basis": "The world had 81 television sets per 1,000 people in 1970 and 240 in 1997 (UNESCO); 1.4 billion households, 79% of all, had one in 2012 (ITU). With about four people per set, access rises from 12% of humanity in 1960 to 80% today. People with a set watch 2.7 hours a day: the measured world average was 3:17 in 2012 and 2:19 in 2024 (Eurodata, Mediametrie).",
    "sources": [
     "UNESCO Statistical Yearbook 1999 via https://gsociology.icaap.org/report/tech1sum.html",
     "ITU 2013, https://www.itu.int/net/pressoffice/press_releases/2013/62.aspx",
     "Zenith Media Consumption Forecasts 2016"
    ],
    "note": "We assumed 2.7 hours of daily viewing per person with a television at home, starting in 1950."
   },
   {
    "id": "internet",
    "name": "Using the internet",
    "when": "since 1995",
    "person_years": 12435958333.333334,
    "low": 8290638888.888889,
    "high": 18653937500.0,
    "proportion": 0.006076065029984508,
    "basis": "Internet users rose from 1.0 billion in 2005 to 6.0 billion in 2025 (ITU): 80 billion user-years in all. Hours a day per user are assumed to rise from 1 before 2005 to 5 since 2021. Users aged 16 to 64 report 6.6 hours (DataReportal), which is too high for all ages; the average person in 71 countries was online 1.8 hours a day in 2015 (Zenith). Television watched online is counted here too.",
    "sources": [
     "Our World in Data, https://ourworldindata.org/grapher/number-of-internet-users",
     "DataReportal Digital 2025, https://datareportal.com/reports/digital-2025-global-overview-report"
    ],
    "note": "We assumed daily internet use rose from 1 to 5 hours per user between 1995 and 2025."
   },
   {
    "id": "soldier",
    "name": "Serving as a soldier",
    "when": "since 3000 BCE",
    "person_years": 8563931573.626984,
    "low": 4281965786.813492,
    "high": 17127863147.253967,
    "proportion": 0.004184237656556031,
    "basis": "Armies today hold 27 million people, 0.33% of humanity (World Bank). The Roman army was about 0.7% of the empire, and France in 1705 about 2%. 0.5% of everyone alive since 3000 BCE is assumed, plus 60 million mobilised for 2.5 years in the First World War and 127 million for 3 years in the Second. The lengths of service are assumptions.",
    "sources": [
     "World Bank MS.MIL.TOTL.P1, https://api.worldbank.org/v2/country/WLD/indicator/MS.MIL.TOTL.P1?format=json",
     "https://en.wikipedia.org/wiki/Size_of_the_Roman_army"
    ],
    "note": "We assumed 0.5% of people served at any time since 3000 BCE and added service in both world wars."
   },
   {
    "id": "reading",
    "name": "Reading for pleasure",
    "when": "since writing began",
    "person_years": 3084036551.4309444,
    "low": 1542018275.7154722,
    "high": 6168073102.861889,
    "proportion": 0.0015068244954726244,
    "basis": "12% of adults could read in 1820, 21% in 1900, 36% in 1950 and 88% today (Our World in Data); 3% is assumed before 1500. Adults are 65% of people. Americans read for pleasure 0.27 hours a day (American Time Use Survey 2025); 0.3 is applied to every literate adult in history, which is a guess.",
    "sources": [
     "Our World in Data, https://ourworldindata.org/literacy",
     "BLS, https://www.bls.gov/ted/2026/americans-age-15-and-over-read-for-an-average-of-16-minutes-per-day-in-2025.htm"
    ],
    "note": "We assumed 0.3 hours a day per literate adult, using literacy rates of 12% in 1820 and 88% today."
   },
   {
    "id": "games",
    "name": "Playing video games",
    "when": "since 1980",
    "person_years": 1222968301.8816266,
    "low": 611484150.9408133,
    "high": 2445936603.763253,
    "proportion": 0.0005975281303351495,
    "basis": "The world had 2.3 billion players in 2018 and 3.6 billion in 2025 (Newzoo), where a player is anyone who played in the last six months. Before 2018 the count is a guess; 52 billion player-years in all. Weekly adult players report 6 to 8.5 hours a week (Limelight); 4 hours is taken for all players.",
    "sources": [
     "Newzoo via https://wccftech.com/newzoo-global-games-market-consoles-lead-growth-nintendo-switch-2/amp",
     "Limelight 2020 via https://www.businesswirechina.com/en/news/43025.html"
    ],
    "note": "We assumed each player spends 4 hours a week playing, with 3.6 billion players today."
   },
   {
    "id": "prison",
    "name": "Being in prison",
    "when": "since 1800",
    "person_years": 681379113.9436492,
    "low": 454252742.6290994,
    "high": 1022068670.9154737,
    "proportion": 0.0003329139335645493,
    "basis": "11.5 million people are in prison today, 140 per 100,000 (World Prison Population List 2024). That rate is applied since 1950, and a third of it to 1800-1950, which is a guess. Earlier captivity and slavery are not counted.",
    "sources": [
     "World Prison Population List, 14th edition, https://icpr.org.uk/node/379"
    ],
    "note": "We counted only time in prison since 1800, using today’s prison population of 11.5 million as a guide."
   }
  ]
 },
 "science": {
  "_note": "Working hours devoted to research. low and high divide and multiply by a factor of judgement.",
  "researchers_now": 12439405.96685006,
  "researcher_years": 310985149.1712515,
  "half_done_since": 2009.1713204860014,
  "proportion_of_human_experience": 3.466730021770773e-05,
  "days_of_everyone_today": 3.122340855133047,
  "items": [
   {
    "id": "research",
    "name": "All research",
    "when": "since about 1700",
    "hours": 621970298342.5029,
    "low": 414646865561.66864,
    "high": 932955447513.7544,
    "proportion_of_research": 1.0,
    "basis": "The world had 8.85 million full-time researchers in 2018 (UNESCO), growing 3.9% a year. Papers have grown 4.1% a year since the 1600s. With 4% a year throughout, there are 12 million researchers now and 311 million researcher-years in all, at 2,000 hours each. The same curve gives 0.58 million researchers in 1950, when the United States alone had 0.16 million. Most researchers work in companies.",
    "sources": [
     "UNESCO Science Report 2021, https://www.unesco.org/reports/science/2021/en/statistics",
     "Bornmann, Haunschild & Mutz 2021, https://arxiv.org/abs/2012.07675"
    ],
    "note": "We multiplied 310 million researcher-years by 2,000 working hours each."
   },
   {
    "id": "phd",
    "name": "Doing a PhD",
    "when": "since about 1810",
    "hours": 69250000000.0,
    "low": 34625000000.0,
    "high": 138500000000.0,
    "proportion_of_research": 0.1113397218236068,
    "basis": "About 277,000 doctorates are awarded a year; this figure is from a weak source, and the United States awards 58,000 (NSF). At 4% growth that is 7 million doctorates ever. Five years each is assumed. This time is part of all research.",
    "sources": [
     "NSF Survey of Earned Doctorates, https://ncses.nsf.gov/pubs/nsf25300",
     "https://worldpopulationreview.com/country-rankings/doctorates-awarded-by-country"
    ],
    "note": "We used a rough count of 7 million doctorates and assumed five years of work for each."
   },
   {
    "id": "papers",
    "name": "Writing papers",
    "when": "since 1665",
    "hours": 12000000000.0,
    "low": 4800000000.0,
    "high": 30000000000.0,
    "proportion_of_research": 0.019293525803368686,
    "basis": "The count of scholarly articles passed 50 million in 2009 (Jinha). Since then 3 to 6 million appear a year, and OpenAlex lists 177 million articles in all; 120 million is taken. No study of the hours needed to write one was found. 100 hours of writing per paper, for all authors together, is a guess.",
    "sources": [
     "Jinha 2010, https://ruor.uottawa.ca/items/9d29a6b1-432a-4f1d-96b4-bb283ad58644/full",
     "OpenAlex, https://api.openalex.org/works?filter=type:article",
     "NSB 2023, https://ncses.nsf.gov/pubs/nsb202333/publication-output-by-region-country-or-economy-and-by-scientific-field"
    ],
    "note": "We guessed 100 hours for each of 120 million papers because we found no study measuring writing time."
   },
   {
    "id": "grants",
    "name": "Writing grant proposals",
    "when": "since about 1950",
    "hours": 5000000000.0,
    "low": 2000000000.0,
    "high": 12500000000.0,
    "proportion_of_research": 0.008038969084736952,
    "basis": "A proposal takes 171 hours in the United States (von Hippel & von Hippel 2015) and 38 working days in Australia (Herbert et al. 2013); 200 hours is taken. Three funders receive 410,000 proposals a year: China's NSFC 317,000, the NIH 52,000, the NSF 38,000. One million a year worldwide is a guess. At 4% growth that is 25 million proposals ever.",
    "sources": [
     "von Hippel & von Hippel 2015, https://pmc.ncbi.nlm.nih.gov/articles/PMC4349454",
     "Herbert et al. 2013, https://pmc.ncbi.nlm.nih.gov/articles/PMC3664356/"
    ],
    "note": "We allowed 200 hours per proposal, but we could only guess at the worldwide total of 25 million proposals."
   },
   {
    "id": "review",
    "name": "Reviewing papers",
    "when": "since about 1970",
    "hours": 2500000000.0,
    "low": 1250000000.0,
    "high": 5000000000.0,
    "proportion_of_research": 0.004019484542368476,
    "basis": "Reviewers spent 130.8 million hours on 4.70 million articles in 2020 (Aczel et al. 2021), 28 hours per published article; Publons counted 68.5 million hours in 2018. 25 hours is applied to the 100 million articles published since 1970, when review by outside referees became the rule.",
    "sources": [
     "Aczel, Szaszi & Holcombe 2021, https://pmc.ncbi.nlm.nih.gov/articles/PMC8591820",
     "Publons 2018, https://clarivate.com/news/publons-release-inaugural-global-state-of-peer-review-report/"
    ],
    "note": "We applied 25 hours of review per published article, close to the 28 hours measured in 2020."
   }
  ]
 },
 "timeline": {
  "total_person_years": 2046713602439.7415,
  "items": [
   {
    "year": -139974.0,
    "name": "Shell beads",
    "date_label": "142,000 years ago",
    "source": "early",
    "evidence": "Bizmoune Cave, Morocco; a minimum age",
    "person_years_before": 53514708680.87086,
    "proportion": 0.026146652182835833,
    "low": 0.010030428339980234,
    "high": 0.061941676582463454
   },
   {
    "year": -72974.0,
    "name": "Engraved ochre",
    "date_label": "75,000 years ago",
    "source": "early",
    "evidence": "Blombos Cave, South Africa",
    "person_years_before": 140535641649.80524,
    "proportion": 0.06866404829785795,
    "low": 0.031725185548309,
    "high": 0.13665271985961802
   },
   {
    "year": -61974.0,
    "name": "Bow and arrow",
    "date_label": "64,000 years ago",
    "source": "early",
    "evidence": "Sibudu Cave, South Africa; inferred from stone tips",
    "person_years_before": 163716405814.08783,
    "proportion": 0.0799898948338122,
    "low": 0.038158365750359385,
    "high": 0.15446766423916874
   },
   {
    "year": -49174.0,
    "name": "Cave painting of a scene",
    "date_label": "51,200 years ago",
    "source": "early",
    "evidence": "Leang Karampuang, Sulawesi; a minimum age",
    "person_years_before": 195295599494.90533,
    "proportion": 0.0954191144584701,
    "low": 0.04726202800421733,
    "high": 0.1778321531022918
   },
   {
    "year": -39974.0,
    "name": "Bone flute",
    "date_label": "42,000 years ago",
    "source": "early",
    "evidence": "Geissenklösterle, Germany",
    "person_years_before": 221530656104.04388,
    "proportion": 0.10823725207081879,
    "low": 0.055092043524086046,
    "high": 0.19657962798317175
   },
   {
    "year": -17974.0,
    "name": "Pottery",
    "date_label": "20,000 years ago",
    "source": "early",
    "evidence": "Xianrendong Cave, China",
    "person_years_before": 298859560980.9486,
    "proportion": 0.1460192381702547,
    "low": 0.0793838153211819,
    "high": 0.2490980314856815
   },
   {
    "year": -12374.0,
    "name": "Bread",
    "date_label": "14,400 years ago",
    "source": "early",
    "evidence": "Shubayqa 1, Jordan",
    "person_years_before": 322404944709.04926,
    "proportion": 0.15752323350210468,
    "low": 0.08709857264384446,
    "high": 0.2644234084508069
   },
   {
    "year": -12174.0,
    "name": "Domestic dog",
    "date_label": "14,200 years ago",
    "source": "early",
    "evidence": "Bonn-Oberkassel, Germany; the oldest undisputed dog",
    "person_years_before": 323278515801.4926,
    "proportion": 0.15795004998067894,
    "low": 0.08738742022627623,
    "high": 0.2649868361431545
   },
   {
    "year": -9500.0,
    "name": "Farming",
    "date_label": "9500 BCE",
    "source": "early",
    "evidence": "domesticated cereals in the Fertile Crescent; a round date",
    "person_years_before": 335312187201.6668,
    "proportion": 0.16382955915374042,
    "low": 0.09138423213517224,
    "high": 0.2727135564973491
   },
   {
    "year": -5000.0,
    "name": "Copper smelting",
    "date_label": "5000 BCE",
    "source": "early",
    "evidence": "Belovode, Serbia",
    "person_years_before": 380298476044.9357,
    "proportion": 0.18580932651818458,
    "low": 0.10636703045345486,
    "high": 0.30151921473225735
   },
   {
    "year": -3500.0,
    "name": "Wheel",
    "date_label": "3500 BCE",
    "source": "early",
    "evidence": "the oldest depictions; the oldest surviving wheel is from about 3100 BCE",
    "person_years_before": 420093684060.16656,
    "proportion": 0.20525279333630403,
    "low": 0.11962092605270298,
    "high": 0.3270009157338135
   },
   {
    "year": -3300.0,
    "name": "Writing",
    "date_label": "3300 BCE",
    "source": "early",
    "evidence": "proto-cuneiform tablets, Uruk",
    "person_years_before": 427588345829.00916,
    "proportion": 0.20891459621869496,
    "low": 0.12211704228352901,
    "high": 0.33179990384887376
   },
   {
    "year": -1200.0,
    "name": "Iron Age",
    "date_label": "1200 BCE",
    "source": "early",
    "evidence": "the conventional start in the Near East",
    "person_years_before": 566701909320.8491,
    "proportion": 0.276883833988949,
    "low": 0.16844916966566376,
    "high": 0.4208772175999
   },
   {
    "year": -500.0,
    "name": "Alphabetization",
    "date_label": "1st millennium BCE",
    "source": "atlantic",
    "evidence": "",
    "person_years_before": 654829113888.08,
    "proportion": 0.31994174129077213,
    "low": 0.19780016007487639,
    "high": 0.4773069032049025
   },
   {
    "year": 150.0,
    "name": "Paper",
    "date_label": "2nd century",
    "source": "atlantic",
    "evidence": "",
    "person_years_before": 787205128643.3948,
    "proportion": 0.38461909262977667,
    "low": 0.24643557385632,
    "high": 0.555752461095912
   },
   {
    "year": 950.0,
    "name": "Gunpowder",
    "date_label": "10th century",
    "source": "atlantic",
    "evidence": "",
    "person_years_before": 998317021047.9957,
    "proportion": 0.48776586028351654,
    "low": 0.35893374119825283,
    "high": 0.6368600675906614
   },
   {
    "year": 1150.0,
    "name": "Compass",
    "date_label": "12th century",
    "source": "atlantic",
    "evidence": "",
    "person_years_before": 1070730976676.8523,
    "proportion": 0.5231464604527523,
    "low": 0.3975219855905372,
    "high": 0.6646809665034389
   },
   {
    "year": 1250.0,
    "name": "Optical lenses",
    "date_label": "13th century",
    "source": "atlantic",
    "evidence": "",
    "person_years_before": 1114733710940.576,
    "proportion": 0.5446456747108053,
    "low": 0.4209703423189009,
    "high": 0.6815864871479848
   },
   {
    "year": 1435.0,
    "name": "Printing press",
    "date_label": "1430s",
    "source": "atlantic",
    "evidence": "",
    "person_years_before": 1198158940823.6343,
    "proportion": 0.5854062529292786,
    "low": 0.46542631950249097,
    "high": 0.7136378350849408
   },
   {
    "year": 1450.0,
    "name": "Mechanized clock",
    "date_label": "15th century",
    "source": "atlantic",
    "evidence": "",
    "person_years_before": 1205166642249.2073,
    "proportion": 0.5888301327614249,
    "low": 0.46916061205549175,
    "high": 0.7163301414405145
   },
   {
    "year": 1712.0,
    "name": "Steam engine",
    "date_label": "1712",
    "source": "atlantic",
    "evidence": "",
    "person_years_before": 1343320946329.2168,
    "proportion": 0.6563306877561861,
    "low": 0.5428635198535887,
    "high": 0.7693627963671255
   },
   {
    "year": 1750.0,
    "name": "Moldboard plow",
    "date_label": "18th century",
    "source": "atlantic",
    "evidence": "",
    "person_years_before": 1369533965563.5532,
    "proportion": 0.669138058168485,
    "low": 0.5584437790698402,
    "high": 0.7786234400639277
   },
   {
    "year": 1757.0,
    "name": "Sextant",
    "date_label": "1757",
    "source": "atlantic",
    "evidence": "",
    "person_years_before": 1374906439068.091,
    "proportion": 0.6717629850259279,
    "low": 0.5618434794943756,
    "high": 0.7804294961046508
   },
   {
    "year": 1796.0,
    "name": "Vaccination",
    "date_label": "1796",
    "source": "atlantic",
    "evidence": "",
    "person_years_before": 1408798046752.7734,
    "proportion": 0.6883220227165372,
    "low": 0.583290083732904,
    "high": 0.7918227850128307
   },
   {
    "year": 1825.0,
    "name": "Photography",
    "date_label": "early 19th century",
    "source": "atlantic",
    "evidence": "",
    "person_years_before": 1438938651517.673,
    "proportion": 0.7030483648530097,
    "low": 0.6023630538887239,
    "high": 0.8019551051184056
   },
   {
    "year": 1837.0,
    "name": "Telegraph",
    "date_label": "1837",
    "source": "atlantic",
    "evidence": "",
    "person_years_before": 1452805682415.5037,
    "proportion": 0.7098236317400332,
    "low": 0.6111381089523888,
    "high": 0.8066167632724698
   },
   {
    "year": 1850.0,
    "name": "Sanitation systems",
    "date_label": "mid-19th century",
    "source": "atlantic",
    "evidence": "",
    "person_years_before": 1468839494503.868,
    "proportion": 0.7176575622270596,
    "low": 0.6212843028270895,
    "high": 0.8120068248806938
   },
   {
    "year": 1855.0,
    "name": "Refrigeration",
    "date_label": "1850s",
    "source": "atlantic",
    "evidence": "",
    "person_years_before": 1475295791262.1025,
    "proportion": 0.7208120322762831,
    "low": 0.625369846443332,
    "high": 0.8141772280946068
   },
   {
    "year": 1855.0,
    "name": "Industrial steelmaking",
    "date_label": "1850s",
    "source": "atlantic",
    "evidence": "",
    "person_years_before": 1475295791262.1025,
    "proportion": 0.7208120322762831,
    "low": 0.625369846443332,
    "high": 0.8141772280946068
   },
   {
    "year": 1876.0,
    "name": "Telephone",
    "date_label": "1876",
    "source": "atlantic",
    "evidence": "",
    "person_years_before": 1504196267520.1895,
    "proportion": 0.7349324623274817,
    "low": 0.6436580634668138,
    "high": 0.8238926561337786
   },
   {
    "year": 1880.0,
    "name": "Electricity",
    "date_label": "late 19th century",
    "source": "atlantic",
    "evidence": "",
    "person_years_before": 1510044163086.874,
    "proportion": 0.7377896747678121,
    "low": 0.6473586109006735,
    "high": 0.8258585340678081
   },
   {
    "year": 1880.0,
    "name": "Internal combustion engine",
    "date_label": "late 19th century",
    "source": "atlantic",
    "evidence": "",
    "person_years_before": 1510044163086.874,
    "proportion": 0.7377896747678121,
    "low": 0.6473586109006735,
    "high": 0.8258585340678081
   },
   {
    "year": 1880.0,
    "name": "Automobile",
    "date_label": "late 19th century",
    "source": "atlantic",
    "evidence": "",
    "person_years_before": 1510044163086.874,
    "proportion": 0.7377896747678121,
    "low": 0.6473586109006735,
    "high": 0.8258585340678081
   },
   {
    "year": 1903.0,
    "name": "Airplane",
    "date_label": "1903",
    "source": "atlantic",
    "evidence": "",
    "person_years_before": 1545997799632.3013,
    "proportion": 0.7553561953120492,
    "low": 0.6701100666917236,
    "high": 0.8379450120027832
   },
   {
    "year": 1906.0,
    "name": "Radio",
    "date_label": "1906",
    "source": "atlantic",
    "evidence": "",
    "person_years_before": 1551064653368.7656,
    "proportion": 0.7578317999742865,
    "low": 0.6733163709730509,
    "high": 0.8396483283226259
   },
   {
    "year": 1918.0,
    "name": "Nitrogen fixation",
    "date_label": "1918",
    "source": "atlantic",
    "evidence": "",
    "person_years_before": 1572561086656.0046,
    "proportion": 0.768334702413404,
    "low": 0.6869193107196864,
    "high": 0.8468747507814113
   },
   {
    "year": 1928.0,
    "name": "Penicillin",
    "date_label": "1928",
    "source": "atlantic",
    "evidence": "",
    "person_years_before": 1592041622475.1804,
    "proportion": 0.7778526612504167,
    "low": 0.6992465908521412,
    "high": 0.8534234921317464
   },
   {
    "year": 1939.0,
    "name": "Nuclear fission",
    "date_label": "1939",
    "source": "atlantic",
    "evidence": "",
    "person_years_before": 1615668406661.3176,
    "proportion": 0.7893964278809671,
    "low": 0.714197616326752,
    "high": 0.8613660713303585
   },
   {
    "year": 1950.0,
    "name": "Semiconductor electronics",
    "date_label": "mid-20th century",
    "source": "atlantic",
    "evidence": "",
    "person_years_before": 1641860117780.9421,
    "proportion": 0.80219338740105,
    "low": 0.7307717271785759,
    "high": 0.8701708980167107
   },
   {
    "year": 1950.0,
    "name": "Green revolution",
    "date_label": "mid-20th century",
    "source": "atlantic",
    "evidence": "",
    "person_years_before": 1641860117780.9421,
    "proportion": 0.80219338740105,
    "low": 0.7307717271785759,
    "high": 0.8701708980167107
   },
   {
    "year": 1960.0,
    "name": "Birth control pill",
    "date_label": "1960",
    "source": "atlantic",
    "evidence": "",
    "person_years_before": 1669320175561.5105,
    "proportion": 0.8156100460619565,
    "low": 0.7486163119050832,
    "high": 0.8791735620532103
   },
   {
    "year": 1965.0,
    "name": "Internet",
    "date_label": "1960s",
    "source": "atlantic",
    "evidence": "",
    "person_years_before": 1685189825359.9915,
    "proportion": 0.8233637688004793,
    "low": 0.7591871666444374,
    "high": 0.8842543957934125
   },
   {
    "year": 1975.0,
    "name": "Personal computer",
    "date_label": "1970s",
    "source": "atlantic",
    "evidence": "",
    "person_years_before": 1722113142846.1575,
    "proportion": 0.8414040639556747,
    "low": 0.783781976901604,
    "high": 0.8960757806170314
   }
  ],
  "ticks": [
   {
    "year": -100000,
    "proportion": 0.04692569604434253
   },
   {
    "year": -50000,
    "proportion": 0.09434272133857012
   },
   {
    "year": -10000,
    "proportion": 0.1626630818539451
   },
   {
    "year": -3000,
    "proportion": 0.21504044288759488
   },
   {
    "year": -1000,
    "proportion": 0.28724427860312046
   },
   {
    "year": 1,
    "proportion": 0.3674541651733668
   },
   {
    "year": 1000,
    "proportion": 0.4955916419804274
   },
   {
    "year": 1500,
    "proportion": 0.6007323648610018
   },
   {
    "year": 1800,
    "proportion": 0.6902230360942234
   },
   {
    "year": 1900,
    "proportion": 0.7529411922322073
   },
   {
    "year": 1950,
    "proportion": 0.80219338740105
   },
   {
    "year": 1980,
    "proportion": 0.8517807243713862
   },
   {
    "year": 2000,
    "proportion": 0.9036389000989787
   },
   {
    "year": 2020,
    "proportion": 0.9722052557402232
   }
  ]
 }
};
