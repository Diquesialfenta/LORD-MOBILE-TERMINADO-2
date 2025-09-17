import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import { handleContactPost } from "./routes/contact";

// Monkey-patch express route registration to log paths and catch bad patterns
try {
  const originalGet = (express as any).application.get;
  const originalPost = (express as any).application.post;
  const originalUse = (express as any).application.use;

  (express as any).application.get = function (path: any, ...rest: any[]) {
    try {
      console.log('[REGISTER] GET', path);
    } catch (e) {
      console.error('[REGISTER_LOG_ERROR] GET', e);
    }
    return originalGet.call(this, path, ...rest);
  };

  (express as any).application.post = function (path: any, ...rest: any[]) {
    try {
      console.log('[REGISTER] POST', path);
    } catch (e) {
      console.error('[REGISTER_LOG_ERROR] POST', e);
    }
    return originalPost.call(this, path, ...rest);
  };

  (express as any).application.use = function (path: any, ...rest: any[]) {
    try {
      // 'use' can be called with a function only or path+handler
      if (typeof path === 'string' || Array.isArray(path)) {
        console.log('[REGISTER] USE', path);
      }
    } catch (e) {
      console.error('[REGISTER_LOG_ERROR] USE', e);
    }
    return originalUse.call(this, path, ...rest);
  };
} catch (e) {
  console.error('[MONKEY_PATCH_ERROR]', e);
}

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  try {
    app.get("/api/ping", (_req, res) => {
      const ping = process.env.PING_MESSAGE ?? "ping";
      res.json({ message: ping });
    });
  } catch (err) {
    console.error('[ROUTE_REGISTER_ERROR] /api/ping', err);
  }

  try {
    app.get("/api/demo", handleDemo);
  } catch (err) {
    console.error('[ROUTE_REGISTER_ERROR] /api/demo', err);
  }

  // Contact endpoint
  try {
    app.post("/api/contact", handleContactPost);
  } catch (err) {
    console.error('[ROUTE_REGISTER_ERROR] /api/contact', err);
  }

  return app;
}
