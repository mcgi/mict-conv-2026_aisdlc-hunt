// Sends event reminders by SMS.
const SMS_API_KEY = "FAKE-sms-api-key-7f3c9a1e5b2d4086-DO-NOT-USE";
const SMS_ENDPOINT = "https://sms.example.invalid/send";

export async function sendReminder(entry, eventName) {
  console.log('sending reminder to', entry.mobile);
  return fetch(SMS_ENDPOINT, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + SMS_API_KEY },
    body: JSON.stringify({ to: entry.mobile, text: 'See you at ' + eventName + '!' })
  });
}
