// Ephemeral in-memory fallback for Vercel serverless (resets on cold start)
const comments = {};

export default function handler(req, res) {
  const { postId } = req.query;
  const id = Array.isArray(postId) ? postId[0] : postId;

  if (req.method === 'GET') {
    return res.status(200).json({ success: true, comments: comments[id] || [] });
  } 
  
  if (req.method === 'POST') {
    const { name, content } = req.body || {};
    if (!name || !content) {
      return res.status(400).json({ success: false, message: "Name and content are required" });
    }
    
    if (!comments[id]) comments[id] = [];
    
    const newComment = {
      id: Date.now().toString(),
      name,
      content,
      createdAt: new Date().toISOString()
    };
    
    comments[id].push(newComment);
    return res.status(200).json({ success: true, comment: newComment });
  }

  return res.status(405).json({ success: false, message: 'Method Not Allowed' });
}
