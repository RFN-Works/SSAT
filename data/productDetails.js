// Engineering Highlights — per-product qualitative design/construction facts for the detail page.
// Content rules: NO numbers, ratings or certifications that already live in `specs`;
// NO application lists (those live in `applications`). Only genuine facts from the
// official PDF catalogs. Icon refs are lucide component names resolved in
// app/products/[slug]/page.jsx via its ICONS map.
export const productDetails = {
  'sqd-centrifugal-fan-box': {
    features: [
      { icon: 'Wind', text: 'Dedicated low-noise EC plug-fan array — no separate ducted fan section needed' },
      { icon: 'Layers', text: 'Multi-fan arrays add N+1-style redundancy for critical zones' },
      { icon: 'Wrench', text: 'Direct-drive arrangement — no belts or pulleys to service' },
      { icon: 'Wrench', text: 'Front-access filter and fan service panels for fast maintenance' },
    ],
  },
  'filter-sqd-fan-box': {
    features: [
      { icon: 'Wind', text: 'EC plug-fan air movement with low operating noise' },
      { icon: 'Layers', text: 'Holds G3–F9 class filter media for make-up and clean-air units' },
      { icon: 'Wrench', text: 'Front-loading filter access for quick media replacement' },
      { icon: 'ShieldCheck', text: 'Protects indoor air quality and downstream equipment from unfiltered intake' },
    ],
  },
  'iec-motor-plug-fans': {
    features: [
      { icon: 'Zap', text: 'IEC standard motors for universal replacement and easy sourcing' },
      { icon: 'Wind', text: 'Free-blowing unhoused design — no fan casing required' },
      { icon: 'Gauge', text: 'Pressure coefficients up to 0.92 for high-resistance ducts' },
      { icon: 'Cog', text: 'Backward-curved impellers for stable pressure at low noise' },
    ],
  },
  'ec-fan-array-set': {
    features: [
      { icon: 'Zap', text: 'EC motors draw up to 70% less energy than conventional AC fans' },
      { icon: 'SlidersHorizontal', text: 'Integrated speed control plugs straight into BMS commands' },
      { icon: 'Wind', text: 'Backward-curved radial impellers for efficient, stable pressure' },
      { icon: 'Layers', text: 'Free-blowing units combine into arrays without a fan housing' },
    ],
  },
  'axial-fans': {
    features: [
      { icon: 'Ruler', text: 'Galvanized steel housings with guide vanes for directed flow' },
      { icon: 'ShieldCheck', text: 'Safety guards fitted at both inlet and outlet' },
      { icon: 'Fan', text: 'Corrosion-resistant plastic impellers for humid exhaust streams' },
    ],
  },
  'sisw-b-centrifugal-fan': {
    features: [
      { icon: 'Cog', text: 'Direct and belt drive arrangements across the size range' },
      { icon: 'Waves', text: 'Low-noise scroll design suits occupied buildings' },
      { icon: 'Wind', text: 'Scroll housing engineered for continuous hot-extract duty' },
    ],
  },
  'didw-centrifugal-fan': {
    features: [
      { icon: 'Waves', text: 'Wheel dynamically balanced to G6.3 (DIN ISO 21940) for low vibration' },
      { icon: 'Cog', text: 'Grease-lubricated bearings rated for over 200,000 operating hours' },
      { icon: 'Wrench', text: 'Belt drive matches the motor to each duty point' },
      { icon: 'Wind', text: 'Scroll housing tolerates clean, dirty and warm airstreams' },
    ],
  },
  'belt-drive-fan-box': {
    features: [
      { icon: 'Waves', text: 'Acoustic cladding keeps sound levels low across the duty range' },
      { icon: 'Wrench', text: 'Maintenance-free EPDM belts and cast-iron pulleys' },
      { icon: 'Zap', text: 'Single or two-speed operation to match the load' },
      { icon: 'Fan', text: 'Forward or backward curved impellers for the right pressure curve' },
    ],
  },
  'cg-idec': {
    features: [
      { icon: 'Wind', text: 'Fully separated primary and secondary air paths — no cross-contamination' },
      { icon: 'Layers', text: 'Washable G2 pre-filters (G4 optional) protect the cooling media' },
      { icon: 'Cog', text: 'VFD-driven plug fans with IE3 / IP54 class-F motors' },
      { icon: 'Leaf', text: 'Water-based cooling replaces most of the compressor work' },
    ],
  },
  'cg-ahu': {
    features: [
      { icon: 'Ruler', text: '50 mm PU-insulated panels finished in RAL 7040 gray' },
      { icon: 'Wrench', text: 'Slim model stands under 390 mm for shallow plant rooms' },
      { icon: 'Wind', text: 'Side or top discharge to match the duct layout' },
      { icon: 'Cog', text: 'Drive options cover belt, direct and EC plug-fan arrangements' },
    ],
  },
  'cg-pacu-a': {
    features: [
      { icon: 'Snowflake', text: 'Adiabatic pre-cooling lightens the compressor workload in high ambient heat' },
      { icon: 'Wind', text: 'Split supply and return air paths prevent recirculation' },
      { icon: 'Wrench', text: 'Single-piece ducted format for simple roof or plant-deck installation' },
    ],
  },
};
