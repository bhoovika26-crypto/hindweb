export const APPLICATION_RECOMMENDATIONS = {
  doors: { label: 'Doors', summary: 'Main doors and frames need strength, stability and durability against sun and moisture.', species: ['Teakwood', 'Mahogany', 'Honne', 'Nandi', 'Mathi'] },
  windows: { label: 'Windows', summary: 'Windows need timber that handles sun, rain and humidity without twisting.', species: ['Teakwood', 'Honne', 'Nandi', 'Mathi'] },
  furniture: { label: 'Furniture', summary: 'Beds, wardrobes, sofas and dining tables need attractive grain, clean finish and lasting strength.', species: ['Teakwood', 'Mahogany', 'Silverwood', 'Neem'] },
  construction: { label: 'Construction', summary: 'Explore materials for beams, rafters, concrete formwork and site access.', species: ['Honne', 'Nandi', 'Mathi', 'Shuttering Plywood', 'Construction Materials'] },
  interior: { label: 'Interior work', summary: 'Explore materials for panelling, shelves, cabinets and interior boards.', species: ['Silverwood', 'Pine', 'Mahogany', 'Readyboards'] },
} as const;

export type ApplicationKey = keyof typeof APPLICATION_RECOMMENDATIONS;

export function isApplicationKey(value: string): value is ApplicationKey {
  return Object.prototype.hasOwnProperty.call(APPLICATION_RECOMMENDATIONS, value);
}
