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
