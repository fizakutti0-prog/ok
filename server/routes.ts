import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { generateChatResponse, analyzeImage } from "./services/gemini";
import { insertMessageSchema, insertImageSchema } from "@shared/schema";
import multer from "multer";
import path from "path";
import fs from "fs";

// Configure multer for file uploads
const uploadDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const upload = multer({
  dest: uploadDir,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req: any, file: any, cb: any) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  },
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Get chat messages
  app.get("/api/messages", async (req, res) => {
    try {
      const messages = await storage.getMessages();
      res.json(messages);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch messages" });
    }
  });

  // Send chat message
  app.post("/api/messages", async (req, res) => {
    try {
      const { content, imageId } = req.body;
      
      if (!content && !imageId) {
        return res.status(400).json({ error: "Message content or image is required" });
      }

      // Save user message
      let imageUrl = null;
      if (imageId) {
        const image = await storage.getImageById(imageId);
        if (image) {
          imageUrl = `/api/images/${imageId}`;
        }
      }

      if (content) {
        await storage.createMessage({
          content,
          sender: "user",
          imageUrl,
        });
      }

      // Generate AI response
      let imageData = null;
      if (imageId) {
        const image = await storage.getImageById(imageId);
        if (image) {
          const imagePath = path.join(uploadDir, image.filename);
          if (fs.existsSync(imagePath)) {
            const imageBuffer = fs.readFileSync(imagePath);
            imageData = {
              data: imageBuffer.toString("base64"),
              mimeType: image.mimeType,
            };
          }
        }
      }

      const aiResponse = await generateChatResponse(content || "I sent you an image", imageData || undefined);
      
      // Save AI response
      const aiMessage = await storage.createMessage({
        content: aiResponse.message,
        sender: "ai",
      });

      res.json({ 
        userMessage: content ? {
          content,
          sender: "user",
          imageUrl,
          timestamp: new Date(),
        } : null,
        aiMessage,
        error: aiResponse.error,
      });
    } catch (error) {
      console.error("Chat error:", error);
      res.status(500).json({ error: "Failed to process message" });
    }
  });

  // Clear chat history
  app.delete("/api/messages", async (req, res) => {
    try {
      await storage.clearMessages();
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to clear messages" });
    }
  });

  // Upload image
  app.post("/api/images", upload.single("image"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No image file provided" });
      }

      const image = await storage.createImage({
        filename: req.file.filename,
        originalName: req.file.originalname,
        mimeType: req.file.mimetype,
        size: req.file.size.toString(),
      });

      res.json(image);
    } catch (error) {
      console.error("Upload error:", error);
      res.status(500).json({ error: "Failed to upload image" });
    }
  });

  // Get uploaded images
  app.get("/api/images", async (req, res) => {
    try {
      const images = await storage.getImages();
      res.json(images);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch images" });
    }
  });

  // Get next image from pic folder
  app.get("/api/pic-images/next", async (req, res) => {
    try {
      const picDir = path.join(process.cwd(), "pic");
      if (!fs.existsSync(picDir)) {
        return res.status(404).json({ error: "Pic folder not found" });
      }

      const files = fs.readdirSync(picDir).filter(file => {
        const ext = path.extname(file).toLowerCase();
        return ['.jpg', '.jpeg', '.png', '.gif', '.webp'].includes(ext);
      });

      if (files.length === 0) {
        return res.status(404).json({ error: "No images found in pic folder" });
      }

      // Get used images from storage to track which ones have been sent
      const usedImages = await storage.getUsedPicImages();
      const availableImages = files.filter(file => !usedImages.includes(file));
      
      let nextImage;
      if (availableImages.length === 0) {
        // All images used, start over
        await storage.clearUsedPicImages();
        nextImage = files[0];
      } else {
        nextImage = availableImages[0];
      }

      // Copy image to uploads and create record
      const sourcePath = path.join(picDir, nextImage);
      const destFilename = `pic_${Date.now()}_${nextImage}`;
      const destPath = path.join(uploadDir, destFilename);
      
      fs.copyFileSync(sourcePath, destPath);
      
      // Get file stats
      const stats = fs.statSync(destPath);
      const ext = path.extname(nextImage).toLowerCase();
      const mimeType = ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' :
                       ext === '.png' ? 'image/png' :
                       ext === '.gif' ? 'image/gif' :
                       ext === '.webp' ? 'image/webp' : 'image/jpeg';

      const image = await storage.createImage({
        filename: destFilename,
        originalName: nextImage,
        mimeType: mimeType,
        size: stats.size.toString(),
      });

      await storage.addUsedPicImage(nextImage);

      res.json(image);
    } catch (error) {
      console.error("Pic image error:", error);
      res.status(500).json({ error: "Failed to get pic image" });
    }
  });

  // Serve image files
  app.get("/api/images/:id", async (req, res) => {
    try {
      const image = await storage.getImageById(req.params.id);
      if (!image) {
        return res.status(404).json({ error: "Image not found" });
      }

      const imagePath = path.join(uploadDir, image.filename);
      if (!fs.existsSync(imagePath)) {
        return res.status(404).json({ error: "Image file not found" });
      }

      res.setHeader("Content-Type", image.mimeType);
      res.sendFile(imagePath);
    } catch (error) {
      res.status(500).json({ error: "Failed to serve image" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
