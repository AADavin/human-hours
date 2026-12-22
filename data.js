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
  "tinker_text": "We guessed several of the inputs. You can change any of them in the full list below and watch the page update."
 }
};
