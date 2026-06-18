import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-memory storage
  const comments: Record<string, any[]> = {};
  const feedbacks: any[] = [];
  const subscribers: string[] = [];

  // API routes FIRST
  app.post("/api/subscribe", async (req, res) => {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ success: false, message: "Email is required" });
    }
    
    // Leverage the provided Mailer API token
    const mailerToken = process.env.MAILER_API_KEY || "";
    
    // Simulate API call to Mailer service
    console.log(`Subscribing ${email} using Mailer API token: ${mailerToken.substring(0, 20)}...`);
    
    if (!subscribers.includes(email)) {
      subscribers.push(email);
    }
    
    setTimeout(() => {
      res.json({ success: true, message: "Successfully subscribed to the newsletter!" });
    }, 800);
  });

  app.get("/api/comments/:postId", (req, res) => {
    const { postId } = req.params;
    res.json({ success: true, comments: comments[postId] || [] });
  });

  app.post("/api/comments/:postId", (req, res) => {
    const { postId } = req.params;
    const { name, content } = req.body;
    
    if (!name || !content) {
      return res.status(400).json({ success: false, message: "Name and content are required" });
    }
    
    if (!comments[postId]) {
      comments[postId] = [];
    }
    
    const newComment = {
      id: Date.now().toString(),
      name,
      content,
      createdAt: new Date().toISOString()
    };
    
    comments[postId].push(newComment);
    res.json({ success: true, comment: newComment });
  });

  app.post("/api/feedback", (req, res) => {
    const { type, message, email } = req.body;
    
    if (!type || !message) {
      return res.status(400).json({ success: false, message: "Type and message are required" });
    }
    
    const newFeedback = {
      id: Date.now().toString(),
      type,
      message,
      email: email || 'anonymous',
      createdAt: new Date().toISOString()
    };
    
    feedbacks.push(newFeedback);
    
    setTimeout(() => {
      res.json({ success: true, message: "Feedback submitted successfully!" });
    }, 600);
  });

  app.post("/api/contact", (req, res) => {
    const { name, email, subject, message } = req.body;
    
    // Here you would typically send an email or save to a database.
    // For now, we'll just log it and return a success response.
    console.log("Received contact form submission:", { name, email, subject, message });
    
    // Simulate some processing time
    setTimeout(() => {
      res.json({ success: true, message: "Message received successfully." });
    }, 1000);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
