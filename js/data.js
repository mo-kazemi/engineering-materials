// Course content. Edit freely; no answer keys here.
// Sections: edit "when" with each section's meeting time and room.
export const COURSE = {
 "course": {
  "title": "Engineering Materials",
  "code": "ENGR 220",
  "term": "Spring 2027",
  "instructor": "Dr. Mohammad Kazemi",
  "syllabus": "https://claude.ai/artifact/N6a3SC5E8vzNimJAZ6MoW3",
  "quizDoc": "https://claude.ai/artifact/NScASczw6U9qAvjBreZyU6"
 },
 "sections": [
  {
   "id": "01",
   "label": "Section 01",
   "when": ""
  },
  {
   "id": "02",
   "label": "Section 02",
   "when": ""
  },
  {
   "id": "03",
   "label": "Section 03",
   "when": ""
  }
 ],
 "widgets": {
  "propchart": {
   "name": "Material property chart",
   "file": "widgets/propchart.html"
  },
  "bond": {
   "name": "Bond-energy curve lab",
   "file": "widgets/bond.html"
  },
  "crystal": {
   "name": "Crystal structure lab",
   "file": "widgets/crystal.html"
  },
  "atoms": {
   "name": "Atoms in motion (molecular dynamics)",
   "file": "widgets/atoms.html"
  },
  "grains": {
   "name": "Grain size and Hall–Petch lab",
   "file": "widgets/grains.html"
  },
  "tensile": {
   "name": "Virtual tensile tester",
   "file": "widgets/tensile.html"
  },
  "fatigue": {
   "name": "Hardness, fatigue and creep lab",
   "file": "widgets/fatigue.html"
  },
  "charpy": {
   "name": "Charpy impact and DBTT lab",
   "file": "widgets/charpy.html"
  },
  "thermal": {
   "name": "Thermal expansion and thermal stress lab",
   "file": "widgets/thermal.html"
  },
  "galvanic": {
   "name": "Galvanic corrosion cell",
   "file": "widgets/galvanic.html"
  },
  "wear": {
   "name": "Friction and wear tester",
   "file": "widgets/wear.html"
  },
  "ndt": {
   "name": "Ultrasonic flaw detector",
   "file": "widgets/ndt.html"
  },
  "phase": {
   "name": "Binary phase diagram and lever rule",
   "file": "widgets/phase.html"
  },
  "fec": {
   "name": "Iron–carbon diagram explorer",
   "file": "widgets/fec.html"
  },
  "ttt": {
   "name": "Cooling-curve and transformation lab",
   "file": "widgets/ttt.html"
  },
  "casting": {
   "name": "Casting solidification lab",
   "file": "widgets/casting.html"
  },
  "polymer": {
   "name": "Polymer chains and glass transition lab",
   "file": "widgets/polymer.html"
  },
  "weibull": {
   "name": "Brittle strength and Weibull lab",
   "file": "widgets/weibull.html"
  },
  "composite": {
   "name": "Composite rule-of-mixtures lab",
   "file": "widgets/composite.html"
  }
 },
 "sessions": [
  {
   "id": "S1",
   "week": 1,
   "day": "Wed",
   "date": "2027-01-20",
   "title": "Why materials matter: classes, properties and life-cycle cost",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "A rod pulled along its length must stretch as little as possible for its weight. Which gives the most stiffness per kilogram: carbon steel (E = 200 GPa, 7.85 g/cm³), aluminum 6061 (69 GPa, 2.70 g/cm³) or titanium Ti-6Al-4V (114 GPa, 4.43 g/cm³)?",
     "options": [
      {
       "k": "A",
       "t": "Steel: it has the highest E"
      },
      {
       "k": "B",
       "t": "Aluminum: it is the lightest"
      },
      {
       "k": "C",
       "t": "Titanium: best of both"
      },
      {
       "k": "D",
       "t": "All three are within about 1% of each other"
      }
     ]
    }
   ],
   "exit": "A ladder maker switches the side rails from aluminum to fiberglass (GFRP). Name one property that got better for the user and one that got worse.",
   "plan": [
    [
     6,
     "talk",
     "Course roadmap and how class works"
    ],
    [
     5,
     "active",
     "Warm-up poll, re-vote and answer: stiffness per kilogram"
    ],
    [
     8,
     "talk",
     "Talk 1: four material classes and three property families"
    ],
    [
     2,
     "active",
     "Turn and talk: one part of your phone from each class"
    ],
    [
     5,
     "talk",
     "Talk 2: choosing a material: specification, cost, life cycle"
    ],
    [
     10,
     "active",
     "Widget lab: material property chart"
    ],
    [
     8,
     "active",
     "Pair problem: paper or metal for the dollar?"
    ],
    [
     4,
     "active",
     "Real world: the end of the penny"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ]
   ],
   "widget": "propchart",
   "deck": "slides/week1.pdf#page=2",
   "quiz": null
  },
  {
   "id": "S2",
   "week": 1,
   "day": "Fri",
   "date": "2027-01-22",
   "title": "Atoms and bonds: why metals, ceramics and polymers behave differently",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "Diamond and graphite are both pure carbon. Graphite is soft enough to write with and slippery enough to use as a dry lubricant. Why?",
     "options": [
      {
       "k": "A",
       "t": "The C–C bonds inside graphite's layers are weaker than diamond's"
      },
      {
       "k": "B",
       "t": "Graphite's layers are held to each other only by weak secondary (van der Waals) bonds"
      },
      {
       "k": "C",
       "t": "Graphite is metallically bonded, so it deforms like a metal"
      },
      {
       "k": "D",
       "t": "Pencil graphite is full of clay and other impurities"
      }
     ]
    }
   ],
   "exit": "Tungsten melts at 3422 °C and lead at 327 °C. Which expands more when both are heated by 100 °C, and what feature of the bond-energy curve explains it?",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: diamond and graphite"
    ],
    [
     8,
     "talk",
     "Talk 1: ionic, covalent, metallic and secondary bonds"
    ],
    [
     2,
     "active",
     "Turn and talk: why does a metal bend but a plate shatter?"
    ],
    [
     7,
     "talk",
     "Talk 2: the bond-energy curve: depth, curvature, shape"
    ],
    [
     12,
     "active",
     "Widget lab: bond-energy curve"
    ],
    [
     8,
     "active",
     "Pair problem: tungsten against aluminum"
    ],
    [
     4,
     "active",
     "Real world: the 2023 light-bulb rule"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     3,
     "talk",
     "Summary"
    ]
   ],
   "widget": "bond",
   "deck": "slides/week1.pdf#page=16",
   "quiz": null
  },
  {
   "id": "S3",
   "week": 1,
   "day": "Mon",
   "date": "2027-01-25",
   "title": "Crystal structures: BCC, FCC and HCP; density from the unit cell",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "Iron is BCC at room temperature and FCC above 912 °C. As a steel bar is heated slowly through 912 °C, what happens to its volume at the transformation?",
     "options": [
      {
       "k": "A",
       "t": "It jumps up: FCC atoms need more room"
      },
      {
       "k": "B",
       "t": "It drops by about 1%: FCC packs atoms more tightly"
      },
      {
       "k": "C",
       "t": "No change: the atoms are the same size"
      },
      {
       "k": "D",
       "t": "The bar melts"
      }
     ]
    }
   ],
   "exit": "Aluminum (FCC, atomic radius 0.143 nm) and iron (BCC, 0.124 nm) are both metals. Why is aluminum only about one-third as dense as iron?",
   "plan": [
    [
     3,
     "active",
     "Warm-up poll: iron at 912 °C"
    ],
    [
     2,
     "talk",
     "Poll answer"
    ],
    [
     9,
     "talk",
     "Talk 1: unit cells: BCC, FCC, HCP; counting atoms; packing"
    ],
    [
     2,
     "active",
     "Turn and talk: count the atoms in an FCC cell"
    ],
    [
     6,
     "talk",
     "Talk 2: density from the unit cell; allotropy"
    ],
    [
     10,
     "active",
     "Widget lab: crystal structure lab"
    ],
    [
     10,
     "quiz",
     "Practice quiz (not graded)"
    ],
    [
     4,
     "active",
     "Real world: single-crystal turbine blades"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "crystal",
   "deck": "slides/week1.pdf#page=28",
   "quiz": {
    "title": "Practice quiz",
    "graded": false,
    "covers": "Two problems like HW1 #1 (life-cycle cost of a $5 note against a coin) and HW1 #3 (density of copper from its atomic radius). Work alone for 8 minutes, then mark your own paper."
   }
  },
  {
   "id": "S4",
   "week": 2,
   "day": "Wed",
   "date": "2027-01-27",
   "title": "Point defects, dislocations and slip",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "Pulling one perfect plane of copper atoms over the next needs a shear stress of about G/2π ≈ 7 GPa. Real copper starts to yield at about 0.5–1 MPa in a single crystal. What makes the real crystal thousands of times weaker?",
     "options": [
      {
       "k": "A",
       "t": "Vacancies: missing atoms leave gaps for planes to fall into"
      },
      {
       "k": "B",
       "t": "Dislocations: a line defect lets the plane slip one row of bonds at a time"
      },
      {
       "k": "C",
       "t": "Grain boundaries: the crystal splits along them"
      },
      {
       "k": "D",
       "t": "Impurity atoms, which weaken the bonds around them"
      }
     ]
    }
   ],
   "exit": "A dislocation lets a crystal slip at a tiny fraction of its ideal strength. In one or two sentences: why does moving one dislocation need so much less stress than sliding a whole plane at once?",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: why is a real crystal weak?"
    ],
    [
     8,
     "talk",
     "Talk 1: point defects; vacancies grow with temperature"
    ],
    [
     2,
     "active",
     "Turn and talk: why do vacancies matter for heat treatment?"
    ],
    [
     8,
     "talk",
     "Talk 2: dislocations, slip systems and Schmid's law"
    ],
    [
     12,
     "active",
     "Widget lab: atoms in motion (perfect crystal against one dislocation)"
    ],
    [
     8,
     "active",
     "Pair problem: when does a zinc crystal yield?"
    ],
    [
     4,
     "active",
     "Real world: Dash necking and dislocation-free silicon"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "atoms",
   "deck": "slides/week2.pdf#page=2",
   "quiz": null
  },
  {
   "id": "S5",
   "week": 2,
   "day": "Fri",
   "date": "2027-01-29",
   "title": "Grain size, Hall–Petch, cold work and annealing",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "Bend a copper wire back and forth a few times at the same spot. It gets harder to bend there before it breaks. Why?",
     "options": [
      {
       "k": "A",
       "t": "The wire heats up and the copper oxidises"
      },
      {
       "k": "B",
       "t": "Dislocations multiply and tangle, so each new one is harder to move (work hardening)"
      },
      {
       "k": "C",
       "t": "The grains grow larger at the bend"
      },
      {
       "k": "D",
       "t": "The copper turns into a different crystal structure"
      }
     ]
    }
   ],
   "exit": "A sheet of 3104 aluminum is cold rolled to full hard (H19) for beverage cans. Name one property that went up and one that went down, and what annealing would do to each.",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: bending a copper wire"
    ],
    [
     9,
     "talk",
     "Talk 1: grain boundaries and the Hall–Petch equation"
    ],
    [
     2,
     "active",
     "Turn and talk: why do fine grains stop dislocations?"
    ],
    [
     7,
     "talk",
     "Talk 2: cold work, recovery, recrystallisation, grain growth"
    ],
    [
     12,
     "active",
     "Widget lab: grain growth and recrystallisation"
    ],
    [
     8,
     "active",
     "Pair problem: fit Hall–Petch, then cold-draw a wire"
    ],
    [
     4,
     "active",
     "Real world: the beverage can"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "grains",
   "deck": "slides/week2.pdf#page=15",
   "quiz": null
  },
  {
   "id": "S6",
   "week": 2,
   "day": "Mon",
   "date": "2027-02-01",
   "title": "The tensile test I: stress, strain, stiffness and yield",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "Two rods of the same size, one carbon steel (E = 200 GPa) and one aluminum 6061 (E = 68.9 GPa), carry the same load, well below yield. How do their stretches compare?",
     "options": [
      {
       "k": "A",
       "t": "About the same: the load is the same"
      },
      {
       "k": "B",
       "t": "Aluminum stretches about 2.9 times more"
      },
      {
       "k": "C",
       "t": "Steel stretches more: it is heavier"
      },
      {
       "k": "D",
       "t": "Aluminum stretches about 8.4 times more"
      }
     ]
    }
   ],
   "exit": "During a tensile test the load reaches a maximum and then falls until the specimen breaks. Is the metal getting weaker after the maximum? Explain in one or two sentences.",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: steel against aluminum"
    ],
    [
     8,
     "talk",
     "Talk 1: the test, engineering stress and strain, Hooke's law"
    ],
    [
     2,
     "active",
     "Turn and talk: why stress and strain, not load and extension?"
    ],
    [
     6,
     "talk",
     "Talk 2: yield, the 0.2% offset, tensile strength, necking"
    ],
    [
     12,
     "active",
     "Widget lab: virtual tensile tester"
    ],
    [
     10,
     "quiz",
     "Quiz 1 (from HW1)"
    ],
    [
     4,
     "active",
     "Real world: rebar grade 60"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "tensile",
   "deck": "slides/week2.pdf#page=27",
   "quiz": {
    "title": "Quiz 1",
    "graded": true,
    "covers": "Two problems like HW1 #1 (life-cycle cost of a note against a coin) and HW1 #3 (density from the unit cell), with new numbers. Closed book, calculator allowed, 10 minutes."
   }
  },
  {
   "id": "S7",
   "week": 3,
   "day": "Wed",
   "date": "2027-02-03",
   "title": "The tensile test II: ductility, toughness, true stress, Poisson's ratio",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "After the maximum load in a tensile test the engineering stress falls. What does the true stress in the neck (load ÷ actual neck area) do?",
     "options": [
      {
       "k": "A",
       "t": "Falls too: the metal is failing"
      },
      {
       "k": "B",
       "t": "Stays constant: the metal has stopped hardening"
      },
      {
       "k": "C",
       "t": "Keeps rising: the neck area shrinks faster than the load falls"
      },
      {
       "k": "D",
       "t": "Drops to zero at once"
      }
     ]
    }
   ],
   "exit": "Two steels have the same tensile strength. One has 30% elongation, the other 5%. Which would you use for a car's crash box, and which property from today's curve decides it?",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: true stress in the neck"
    ],
    [
     8,
     "talk",
     "Talk 1: true stress and true strain; ductility as %EL and %RA"
    ],
    [
     2,
     "active",
     "Turn and talk: why two measures of ductility?"
    ],
    [
     7,
     "talk",
     "Talk 2: resilience, toughness, Poisson's ratio"
    ],
    [
     12,
     "active",
     "Widget lab: virtual tensile tester, true stress and energy"
    ],
    [
     9,
     "active",
     "Pair problem: how much does a loaded rod shrink?"
    ],
    [
     4,
     "active",
     "Real world: the yield-to-tensile ratio in building steel"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "tensile",
   "deck": "slides/week3.pdf#page=2",
   "quiz": null
  },
  {
   "id": "S8",
   "week": 3,
   "day": "Fri",
   "date": "2027-02-05",
   "title": "Hardness, impact, fatigue and creep",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "A polished 1045 steel shaft (tensile strength 625 MPa) is bent back and forth at a stress amplitude of 280 MPa, a billion times. What happens?",
     "options": [
      {
       "k": "A",
       "t": "It breaks: every metal fails eventually under cycling"
      },
      {
       "k": "B",
       "t": "It never breaks: 280 MPa is below the steel's endurance limit"
      },
      {
       "k": "C",
       "t": "It yields on the first cycle"
      },
      {
       "k": "D",
       "t": "It breaks after about 1000 cycles"
      }
     ]
    }
   ],
   "exit": "Five identical 1045 specimens were tested at the same stress and failed at five different lives. Give one physical reason why.",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: a billion cycles"
    ],
    [
     7,
     "talk",
     "Talk 1: hardness tests and the hardness–strength link"
    ],
    [
     7,
     "talk",
     "Talk 2: fatigue (S–N curve, endurance limit, crack growth) and creep (stages, temperature)"
    ],
    [
     2,
     "active",
     "Turn and talk: why do fatigue cracks start at the surface?"
    ],
    [
     12,
     "active",
     "Widget lab: hardness, fatigue and creep"
    ],
    [
     10,
     "quiz",
     "Quiz 2 (from HW2)"
    ],
    [
     4,
     "active",
     "Real world: Aloha Airlines Flight 243"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "fatigue",
   "deck": "slides/week3.pdf#page=14",
   "quiz": {
    "title": "Quiz 2",
    "graded": true,
    "covers": "Two problems like HW2 #3 (Hall–Petch) and HW2 #4 (reducing tensile test data), with new numbers. Closed book, calculator allowed, 10 minutes."
   }
  },
  {
   "id": "S9",
   "week": 3,
   "day": "Mon",
   "date": "2027-02-08",
   "title": "Studio A: qualify a steel from test data",
   "items": [],
   "exit": "Your team accepted or rejected a heat of steel today. Which single test result would you check first next time, and why?",
   "plan": [
    [
     3,
     "talk",
     "Brief: the specification, the two heats, the deliverable"
    ],
    [
     30,
     "active",
     "Teams reduce the test data and check each requirement"
    ],
    [
     10,
     "active",
     "Oral checks: two minutes per student, at the table"
    ],
    [
     5,
     "active",
     "Teams post accept/reject with one reason"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ]
   ],
   "widget": "tensile",
   "deck": "slides/week3.pdf#page=25",
   "quiz": null
  },
  {
   "id": "S10",
   "week": 4,
   "day": "Wed",
   "date": "2027-02-10",
   "title": "Fracture: ductile and brittle failure, the ductile-to-brittle transition",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "A glazier scratches a line on a sheet of glass and snaps it cleanly along the line with a gentle bend. Why does such a shallow scratch control where 4 mm of glass breaks?",
     "options": [
      {
       "k": "A",
       "t": "The scratch removes most of the glass's thickness"
      },
      {
       "k": "B",
       "t": "The scratch tip concentrates stress many times, and glass cannot blunt it by yielding"
      },
      {
       "k": "C",
       "t": "Scratching heats the glass and makes it weaker"
      },
      {
       "k": "D",
       "t": "The diamond wheel changes the glass's chemistry along the line"
      }
     ]
    }
   ],
   "exit": "Steel ship plate is tough in summer and brittle in a North Atlantic winter; aluminum and stainless steel are not. In one sentence, what crystal-structure difference explains this?",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: snapping glass"
    ],
    [
     8,
     "talk",
     "Talk 1: stress concentration, Griffith, fracture toughness K_IC"
    ],
    [
     2,
     "active",
     "Turn and talk: why do aircraft windows have round corners?"
    ],
    [
     7,
     "talk",
     "Talk 2: ductile vs brittle fracture; Charpy and the transition"
    ],
    [
     12,
     "active",
     "Widget lab: Charpy impact tester"
    ],
    [
     9,
     "active",
     "Pair problem: how big a crack can a 4340 part tolerate?"
    ],
    [
     4,
     "active",
     "Real world: the Titanic's steel and rivets"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "charpy",
   "deck": "slides/week4.pdf#page=2",
   "quiz": null
  },
  {
   "id": "S11",
   "week": 4,
   "day": "Fri",
   "date": "2027-02-12",
   "title": "Physical properties I: density, specific strength and specific stiffness",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "Per kilogram, which carries the most load before it yields: quenched-and-tempered 4140 steel (1000 MPa, 7.85 g/cm³), Ti-6Al-4V (880 MPa, 4.43 g/cm³) or 7075-T6 aluminum (503 MPa, 2.81 g/cm³)?",
     "options": [
      {
       "k": "A",
       "t": "4140 steel: highest strength"
      },
      {
       "k": "B",
       "t": "Ti-6Al-4V"
      },
      {
       "k": "C",
       "t": "7075-T6: lowest density"
      },
      {
       "k": "D",
       "t": "All about equal"
      }
     ]
    }
   ],
   "exit": "Name a part where you would choose by strength per kilogram, and one where you would choose by stiffness per kilogram. Why the difference?",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: strength per kilogram"
    ],
    [
     8,
     "talk",
     "Talk 1: density from atoms to parts; specific strength and stiffness"
    ],
    [
     2,
     "active",
     "Turn and talk: why is a tennis racket not steel?"
    ],
    [
     7,
     "talk",
     "Talk 2: performance indices and property charts revisited"
    ],
    [
     12,
     "active",
     "Widget lab: material property chart, strength mode"
    ],
    [
     9,
     "active",
     "Pair problem: a bicycle down tube"
    ],
    [
     4,
     "active",
     "Real world: the Boeing 787's materials"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "propchart",
   "deck": "slides/week4.pdf#page=13",
   "quiz": null
  },
  {
   "id": "S12",
   "week": 4,
   "day": "Mon",
   "date": "2027-02-15",
   "title": "Physical properties II: thermal expansion, conductivity and thermal stress",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "A steel rail (E = 200 GPa, α = 11.7 × 10⁻⁶/K) and an aluminum bar (68.9 GPa, 23.6 × 10⁻⁶/K) of the same size are locked between rigid walls and heated by 30 °C. Which carries the larger compressive stress?",
     "options": [
      {
       "k": "A",
       "t": "Aluminum: it expands twice as much"
      },
      {
       "k": "B",
       "t": "Steel: E·α is larger"
      },
      {
       "k": "C",
       "t": "The same: same temperature change"
      },
      {
       "k": "D",
       "t": "Neither: locked bars have no stress"
      }
     ]
    }
   ],
   "exit": "Why does the thermal stress in a locked rail not depend on how long the rail is?",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: steel against aluminum, locked"
    ],
    [
     7,
     "talk",
     "Talk 1: thermal expansion and thermal stress σ = EαΔT"
    ],
    [
     6,
     "talk",
     "Talk 2: conduction, Fourier's law, diffusivity; thermal shock"
    ],
    [
     2,
     "active",
     "Turn and talk: why do Pyrex dishes survive the oven?"
    ],
    [
     12,
     "active",
     "Widget lab: thermal stress, bimetal strip, heat flow"
    ],
    [
     10,
     "quiz",
     "Quiz 3 (from HW3)"
    ],
    [
     5,
     "active",
     "Real world: sun kinks in welded rail"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "thermal",
   "deck": "slides/week4.pdf#page=24",
   "quiz": {
    "title": "Quiz 3",
    "graded": true,
    "covers": "Two problems like HW3 #1 (tensile properties from a test record) and HW3 #3 (hardness to strength), with new numbers. Closed book, calculator allowed, 10 minutes."
   }
  },
  {
   "id": "S13",
   "week": 5,
   "day": "Wed",
   "date": "2027-02-17",
   "title": "Corrosion I: the electrochemical cell and the galvanic series",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "A boat builder joins sheets in sea water. Option 1: steel rivets in a copper sheet. Option 2: copper rivets in a steel sheet. Which joint fails first?",
     "options": [
      {
       "k": "A",
       "t": "Option 1: the steel rivets, a small anode on a large cathode"
      },
      {
       "k": "B",
       "t": "Option 2: the copper rivets"
      },
      {
       "k": "C",
       "t": "Both the same: same two metals"
      },
      {
       "k": "D",
       "t": "Neither: copper protects steel"
      }
     ]
    }
   ],
   "exit": "Why does the anode corrode faster when the cathode is larger, even though the cathode itself does not dissolve?",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: rivets in sea water"
    ],
    [
     8,
     "talk",
     "Talk 1: anode, cathode, electrolyte, metallic path"
    ],
    [
     2,
     "active",
     "Turn and talk: name the four parts in a car door"
    ],
    [
     7,
     "talk",
     "Talk 2: the galvanic series; mixed potential; the area effect"
    ],
    [
     12,
     "active",
     "Widget lab: galvanic corrosion cell"
    ],
    [
     9,
     "active",
     "Pair problem: how fast do the rivets go?"
    ],
    [
     4,
     "active",
     "Real world: the Statue of Liberty's armature"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "galvanic",
   "deck": "slides/week5.pdf#page=2",
   "quiz": null
  },
  {
   "id": "S14",
   "week": 5,
   "day": "Fri",
   "date": "2027-02-19",
   "title": "Corrosion II: forms of corrosion and corrosion rate",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "A 304 stainless steel bolt on a boat deck rusted only under its washer, where salt water sat in the gap. The rest of the bolt is bright. Why?",
     "options": [
      {
       "k": "A",
       "t": "The washer was a different metal"
      },
      {
       "k": "B",
       "t": "Crevice corrosion: oxygen ran out in the gap, the passive film broke down"
      },
      {
       "k": "C",
       "t": "The bolt was not really stainless"
      },
      {
       "k": "D",
       "t": "Stress from tightening caused uniform corrosion"
      }
     ]
    }
   ],
   "exit": "Name one form of corrosion that a weight-loss coupon would badly underestimate, and say why.",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: the rusty stainless bolt"
    ],
    [
     9,
     "talk",
     "Talk 1: eight forms of corrosion, with photos of each"
    ],
    [
     2,
     "active",
     "Turn and talk: which form is most dangerous, and why?"
    ],
    [
     6,
     "talk",
     "Talk 2: corrosion rate from weight loss and Faraday's law"
    ],
    [
     12,
     "active",
     "Widget lab: galvanic cell, a year's coupon"
    ],
    [
     9,
     "active",
     "Pair problem: rate from a coupon"
    ],
    [
     4,
     "active",
     "Real world: the Silver Bridge"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "galvanic",
   "deck": "slides/week5.pdf#page=13",
   "quiz": null
  },
  {
   "id": "S15",
   "week": 5,
   "day": "Mon",
   "date": "2027-02-22",
   "title": "Corrosion III: protection by coatings, cathodic protection and design",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "Ships carry blocks of zinc bolted to their steel hulls near the propeller. What are they for?",
     "options": [
      {
       "k": "A",
       "t": "Ballast for balance"
      },
      {
       "k": "B",
       "t": "Sacrificial anodes: zinc corrodes so the steel does not"
      },
      {
       "k": "C",
       "t": "To stop barnacles"
      },
      {
       "k": "D",
       "t": "To strengthen the hull plating"
      }
     ]
    }
   ],
   "exit": "A galvanized (zinc-coated) steel fence post is scratched through to the steel. Why does the scratch not rust at first?",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: zinc blocks on ships"
    ],
    [
     7,
     "talk",
     "Talk 1: barriers, galvanizing, inhibitors"
    ],
    [
     7,
     "talk",
     "Talk 2: cathodic protection (sacrificial, impressed current); design rules"
    ],
    [
     2,
     "active",
     "Turn and talk: fix the Statue of Liberty"
    ],
    [
     11,
     "active",
     "Widget lab: protect steel with zinc"
    ],
    [
     10,
     "quiz",
     "Quiz 4 (from HW4)"
    ],
    [
     5,
     "active",
     "Real world: buried pipelines"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "galvanic",
   "deck": "slides/week5.pdf#page=24",
   "quiz": {
    "title": "Quiz 4",
    "graded": true,
    "covers": "Two problems like HW4 #3 (specific stiffness and the right index) and HW4 #4 (thermal stress), with new numbers. Closed book, calculator allowed, 10 minutes."
   }
  },
  {
   "id": "S16",
   "week": 6,
   "day": "Wed",
   "date": "2027-02-24",
   "title": "Tribology I: contact and friction",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "A brick slides across a table. It is turned from lying flat to standing on its narrow edge, tripling the pressure but cutting the contact area to a third. The friction force…",
     "options": [
      {
       "k": "A",
       "t": "Triples"
      },
      {
       "k": "B",
       "t": "Drops to a third"
      },
      {
       "k": "C",
       "t": "Stays about the same"
      },
      {
       "k": "D",
       "t": "Disappears: less contact"
      }
     ]
    }
   ],
   "exit": "Why is the real contact area between two 'flat' metal blocks only a tiny fraction of the apparent area, and why does that make friction independent of apparent area?",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: the brick on its edge"
    ],
    [
     8,
     "talk",
     "Talk 1: rough surfaces, real contact area, Amontons' laws"
    ],
    [
     2,
     "active",
     "Turn and talk: why are tyres wide, then?"
    ],
    [
     7,
     "talk",
     "Talk 2: adhesion and ploughing; static vs kinetic; brake materials"
    ],
    [
     12,
     "active",
     "Widget lab: pin-on-disk, friction"
    ],
    [
     9,
     "active",
     "Pair problem: pushing a crate"
    ],
    [
     4,
     "active",
     "Real world: copper-free brake pads"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "wear",
   "deck": "slides/week6.pdf#page=2",
   "quiz": null
  },
  {
   "id": "S17",
   "week": 6,
   "day": "Fri",
   "date": "2027-02-26",
   "title": "Tribology II: wear mechanisms, Archard's law and lubrication",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "Same load and sliding distance on a steel disk. Which pin loses the most volume: soft PTFE (K 2.5 × 10⁻⁵, 5 HV), mild steel on mild steel (K 7 × 10⁻³, 186 HV) or hardened tool steel (K 1.3 × 10⁻⁴, 850 HV)?",
     "options": [
      {
       "k": "A",
       "t": "PTFE: it is by far the softest"
      },
      {
       "k": "B",
       "t": "Mild steel on mild steel"
      },
      {
       "k": "C",
       "t": "Hardened tool steel"
      },
      {
       "k": "D",
       "t": "All the same: same load and distance"
      }
     ]
    }
   ],
   "exit": "Give one change of material and one change of operating condition that would each cut a pin's wear rate by at least ten times.",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: which pin wears most?"
    ],
    [
     8,
     "talk",
     "Talk 1: adhesive, abrasive, fatigue and corrosive wear"
    ],
    [
     2,
     "active",
     "Turn and talk: what wears a ski?"
    ],
    [
     7,
     "talk",
     "Talk 2: Archard's law; lubrication regimes and the Stribeck curve"
    ],
    [
     12,
     "active",
     "Widget lab: pin-on-disk, wear"
    ],
    [
     9,
     "active",
     "Pair problem: how long will the bushing last?"
    ],
    [
     4,
     "active",
     "Real world: metal-on-metal hip implants"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "wear",
   "deck": "slides/week6.pdf#page=13",
   "quiz": null
  },
  {
   "id": "S18",
   "week": 6,
   "day": "Mon",
   "date": "2027-03-01",
   "title": "Inspection: nondestructive testing",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "A 5 MHz probe on a 50 mm steel plate (c = 5920 m/s) sees the back-wall echo at 16.9 µs and a flaw echo at 6.8 µs. How deep is the flaw?",
     "options": [
      {
       "k": "A",
       "t": "About 20 mm"
      },
      {
       "k": "B",
       "t": "About 40 mm"
      },
      {
       "k": "C",
       "t": "About 10 mm"
      },
      {
       "k": "D",
       "t": "Cannot tell without the flaw's size"
      }
     ]
    }
   ],
   "exit": "You must check welds on a steel pressure vessel for both surface cracks and internal porosity. Which two methods would you use, and why each?",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: how deep is the flaw?"
    ],
    [
     7,
     "talk",
     "Talk 1: visual, dye penetrant, magnetic particle, eddy current"
    ],
    [
     6,
     "talk",
     "Talk 2: ultrasonics and radiography; probability of detection"
    ],
    [
     2,
     "active",
     "Turn and talk: which method for which flaw?"
    ],
    [
     12,
     "active",
     "Widget lab: ultrasonic flaw detector"
    ],
    [
     10,
     "quiz",
     "Quiz 5 (from HW5)"
    ],
    [
     5,
     "active",
     "Real world: United Airlines Flight 232"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "ndt",
   "deck": "slides/week6.pdf#page=23",
   "quiz": {
    "title": "Quiz 5",
    "graded": true,
    "covers": "Two problems like HW5 #2 (galvanic couple and the area effect) and HW5 #4 (corrosion rate from weight loss), with new numbers. Closed book, calculator allowed, 10 minutes."
   }
  },
  {
   "id": "S19",
   "week": 7,
   "day": "Wed",
   "date": "2027-03-03",
   "title": "Review and problem session (S1–S18)",
   "items": [],
   "exit": "Which topic from S1–S18 do you most need to practise before the midterm? Name one specific problem type.",
   "plan": [
    [
     5,
     "talk",
     "How the midterm works; what is on the formula sheet"
    ],
    [
     15,
     "active",
     "Station rotation: four problem stations, 7 minutes each, part 1"
    ],
    [
     15,
     "active",
     "Station rotation, part 2"
    ],
    [
     10,
     "active",
     "Worked solutions: one team presents each station"
    ],
    [
     3,
     "talk",
     "Last tips"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ]
   ],
   "widget": null,
   "deck": "slides/week7.pdf#page=2",
   "quiz": null
  },
  {
   "id": "S20",
   "week": 7,
   "day": "Fri",
   "date": "2027-03-05",
   "title": "Midterm 1 (S1–S18)",
   "items": [],
   "exit": "",
   "plan": [
    [
     2,
     "talk",
     "Instructions"
    ],
    [
     48,
     "quiz",
     "Midterm 1: closed book, formula sheet provided, calculator allowed"
    ]
   ],
   "widget": null,
   "deck": "slides/week7.pdf#page=7",
   "quiz": null
  },
  {
   "id": "S21",
   "week": 7,
   "day": "Mon",
   "date": "2027-03-15",
   "title": "Studio B: failure investigation — corrosion and wear",
   "items": [],
   "exit": "What single piece of evidence convinced your team of the failure mechanism?",
   "plan": [
    [
     3,
     "talk",
     "Brief: three case files, one per team"
    ],
    [
     30,
     "active",
     "Investigate: evidence, simulation, root cause, fix"
    ],
    [
     10,
     "active",
     "Oral checks at the tables"
    ],
    [
     5,
     "active",
     "Teams post a one-line root cause and fix"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ]
   ],
   "widget": "galvanic",
   "deck": "slides/week7.pdf#page=8",
   "quiz": null
  },
  {
   "id": "S22",
   "week": 8,
   "day": "Wed",
   "date": "2027-03-17",
   "title": "Phase diagrams I: phases, solubility and the isomorphous diagram",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "You stir sugar into iced tea until no more dissolves; crystals sit on the bottom. Then you warm the glass. What happens?",
     "options": [
      {
       "k": "A",
       "t": "Nothing: the tea is already saturated"
      },
      {
       "k": "B",
       "t": "More sugar dissolves: solubility rises with temperature"
      },
      {
       "k": "C",
       "t": "Sugar comes out of solution"
      },
      {
       "k": "D",
       "t": "The tea becomes two liquids"
      }
     ]
    }
   ],
   "exit": "A copper–nickel alloy sits inside the lens of the phase diagram. In one sentence: what does the tie line tell you, and what does it not tell you?",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: sugar in iced tea"
    ],
    [
     8,
     "talk",
     "Talk 1: components, phases, solubility limit, the phase rule"
    ],
    [
     2,
     "active",
     "Turn and talk: how many phases in a glass of ice water?"
    ],
    [
     7,
     "talk",
     "Talk 2: the Cu–Ni diagram; liquidus, solidus; reading a point"
    ],
    [
     12,
     "active",
     "Widget lab: binary phase diagram"
    ],
    [
     9,
     "active",
     "Pair problem: a Cu–Ni alloy at 1300 °C"
    ],
    [
     4,
     "active",
     "Real world: the US nickel coin; project brief"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "phase",
   "deck": "slides/week8.pdf#page=2",
   "quiz": null
  },
  {
   "id": "S23",
   "week": 8,
   "day": "Fri",
   "date": "2027-03-19",
   "title": "Phase diagrams II: the lever rule, cooling paths and the eutectic",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "A 35 wt% Ni copper–nickel alloy at 1250 °C has liquid with 31.5% Ni and solid with 42.5% Ni. About how much of it is solid?",
     "options": [
      {
       "k": "A",
       "t": "About a third"
      },
      {
       "k": "B",
       "t": "About two thirds"
      },
      {
       "k": "C",
       "t": "About half: it sits between the lines"
      },
      {
       "k": "D",
       "t": "35%: the same as its nickel content"
      }
     ]
    }
   ],
   "exit": "Why does the lever rule use the arm on the opposite side of the tie line?",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: how much is solid?"
    ],
    [
     8,
     "talk",
     "Talk 1: the lever rule; slow cooling through the lens; coring"
    ],
    [
     2,
     "active",
     "Turn and talk: why are castings cored?"
    ],
    [
     7,
     "talk",
     "Talk 2: the eutectic diagram; Pb–Sn; three two-phase fields"
    ],
    [
     12,
     "active",
     "Widget lab: lever rule and solder"
    ],
    [
     9,
     "active",
     "Pair problem: 40–60 solder"
    ],
    [
     4,
     "active",
     "Real world: lead in plumbing solder"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "phase",
   "deck": "slides/week8.pdf#page=13",
   "quiz": null
  },
  {
   "id": "S24",
   "week": 8,
   "day": "Mon",
   "date": "2027-03-22",
   "title": "Phase diagrams III: eutectic microstructures, invariant reactions and lead-free solder",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "Electronics solder was once 63Sn–37Pb, the eutectic. Why that composition rather than, say, 40Sn–60Pb?",
     "options": [
      {
       "k": "A",
       "t": "It is the cheapest mix"
      },
      {
       "k": "B",
       "t": "It melts and freezes at one temperature, the lowest of any Sn–Pb alloy"
      },
      {
       "k": "C",
       "t": "It is the strongest at room temperature"
      },
      {
       "k": "D",
       "t": "It has no lead in the β phase"
      }
     ]
    }
   ],
   "exit": "Sketch, in words, the microstructure of a 30 wt% Sn solder at room temperature after slow cooling.",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: why eutectic solder?"
    ],
    [
     7,
     "talk",
     "Talk 1: hypo- and hypereutectic microstructures; primary phase and eutectic"
    ],
    [
     6,
     "talk",
     "Talk 2: eutectoid, peritectic, intermetallics"
    ],
    [
     2,
     "active",
     "Turn and talk: what melts first in a 30Sn joint?"
    ],
    [
     11,
     "active",
     "Widget lab: cool four solders"
    ],
    [
     10,
     "quiz",
     "Quiz 6 (from HW7)"
    ],
    [
     6,
     "active",
     "Real world: RoHS and lead-free solder"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "phase",
   "deck": "slides/week8.pdf#page=24",
   "quiz": {
    "title": "Quiz 6",
    "graded": true,
    "covers": "Two problems like HW7 #2 (lever rule in the Cu–Ni lens) and HW7 #3 (primary phase and eutectic in Pb–Sn), with new numbers. Closed book, calculator allowed, 10 minutes; the diagrams are printed on the paper."
   }
  },
  {
   "id": "S25",
   "week": 9,
   "day": "Wed",
   "date": "2027-03-24",
   "title": "The iron–carbon diagram: steel and cast iron",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "Pure iron changes crystal structure as it is heated. At room temperature it is BCC ferrite. What is it at 1000 °C?",
     "options": [
      {
       "k": "A",
       "t": "Still BCC"
      },
      {
       "k": "B",
       "t": "FCC austenite"
      },
      {
       "k": "C",
       "t": "HCP"
      },
      {
       "k": "D",
       "t": "Liquid"
      }
     ]
    }
   ],
   "exit": "What makes 0.76 wt% C special in steel?",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: iron at 1000 °C"
    ],
    [
     8,
     "talk",
     "Talk 1: ferrite, austenite, δ-ferrite, cementite; why carbon fits in FCC"
    ],
    [
     2,
     "active",
     "Turn and talk: steel or cast iron?"
    ],
    [
     7,
     "talk",
     "Talk 2: the eutectoid reaction γ → α + Fe₃C; pearlite"
    ],
    [
     12,
     "active",
     "Widget lab: cool a 1040 steel"
    ],
    [
     9,
     "active",
     "Pair problem: fractions in 1040"
    ],
    [
     4,
     "active",
     "Real world: the scale of steel"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "fec",
   "deck": "slides/week9.pdf#page=2",
   "quiz": null
  },
  {
   "id": "S26",
   "week": 9,
   "day": "Fri",
   "date": "2027-03-26",
   "title": "Steel microstructures: hypo- and hypereutectoid steels, properties and cast irons",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "Two slowly cooled steels: 1020 (0.20% C) and 1080 (0.80% C). Which is stronger and harder, and why?",
     "options": [
      {
       "k": "A",
       "t": "1020: more ferrite, which is strong"
      },
      {
       "k": "B",
       "t": "1080: nearly all pearlite, with hard cementite plates"
      },
      {
       "k": "C",
       "t": "The same: both are mostly ferrite"
      },
      {
       "k": "D",
       "t": "1020: less brittle cementite"
      }
     ]
    }
   ],
   "exit": "Why are hypereutectoid steels rarely used slowly cooled, without further heat treatment?",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: 1020 vs 1080"
    ],
    [
     8,
     "talk",
     "Talk 1: proeutectoid ferrite and cementite; the lever rule twice"
    ],
    [
     2,
     "active",
     "Turn and talk: where does the cementite go?"
    ],
    [
     7,
     "talk",
     "Talk 2: properties vs carbon; gray, ductile and white cast iron"
    ],
    [
     12,
     "active",
     "Widget lab: find the steel"
    ],
    [
     9,
     "active",
     "Pair problem: design a steel by its pearlite"
    ],
    [
     4,
     "active",
     "Real world: Titanic's steel and rivets"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "fec",
   "deck": "slides/week9.pdf#page=13",
   "quiz": null
  },
  {
   "id": "S27",
   "week": 9,
   "day": "Mon",
   "date": "2027-03-29",
   "title": "Kinetics: nucleation, growth, TTT diagrams and martensite",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "Two identical 1080 steel pins at 850 °C. One is dropped into water, the other left to cool in air. Which is harder afterwards?",
     "options": [
      {
       "k": "A",
       "t": "The air-cooled one: it had time to form the right phases"
      },
      {
       "k": "B",
       "t": "The water-quenched one: no time for pearlite, so martensite forms"
      },
      {
       "k": "C",
       "t": "The same: same composition, same phases"
      },
      {
       "k": "D",
       "t": "Neither: quenching softens steel"
      }
     ]
    }
   ],
   "exit": "Why does martensite form without diffusion, and why does that make it hard?",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: water vs air"
    ],
    [
     8,
     "talk",
     "Talk 1: nucleation and growth; the Avrami equation; the C-curve"
    ],
    [
     2,
     "active",
     "Turn and talk: why is the nose a nose?"
    ],
    [
     6,
     "talk",
     "Talk 2: TTT for 1080: coarse and fine pearlite, bainite, martensite"
    ],
    [
     11,
     "active",
     "Widget lab: cooling curves and the nose"
    ],
    [
     10,
     "quiz",
     "Quiz 7 (from HW8 #1–2)"
    ],
    [
     5,
     "active",
     "Real world: the Japanese sword's hamon"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "ttt",
   "deck": "slides/week9.pdf#page=24",
   "quiz": {
    "title": "Quiz 7",
    "graded": true,
    "covers": "Two problems like HW8 #1 (proeutectoid phase and pearlite fractions) and HW8 #2 (cooling path of a hypereutectoid steel), with new numbers. Closed book, calculator allowed, 10 minutes."
   }
  },
  {
   "id": "S28",
   "week": 10,
   "day": "Wed",
   "date": "2027-03-31",
   "title": "Heat treatment: quenching, tempering and hardenability",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "A 4140 shaft and a 1040 shaft, both 50 mm across, are quenched the same way. Both have 0.40% C. Which is harder at the centre?",
     "options": [
      {
       "k": "A",
       "t": "1040: more carbon in solution"
      },
      {
       "k": "B",
       "t": "4140: chromium and molybdenum slow pearlite, so martensite forms deeper"
      },
      {
       "k": "C",
       "t": "The same: same carbon, same martensite hardness"
      },
      {
       "k": "D",
       "t": "Neither hardens at the centre"
      }
     ]
    }
   ],
   "exit": "Hardness and hardenability: define each in one sentence, and say which one alloying changes.",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: 4140 vs 1040"
    ],
    [
     8,
     "talk",
     "Talk 1: martensite hardness vs carbon; tempering"
    ],
    [
     2,
     "active",
     "Turn and talk: why temper?"
    ],
    [
     7,
     "talk",
     "Talk 2: hardenability; the Jominy test; reading a bar"
    ],
    [
     12,
     "active",
     "Widget lab: Jominy end-quench"
    ],
    [
     9,
     "active",
     "Pair problem: will the shaft pass?"
    ],
    [
     4,
     "active",
     "Real world: wind-turbine gearbox bearings · Project M1 due"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "ttt",
   "deck": "slides/week10.pdf#page=35",
   "quiz": null
  },
  {
   "id": "S29",
   "week": 10,
   "day": "Fri",
   "date": "2027-04-02",
   "title": "Casting: solidification, grain structure and Chvorinov's rule",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "A cube and a thin plate of the same volume are cast in sand. Which freezes first?",
     "options": [
      {
       "k": "A",
       "t": "The cube: it is more compact"
      },
      {
       "k": "B",
       "t": "The plate: more surface per volume to lose heat through"
      },
      {
       "k": "C",
       "t": "Both together: same volume of metal"
      },
      {
       "k": "D",
       "t": "It depends only on the pouring temperature"
      }
     ]
    }
   ],
   "exit": "Where is the last place to freeze in a casting, and why does that matter?",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: cube or plate?"
    ],
    [
     7,
     "talk",
     "Talk 1: nucleation and undercooling; chill, columnar and equiaxed zones"
    ],
    [
     6,
     "talk",
     "Talk 2: Chvorinov's rule; shrinkage; risers"
    ],
    [
     2,
     "active",
     "Turn and talk: where would you put the riser?"
    ],
    [
     11,
     "active",
     "Widget lab: casting solidification"
    ],
    [
     10,
     "quiz",
     "Quiz 8 (from HW8 #3–4)"
    ],
    [
     6,
     "active",
     "Real world: the Liberty Bell"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "casting",
   "deck": "slides/week10.pdf#page=2",
   "quiz": {
    "title": "Quiz 8",
    "graded": true,
    "covers": "Two problems like HW8 #3 (Avrami kinetics) and HW8 #4 (reading a Jominy curve for a part), with new numbers. Closed book, calculator allowed, 10 minutes."
   }
  },
  {
   "id": "S30",
   "week": 10,
   "day": "Mon",
   "date": "2027-04-05",
   "title": "Processing II: forming, welding, powder metallurgy and additive manufacturing",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "A welded steel joint fails beside the weld, not in the weld metal itself. Where most likely, and why?",
     "options": [
      {
       "k": "A",
       "t": "In the base metal far away: it was never heated"
      },
      {
       "k": "B",
       "t": "In the heat-affected zone: heating changed its microstructure without melting it"
      },
      {
       "k": "C",
       "t": "In the filler: it is always weakest"
      },
      {
       "k": "D",
       "t": "At random: welds fail anywhere"
      }
     ]
    }
   ],
   "exit": "Name one thing additive manufacturing can make that casting or machining cannot, and one defect AM parts are prone to.",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: where does a weld fail?"
    ],
    [
     8,
     "talk",
     "Talk 1: hot and cold working; forging, rolling, extrusion"
    ],
    [
     2,
     "active",
     "Turn and talk: why are wrenches forged?"
    ],
    [
     7,
     "talk",
     "Talk 2: welding and the HAZ; powder metallurgy; additive manufacturing"
    ],
    [
     12,
     "active",
     "Widget lab: risers and process choice"
    ],
    [
     9,
     "active",
     "Pair problem: choose the process"
    ],
    [
     4,
     "active",
     "Real world: the LEAP fuel nozzle"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "casting",
   "deck": "slides/week10.pdf#page=13",
   "quiz": null
  },
  {
   "id": "S31",
   "week": 11,
   "day": "Wed",
   "date": "2027-04-07",
   "title": "Review and problem session (S22–S30)",
   "items": [],
   "exit": "Which topic from S22–S30 do you most need to practise before Midterm 2? Name one specific problem type.",
   "plan": [
    [
     5,
     "talk",
     "How Midterm 2 works; diagrams provided"
    ],
    [
     15,
     "active",
     "Station rotation: four stations, 7 minutes each, part 1"
    ],
    [
     15,
     "active",
     "Station rotation, part 2"
    ],
    [
     10,
     "active",
     "Worked solutions: one team presents each station"
    ],
    [
     3,
     "talk",
     "Last tips"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ]
   ],
   "widget": null,
   "deck": "slides/week11.pdf#page=2",
   "quiz": null
  },
  {
   "id": "S32",
   "week": 11,
   "day": "Fri",
   "date": "2027-04-09",
   "title": "Midterm 2 (S22–S30)",
   "items": [],
   "exit": "",
   "plan": [
    [
     2,
     "talk",
     "Instructions"
    ],
    [
     48,
     "quiz",
     "Midterm 2: closed book, diagrams and formula sheet provided, calculator allowed"
    ]
   ],
   "widget": null,
   "deck": "slides/week11.pdf#page=7",
   "quiz": null
  },
  {
   "id": "S33",
   "week": 11,
   "day": "Mon",
   "date": "2027-04-12",
   "title": "Studio C: process design — heat treat a shaft, choose a solder, feed a casting",
   "items": [],
   "exit": "Which simulation result most changed your team's first design choice?",
   "plan": [
    [
     3,
     "talk",
     "Brief: three design tasks, one per team"
    ],
    [
     30,
     "active",
     "Design: requirement, simulation, calculation, decision"
    ],
    [
     10,
     "active",
     "Oral checks at the tables"
    ],
    [
     5,
     "active",
     "Teams post their decision and one number that justifies it"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ]
   ],
   "widget": "ttt",
   "deck": "slides/week11.pdf#page=8",
   "quiz": null
  },
  {
   "id": "S34",
   "week": 12,
   "day": "Wed",
   "date": "2027-04-14",
   "title": "Polymers I: chains, molecular weight and structure",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "A shopping bag and a bullet-resistant fibre can both be made of polyethylene, the same –CH₂–CH₂– repeat unit. What mainly makes the fibre so much stronger?",
     "options": [
      {
       "k": "A",
       "t": "A different chemical element added"
      },
      {
       "k": "B",
       "t": "Much longer chains, highly aligned and crystalline"
      },
      {
       "k": "C",
       "t": "It is cross-linked like rubber"
      },
      {
       "k": "D",
       "t": "It is mixed with steel wire"
      }
     ]
    }
   ],
   "exit": "Why does a polymer have a molecular-weight distribution rather than a single molecular weight, and which average (Mₙ or M_w) is larger?",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: bag or body armour?"
    ],
    [
     8,
     "talk",
     "Talk 1: mers, chains, degree of polymerization, Mₙ and M_w"
    ],
    [
     2,
     "active",
     "Turn and talk: why can't you melt a tyre?"
    ],
    [
     7,
     "talk",
     "Talk 2: linear, branched, cross-linked, network; thermoplastic vs thermoset; tacticity"
    ],
    [
     12,
     "active",
     "Widget lab: grow the chains"
    ],
    [
     9,
     "active",
     "Pair problem: Mₙ, M_w and DP"
    ],
    [
     4,
     "active",
     "Real world: UHMWPE · Project M2 due"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "polymer",
   "deck": "slides/week12.pdf#page=2",
   "quiz": null
  },
  {
   "id": "S35",
   "week": 12,
   "day": "Fri",
   "date": "2027-04-16",
   "title": "Polymers II: crystallinity, the glass transition and mechanical behaviour",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "A clear PET water bottle (T_g about 75 °C) is left in a car at 90 °C. What happens?",
     "options": [
      {
       "k": "A",
       "t": "Nothing: PET melts at 255 °C"
      },
      {
       "k": "B",
       "t": "It softens and deforms: above T_g its amorphous regions go rubbery"
      },
      {
       "k": "C",
       "t": "It becomes brittle like glass"
      },
      {
       "k": "D",
       "t": "It crystallizes and gets stiffer than before"
      }
     ]
    }
   ],
   "exit": "Why does crystallinity keep a polymer stiff above its glass transition?",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: the bottle in the hot car"
    ],
    [
     8,
     "talk",
     "Talk 1: crystallinity; density method; spherulites"
    ],
    [
     2,
     "active",
     "Turn and talk: clear vs cloudy plastics"
    ],
    [
     7,
     "talk",
     "Talk 2: T_g and T_m; modulus vs temperature; viscoelasticity, creep"
    ],
    [
     12,
     "active",
     "Widget lab: heat six polymers"
    ],
    [
     9,
     "active",
     "Pair problem: crystallinity from density"
    ],
    [
     4,
     "active",
     "Real world: Challenger’s O-rings"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "polymer",
   "deck": "slides/week12.pdf#page=13",
   "quiz": null
  },
  {
   "id": "S36",
   "week": 12,
   "day": "Mon",
   "date": "2027-04-19",
   "title": "Polymers III: processing, additives and recycling",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "An injection-molded phone case has a 1.5 mm wall. The designer wants a 3 mm wall for stiffness. How does the cooling time in the mold change?",
     "options": [
      {
       "k": "A",
       "t": "About the same"
      },
      {
       "k": "B",
       "t": "About doubles"
      },
      {
       "k": "C",
       "t": "About quadruples"
      },
      {
       "k": "D",
       "t": "It halves: thicker parts hold heat better"
      }
     ]
    }
   ],
   "exit": "Name the process you would use for a soda bottle, a garden hose and a car dashboard, with one reason each.",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: thicker wall, longer cycle?"
    ],
    [
     7,
     "talk",
     "Talk 1: injection molding, extrusion, blow molding, thermoforming"
    ],
    [
     6,
     "talk",
     "Talk 2: additives; recycling codes; mechanical vs chemical recycling"
    ],
    [
     2,
     "active",
     "Turn and talk: why don't thermosets recycle?"
    ],
    [
     11,
     "active",
     "Widget lab: mold a part"
    ],
    [
     10,
     "quiz",
     "Quiz 9 (from HW9)"
    ],
    [
     6,
     "active",
     "Real world: how much plastic is recycled?"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "polymer",
   "deck": "slides/week12.pdf#page=24",
   "quiz": {
    "title": "Quiz 9",
    "graded": true,
    "covers": "Two problems like HW9 #1 (Mₙ, M_w and degree of polymerization from a distribution) and HW9 #2 (crystallinity from density), with new numbers. Closed book, calculator allowed, 10 minutes."
   }
  },
  {
   "id": "S37",
   "week": 13,
   "day": "Wed",
   "date": "2027-04-21",
   "title": "Ceramics I: structure, brittleness and Weibull statistics",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "Thirty identical alumina bend bars are broken. Which description fits best?",
     "options": [
      {
       "k": "A",
       "t": "All break within 1% of the same stress"
      },
      {
       "k": "B",
       "t": "They scatter widely, from about 250 to 450 MPa"
      },
      {
       "k": "C",
       "t": "Half do not break at all"
      },
      {
       "k": "D",
       "t": "The first ones tested are always the weakest"
      }
     ]
    }
   ],
   "exit": "Why can’t a designer use the average strength of a ceramic as the allowable stress?",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: thirty alumina bars"
    ],
    [
     8,
     "talk",
     "Talk 1: ionic and covalent ceramics; crystal structures; glass"
    ],
    [
     2,
     "active",
     "Turn and talk: why are ceramics hard but brittle?"
    ],
    [
     7,
     "talk",
     "Talk 2: flaws and fracture; the Weibull distribution; size effect"
    ],
    [
     12,
     "active",
     "Widget lab: bend tests and the Weibull plot"
    ],
    [
     9,
     "active",
     "Pair problem: probability of failure"
    ],
    [
     4,
     "active",
     "Real world: proof testing"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "weibull",
   "deck": "slides/week13.pdf#page=2",
   "quiz": null
  },
  {
   "id": "S38",
   "week": 13,
   "day": "Fri",
   "date": "2027-04-23",
   "title": "Ceramics II: processing, glass and thermal shock",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "A pressed ceramic part has a green density of 55% and sinters to 98%. About how much does each dimension shrink?",
     "options": [
      {
       "k": "A",
       "t": "About 2%"
      },
      {
       "k": "B",
       "t": "About 17%"
      },
      {
       "k": "C",
       "t": "About 43%"
      },
      {
       "k": "D",
       "t": "None: sintering only removes pores"
      }
     ]
    }
   ],
   "exit": "Tempered glass is stronger than ordinary glass. Explain why, using the word ‘compression’.",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: how much does it shrink?"
    ],
    [
     8,
     "talk",
     "Talk 1: powder processing, slip casting, sintering, shrinkage"
    ],
    [
     2,
     "active",
     "Turn and talk: why are bricks porous?"
    ],
    [
     7,
     "talk",
     "Talk 2: glass forming; tempering and ion exchange; thermal shock"
    ],
    [
     12,
     "active",
     "Widget lab: size effect and design stress"
    ],
    [
     9,
     "active",
     "Pair problem: shrinkage and thermal shock"
    ],
    [
     4,
     "active",
     "Real world: chemically strengthened phone glass"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "weibull",
   "deck": "slides/week13.pdf#page=13",
   "quiz": null
  },
  {
   "id": "S39",
   "week": 13,
   "day": "Mon",
   "date": "2027-04-26",
   "title": "Composites I: fibres, matrices and the rule of mixtures",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "Carbon fibres (230 GPa) make up 60% of an epoxy (3.5 GPa) composite. About how stiff is it across the fibres?",
     "options": [
      {
       "k": "A",
       "t": "About 140 GPa"
      },
      {
       "k": "B",
       "t": "About 70 GPa"
      },
      {
       "k": "C",
       "t": "About 9 GPa"
      },
      {
       "k": "D",
       "t": "About 230 GPa"
      }
     ]
    }
   ],
   "exit": "Why is a unidirectional composite stiff along its fibres but almost as compliant as the matrix across them?",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: stiffness across the fibres"
    ],
    [
     8,
     "talk",
     "Talk 1: particle, fibre and structural composites; fibres and matrices"
    ],
    [
     2,
     "active",
     "Turn and talk: why fibres and not blocks?"
    ],
    [
     6,
     "talk",
     "Talk 2: iso-strain and iso-stress; critical fibre length"
    ],
    [
     11,
     "active",
     "Widget lab: rule of mixtures"
    ],
    [
     10,
     "quiz",
     "Quiz 10 (from HW10 #1–2)"
    ],
    [
     5,
     "active",
     "Real world: the Boeing 787"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "composite",
   "deck": "slides/week13.pdf#page=25",
   "quiz": {
    "title": "Quiz 10",
    "graded": true,
    "covers": "Two problems like HW10 #1 (Weibull probability of failure and size effect) and HW10 #2 (sintering shrinkage), with new numbers. Closed book, calculator allowed, 10 minutes."
   }
  },
  {
   "id": "S40",
   "week": 14,
   "day": "Wed",
   "date": "2027-04-28",
   "title": "Composites II and materials selection",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "A carbon-fibre ply is loaded 15° away from its fibres. What fraction of its along-fibre stiffness does it keep?",
     "options": [
      {
       "k": "A",
       "t": "About 95%"
      },
      {
       "k": "B",
       "t": "About 75%"
      },
      {
       "k": "C",
       "t": "About 25%"
      },
      {
       "k": "D",
       "t": "About 6%"
      }
     ]
    }
   ],
   "exit": "For a light, stiff panel, rank CFRP, aluminum and steel with the right index, and give one reason you might still choose aluminum.",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: 15° off-axis"
    ],
    [
     7,
     "talk",
     "Talk 1: off-axis stiffness; laminates; fibre bundles fail progressively"
    ],
    [
     6,
     "talk",
     "Talk 2: selection by index revisited: E/ρ, E^½/ρ, E^⅓/ρ"
    ],
    [
     2,
     "active",
     "Turn and talk: why stack plies at 0, ±45 and 90°?"
    ],
    [
     11,
     "active",
     "Widget lab: fibre angle and the bundle"
    ],
    [
     10,
     "quiz",
     "Quiz 11 (from HW10 #3–4)"
    ],
    [
     6,
     "active",
     "Real world: recycling wind-turbine blades"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "composite",
   "deck": "slides/week14.pdf#page=2",
   "quiz": {
    "title": "Quiz 11",
    "graded": true,
    "covers": "Two problems like HW10 #3 (rule of mixtures) and HW10 #4 (choosing a material with a performance index), with new numbers. Closed book, calculator allowed, 10 minutes."
   }
  },
  {
   "id": "S41",
   "week": 14,
   "day": "Fri",
   "date": "2027-04-30",
   "title": "Studio D: materials selection challenge",
   "items": [],
   "exit": "Which constraint ruled out your team’s first-choice material?",
   "plan": [
    [
     3,
     "talk",
     "Brief: three products, one per team"
    ],
    [
     30,
     "active",
     "Select: requirements, index, simulation, decision"
    ],
    [
     10,
     "active",
     "Oral checks at the tables"
    ],
    [
     5,
     "active",
     "Teams post their material and the number that decided it"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ]
   ],
   "widget": "propchart",
   "deck": "slides/week14.pdf#page=13",
   "quiz": null
  },
  {
   "id": "S42",
   "week": 14,
   "day": "Mon",
   "date": "2027-05-03",
   "title": "Wrap-up: materials, energy and the life cycle",
   "items": [
    {
     "id": "warmup",
     "type": "mc",
     "label": "Warm-up poll",
     "multi": false,
     "prompt": "Making aluminum from recycled scrap instead of from ore uses about how much of the energy?",
     "options": [
      {
       "k": "A",
       "t": "About 95%"
      },
      {
       "k": "B",
       "t": "About 50%"
      },
      {
       "k": "C",
       "t": "About 5%"
      },
      {
       "k": "D",
       "t": "The same: aluminum is aluminum"
      }
     ]
    }
   ],
   "exit": "One thing from this course you will use in your next design project, and one question you still have.",
   "plan": [
    [
     4,
     "active",
     "Warm-up poll: recycled aluminum"
    ],
    [
     8,
     "talk",
     "Talk 1: embodied energy, carbon and recycling; the life cycle"
    ],
    [
     2,
     "active",
     "Turn and talk: when is the heavier material greener?"
    ],
    [
     7,
     "talk",
     "Talk 2: the course in one map: structure → processing → properties → performance"
    ],
    [
     12,
     "active",
     "Widget lab: select with energy as well as stiffness"
    ],
    [
     9,
     "active",
     "Final exam practice problem"
    ],
    [
     4,
     "active",
     "Final report due; course feedback"
    ],
    [
     2,
     "active",
     "Exit ticket"
    ],
    [
     2,
     "talk",
     "Summary"
    ]
   ],
   "widget": "propchart",
   "deck": "slides/week14.pdf#page=17",
   "quiz": null
  }
 ],
 "schedule": [
  {
   "id": "S1",
   "date": "2027-01-20",
   "day": "Wed",
   "title": "Why materials matter: material classes, properties and life-cycle cost",
   "short": "Why materials matter",
   "kind": "class",
   "reading": "Introduction to Mechanical Properties of Materials",
   "quiz": null,
   "events": []
  },
  {
   "id": "S2",
   "date": "2027-01-22",
   "day": "Fri",
   "title": "Atoms and bonds: why metals, ceramics and polymers behave differently",
   "short": "Atoms and bonds",
   "kind": "class",
   "reading": "Atomic Scale Structure of Materials",
   "quiz": null,
   "events": []
  },
  {
   "id": "S3",
   "date": "2027-01-25",
   "day": "Mon",
   "title": "Crystal structures: BCC, FCC and HCP; density from the unit cell",
   "short": "Crystal structures",
   "kind": "class",
   "reading": "Crystallography",
   "quiz": "Practice quiz",
   "events": []
  },
  {
   "id": "S4",
   "date": "2027-01-27",
   "day": "Wed",
   "title": "Point defects, dislocations and slip",
   "short": "Defects and slip",
   "kind": "class",
   "reading": "Introduction To Dislocations; Slip in Single Crystals",
   "quiz": null,
   "events": []
  },
  {
   "id": "S5",
   "date": "2027-01-29",
   "day": "Fri",
   "title": "Grain size, Hall–Petch, cold work and annealing",
   "short": "Grains and strengthening",
   "kind": "class",
   "reading": "Mechanisms of Plasticity",
   "quiz": null,
   "events": []
  },
  {
   "id": "S6",
   "date": "2027-02-01",
   "day": "Mon",
   "title": "The tensile test I: stress, strain, stiffness and yield",
   "short": "Tensile test I",
   "kind": "class",
   "reading": "Mechanical Testing of Metals",
   "quiz": "Quiz 1",
   "events": []
  },
  {
   "id": "S7",
   "date": "2027-02-03",
   "day": "Wed",
   "title": "The tensile test II: ductility, toughness, true stress, Poisson's ratio",
   "short": "Tensile test II",
   "kind": "class",
   "reading": "Mechanical Testing of Metals",
   "quiz": null,
   "events": []
  },
  {
   "id": "S8",
   "date": "2027-02-05",
   "day": "Fri",
   "title": "Hardness, impact, fatigue and creep",
   "short": "Hardness, fatigue, creep",
   "kind": "class",
   "reading": "Creep Deformation of Metals",
   "quiz": "Quiz 2",
   "events": []
  },
  {
   "id": "S9",
   "date": "2027-02-08",
   "day": "Mon",
   "title": "Studio A: qualify a steel from test data",
   "short": "Studio A",
   "kind": "studio",
   "reading": "",
   "quiz": null,
   "events": [
    "Studio worksheet"
   ]
  },
  {
   "id": "S10",
   "date": "2027-02-10",
   "day": "Wed",
   "title": "Fracture: ductile and brittle failure, the ductile-to-brittle transition",
   "short": "Fracture and failure",
   "kind": "class",
   "reading": "Brittle Fracture",
   "quiz": null,
   "events": []
  },
  {
   "id": "S11",
   "date": "2027-02-12",
   "day": "Fri",
   "title": "Physical properties I: density, specific strength and specific stiffness",
   "short": "Physical properties I",
   "kind": "class",
   "reading": "",
   "quiz": null,
   "events": []
  },
  {
   "id": "S12",
   "date": "2027-02-15",
   "day": "Mon",
   "title": "Physical properties II: thermal expansion, conductivity and thermal stress",
   "short": "Physical properties II",
   "kind": "class",
   "reading": "Thermal Expansion and the Bi-material Strip; Introduction to thermal and electrical conductivity",
   "quiz": "Quiz 3",
   "events": []
  },
  {
   "id": "S13",
   "date": "2027-02-17",
   "day": "Wed",
   "title": "Corrosion I: the electrochemical cell and the galvanic series",
   "short": "Corrosion I",
   "kind": "class",
   "reading": "Kinetics of Aqueous Corrosion",
   "quiz": null,
   "events": []
  },
  {
   "id": "S14",
   "date": "2027-02-19",
   "day": "Fri",
   "title": "Corrosion II: forms of corrosion and corrosion rate",
   "short": "Corrosion II",
   "kind": "class",
   "reading": "The Nernst Equation and Pourbaix Diagrams",
   "quiz": null,
   "events": []
  },
  {
   "id": "S15",
   "date": "2027-02-22",
   "day": "Mon",
   "title": "Corrosion III: protection by coatings, cathodic protection and design",
   "short": "Corrosion III",
   "kind": "class",
   "reading": "",
   "quiz": "Quiz 4",
   "events": []
  },
  {
   "id": "S16",
   "date": "2027-02-24",
   "day": "Wed",
   "title": "Tribology I: contact and friction",
   "short": "Tribology I",
   "kind": "class",
   "reading": "Tribology - the friction and wear of materials",
   "quiz": null,
   "events": []
  },
  {
   "id": "S17",
   "date": "2027-02-26",
   "day": "Fri",
   "title": "Tribology II: wear mechanisms, Archard's law and lubrication",
   "short": "Tribology II",
   "kind": "class",
   "reading": "Tribology - the friction and wear of materials",
   "quiz": null,
   "events": []
  },
  {
   "id": "S18",
   "date": "2027-03-01",
   "day": "Mon",
   "title": "Inspection: nondestructive testing",
   "short": "Nondestructive testing",
   "kind": "class",
   "reading": "",
   "quiz": "Quiz 5",
   "events": []
  },
  {
   "id": "S19",
   "date": "2027-03-03",
   "day": "Wed",
   "title": "Review and problem session (S1–S18)",
   "short": "Review",
   "kind": "review",
   "reading": "",
   "quiz": null,
   "events": []
  },
  {
   "id": "S20",
   "date": "2027-03-05",
   "day": "Fri",
   "title": "Midterm 1 (S1–S18)",
   "short": "Midterm 1",
   "kind": "exam",
   "reading": "",
   "quiz": null,
   "events": []
  },
  {
   "id": "S21",
   "date": "2027-03-15",
   "day": "Mon",
   "title": "Studio B: failure investigation — corrosion and wear",
   "short": "Studio B",
   "kind": "studio",
   "reading": "",
   "quiz": null,
   "events": [
    "Studio worksheet"
   ]
  },
  {
   "id": "S22",
   "date": "2027-03-17",
   "day": "Wed",
   "title": "Alloys, solid solutions and isomorphous phase diagrams",
   "short": "Alloys and phase diagrams",
   "kind": "class",
   "reading": "Solid Solutions; Phase Diagrams and Solidification",
   "quiz": null,
   "events": [
    "Project brief out"
   ]
  },
  {
   "id": "S23",
   "date": "2027-03-19",
   "day": "Fri",
   "title": "The lever rule and microstructure during cooling",
   "short": "Lever rule",
   "kind": "class",
   "reading": "Solidification of Alloys",
   "quiz": null,
   "events": []
  },
  {
   "id": "S24",
   "date": "2027-03-22",
   "day": "Mon",
   "title": "Eutectic systems: solders and limited solubility",
   "short": "Eutectic systems",
   "kind": "class",
   "reading": "Phase Diagrams and Solidification",
   "quiz": "Quiz 6",
   "events": []
  },
  {
   "id": "S25",
   "date": "2027-03-24",
   "day": "Wed",
   "title": "The iron–carbon diagram and steel microstructures",
   "short": "Iron–carbon diagram",
   "kind": "class",
   "reading": "Production and recycling of steel",
   "quiz": null,
   "events": []
  },
  {
   "id": "S26",
   "date": "2027-03-26",
   "day": "Fri",
   "title": "Heat treatment I: transformation diagrams, martensite and tempering",
   "short": "Heat treatment I",
   "kind": "class",
   "reading": "",
   "quiz": null,
   "events": []
  },
  {
   "id": "S27",
   "date": "2027-03-29",
   "day": "Mon",
   "title": "Heat treatment II: hardenability, Jominy test, case and precipitation hardening",
   "short": "Heat treatment II",
   "kind": "class",
   "reading": "The Jominy End Quench Test",
   "quiz": "Quiz 7",
   "events": []
  },
  {
   "id": "S28",
   "date": "2027-03-31",
   "day": "Wed",
   "title": "Cast irons, aluminum, copper and titanium alloys",
   "short": "Cast irons and nonferrous alloys",
   "kind": "class",
   "reading": "Recycling of Metals",
   "quiz": null,
   "events": [
    "Project M1 due"
   ]
  },
  {
   "id": "S29",
   "date": "2027-04-02",
   "day": "Fri",
   "title": "Casting I: solidification, Chvorinov's rule, shrinkage and risers",
   "short": "Casting I",
   "kind": "class",
   "reading": "Casting",
   "quiz": "Quiz 8",
   "events": []
  },
  {
   "id": "S30",
   "date": "2027-04-05",
   "day": "Mon",
   "title": "Casting II: processes, surface finish and defects",
   "short": "Casting II",
   "kind": "class",
   "reading": "Casting",
   "quiz": null,
   "events": []
  },
  {
   "id": "S31",
   "date": "2027-04-07",
   "day": "Wed",
   "title": "Review and problem session (S22–S30)",
   "short": "Review",
   "kind": "review",
   "reading": "",
   "quiz": null,
   "events": []
  },
  {
   "id": "S32",
   "date": "2027-04-09",
   "day": "Fri",
   "title": "Midterm 2 (S22–S30)",
   "short": "Midterm 2",
   "kind": "exam",
   "reading": "",
   "quiz": null,
   "events": []
  },
  {
   "id": "S33",
   "date": "2027-04-12",
   "day": "Mon",
   "title": "Studio C: specify the alloy, heat treatment and casting route for a part",
   "short": "Studio C",
   "kind": "studio",
   "reading": "",
   "quiz": null,
   "events": [
    "Studio worksheet"
   ]
  },
  {
   "id": "S34",
   "date": "2027-04-14",
   "day": "Wed",
   "title": "Polymers I: chains, molecular weight and crystallinity",
   "short": "Polymers I",
   "kind": "class",
   "reading": "Polymer Basics; Crystallinity in Polymers",
   "quiz": null,
   "events": [
    "Project M2 due"
   ]
  },
  {
   "id": "S35",
   "date": "2027-04-16",
   "day": "Fri",
   "title": "Polymers II: glass transition, thermoplastics, thermosets and elastomers",
   "short": "Polymers II",
   "kind": "class",
   "reading": "The Glass Transition in Polymers; The Stiffness of Rubber",
   "quiz": null,
   "events": []
  },
  {
   "id": "S36",
   "date": "2027-04-19",
   "day": "Mon",
   "title": "Polymer processing: injection molding, extrusion, blow molding, thermoforming",
   "short": "Polymer processing",
   "kind": "class",
   "reading": "",
   "quiz": "Quiz 9",
   "events": []
  },
  {
   "id": "S37",
   "date": "2027-04-21",
   "day": "Wed",
   "title": "Ceramics and glass: structure, properties and brittle strength",
   "short": "Ceramics and glass",
   "kind": "class",
   "reading": "Ceramics",
   "quiz": null,
   "events": []
  },
  {
   "id": "S38",
   "date": "2027-04-23",
   "day": "Fri",
   "title": "Ceramic processing: slip casting, pressing, sintering and float glass",
   "short": "Ceramic processing",
   "kind": "class",
   "reading": "Powder processing",
   "quiz": null,
   "events": []
  },
  {
   "id": "S39",
   "date": "2027-04-26",
   "day": "Mon",
   "title": "Composites: fibres, matrices and the rule of mixtures",
   "short": "Composites",
   "kind": "class",
   "reading": "Mechanics of Fibre-reinforced Composites",
   "quiz": "Quiz 10",
   "events": []
  },
  {
   "id": "S40",
   "date": "2027-04-28",
   "day": "Wed",
   "title": "Materials selection: performance indices, property charts and recycling",
   "short": "Materials selection",
   "kind": "class",
   "reading": "Recycling of Metals",
   "quiz": "Quiz 11",
   "events": []
  },
  {
   "id": "S41",
   "date": "2027-04-30",
   "day": "Fri",
   "title": "Studio D: select the material and process for a product",
   "short": "Studio D",
   "kind": "studio",
   "reading": "",
   "quiz": null,
   "events": [
    "Studio worksheet"
   ]
  },
  {
   "id": "S42",
   "date": "2027-05-03",
   "day": "Mon",
   "title": "Course wrap-up and final review",
   "short": "Wrap-up",
   "kind": "review",
   "reading": "",
   "quiz": null,
   "events": [
    "Final report due"
   ]
  }
 ],
 "homework": [
  {
   "id": "HW1",
   "title": "Materials, bonding and crystal structures",
   "out": "S1",
   "due": "S4",
   "outDate": "2027-01-20",
   "dueDate": "2027-01-27"
  },
  {
   "id": "HW2",
   "title": "Defects, grains and the tensile test",
   "out": "S4",
   "due": "S7",
   "outDate": "2027-01-27",
   "dueDate": "2027-02-03"
  },
  {
   "id": "HW3",
   "title": "Tensile properties, hardness, fatigue and creep",
   "out": "S7",
   "due": "S10",
   "outDate": "2027-02-03",
   "dueDate": "2027-02-10"
  },
  {
   "id": "HW4",
   "title": "Fracture and physical properties",
   "out": "S10",
   "due": "S13",
   "outDate": "2027-02-10",
   "dueDate": "2027-02-17"
  },
  {
   "id": "HW5",
   "title": "Corrosion",
   "out": "S13",
   "due": "S16",
   "outDate": "2027-02-17",
   "dueDate": "2027-02-24"
  },
  {
   "id": "HW6",
   "title": "Tribology and nondestructive testing",
   "out": "S16",
   "due": "S19",
   "outDate": "2027-02-24",
   "dueDate": "2027-03-03"
  },
  {
   "id": "HW7",
   "title": "Phase diagrams",
   "out": "S22",
   "due": "S25",
   "outDate": "2027-03-17",
   "dueDate": "2027-03-24"
  },
  {
   "id": "HW8",
   "title": "Steels, heat treatment, cast irons and casting",
   "out": "S25",
   "due": "S31",
   "outDate": "2027-03-24",
   "dueDate": "2027-04-07"
  },
  {
   "id": "HW9",
   "title": "Polymers and polymer processing",
   "out": "S34",
   "due": "S37",
   "outDate": "2027-04-14",
   "dueDate": "2027-04-21"
  },
  {
   "id": "HW10",
   "title": "Ceramics, composites and materials selection",
   "out": "S37",
   "due": "S42",
   "outDate": "2027-04-21",
   "dueDate": "2027-05-03"
  }
 ],
 "calendar": {
  "source": "https://www.sru.edu/documents/academics/academic-services/academic-records/Academic%20Calendar%202026-2027.pdf",
  "start": "2027-01-19",
  "end": "2027-05-03",
  "breaks": [
   {
    "from": "2027-03-07",
    "to": "2027-03-14",
    "label": "Spring break"
   }
  ],
  "finals": {
   "from": "2027-05-04",
   "to": "2027-05-08",
   "label": "Final exam week (date and room from the registrar, by section)"
  },
  "notes": [
   {
    "date": "2027-01-26",
    "label": "Last day to add/drop"
   },
   {
    "date": "2027-03-30",
    "label": "Last day to withdraw (W)"
   }
  ]
 }
};
