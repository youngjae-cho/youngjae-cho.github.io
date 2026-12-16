// The console and each report use the same computer names and routes.
export const nodes = [
  { unit: 2, name: 'BALTHASAR', role: 'Engineering', label: 'engineering cases',
    section: 'engineering', position: 'top', path: 'M0 0H400V138L326 212H74L0 138Z' },
  { unit: 3, name: 'CASPER', role: 'Product', label: 'product cases',
    section: 'product', position: 'left', path: 'M0 0H280L400 112V212H0Z' },
  { unit: 1, name: 'MELCHIOR', role: 'Research', label: 'publications',
    section: 'publications', position: 'right', path: 'M120 0H400V212H0V112Z' },
] as const;
