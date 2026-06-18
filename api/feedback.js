export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }
  
  const { type, message } = req.body || {};
  if (!type || !message) {
    return res.status(400).json({ success: false, message: "Type and message are required" });
  }
  
  // Simulate delay
  await new Promise(resolve => setTimeout(resolve, 600));
  
  res.status(200).json({ success: true, message: "Feedback submitted successfully!" });
}
