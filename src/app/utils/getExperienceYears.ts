export const getExperienceYears = (startYear: number) => {
  return new Date().getFullYear() - startYear;
};
