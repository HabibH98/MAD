import * as Calendar from 'expo-calendar/legacy';

// Reservering toevoegen aan de agenda
export async function voegToeAanAgenda(
  reserveringsMoment: Date,
  personen: number
) {
  // Eindtijd berekenen: 90 minuten later
  const eindTijd = new Date(
    reserveringsMoment.getTime() + 90 * 60 * 1000
  );

  // Agenda openen met de reserveringsgegevens
  const resultaat = await Calendar.createEventInCalendarAsync({
    title: 'Reservering - Mijn Restaurant',
    startDate: reserveringsMoment,
    endDate: eindTijd,
    location: 'Mijn Restaurant',
    notes: `Reservering voor ${personen} personen.`,
    alarms: [
      {
        relativeOffset: -120,
      },
    ],
  });

  return resultaat;
}