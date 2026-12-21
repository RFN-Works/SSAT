// Applications / industries — derived from the real application lists in SSAT's official catalogs.
import {
  Building2,
  Factory,
  Flame,
  Leaf,
  ShieldCheck,
  Store,
} from 'lucide-react';

export const applications = [
  {
    slug: 'commercial-retail',
    title: 'Commercial & Retail',
    icon: Store,
    description:
      'Shops, malls, restaurants and banks — comfort ventilation and healthy indoor air for busy public spaces.',
    products: ['sqd-centrifugal-fan-box', 'filter-sqd-fan-box'],
  },
  {
    slug: 'industrial-production',
    title: 'Industrial & Production',
    icon: Factory,
    description:
      'Production halls, process machines, workshops and bus stations — robust extract and make-up air for demanding environments.',
    products: ['sisw-b-centrifugal-fan', 'axial-fans'],
  },
  {
    slug: 'healthcare-cleanrooms',
    title: 'Healthcare & Cleanrooms',
    icon: ShieldCheck,
    description:
      'Medical spaces, pharmaceutical facilities and cleanroom negative-pressure spaces with precise air control.',
    products: ['sqd-centrifugal-fan-box', 'ec-fan-array-set'],
  },
  {
    slug: 'kitchens-ecology',
    title: 'Kitchens & Ecology Units',
    icon: Flame,
    description:
      'Kitchen hoods, ecology units and labs handling hot gases — high-temperature extract up to 100 °C.',
    products: ['sisw-b-centrifugal-fan', 'filter-sqd-fan-box'],
  },
  {
    slug: 'mobility-infrastructure',
    title: 'Mobility & Infrastructure',
    icon: Building2,
    description:
      'Bus stations, car parks, stair and hoist-way pressurization and means-of-egress protection systems.',
    products: ['filter-sqd-fan-box', 'axial-fans'],
  },
  {
    slug: 'green-buildings',
    title: 'Green & Efficient Buildings',
    icon: Leaf,
    description:
      'LEED projects, DOAS, VAV and economizer units — EC technology and energy recovery for lower operating costs.',
    products: ['ec-fan-array-set', 'cg-idec'],
  },
];
