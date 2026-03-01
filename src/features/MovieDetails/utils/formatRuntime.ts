export const formatRuntime = (minutes: number): string => {
  if(minutes === 0) return ''
  const hours = Math.floor(minutes / 60);
  const min = minutes % 60;

  if (hours === 0) return `${min}м`;
  if (min === 0) return `${hours}ч`;
  return `${hours}ч ${min}м`;
};