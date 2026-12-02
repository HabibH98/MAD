import * as Notifications from 'expo-notifications';

// Instellen hoe meldingen worden weergegeven
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

// Toestemming vragen
export async function vraagToestemming() {
  const { status } =
    await Notifications.requestPermissionsAsync();

  return status === 'granted';
}

// Herinnering plannen
export async function stuurReserveringsMelding(
  reserveringsMoment: Date
) {
  // Twee uur voor de reservering berekenen
  const herinneringMoment = new Date(
    reserveringsMoment.getTime() - 2 * 60 * 60 * 1000
  );

  // Controleren of de herinnering in de toekomst ligt
  if (herinneringMoment <= new Date()) {
    return false;
  }

  const toestemming = await vraagToestemming();

  if (!toestemming) {
    return false;
  }

  // Notificatie inplannen
  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Reserveringsherinnering 🍽️',
      body: 'Vergeet je reservering niet! Over 2 uur verwachten wij je in ons restaurant.',
      sound: true,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: herinneringMoment,
    },
  });

  return true;
}