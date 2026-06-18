export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }
  
  const { name, email, subject, message } = req.body || {};
  console.log("Received contact form submission:", { name, email, subject, message });
  
  // Simulate delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  res.status(200).json({ success: true, message: "Message received successfully." });
}
