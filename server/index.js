import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS & JSON parsing
app.use(cors({ origin: "*" }));
app.use(express.json());

// IP-Based Rate Limiting to Prevent Form Spamming (Max 5 requests per 15 minutes per IP)
const contactRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes window
  max: 5, // Limit each IP to 5 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: "Too many architectural inquiry requests from this IP. Please try again after 15 minutes.",
  },
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "online", timestamp: new Date().toISOString() });
});

// Contact Form Handler Route
app.post("/api/contact", contactRateLimiter, async (req, res) => {
  const { name, email, phone, message, userAgent } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      error: "Missing required fields: Name, Email, and Message are mandatory.",
    });
  }

  const googleScriptUrl = process.env.GOOGLE_SCRIPT_URL || process.env.VITE_GOOGLE_SCRIPT_URL;

  try {
    if (googleScriptUrl) {
      // Forward payload to Google Sheets Apps Script Web App
      const googleResponse = await fetch(googleScriptUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone: phone || "Not Provided",
          message,
          userAgent: userAgent || req.headers["user-agent"] || "Unknown",
          ip: req.ip || req.headers["x-forwarded-for"] || "Unknown",
        }),
      });

      const responseText = await googleResponse.text();
      console.log(`[Backend Dispatch] Sent to Google Sheet. Status: ${googleResponse.status}`);

      return res.status(200).json({
        success: true,
        message: "Inquiry successfully recorded in Google Sheets database.",
        details: responseText,
      });
    } else {
      console.log("[Backend Dispatch Simulation] GOOGLE_SCRIPT_URL not configured. Form payload received:", {
        name,
        email,
        phone,
        message,
      });

      return res.status(200).json({
        success: true,
        message: "Inquiry received locally (Configure GOOGLE_SCRIPT_URL in .env for sheet sync).",
      });
    }
  } catch (error) {
    console.error("[Backend Dispatch Error]:", error);
    return res.status(500).json({
      success: false,
      error: "Failed to dispatch inquiry to storage endpoint.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`⚡ Miraii Express Backend running on http://localhost:${PORT}`);
  console.log(`🛡️  Rate Limiter active: max 5 form submissions per 15 minutes per IP.`);
});
