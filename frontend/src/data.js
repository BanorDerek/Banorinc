// All site copy and content lives here so pages stay layout-only.

import offshore from './assets/photos/offshore.webp'
import pipelines from './assets/photos/pipelines.webp'
import portDusk from './assets/photos/port-dusk.webp'
import portAerial from './assets/photos/port-aerial.webp'
import factoryLine from './assets/photos/factory-line.webp'
import depot from './assets/photos/depot.webp'
import boardroom from './assets/photos/boardroom.webp'
import plantHandshake from './assets/photos/plant-handshake.webp'
import analyticsDesk from './assets/photos/analytics-desk.webp'
import paperwork from './assets/photos/paperwork.webp'
import agreement from './assets/photos/agreement.webp'
import warehouse from './assets/photos/warehouse.webp'
import community from './assets/photos/community.webp'

import achorom from './assets/images/clients/achorom.png'
import aaDesigns from './assets/images/clients/aa-designs.png'
import portwest from './assets/images/clients/portwest.png'
import greenhouse from './assets/images/clients/greenhouse.png'
import valleyRidge from './assets/images/clients/valley-ridge.png'

export const photos = {
  offshore, pipelines, portDusk, portAerial, factoryLine, depot, boardroom,
  plantHandshake, analyticsDesk, paperwork, agreement, warehouse, community,
}

export const contact = {
  address: 'Plot 10CC Bosun Adekoya Street, Lekki, Lagos, Nigeria',
  phones: [
    ['+234 817 002 8278', 'tel:+2348170028278'],
    ['+234 907 896 4773', 'tel:+2349078964773'],
  ],
  email: 'info@banorinc.com',
  emailHref: 'mailto:info@banorinc.com',
  hours: 'Monday to Friday, 9am to 5pm WAT',
}

// The group's ventures, in the order they were started.
export const ventures = [
  {
    name: 'Banorinc SCS',
    kind: 'Supply chain',
    summary: 'Sourcing, procurement and delivery for Oil & Gas, Telecoms, Marine, Manufacturing and Banking.',
    status: 'Operating',
    to: '/service/supply-chain',
  },
  {
    name: 'BlueTidy',
    kind: 'Software',
    summary: 'Connects property hosts with professional cleaners, so rentals are ready for the next guest.',
    status: 'Live',
    to: '/work#blue-tidy',
  },
  {
    name: 'Circle',
    kind: 'Software',
    summary: 'A private iOS app for planning events with the groups you actually spend time with.',
    status: 'In beta on iOS',
    to: '/work#circle',
  },
  {
    name: 'Ulondu',
    kind: 'Software',
    summary: '2D and 3D room design for architects and interior decorators, with client sharing built in.',
    status: 'In development',
    to: '/work#ulondu',
  },
  {
    name: 'Elsewise',
    kind: 'Software',
    summary: 'Interactive stories where the reader decides what happens next, on iPhone and Android.',
    status: 'In beta',
    to: '/work#elsewise',
  },
]

