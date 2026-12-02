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

// Reserveringsmelding versturen
export async function stuurReserveringsMelding() {
  const toestemming = await vraagToestemming();

  if (!toestemming) {
    return false;
  }

  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Mijn Restaurant 🍽️',
      body: 'Bedankt voor je reservering! Graag tot ziens.',
      sound: true,
    },
    trigger: null,
  });

  return true;
}