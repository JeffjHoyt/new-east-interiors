// The four services. Used by the Services page, the info page and llms.txt,
// so they always say the same thing.
export interface Service {
  id: string;
  title: string;
  summary: string;
  items: string[];
}

export const services: Service[] = [
  {
    id: 'interior-design',
    title: 'Interior Design',
    summary: 'A considered approach to residential interiors, balancing aesthetics, functionality, and individuality.',
    items: [
      'Concept development and design direction',
      'Space planning and furniture layouts',
      'Furniture, lighting, and custom furnishings',
      'Materials, finishes, and textiles',
      'Sourcing, procurement, and installation coordination',
    ],
  },
  {
    id: 'residential-renovations',
    title: 'Residential Renovations',
    summary:
      'Design solutions that reimagine existing spaces while respecting architectural character, improving functionality, and enhancing long-term value.',
    items: [
      'Floor plan development and reconfiguration',
      'Interior architectural detailing',
      'Material and finish specifications',
      'Design drawings and 3D renderings',
      'Contractor and trade collaboration',
    ],
  },
  {
    id: 'kitchen-bath-design',
    title: 'Kitchen & Bath Design',
    summary:
      'Thoughtfully designed kitchens and bathrooms with an emphasis on functionality, craftsmanship, and materiality.',
    items: [
      'Space planning and layouts',
      'Cabinetry and custom millwork',
      'Countertop, tile, and finish selections',
      'Plumbing, lighting, and appliance specifications',
      'Interior elevations and 3D renderings',
    ],
  },
  {
    id: 'custom-window-treatments',
    title: 'Custom Window Treatments',
    summary:
      'Tailored window treatments that complement the architecture of a space while addressing light, privacy, and functionality.',
    items: [
      'Custom drapery',
      'Roman, roller, and woven wood shades',
      'Motorized window treatments',
      'Fabric, trim, and hardware selections',
      'Measuring, fabrication, and installation coordination',
    ],
  },
];
