const WATCHED_MENTIONS = [
  "@renokody",
  "@mist-final-on-shift"
];

export default async function handler(req, res) {
  const body = req.body;

  if (body.type === "url_verification") {
    return res.status(200).send(body.challenge);
  }

  if (body.type === "event_callback") {
    const event = body.event;

    if (event.type === "message" && event.text) {
      const containsWatchedMention = WATCHED_MENTIONS.some(mention =>
        event.text.includes(mention)
      );

      if (containsWatchedMention) {
        await fetch("https://slack.com/api/chat.postMessage", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${process.env.SLACK_BOT_TOKEN}`
          },
          body: JSON.stringify({
            channel: "C0A6NFJ73K8",
            text: `Forwarded from <@${event.user}>:\n${event.text}`
          })
        });
      }
    }
  }

  res.status(200).send("OK");
}
