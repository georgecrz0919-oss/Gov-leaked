export default async function handler(req, res) {
    // 1. Get the IP address from Vercel headers
    const ip = req.headers['x-forwarded-for'] || req.connection.remoteAddress;

    // 2. Your Webhook URL
    const WEBHOOK_URL = 'https://discord.com/api/webhooks/1543818062271352904/h3VHmSR9V-O_-JLfnAY-CakixHjy9usdz60jzI7_SscT5BkmV0LU2ZwdfS1TLcVaruoX';

    // 3. Send the data to your webhook
    await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            content: `**Access Logged**\n**IP:** ${ip}\n**Time:** ${new Date().toLocaleString()}`
        })
    });

    // 4. Send a success response
    res.status(200).json({ status: 'logged' });
}
