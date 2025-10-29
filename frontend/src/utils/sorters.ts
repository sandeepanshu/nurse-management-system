// Sorter functions for table columns
export const idSorter = (a: any, b: any) => a.id - b.id;

export const nameSorter = (a: any, b: any) =>
  a.name?.localeCompare(b.name) || 0;

export const licenseNumberSorter = (a: any, b: any) =>
  a.license_number?.localeCompare(b.license_number) || 0;

export const dobSorter = (a: any, b: any) =>
  new Date(a.dob).getTime() - new Date(b.dob).getTime();

export const ageSorter = (a: any, b: any) => a.age - b.age;
