export const climateZones = [
  { id: 'all', name: 'All Climate Zones' },
  { id: 'cold', name: 'Cold Climate' },
  { id: 'moderate', name: 'Moderate Climate' },
  { id: 'hot', name: 'Hot Climate' }
];

export const categories = [
  { id: 'all', name: 'All Categories' },
  { id: 'heating', name: 'Heating' },
  { id: 'cooling', name: 'Cooling' },
  { id: 'insulation', name: 'Insulation' },
  { id: 'general', name: 'General Energy Efficiency' }
];

export const ecoTips = [
  {
    id: 1,
    title: 'Programmable Thermostat',
    category: 'general',
    climateZones: ['all'],
    shortDescription: 'Install a programmable thermostat to automatically adjust temperature settings throughout the day.',
    whyItMatters: 'Heating and cooling account for nearly half of a home\'s energy use. A programmable thermostat can reduce this energy consumption by automatically adjusting temperatures when you\'re asleep or away from home.',
    howToImplement: [
      'Choose a thermostat that fits your weekly schedule',
      'Install it away from heat sources, drafts, doorways, and windows',
      'Program lower temperatures in winter and higher temperatures in summer when you\'re away or sleeping',
      'Consider a smart thermostat that learns your preferences and can be controlled remotely'
    ],
    savingsPotential: 'Up to 10% annually on heating and cooling costs',
    environmentalImpact: 'Reduces carbon emissions by optimizing energy use for heating and cooling systems'
  },
  {
    id: 2,
    title: 'Seal Air Leaks',
    category: 'insulation',
    climateZones: ['all'],
    shortDescription: 'Identify and seal air leaks around windows, doors, and other openings in your home.',
    whyItMatters: 'Air leaks can waste 10-30% of your home\'s energy. Sealing these leaks prevents heated or cooled air from escaping and keeps outdoor air from entering your home.',
    howToImplement: [
      'Check for drafts around windows, doors, electrical outlets, and baseboards',
      'Use weatherstripping for doors and windows',
      'Apply caulk to seal cracks and gaps in stationary components',
      'Install foam gaskets behind outlet covers on exterior walls',
      'Use expanding foam for larger gaps around pipes and vents'
    ],
    savingsPotential: 'Up to 20% on heating and cooling costs',
    environmentalImpact: 'Reduces the need for heating and cooling, lowering greenhouse gas emissions'
  },
  {
    id: 3,
    title: 'Ceiling Fan Optimization',
    category: 'cooling',
    climateZones: ['moderate', 'hot'],
    shortDescription: 'Use ceiling fans correctly to enhance comfort and reduce air conditioning needs.',
    whyItMatters: 'Ceiling fans create a wind-chill effect that makes you feel cooler without actually lowering the temperature. This allows you to set your thermostat higher while maintaining comfort.',
    howToImplement: [
      'In summer, set fans to rotate counterclockwise to create a cooling downdraft',
      'In winter, set fans to rotate clockwise at low speed to gently circulate warm air',
      'Turn fans off when leaving the room as they cool people, not spaces',
      'Clean fan blades regularly to maintain efficiency'
    ],
    savingsPotential: 'Up to 15% on cooling costs when used with adjusted thermostat settings',
    environmentalImpact: 'Reduces electricity usage from air conditioning systems'
  },
  {
    id: 4,
    title: 'Window Treatments for Energy Efficiency',
    category: 'general',
    climateZones: ['all'],
    shortDescription: 'Use strategic window coverings to improve insulation and control solar heat gain.',
    whyItMatters: 'Windows can account for 25-30% of heating and cooling energy use. Proper window treatments can significantly reduce this energy loss and improve comfort.',
    howToImplement: [
      'Install cellular (honeycomb) shades for excellent insulation',
      'Use reflective blinds or shades to reduce heat gain in summer',
      'Add thermal curtains or drapes with light-colored backings for hot climates',
      'Open curtains on south-facing windows during winter days to allow solar heating',
      'Close all window coverings at night during winter to retain heat'
    ],
    savingsPotential: 'Up to 15% on heating and cooling costs',
    environmentalImpact: 'Reduces energy consumption for heating and cooling throughout the year'
  },
  {
    id: 5,
    title: 'Proper HVAC Maintenance',
    category: 'general',
    climateZones: ['all'],
    shortDescription: 'Regularly maintain your heating and cooling systems for optimal efficiency.',
    whyItMatters: 'Dirty filters, coils, and improper refrigerant levels can significantly reduce HVAC efficiency. Regular maintenance ensures your system runs efficiently and extends its lifespan.',
    howToImplement: [
      'Replace air filters every 1-3 months depending on usage and air quality',
      'Schedule professional maintenance annually (spring for cooling, fall for heating)',
      'Keep outdoor units clear of debris, vegetation, and obstructions',
      'Clean air vents and ensure they\'re not blocked by furniture',
      'Consider upgrading to a high-efficiency system if yours is over 15 years old'
    ],
    savingsPotential: 'Up to 15% on heating and cooling costs',
    environmentalImpact: 'Reduces energy waste and extends equipment lifespan, reducing landfill waste'
  },
  {
    id: 6,
    title: 'Attic Insulation Upgrade',
    category: 'insulation',
    climateZones: ['cold', 'moderate'],
    shortDescription: 'Ensure your attic has adequate insulation to prevent heat transfer.',
    whyItMatters: 'Heat rises, and in winter, up to 25% of your home\'s heat can be lost through the roof if attic insulation is inadequate. In summer, a poorly insulated attic can become extremely hot and transfer heat to living spaces below.',
    howToImplement: [
      'Check current insulation levels against recommended R-values for your region',
      'Add additional insulation if needed, either blown-in or batt type',
      'Ensure proper attic ventilation to prevent moisture issues',
      'Seal any air leaks before adding insulation',
      'Consider a radiant barrier in hot climates to reflect heat'
    ],
    savingsPotential: 'Up to 15% on heating and cooling costs',
    environmentalImpact: 'Significantly reduces energy needed for heating in winter and cooling in summer'
  },
  {
    id: 7,
    title: 'Smart Use of Exhaust Fans',
    category: 'general',
    climateZones: ['all'],
    shortDescription: 'Use bathroom and kitchen exhaust fans strategically to control humidity without wasting energy.',
    whyItMatters: 'Exhaust fans are necessary to remove excess moisture and odors, but they also remove conditioned air from your home. Using them efficiently helps maintain indoor air quality while minimizing energy waste.',
    howToImplement: [
      'Run bathroom fans during and for 15-20 minutes after showers',
      'Use kitchen range hoods when cooking, especially when generating steam or smoke',
      'Install timer switches or humidity sensors to prevent fans from running longer than needed',
      'Clean fan grilles regularly to maintain proper airflow',
      'Consider heat recovery ventilators in very cold climates'
    ],
    savingsPotential: 'Up to 5% on heating and cooling costs',
    environmentalImpact: 'Reduces unnecessary energy use while maintaining healthy indoor air quality'
  },
  {
    id: 8,
    title: 'Reflective Roofing',
    category: 'cooling',
    climateZones: ['hot'],
    shortDescription: 'Install a cool roof or apply reflective coating to reduce heat absorption.',
    whyItMatters: 'Dark roofs can reach temperatures of 150°F or more in summer sun. This heat transfers to the attic and living spaces, increasing cooling costs. Reflective roofing can stay 50-60°F cooler than conventional roofing.',
    howToImplement: [
      'Choose light-colored or specially coated "cool roof" materials when replacing your roof',
      'Apply reflective coating to existing roofs (especially effective on flat or low-slope roofs)',
      'Ensure proper attic ventilation works in conjunction with reflective roofing',
      'Consider Energy Star rated roofing products',
      'Combine with adequate attic insulation for maximum benefit'
    ],
    savingsPotential: 'Up to 15% on cooling costs',
    environmentalImpact: 'Reduces urban heat island effect and lowers energy consumption for cooling'
  },
  {
    id: 9,
    title: 'Zoned Heating and Cooling',
    category: 'general',
    climateZones: ['all'],
    shortDescription: 'Implement zoned heating and cooling to condition only the spaces you use.',
    whyItMatters: 'Heating and cooling unused rooms wastes energy. Zoning systems allow you to direct conditioned air only where it\'s needed, improving comfort and efficiency.',
    howToImplement: [
      'Install a zoned HVAC system with multiple thermostats when replacing your system',
      'Use dampers in ductwork to control airflow to different zones',
      'Consider ductless mini-split systems for additions or rarely used spaces',
      'Close vents in unused rooms (though this is less effective than true zoning)',
      'Use smart vents that can be controlled remotely for existing systems'
    ],
    savingsPotential: 'Up to 30% on heating and cooling costs',
    environmentalImpact: 'Significantly reduces energy consumption by avoiding conditioning of unused spaces'
  },
  {
    id: 10,
    title: 'Efficient Use of Space Heaters',
    category: 'heating',
    climateZones: ['cold', 'moderate'],
    shortDescription: 'Use energy-efficient space heaters strategically to heat only occupied rooms.',
    whyItMatters: 'Central heating systems warm the entire house, even unoccupied rooms. Using space heaters in occupied rooms while lowering the central thermostat can reduce overall energy use.',
    howToImplement: [
      'Choose energy-efficient models with thermostats and safety features',
      'Use space heaters only in occupied rooms',
      'Lower the central thermostat by 5-10 degrees when using space heaters',
      'Position heaters away from furniture and curtains for safety',
      'Turn off space heaters when leaving the room'
    ],
    savingsPotential: 'Up to 10% on heating costs',
    environmentalImpact: 'Reduces overall energy consumption by heating only necessary spaces'
  }
];
