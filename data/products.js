const BASE = process.env.NEXT_PUBLIC_BASE_PATH || ''; // sub-path prefix (GitHub Pages); empty on root domains
// Product data — sourced from SSAT's official catalogs on the original website (22122.tel).
// Catalog links point to the client's existing PDFs; move them to /public/catalogs when files are provided.
//
// Content rules (no repetition across sections):
//   - specs        → the ONE place for numbers, limits, ratings and certifications
//   - description  → what the product is and how it works — no spec numbers, no application lists
//   - applications → where it is used (owned by the pills on the detail page)
//   - tagline      → marketing hook — must not restate a spec value
// cardStats: the two unified mini-stats on product cards (slot 1 = capacity/air flow,
// slot 2 = key spec). The full technical table lives in `specs` on the product detail page.

export const lines = [
  {
    slug: 'smart-fan-technology',
    name: 'Smart Fan Technology',
    kicker: 'Ventilation sector',
    tagline: 'High-quality fans, Made in Egypt',
    description:
      'Energy-efficient and sustainable ventilation products — centrifugal fans, fan boxes, plug fans and axial fans engineered to improve indoor climate and air quality.',
    image: `${BASE}/images/line-smart-fans.jpg`,
  },
  {
    slug: 'clima-green',
    name: 'Clima Green',
    kicker: 'HVAC sector',
    tagline: 'Efficient cooling & air handling units',
    description:
      'Evaporative cooling systems, air handling units and packaged cooling units built for efficiency in demanding climates.',
    image: `${BASE}/images/line-clima-green.jpg`,
  },
];