export const products = {
  circle: {
    name: 'Circle',
    line: 'Plan things with the people you actually see.',
    body: 'Circle is a native iOS app for small, private groups: family, a party crew, a work team. Make a circle, invite the people in it, and plan events together. Guests get a texted invitation card with a personal RSVP link and can answer from the web without installing anything.',
    features: [
      ['Invitations', 'Designed invitation cards sent by text, with a personal RSVP link for each guest.'],
      ['RSVP and plus-ones', 'Going, Maybe or Can’t go, with plus-ones and a live head count.'],
      ['Event chat and album', 'A chat thread and a shared photo album for every event.'],
      ['Check-in and costs', 'QR check-in at the door, and a running tally of who paid for what.'],
    ],
    platform: 'iPhone',
    status: 'In beta on TestFlight. App Store release coming.',
  },
  ulondu: {
    name: 'Ulondu',
    line: 'Design the room, then hand the client the keys.',
    body: 'Ulondu is a 2D and 3D interior and exterior design tool for architects and interior decorators. Bring in a floor plan, furnish it, and share the project with your client through a guest link that controls exactly what they can change.',
    features: [
      ['Plan import', 'Import CAD plans as DXF, or trace over a PDF or photo of an existing plan.'],
      ['Photo to 3D', 'Turn a photo of a piece of furniture into a 3D model you can place in the room.'],
      ['Client sharing', 'Scoped guest links with permission-controlled, version-safe editing.'],
      ['Studios and individuals', 'Separate plans for independent designers and for design firms.'],
    ],
    platform: 'iOS, Mac and web',
    status: 'In development. Beta testing next.',
  },
  bluetidy: {
    name: 'BlueTidy',
    line: 'Turnover cleaning without the group chat.',
    body: 'BlueTidy connects property hosts with professional cleaners and takes the back-and-forth out of keeping a rental ready for the next guest.',
    features: [
      ['Find cleaners', 'Hosts connect with professional cleaners near their properties.'],
      ['Verified providers', 'Cleaners on the platform are vetted before they take work.'],
      ['One place to manage', 'Cleaning across several properties is handled from one account.'],
      ['Less admin', 'Fewer messages and phone calls between a checkout and the next check-in.'],
    ],
    platform: 'iPhone app and web',
    status: 'Live on the App Store and at bluetidy.com',
    url: 'https://bluetidy.com',
    appStore: 'https://apps.apple.com/app/id6765632608',
  },
  elsewise: {
    name: 'Elsewise',
    line: 'Stories where your choices change what happens.',
    body: 'Elsewise is an interactive story app. Each story plays out in scenes with art, music and characters, and at every turn the reader chooses what to say or do. Their choices shape relationships, open new paths and lead to different endings. It starts with stories set in Nigeria, beginning with Owambe Season, a Lagos wedding planner’s biggest booking.',
    features: [
      ['Your choices matter', 'What you say and do changes how characters treat you, which scenes you see and how the story ends.'],
      ['Stories in parts', 'Stories continue across parts, and Part 2 remembers what you chose in Part 1.'],
      ['Read offline', 'Download a story once and read it anywhere, with no data.'],
      ['Free to start', 'The first story is free. Gems unlock premium choices and outfits, and readers can earn them too.'],
    ],
    platform: 'iPhone and Android',
    status: 'In beta on TestFlight. App Store and Google Play release coming.',
    shop: '/elsewise',
  },
}

export const scsServices = [
  {
    slug: 'procurement',
    title: 'Procurement and supply',
    body: 'Send us an RFQ. We source locally first, then internationally, and come back with the quote that gives the best value for money.',
    image: warehouse,
    intro: 'Our procurement work starts when we receive your Request for Quote. We source both locally and internationally, and return the quote that gives you the best value for money without cutting corners on quality or lead time.',
    sectionTitle: 'How we work',
    sectionBody: 'We research the market, assess suppliers and weigh cost against benefit before we recommend anything. From planning and sourcing through negotiation to final delivery, we handle the whole chain so you deal with one accountable team.',
    benefitsTitle: 'What you get',
    benefits: ['Competitive, transparent pricing', 'A wide network of vetted suppliers', 'Market analysis behind every quote', 'One team managing the order end to end'],
  },
  {
    slug: 'consulting',
    title: 'Consulting',
    body: 'Data analytics and business intelligence that show where your supply chain loses time and money, and models to fix it.',
    image: analyticsDesk,
    intro: 'Our consulting practice uses data analytics to give you business intelligence, process improvements and planning models. The goal is a supply chain that runs smoothly, uses resources well and supports the rest of the business.',
    sectionTitle: 'Our approach',
    sectionBody: 'We start from your own data: orders, lead times, stock and spend. We find the trends and the bottlenecks, then work with your team on changes you can actually run, and measure whether they worked.',
    benefitsTitle: 'What we offer',
    benefits: ['Data analytics and business intelligence', 'Supply chain optimisation', 'Process improvement models', 'Strategic business consulting'],
  },
  {
    slug: 'oem-representation',
    title: 'OEM representation',
    body: 'We take manufacturers’ products into new markets and give buyers trusted alternatives, with a focus on Oil & Gas.',
    image: plantHandshake,
    intro: 'Banorinc represents Original Equipment Manufacturers entering new markets. We plan and run the market campaign that positions your product as a trusted alternative for buyers in the region. Our main focus is Oil & Gas, but we work across industries.',
    sectionTitle: 'Entering the market',
    sectionBody: 'Every entry plan covers market research, brand positioning and targeted outreach to the right buyers. The aim is a real share of the market and customer relationships that last beyond the first order.',
    benefitsTitle: 'What we offer',
    benefits: ['Market analysis and entry strategy', 'Brand positioning and campaigns', 'Customer relationship management', 'Support across the product lifecycle'],
  },
  {
    slug: 'consortiums',
    title: 'Consortiums',
    body: 'A way for businesses to find partners and buy or ship together, so smaller buyers get the economics of larger ones.',
    image: boardroom,
    intro: 'Banorinc gives businesses a way to form consortiums for procurement and logistics. Pooling demand lets members reach economies of scale, cut costs and run more efficiently than they could alone.',
    sectionTitle: 'How it works',
    sectionBody: 'Businesses register interest, we match them with suitable partners, and we support the consortium while it runs so that every member works toward the same goals.',
    benefitsTitle: 'What you get',
    benefits: ['Access to a network of potential partners', 'Lower costs through pooled buying', 'More efficient logistics', 'Ongoing consortium management support'],
  },
]

