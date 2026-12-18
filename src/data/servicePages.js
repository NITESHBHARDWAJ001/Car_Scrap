// One entry per service landing page: /<slug>
export const servicePages = [
  {
    slug: 'sell-scrap-car', name: 'Scrap Car Removal',
    title: 'Sell Your Scrap Car for Cash in Ontario',
    description: 'We buy scrap cars across Ontario. Get a free cash offer, free towing and quick pickup, no matter the make, model or condition.',
    h1: 'Sell your scrap car for cash in Ontario',
    answer: 'Yes, you can sell a scrap car for cash in Ontario. Send us the year, make, model and condition, get a no-obligation offer, and we tow the car away for free. Payment is made when the vehicle is picked up and the paperwork is confirmed.',
    sections: [
      ['What counts as a scrap car?', 'A scrap car is any vehicle that is no longer worth repairing: heavy rust, engine or transmission failure, or age. Even then, it holds value in its metal, catalytic converter, battery and reusable parts.'],
      ['What decides the price?', 'The offer reflects the vehicle weight, make and model, whether it is complete, the condition of major parts, and current scrap metal prices. A complete car usually earns more than one that has been stripped.'],
      ['What you need to bring', 'Have your vehicle ownership and a valid government photo ID ready. Our driver helps with the transfer paperwork at pickup.'],
    ],
  },
  {
    slug: 'sell-junk-car', name: 'Junk Car Removal',
    title: 'Junk Car Removal and Cash Offers in Ontario',
    description: 'Sell your junk car in Ontario. Fast cash offers, free towing and no hidden fees, even if the car does not run.',
    h1: 'Junk car removal with a cash offer in Ontario',
    answer: 'We buy junk cars in any condition across Ontario and remove them for free. Share your vehicle details for a cash offer, pick a pickup time, and get paid when the car is collected.',
    sections: [
      ['Junk does not mean worthless', 'When repairs would cost more than the car is worth, most owners assume it has no value. Scrap metal, recyclable components and some resalable parts still add up to a real cash offer.'],
      ['Free towing, no hidden fees', 'We do not deduct towing or admin fees from your offer. The amount quoted is the amount you receive.'],
      ['Clear your driveway quickly', 'Pickups are often same day or next day, depending on your location and schedule.'],
    ],
  },
  {
    slug: 'sell-old-car', name: 'Old Car Buying',
    title: 'Sell Your Old Car for Cash in Ontario',
    description: 'Get a cash offer for your old car in Ontario. We assess metal, components and resale potential, with free pickup.',
    h1: 'Sell your old car for cash in Ontario',
    answer: 'Old cars still have value. We assess the metal, parts and any resale potential of your older vehicle and give you a fair cash offer with free towing anywhere in our Ontario service area.',
    sections: [
      ['Older does not mean low value', 'Classic and older vehicles can carry parts demand, and even basic models hold weight in scrap metal.'],
      ['Simple selling process', 'Request a quote, receive an offer, schedule free pickup and get paid. No listings, no strangers visiting your home, no haggling.'],
      ['Paperwork support', 'We guide you through the ownership transfer so you are properly covered after the sale.'],
    ],
  },
  {
    slug: 'sell-suv-or-truck', name: 'SUV and Truck Buying',
    title: 'Sell Your SUV or Truck for Cash in Ontario',
    description: 'We buy SUVs, pickup trucks and work vehicles in Ontario, running or not. Free towing and fast cash offers.',
    h1: 'Sell your SUV or truck for cash in Ontario',
    answer: 'We buy SUVs, pickup trucks, vans and work trucks in any condition in Ontario. Heavier vehicles generally carry more metal value, and we tow them away for free.',
    sections: [
      ['Heavier vehicles, stronger offers', 'SUVs and trucks weigh more than most cars, which usually means more recoverable metal and higher scrap value.'],
      ['Work trucks and commercial vehicles', 'We also take pickup trucks, vans and small commercial vehicles that are damaged, retired or no longer running.'],
      ['Right equipment for the job', 'Our towing partners handle larger vehicles, including those that cannot be driven or steered.'],
    ],
  },
  {
    slug: 'sell-accident-car', name: 'Accident Car Buying',
    title: 'Sell Your Accident or Damaged Car in Ontario',
    description: 'Collision damage does not mean zero value. Get a cash offer for your accident or salvage car in Ontario with free towing.',
    h1: 'Sell your accident-damaged car in Ontario',
    answer: 'We buy accident-damaged and salvage vehicles in Ontario. Tell us what happened and the current condition, and we will give you a cash offer and tow the car away for free.',
    sections: [
      ['Written off or still repairable', 'Whether your insurer declared the car a total loss or you simply do not want to repair it, we can still make an offer.'],
      ['Insurance and ownership', 'If your insurance claim is settled, we only need your ownership and ID. If a lien is involved, tell us when you ask for a quote.'],
      ['Fast removal', 'We can often collect the car quickly so you do not pay for storage at a yard or tow lot.'],
    ],
  },
  {
    slug: 'sell-non-running-car', name: 'Non-Running Car Buying',
    title: 'Sell a Non-Running or Broken Car in Ontario',
    description: 'We buy non-starting, broken and flood-damaged cars in Ontario. Free towing and fast cash offers.',
    h1: 'Sell a non-running or broken car in Ontario',
    answer: 'Yes, we buy cars that do not start, will not move, or have flood or mechanical damage. Towing is free, and we remove the car from driveways, parking lots and garages.',
    sections: [
      ['Does it need to run?', 'No. Running condition is not required, and we regularly remove vehicles that do not start or cannot be driven.'],
      ['Flood and mechanical damage', 'Flood-damaged, seized-engine and failed-transmission vehicles are all accepted.'],
      ['Tell us the situation', 'Mention if the car is locked in a garage, has flat tires or is parked in a tight space, so we can send the right truck.'],
    ],
  },
];

export const serviceBySlug = Object.fromEntries(servicePages.map((s) => [s.slug, s]));
