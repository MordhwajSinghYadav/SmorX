import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema, insertServiceRequestSchema, insertChatMessageSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission
  app.post("/api/contacts", async (req, res) => {
    try {
      const contactData = insertContactSchema.parse(req.body);
      const contact = await storage.createContact(contactData);
      res.json({ success: true, contact });
    } catch (error) {
      console.error("Contact creation error:", error);
      res.status(400).json({ 
        success: false, 
        error: error instanceof z.ZodError ? error.issues : "Invalid contact data" 
      });
    }
  });

  // Get all contacts
  app.get("/api/contacts", async (req, res) => {
    try {
      const contacts = await storage.getContacts();
      res.json(contacts);
    } catch (error) {
      console.error("Get contacts error:", error);
      res.status(500).json({ error: "Failed to fetch contacts" });
    }
  });

  // Service request submission
  app.post("/api/service-requests", async (req, res) => {
    try {
      const requestData = insertServiceRequestSchema.parse(req.body);
      const serviceRequest = await storage.createServiceRequest(requestData);
      res.json({ success: true, serviceRequest });
    } catch (error) {
      console.error("Service request creation error:", error);
      res.status(400).json({ 
        success: false, 
        error: error instanceof z.ZodError ? error.issues : "Invalid service request data" 
      });
    }
  });

  // Get all service requests
  app.get("/api/service-requests", async (req, res) => {
    try {
      const requests = await storage.getServiceRequests();
      res.json(requests);
    } catch (error) {
      console.error("Get service requests error:", error);
      res.status(500).json({ error: "Failed to fetch service requests" });
    }
  });

  // Chat message handling
  app.post("/api/chat", async (req, res) => {
    try {
      const { sessionId, message } = req.body;
      
      // Store user message
      await storage.createChatMessage({
        sessionId,
        message,
        isBot: false
      });

      // Generate AI response (mock implementation)
      const aiResponse = generateAIResponse(message);
      
      // Store AI response
      await storage.createChatMessage({
        sessionId,
        message: aiResponse,
        isBot: true
      });

      res.json({ success: true, response: aiResponse });
    } catch (error) {
      console.error("Chat error:", error);
      res.status(500).json({ error: "Failed to process chat message" });
    }
  });

  // Get chat messages for a session
  app.get("/api/chat/:sessionId", async (req, res) => {
    try {
      const { sessionId } = req.params;
      const messages = await storage.getChatMessages(sessionId);
      res.json(messages);
    } catch (error) {
      console.error("Get chat messages error:", error);
      res.status(500).json({ error: "Failed to fetch chat messages" });
    }
  });

  // Demo endpoints for interactive features
  app.post("/api/demo/image-analysis", async (req, res) => {
    try {
      // Mock image analysis response
      const analysis = {
        objects: [
          { name: "Car (Vehicle)", confidence: 94.2 },
          { name: "Road", confidence: 87.8 },
          { name: "Building", confidence: 76.5 },
          { name: "Tree", confidence: 68.9 }
        ],
        success: true
      };
      res.json(analysis);
    } catch (error) {
      res.status(500).json({ error: "Image analysis failed" });
    }
  });

  app.post("/api/demo/text-analysis", async (req, res) => {
    try {
      const { text } = req.body;
      // Mock text analysis response
      const analysis = {
        sentiment: determineSentiment(text),
        confidence: Math.random() * 20 + 80, // 80-100%
        topics: extractTopics(text),
        success: true
      };
      res.json(analysis);
    } catch (error) {
      res.status(500).json({ error: "Text analysis failed" });
    }
  });

  app.post("/api/demo/prediction", async (req, res) => {
    try {
      // Mock prediction response
      const prediction = {
        accuracy: Math.random() * 5 + 95, // 95-100%
        confidence: Math.random() * 10 + 90, // 90-100%
        dataPoints: generatePredictionData(),
        success: true
      };
      res.json(prediction);
    } catch (error) {
      res.status(500).json({ error: "Prediction failed" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

// Helper functions for AI responses
function generateAIResponse(message: string): string {
  const responses = {
    greeting: "Hello! I'm Y-morX AI Assistant. How can I help you with our AI services today?",
    services: "We offer machine learning, neural networks, computer vision, NLP, predictive analytics, and process automation. Which area interests you most?",
    pricing: "Our pricing is customized based on your specific needs and project scope. Would you like to schedule a consultation to discuss your requirements?",
    industries: "We serve automotive, healthcare, manufacturing, finance, retail, energy, and security industries. What industry are you in?",
    demo: "I'd be happy to show you a demo! You can try our interactive demos above or schedule a personalized demonstration. What would you prefer?",
    contact: "You can reach us at outreach@smorx.ai or call +91 8081259071. Would you like me to connect you with our sales team?",
    default: "I understand you're interested in our AI solutions. Could you tell me more about your specific needs or which service area you'd like to explore?"
  };

  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
    return responses.greeting;
  }
  if (lowerMessage.includes('service') || lowerMessage.includes('offer')) {
    return responses.services;
  }
  if (lowerMessage.includes('price') || lowerMessage.includes('cost')) {
    return responses.pricing;
  }
  if (lowerMessage.includes('industry') || lowerMessage.includes('sector')) {
    return responses.industries;
  }
  if (lowerMessage.includes('demo') || lowerMessage.includes('show')) {
    return responses.demo;
  }
  if (lowerMessage.includes('contact') || lowerMessage.includes('reach')) {
    return responses.contact;
  }
  
  return responses.default;
}

function determineSentiment(text: string): string {
  const positive = ['good', 'great', 'excellent', 'amazing', 'wonderful', 'fantastic', 'love', 'like', 'best', 'awesome'];
  const negative = ['bad', 'terrible', 'awful', 'hate', 'dislike', 'worst', 'horrible', 'disappointing'];
  
  const lowerText = text.toLowerCase();
  const positiveCount = positive.filter(word => lowerText.includes(word)).length;
  const negativeCount = negative.filter(word => lowerText.includes(word)).length;
  
  if (positiveCount > negativeCount) return 'Positive';
  if (negativeCount > positiveCount) return 'Negative';
  return 'Neutral';
}

function extractTopics(text: string): string[] {
  const topics = ['AI', 'Machine Learning', 'Technology', 'Business', 'Innovation', 'Automation', 'Data', 'Analytics'];
  const lowerText = text.toLowerCase();
  
  return topics.filter(topic => 
    lowerText.includes(topic.toLowerCase()) || 
    lowerText.includes(topic.replace(' ', '').toLowerCase())
  ).slice(0, 3);
}

function generatePredictionData(): number[] {
  return Array.from({ length: 8 }, (_, i) => {
    const baseValue = 50 + Math.random() * 30;
    const trend = i * 5;
    return Math.round(baseValue + trend + (Math.random() - 0.5) * 10);
  });
}
