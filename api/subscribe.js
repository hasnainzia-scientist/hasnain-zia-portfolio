export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }
  
  const { email } = req.body || {};
  if (!email) {
    return res.status(400).json({ success: false, message: "Email is required" });
  }
  
  const mailerToken = process.env.MAILER_API_KEY || "";
  console.log(`Subscribing ${email} using Mailer API token: ${mailerToken.substring(0, 20)}...`);
  
  // Simulate delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  res.status(200).json({ success: true, message: "Successfully subscribed to the newsletter!" });
}
