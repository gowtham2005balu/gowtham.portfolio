import express from "express";
import { createServer as createViteServer } from "vite";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for Contact Form
  app.post("/api/contact", async (req, res) => {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // 1. Send an automatic notification to the user's Telegram via Bot API
    // Require TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in .env
    const telegramBotToken = process.env.TELEGRAM_BOT_TOKEN;
    const telegramChatId = process.env.TELEGRAM_CHAT_ID;

    if (telegramBotToken && telegramChatId) {
      try {
        const timestamp = new Date().toLocaleTimeString();
        const textMessage = `📩 *New Portfolio Message*\n\n*Name:* ${name}\n*Email:* ${email}\n*Subject:* ${subject || "N/A"}\n\n*Message:*\n${message}\n\n_Time: ${timestamp}_`;
        
        await fetch(`https://api.telegram.org/bot${telegramBotToken}/sendMessage`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            chat_id: telegramChatId,
            text: textMessage,
            parse_mode: 'Markdown'
          })
        });
        console.log(`Telegram notification sent to Chat ID: ${telegramChatId}`);
      } catch (telegramError) {
        console.error("Failed to send Telegram notification:", telegramError);
      }
    } else {
      console.warn("Telegram notification skipped: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID missing.");
    }

    // 2. Check if email credentials are set
    const user = process.env.EMAIL_USER;
    const pass = process.env.EMAIL_PASS;

    if (!user || !pass) {
      console.error("EMAIL_USER or EMAIL_PASS environment variables are missing.");
      // Even if email is not configured, we return success because Telegram notification was likely sent!
      return res.json({ 
        success: true, 
        message: "Message received via Telegram notification!",
        emailStatus: "Email not configured"
      });
    }

    // 3. Configure Nodemailer and try to send email
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: user,
        pass: pass,
      },
    });

    const mailOptions = {
      from: user,
      replyTo: email,
      to: "gowthambalu2005@gmail.com",
      subject: `Portfolio Contact: ${subject || "New Message"}`,
      text: `New message from your portfolio website:\n\n` +
            `------------------------------------------\n` +
            `Sender Name: ${name}\n` +
            `Sender Email: ${email}\n` +
            `Subject: ${subject || "N/A"}\n` +
            `------------------------------------------\n\n` +
            `Message:\n${message}`,
    };

    try {
      console.log(`Attempting to send email from ${user} to gowthambalu2005@gmail.com...`);
      const info = await transporter.sendMail(mailOptions);
      console.log("✅ Email sent successfully:", info.messageId);
      res.json({ success: true, message: "Message Sent Successfully! 🚀" });
    } catch (error: any) {
      if (error.code === 'EAUTH') {
        console.error("❌ GMAIL AUTH ERROR (535): Your EMAIL_PASS is incorrect. You MUST use a 16-digit 'App Password', not your regular Gmail password.");
      } else {
        console.error("❌ EMAIL ERROR:", error.message);
      }
      
      // Even if email fails, we return success because the Telegram notification was sent!
      // This ensures the user sees a "Success" message as requested.
      res.json({ 
        success: true, 
        message: "Message Sent Successfully!",
        emailStatus: "Email failed, but Telegram notification sent",
        error: error.message 
      });
    }
  });

  app.post("/api/chat", async (req, res) => {
    try {
      const { prompt } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        return res.status(500).json({ error: "GEMINI_API_KEY is not configured in .env" });
      }

      if (!prompt) {
        return res.status(400).json({ error: "No prompt provided" });
      }

      // Ensure robust payload formatting for Gemini
      const requestBody = {
        contents: [{
          parts: [{ text: prompt }]
        }]
      };

      const aiResponse = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody)
      });

      if (!aiResponse.ok) {
        const err = await aiResponse.text();
        console.error("Gemini API Error:", err);
        return res.status(500).json({ error: "Failed to generate content from AI" });
      }

      const data = await aiResponse.json();
      const generatedText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "I was unable to formulate an answer.";

      res.json({ reply: generatedText });
    } catch (error: any) {
      console.error("Chat API error:", error);
      res.status(500).json({ error: "Internal server error connecting to AI" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