export const products = [
  // ───────────────────────── Smart Fan Technology ─────────────────────────
  {
    slug: 'sqd-centrifugal-fan-box',
    line: 'smart-fan-technology',
    name: 'SQD Centrifugal Fan Box',
    tagline: 'Efficient supply & exhaust air for any zone — indoor or outdoor',
    featured: true,
    cardStats: [
      { label: 'Air flow', value: 'Up to 28,000 m³/h' },
      { label: 'Size', value: '250–710 mm' },
    ],
    description: [
      'The SQD fan box houses backward-curved, direct-drive plug fans in a compact casing — a general supply-and-exhaust unit built for continuous operation.',
      'Configurations run from a single fan box to multi-fan arrays sharing one housing.',
    ],
    specs: [
      { label: 'Size range', value: '250 mm up to 710 mm' },
      { label: 'Single fan box', value: 'Up to 28,000 m³/h (16,400 CFM)' },
      { label: 'Multi-fan array box', value: 'Up to 180,000 m³/h (105,800 CFM)' },
      { label: 'Operating temperature', value: 'Up to 50 °C continuous' },
      { label: 'Installation', value: 'Indoor & outdoor' },
    ],
    applications: [
      'Toilets & service utility rooms',
      'Shops, malls, restaurants & banks',
      'Stores & warehouses',
      'Medical spaces, pharmaceuticals & cleanroom negative-pressure spaces',
    ],
    catalog: {
      url: 'https://www.22122.tel/pdf/SQD-BOX-catalogue-2021.pdf',
    },
  },
  {
    slug: 'filter-sqd-fan-box',
    line: 'smart-fan-technology',
    name: 'Filter SQD Fan Box',
    tagline: 'Filtered fresh-air boxes that protect indoor air quality',
    featured: false,
    cardStats: [
      { label: 'Air flow', value: 'Up to 25,200 m³/h' },
      { label: 'Size', value: '250–710 mm' },
    ],
    description: [
      'A compact fresh-air box that combines the fan and the filter bank in one casing — built for filtered make-up air duty.',
    ],
    specs: [
      { label: 'Size range', value: '250 mm up to 710 mm' },
      { label: 'Single fan box', value: 'Up to 25,200 m³/h (14,800 CFM)' },
      { label: 'Multi-fan array box', value: 'Up to 162,000 m³/h (95,800 CFM)' },
    ],
    applications: [
      'Filtered make-up air to indoor fan coils & air handling units',
      'Kitchen hood make-up air',
      'Warehouse filtered make-up air',
      'Stair & hoist-way elevator pressurization',
      'Car park make-up air',
      'Typical floors & means-of-egress pressurization',
    ],
    catalog: null, // PLACEHOLDER: request the official datasheet from the client.
  },
  {
    slug: 'iec-motor-plug-fans',
    line: 'smart-fan-technology',
    name: 'IEC Motor Plug Fans',
    tagline: 'Direct-drive plug fans — flexible building blocks for AHUs & rooftops',
    featured: true,
    cardStats: [
      { label: 'Air flow', value: 'Up to 36,600 m³/h' },
      { label: 'Size', value: '250–710 mm' },
    ],
    description: [
      'Direct-drive backward-curved plug fans built on standard IEC motors — free-blowing units engineered as the modular building block for OEM air-treatment equipment.',
    ],
    specs: [
      { label: 'Wall hanging (PLW)', value: '250–560 mm · up to 20,000 m³/h' },
      { label: 'Floor mounting (PLF)', value: '250–710 mm · up to 36,600 m³/h single fan' },
      { label: 'Drive', value: 'Direct drive' },
    ],
    applications: [
      'Air handling units — new installation',
      'Air handling units — retrofit',
      'General ventilation fans',
      'Rooftop dome-type fans',
      'Multi-fan grid array installations',
    ],
    catalog: {
      url: 'https://www.22122.tel/pdf/Plug-fans-PLF-catalogue-2021.pdf',
    },
  },
  {
    slug: 'ec-fan-array-set',
    line: 'smart-fan-technology',
    name: 'EC Fan Array Set',
    tagline: 'Smart EC fans that cut energy use with built-in speed control',
    featured: true,
    cardStats: [
      { label: 'Air flow', value: 'Up to 5,500 m³/h' },
      { label: 'Motor', value: '750 W · 0–10 V' },
    ],
    description: [
      'High-efficiency plug fans with backward-curved radial impellers, driven by electronically commutated (EC) motors and an integrated speed controller.',
      'Units combine freely — from a single fan up to full grid arrays — to match the required air volume.',
    ],
    specs: [
      { label: 'Size', value: '400 mm' },
      { label: 'Air flow per fan', value: 'Up to 5,500 m³/h (3,200 CFM)' },
      { label: 'Motor rating', value: '750 W' },
      { label: 'Speed control', value: '0–10 V, integrated' },
      { label: 'Grid fan array', value: 'Up to 130,000 m³/h (76,000 CFM)' },
    ],
    applications: [
      'VAV — multi-zone variable air volume',
      'Single-zone variable air flow',
      '100 % dedicated outdoor air units (DOAS)',
      'Medical facilities, pharmaceutical & cleanroom air-pressure control',
      'Economizer units',
      'LEED, environmental control & green buildings',
      'EC motor fan set arrays for AHUs & fan sections',
    ],
    catalog: {
      url: 'https://www.22122.tel/pdf/EC-fan-array-set-catalgoue-and-guidelines-2021.pdf',
    },
  },
  {
    slug: 'axial-fans',
    line: 'smart-fan-technology',
    name: 'Axial Fans',
    tagline: 'High-volume ducted airflow — with fire-rated variants',
    featured: true,
    cardStats: [
      { label: 'Air flow', value: 'Up to 180,000 m³/h' },
      { label: 'Size', value: '350–1,600 mm' },
    ],
    description: [
      'Axial fans for wall mounting or ducted installation, from compact units up to large-diameter ducted models for heavy exhaust duty.',
    ],
    specs: [
      { label: 'Wall & ducted', value: '350–700 mm · up to 24,000 m³/h' },
      { label: 'Large ducted', value: '500–1600 mm · up to 180,000 m³/h' },
      { label: 'Fire rating', value: 'F400, 2 hours (select models)' },
    ],
    applications: [
      'General ventilation supply & exhaust',
      'Large airflow ducted applications',
      'Fire-rated extract applications',
    ],
    catalog: {
      url: 'https://www.22122.tel/pdf/AXI-Pl-RF-SQ-W-TB-Plastic-blades-Axial-fnas-2025.pdf',
    },
  },
  {
    slug: 'sisw-b-centrifugal-fan',
    line: 'smart-fan-technology',
    name: 'SISW-B Centrifugal Fan',
    tagline: 'Scroll centrifugal fans built for hot extract duty',
    featured: true,
    cardStats: [
      { label: 'Air flow', value: 'Up to 36,600 m³/h' },
      { label: 'Temp', value: 'Up to 100 °C' },
    ],
    description: [
      'Single inlet single width (SISW) scroll centrifugal fans — a classic scroll-housing design for continuous extract and make-up air duty.',
    ],
    specs: [
      { label: 'Size range', value: '250 mm up to 710 mm' },
      { label: 'Air flow', value: 'Up to 36,600 m³/h (21,500 CFM)' },
      { label: 'Air temperature', value: 'Up to 100 °C continuous (extract)' },
      { label: 'Motor', value: 'Out of air stream' },
    ],
    applications: [
      'Kitchen hoods',
      'Ecology units',
      'Labs — hot gases',
      'Workshops & bus stations',
      'Production halls & process machines',
    ],
    catalog: {
      url: 'https://www.22122.tel/pdf/SWSI-B-Belt-derive-fan-catalogue-24-10-2022.pdf',
    },
  },
  {
    slug: 'didw-centrifugal-fan',
    line: 'smart-fan-technology',
    name: 'DIDW Centrifugal Fan',
    tagline: 'Backward-curved belt fans for heavy-duty air volumes',
    featured: false,
    cardStats: [
      { label: 'Air flow', value: 'Up to 60,000 m³/h' },
      { label: 'Size', value: '250–710 mm' },
    ],
    description: [
      'Double inlet double width (DIDW) belt-driven centrifugal fans in a scroll housing — a robust workhorse for demanding airstreams.',
    ],
    specs: [
      { label: 'Size range', value: '250–710 mm (8 sizes)' },
      { label: 'Air flow', value: 'Up to 60,000 m³/h' },
      { label: 'Static pressure', value: 'Up to 2,400 Pa' },
      { label: 'Air temperature', value: 'Up to 50 °C continuous' },
      { label: 'Rating', value: 'AMCA Class I & II' },
      { label: 'Drive', value: 'Belt driven' },
    ],
    applications: [
      'Packaged units',
      'Heat pumps',
      'Air handling units & fan sections',
      'Commercial & industrial ventilation',
    ],
    catalog: {
      url: 'https://www.22122.tel/pdf/DIDW-B-Belt-derive-Backward-Curved-Centrifugal-fan-catalogue-2023.pdf',
    },
  },
  {
    slug: 'belt-drive-fan-box',
    line: 'smart-fan-technology',
    name: 'Belt Drive Fan Box',
    tagline: 'Service-friendly, low-noise fan boxes for supply & exhaust',
    featured: false,
    cardStats: [
      { label: 'Air flow', value: '800–16,000 m³/h' },
      { label: 'Temp', value: 'Up to +60 °C' },
    ],
    description: [
      'Belt-driven scroll fan boxes engineered for low-noise supply and exhaust where comfort matters — a serviceable package built for continuous duty.',
    ],
    specs: [
      { label: 'Air flow', value: '800–16,000 m³/h (FWD-B-T series)' },
      { label: 'Static pressure', value: '100–800 Pa' },
      { label: 'Working temperature', value: 'Up to +60 °C' },
      { label: 'Motor', value: 'IE3 · 400 V TEFC, class F' },
      { label: 'Mounting', value: 'Floor, shelf or ceiling' },
      { label: 'Drive', value: 'Belt driven (direct available)' },
    ],
    applications: [
      'Offices, schools & hospitals',
      'Restaurants, cafeterias & canteens',
      'Shops, laboratories & toilets',
      'Urban environments where low noise is required',
    ],
    models: [
      {
        name: 'FWD-B-T',
        subtitle: 'Forward curved · belt drive',
        catalog: 'https://www.22122.tel/pdf/Fan-Box-FWD-B-T-2025.pdf',
      },
      {
        name: 'FWD-D-S',
        subtitle: 'Forward curved · direct drive',
        catalog: 'https://www.22122.tel/pdf/Fan-Box-FWD-D-S-2025.pdf',
      },
      {
        name: 'BWD-B-T',
        subtitle: 'Backward curved · belt drive',
        catalog: 'https://www.22122.tel/pdf/Fan-Box-BWD-B-T-2025.pdf',
      },
    ],
    catalog: {
      url: 'https://www.22122.tel/pdf/Fan-Box-FWD-B-T-2025.pdf',
    },
  },

  // ───────────────────────── Clima Green ─────────────────────────
  {
    slug: 'cg-idec',
    line: 'clima-green',
    name: 'CG-IDEC',
    tagline: 'Fresh-air comfort cooling without the heavy electricity bill',
    featured: true,
    cardStats: [
      { label: 'Electricity', value: 'Up to 90% less' },
      { label: 'Fresh air', value: '100% full fresh' },
    ],
    description: [
      'Evaporative comfort-cooling units that run on outside air alone — an indirect stage pre-cools the air, a direct stage finishes the job.',
      'Cooling is delivered mainly by water evaporation instead of compressor work, which is where the energy saving comes from.',
    ],
    // PLACEHOLDER: confirm the application list with the client when data arrives.
    specs: [
      { label: 'Series', value: 'CG-IDEC' },
      { label: 'Cooling principle', value: 'Indirect + direct evaporative' },
      { label: 'Fresh air', value: '100% full fresh air — no return air' },
      { label: 'Electricity', value: 'Up to 90% cut vs conventional cooling' },
      { label: 'Compliance', value: 'ASHRAE 62.1 · 90.1 · 143' },
      { label: 'Variants', value: 'Two-stage · Multi-stage · Energy recovery · Hybrid' },
    ],
    applications: [
      'Large open commercial spaces',
      'Industrial & production halls',
      'Applications with high fresh-air demand',
    ],
    models: [
      {
        name: 'CG-IDEC-2S',
        subtitle: 'Two-stage IDEC',
        catalog: 'https://www.22122.tel/pdf/CG-IDEC-2S-2025-catalogue.pdf',
      },
      {
        name: 'CG-MIDEC-Pro',
        subtitle: 'Multi-stage IDEC',
        catalog: 'https://www.22122.tel/pdf/CG-MIDEC-Pro-catalogue-2025.pdf',
      },
      {
        name: 'CG-IDEC-ERV',
        subtitle: 'Energy recovery IDEC',
        catalog: 'https://www.22122.tel/pdf/CG-IDEC-ERV-catalogue-17-June-2025.pdf',
      },
      {
        name: 'CG-HIDEC',
        subtitle: 'Hybrid IDEC',
        catalog: 'https://www.22122.tel/pdf/Clima-green-CG-HIDEC-latest-Catalogue-2023.pdf',
      },
    ],
    catalog: {
      url: 'https://www.22122.tel/pdf/CG-IDEC-2S-2025-catalogue.pdf',
    },
  },
  {
    slug: 'cg-ahu',
    line: 'clima-green',
    name: 'CG-AHU',
    tagline: 'Modular air handling for malls, offices & industry',
    featured: true,
    cardStats: [
      { label: 'Air flow', value: 'Up to 72,250 m³/h' },
      { label: 'Capacity', value: 'Up to 300 RT' },
    ],
    description: [
      'CG-AHU covers modular and slim configurations for commercial and industrial HVAC systems — factory-built units with insulated panel casings.',
      'Configurable section layouts let each unit be assembled for its exact duty and plant-room geometry.',
    ],
    // PLACEHOLDER: confirm the application list with the client when data arrives.
    specs: [
      { label: 'Series', value: 'CG-AHU (Modular M · Slim)' },
      { label: 'Air flow', value: 'Up to 72,250 m³/h (42,500 CFM)' },
      { label: 'Cooling capacity', value: 'Up to 300 RT (full fresh air)' },
      { label: 'Static pressure', value: 'Up to 2,000 Pa (8.0 in.wg)' },
      { label: 'Models', value: '21 sizes · belt or direct drive' },
      { label: 'Quality', value: 'ISO 9001 facility · AHRI 410 coils' },
    ],
    applications: [
      'Shopping malls, hotels & office buildings',
      'Banks, shops & industrial facilities',
      'Healthcare & clean spaces (hygienic H version)',
    ],
    models: [
      {
        name: 'CG-AHU-M',
        subtitle: 'Modular AHU',
        catalog: 'https://www.22122.tel/pdf/Clima-Green-CG-Modular-AHU-catalogue-6-10-2025.pdf',
      },
      {
        name: 'CG-AHU-Slim',
        subtitle: 'Slim AHU',
        catalog: 'https://www.22122.tel/pdf/Slim-Type-AHU-Catalogue-2024.pdf',
      },
    ],
    catalog: {
      url: 'https://www.22122.tel/pdf/Clima-Green-CG-Modular-AHU-catalogue-6-10-2025.pdf',
    },
  },
  {
    slug: 'cg-pacu-a',
    line: 'clima-green',
    name: 'CG-PACU-A',
    tagline: 'Packaged cooling engineered for tropical heat',
    featured: false,
    cardStats: [
      { label: 'Ambient', value: 'Up to 52 °C' },
      { label: 'Condenser', value: 'Adiabatic DEC' },
    ],
    description: [
      'A ducted DX packaged cooling unit that pairs a refrigeration circuit with an adiabatic evaporative condenser.',
      'The condenser pre-cools ambient air with water before the coil, so the compressor runs lighter in high ambient heat.',
    ],
    // PLACEHOLDER: confirm the application list with the client when data arrives.
    specs: [
      { label: 'Series', value: 'CG-PACU-A (Tropical)' },
      { label: 'Ambient operation', value: 'Continuous up to 52 °C' },
      { label: 'Condenser', value: 'Adiabatic evaporative (DEC)' },
      { label: 'Refrigerant', value: 'R407C · zero ozone depletion, low GWP' },
      { label: 'Compliance', value: 'ASHRAE 90.1 · ARI 310/380' },
      { label: 'Efficiency', value: 'Up to +18% capacity, −32% power vs dry condenser' },
    ],
    applications: [
      'High ambient temperature applications',
      'Commercial & retail spaces',
      'Industrial facilities',
    ],
    catalog: {
      url: 'https://www.22122.tel/pdf/Clima-green-CG-PACU-A-Tropical-catalogue-2025.pdf',
    },
  },
];

export const getProductsByLine = (lineSlug) =>
  products.filter((p) => p.line === lineSlug);

export const getProduct = (slug) => products.find((p) => p.slug === slug);

// Cache-busting: bump this version whenever product images are replaced,
// so browsers and proxies always fetch the fresh file.
export const PRODUCT_IMG_VERSION = '2';
export const productImage = (slug) => `${BASE}/images/products/${slug}.jpg?v=${PRODUCT_IMG_VERSION}`;
