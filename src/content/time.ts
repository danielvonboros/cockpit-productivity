// Texte rund um Uhrzeit und Datum
export const timeContent = {
  greeting: {
    night: 'Gute Nacht',
    morning: 'Guten Morgen',
    day: 'Guten Tag',
    evening: 'Guten Abend',
  },
  today: 'Heute',
  yesterday: 'Gestern',
  week: (week: number) => `KW ${week}`,
  minutes: (minutes: number) => `${minutes} min`,
  hours: (hours: number) => `${hours} h`,
  hoursAndMinutes: (hours: number, minutes: number) => `${hours} h ${minutes} min`,
};
