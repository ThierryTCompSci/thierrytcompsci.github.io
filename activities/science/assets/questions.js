"use strict";

const lessonData = {
  foundations: [
    {
      number: 1,
      title: "Burning fuels",
      questions: [
        {
          type: "choice",
          prompt: "What happens during combustion?",
          options: ["A fuel reacts with oxygen and releases energy.", "A fuel reacts with water and absorbs energy.", "Oxygen turns into a fuel when heated.", "A fuel melts without making new substances."],
          answer: 0,
          why: "Combustion is burning. The fuel reacts with oxygen and transfers energy to its surroundings."
        },
        {
          type: "multi",
          prompt: "Select the three things a fire needs.",
          options: ["Carbon dioxide", "Heat", "Oxygen", "Water", "Fuel"],
          answer: [1, 2, 4],
          why: "The three sides of the fire triangle are heat, oxygen and fuel."
        },
        {
          type: "match",
          prompt: "Complete this word equation for the complete combustion of methane.",
          fields: [
            { label: "methane + …", options: ["carbon dioxide", "oxygen", "water"], answer: 1 },
            { label: "… + water", options: ["carbon dioxide", "oxygen", "hydrogen"], answer: 0 }
          ],
          why: "Methane + oxygen → carbon dioxide + water. The arrow separates the reactants from the products."
        },
        {
          type: "choice",
          prompt: "Which statement about the products of complete combustion of a hydrocarbon is correct?",
          options: ["The products are the starting substances.", "Oxygen and water are the products.", "The products are written to the left of the arrow.", "Carbon dioxide and water are the products."],
          answer: 3,
          why: "The products are the substances formed. They go to the right of the arrow."
        }
      ]
    },
    {
      number: 2,
      title: "Testing combustion products",
      questions: [
        {
          type: "choice",
          prompt: "Gases from a flame are bubbled through clear limewater. Which observation shows that carbon dioxide is present?",
          options: ["The limewater turns blue.", "The limewater turns cloudy.", "The limewater remains clear.", "The limewater turns pink."],
          answer: 1,
          why: "Carbon dioxide turns clear limewater cloudy or milky."
        },
        {
          type: "text",
          prompt: "Dry cobalt chloride paper is blue. What colour does it turn when water is present?",
          label: "Colour",
          answers: ["pink", "light pink", "pale pink"],
          solution: "Pink",
          why: "Dry blue cobalt chloride paper turns pink when it detects water."
        },
        {
          type: "choice",
          prompt: "A teacher places a funnel above a burning fuel to collect gases. Where is combustion happening?",
          options: ["In the limewater", "Inside the tubing", "At the flame", "On the cobalt chloride paper"],
          answer: 2,
          why: "Combustion happens where the fuel burns. The funnel collects the gases made at the flame."
        },
        {
          type: "choice",
          prompt: "Which symbol equation shows complete combustion of methane and has the same number of each atom on both sides?",
          options: ["CH₄ + O₂ → CO₂ + H₂O", "CH₄ + 2O₂ → CO₂ + 2H₂O", "CH₄ + 2O₂ → CO + 2H₂O", "CH₄ + O₂ → CO₂ + 2H₂O"],
          answer: 1,
          why: "The balanced equation has one carbon atom, four hydrogen atoms and four oxygen atoms on each side."
        }
      ]
    },
    {
      number: 3,
      title: "Oxidation and mass",
      questions: [
        {
          type: "text",
          prompt: "Complete the word equation. Copper + oxygen → …",
          label: "Product",
          answers: ["copper oxide", "copper(ii) oxide", "copper (ii) oxide", "copper ii oxide"],
          solution: "Copper oxide",
          why: "When copper reacts with oxygen, it forms copper oxide. This is an oxidation reaction."
        },
        {
          type: "number",
          prompt: "4.0 g of a metal reacts with 0.8 g of oxygen. The oxide is the only product. What is its mass in grams?",
          label: "Mass of oxide (g)",
          answer: 4.8,
          why: "The total mass is conserved. Add the mass of the metal and the oxygen: 4.0 g + 0.8 g = 4.8 g."
        },
        {
          type: "choice",
          prompt: "Magnesium is heated in air. The solid product is heavier than the original magnesium. Why?",
          options: ["Heating creates extra atoms.", "Light from the flame becomes solid.", "The magnesium combines with oxygen from the air.", "Magnesium loses oxygen as it burns."],
          answer: 2,
          why: "The product contains the original magnesium and the oxygen that joined it. The oxygen was already present in the air."
        },
        {
          type: "choice",
          prompt: "A reaction takes place inside a sealed container. What happens to the total mass of the container and everything inside it?",
          options: ["It increases.", "It decreases.", "It depends on whether a solid forms.", "It stays the same."],
          answer: 3,
          why: "The atoms rearrange during the reaction. In a sealed container, matter cannot enter or escape."
        }
      ]
    },
    {
      number: 4,
      title: "Fire safety",
      questions: [
        {
          type: "choice",
          prompt: "What does this hazard symbol mean?",
          visual: { src: "assets/oxidising.webp", alt: "A black flame above a black circle inside a red diamond." },
          options: ["Explosive", "Corrosive", "Oxidising", "Gas under pressure"],
          answer: 2,
          why: "The flame over a circle is the symbol for an oxidising substance, which can cause or intensify a fire."
        },
        {
          type: "choice",
          prompt: "A reaction warms its surroundings. How is the reaction described?",
          options: ["Exothermic", "Endothermic", "Neutral", "Reversible"],
          answer: 0,
          why: "An exothermic reaction transfers energy to its surroundings as heat."
        },
        {
          type: "match",
          prompt: "Match each example to the part of the fire triangle it removes or limits.",
          fields: [
            { label: "Cooling burning paper", options: ["Fuel", "Heat", "Oxygen"], answer: 1 },
            { label: "Clearing vegetation to make a firebreak", options: ["Fuel", "Heat", "Oxygen"], answer: 0 },
            { label: "Covering a tiny flame in a classroom demonstration", options: ["Fuel", "Heat", "Oxygen"], answer: 2 }
          ],
          why: "Cooling removes heat, a firebreak removes fuel and covering a flame limits its oxygen supply."
        },
        {
          type: "choice",
          prompt: "Why are different fire extinguishers designed for different types of fire?",
          options: ["All fires need to be made hotter first.", "Every extinguisher removes the same part of the fire triangle.", "Electrical equipment adds oxygen to all fires.", "Different materials call for different methods, and some methods introduce extra hazards."],
          answer: 3,
          why: "For example, water cools burning paper, but ordinary water can conduct electricity around live electrical equipment."
        }
      ]
    }
  ],
  applications: [
    {
      number: 5,
      title: "Fair testing",
      questions: [
        {
          type: "match",
          prompt: "A class changes the starting height of a candle flame under a jar. Match each of these to its role in the investigation.",
          fields: [
            { label: "Starting height of the flame", options: ["Independent variable", "Dependent variable", "Control variable"], answer: 0 },
            { label: "Time until the flame goes out", options: ["Independent variable", "Dependent variable", "Control variable"], answer: 1 },
            { label: "Jar size", options: ["Independent variable", "Dependent variable", "Control variable"], answer: 2 }
          ],
          why: "The class changes the independent variable, measures the dependent variable and keeps control variables the same."
        },
        {
          type: "choice",
          prompt: "Which plan makes it easier to find out whether flame height affects burning time?",
          options: ["Use a different type of candle at each height.", "Use identical jars and tea lights, with the same exposed wick length.", "Change the jar size when changing the flame height.", "Start one timer before placing the jar and the other afterwards."],
          answer: 1,
          why: "Keeping other conditions the same helps you link a difference in burning time to a change in flame height."
        },
        {
          type: "number",
          prompt: "Three trials at the same flame height give these results. Calculate the mean time in seconds.",
          table: { caption: "Time until the flame goes out", headers: ["Trial 1", "Trial 2", "Trial 3"], rows: [["15 s", "17 s", "19 s"]] },
          label: "Mean time (s)",
          answer: 17,
          why: "Add the three times, then divide by three: (15 + 17 + 19) ÷ 3 = 17 seconds."
        },
        {
          type: "choice",
          prompt: "The group raises one tea light using a bulky block inside the jar. How might the block affect the results?",
          options: ["It increases the amount of air under the jar.", "It makes the stopwatch run faster.", "It takes up space, leaving less air in the jar.", "It has to make the flame hotter."],
          answer: 2,
          why: "The block takes up space that would otherwise contain air. The change in air supply could also affect how long the flame burns."
        }
      ]
    },
    {
      number: 6,
      title: "Air pollution",
      questions: [
        {
          type: "multi",
          prompt: "A hydrocarbon burns with limited oxygen. Select the two pollutants that can form under these conditions.",
          options: ["Soot", "Carbon monoxide", "Oxygen", "Hydrogen"],
          answer: [0, 1],
          why: "With too little oxygen, incomplete combustion can produce carbon monoxide and solid carbon particles called soot."
        },
        {
          type: "match",
          prompt: "Match each source to the pollutant it can produce.",
          fields: [
            { label: "Sulphur impurities in burning coal", options: ["Carbon monoxide", "Nitrogen oxides", "Sulphur dioxide"], answer: 2 },
            { label: "Nitrogen and oxygen reacting in a very hot engine", options: ["Carbon monoxide", "Nitrogen oxides", "Sulphur dioxide"], answer: 1 }
          ],
          why: "Sulphur burns to form sulphur dioxide. Nitrogen and oxygen from the air can react at high temperatures to form nitrogen oxides."
        },
        {
          type: "choice",
          prompt: "How can sulphur dioxide and nitrogen oxides lead to acid rain?",
          options: ["They remove all the oxygen from rainwater.", "They turn rainwater into carbon monoxide.", "They help form acids in water droplets in the atmosphere.", "They stop water from forming clouds."],
          answer: 2,
          why: "These gases can form acids in the atmosphere. The acids make rain more acidic than usual."
        },
        {
          type: "choice",
          prompt: "Which statement about carbon monoxide is correct?",
          options: ["It is a solid found in soot.", "It is a poisonous gas with no smell.", "It only forms when there is plenty of oxygen.", "It is the main gas in air."],
          answer: 1,
          why: "Carbon monoxide is a poisonous gas that cannot be detected by smell."
        }
      ]
    },
    {
      number: 7,
      title: "Global warming",
      questions: [
        {
          type: "choice",
          prompt: "What is global warming?",
          options: ["A long-term rise in Earth’s average surface temperature.", "A hotter afternoon in one place.", "The change in temperature between day and night.", "The seasonal warming from winter to summer."],
          answer: 0,
          why: "Global warming describes a long-term change in the average temperature of Earth’s surface."
        },
        {
          type: "choice",
          prompt: "What do greenhouse gases do to some of the infrared radiation given off by Earth’s surface?",
          options: ["Turn it into oxygen.", "Absorb it and re-emit it in different directions.", "Stop the surface emitting any radiation.", "Reflect all of it directly into space."],
          answer: 1,
          why: "Greenhouse gases absorb some outgoing infrared radiation and emit it in all directions. Some of that energy returns towards the surface."
        },
        {
          type: "choice",
          prompt: "Look at the graph from the lesson. Which description best fits the temperature trend?",
          visual: {
            src: "assets/temperature.webp",
            alt: "Line graph of global average temperature in degrees Celsius. Approximate readings are 13.6 in 1870, 13.8 in 1900, 14.1 in 1940, 13.9 in 1960 and 14.4 in 1995.",
            caption: "Historical temperature graph from the lesson slides"
          },
          options: ["Temperature falls overall.", "Temperature rises by exactly the same amount every year.", "Temperature stays at about 13.6 °C throughout.", "Temperature rises overall, with some periods of cooling."],
          answer: 3,
          why: "The line fluctuates, but temperatures towards the end of the record are generally higher than those near the start."
        },
        {
          type: "choice",
          prompt: "Which chain links burning more fossil fuels to a possible effect of global warming?",
          options: ["Less carbon dioxide → weaker greenhouse effect → rising sea level", "More carbon dioxide → stronger greenhouse effect → warming oceans and rising sea level", "More oxygen → weaker greenhouse effect → shrinking glaciers", "More carbon monoxide → acid rain → stronger greenhouse effect"],
          answer: 1,
          why: "Burning fossil fuels adds carbon dioxide. This strengthens the greenhouse effect. Warming causes seawater to expand and can melt land ice, raising sea level."
        }
      ]
    }
  ]
};
