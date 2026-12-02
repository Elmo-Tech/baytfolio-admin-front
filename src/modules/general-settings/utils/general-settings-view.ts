export interface RingGeometry {
  circumference: number;
  dashArray: string;
}

export const getRingGeometry = (
  value: number,
  radius: number,
): RingGeometry => {
  const circumference = 2 * Math.PI * radius;
  const filled = (Math.min(Math.max(value, 0), 100) / 100) * circumference;

  return {
    circumference,
    dashArray: `${filled} ${circumference}`,
  };
};