// A real sequence, so it is numbered.
export const processSteps = [
  ['Source', 'We receive your RFQ and confirm the specification is clear, which shortens lead times.'],
  ['Bid', 'We respond quickly with our best price, and share supplier pricing where we can.'],
  ['Purchase', 'Within 24 hours of your purchase order, we pay the supplier so delivery stays on schedule.'],
  ['Deliver', 'Your order arrives where you need it, within the agreed lead time, on time and in full.'],
]

export const sectors = [
  ['Oil and Gas', 'Onshore and offshore safety equipment, tubulars and OCTG, pipes and fittings, instrumentation, air compressors, gas and steam turbines.'],
  ['Energy and power', 'Generators from low-kVA to HHP, transformers, solar panels, meters, power cables, breakers, governors and excitation transformers.'],
  ['Telecommunications', 'Network and electrical equipment, from radios and devices to transmission lines, switches, routers and fibre-optic cable.'],
  ['Marine', 'Steel wire and fibre ropes, webbing slings, rigging screws, turnbuckles, eye sockets, anchors and vessel engines.'],
  ['Manufacturing', 'Direct and indirect buys, from bolts and nuts to equipment parts. Our technical team can suggest alternatives that meet your specification.'],
  ['Construction', 'Suspended scaffolding and fall protection, doors, and international sourcing of specialist furniture.'],
]

export const principles = [
  ['Local first', 'We look for products locally before going abroad, which supports local businesses and the wider economy.'],
  ['Pooled demand', 'We aggregate demand, and help our customers do the same, for better prices and less waste.'],
  ['Measured delivery', 'Our KPIs track the right quantity and quality, at the right place, at the right time.'],
  ['More than purchase to pay', 'We build added services around each order so you get more for the money you spend.'],
  ['Community', 'We run empowerment projects with the communities around our work.'],
  ['Keep improving', 'We review our own processes regularly so the business stays useful to our clients.'],
]

export const marketCapabilities = [
  ['Market entry strategy', 'Research, competitive analysis and positioning for a product entering a new market.'],
  ['OEM representation', 'Finding new markets for manufacturers’ existing and new products.'],
  ['Partner network', 'Introductions to local and international businesses that open new opportunities.'],
  ['Growth strategy', 'Data-driven plans that find new segments and improve return on investment.'],
]

export const stats = [
  ['8', 'people on staff'],
  ['5', 'partner companies'],
  ['10+', 'completed projects'],
  ['25', 'years of combined experience'],
]

export const clients = [
  { name: 'Achorom', logo: achorom },
  { name: 'A.A Design & Development', logo: aaDesigns },
  { name: 'Portwest', logo: portwest },
  { name: 'Green Resource Solutions', logo: greenhouse },
  { name: 'Valley Ridge', logo: valleyRidge },
]
