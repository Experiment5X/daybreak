// The nine regions of the Passport to Your National Parks book, with the state
// FIPS numbers in each. They differ from today's NPS regions. The first four run
// west to east across the north and the next four across the south, so the home
// page's two rows of buttons match the map.
export const passportRegions = [
  {
    id: 'pacific',
    name: 'Pacific Northwest & Alaska',
    states: [2, 16, 41, 53],
  },
  { id: 'rocky', name: 'Rocky Mountain', states: [8, 30, 38, 46, 49, 56] },
  {
    id: 'midwest',
    name: 'Midwest',
    states: [17, 18, 19, 20, 26, 27, 29, 31, 39, 55],
  },
  {
    id: 'north-atlantic',
    name: 'North Atlantic',
    states: [9, 23, 25, 33, 36, 44, 50],
  },
  { id: 'western', name: 'Western', states: [4, 6, 15, 32, 60] },
  { id: 'southwest', name: 'Southwest', states: [5, 22, 35, 40, 48] },
  {
    id: 'southeast',
    name: 'Southeast',
    states: [1, 12, 13, 21, 28, 37, 45, 47, 78],
  },
  {
    id: 'mid-atlantic',
    name: 'Mid-Atlantic',
    states: [10, 24, 34, 42, 51, 54],
  },
  { id: 'capital', name: 'National Capital', states: [11] },
]

export function passportRegion(state: number) {
  const region = passportRegions.find((r) => r.states.includes(state))
  if (!region) throw Error('No passport region for state ' + state)
  return region.id
}
