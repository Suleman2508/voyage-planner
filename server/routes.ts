
import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertBookingSchema, insertPackageSchema } from "@shared/schema";
import { z } from "zod";
import promClient from "prom-client";
import { seedDatabase } from "./seed";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // Seed the database on startup
  seedDatabase().catch(console.error);

  // --- Prometheus Metrics Setup ---
  const register = new promClient.Registry();
  promClient.collectDefaultMetrics({ register });

  const httpRequestDurationMicroseconds = new promClient.Histogram({
    name: 'http_request_duration_seconds',
    help: 'Duration of HTTP requests in seconds',
    labelNames: ['method', 'route', 'status_code'],
    buckets: [0.1, 0.5, 1, 1.5, 2, 5]
  });
  register.registerMetric(httpRequestDurationMicroseconds);

  const httpRequestTotal = new promClient.Counter({
    name: 'http_requests_total',
    help: 'Total number of HTTP requests',
    labelNames: ['method', 'route', 'status_code']
  });
  register.registerMetric(httpRequestTotal);

  // Middleware to track metrics
  app.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
      const duration = Date.now() - start;
      const route = req.route ? req.route.path : req.path;
      
      httpRequestDurationMicroseconds.labels(
        req.method, 
        route, 
        res.statusCode.toString()
      ).observe(duration / 1000);

      httpRequestTotal.labels(
        req.method, 
        route, 
        res.statusCode.toString()
      ).inc();
    });
    next();
  });

  // Metrics Endpoint
  app.get('/metrics', async (req, res) => {
    res.set('Content-Type', register.contentType);
    res.end(await register.metrics());
  });

  // --- API Routes ---

  app.get('/api/packages', async (req, res) => {
    const packages = await storage.getPackages();
    res.json(packages);
  });

  app.get('/api/packages/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ message: "Invalid ID" });
    const pkg = await storage.getPackage(id);
    if (!pkg) return res.status(404).json({ message: "Package not found" });
    res.json(pkg);
  });

  app.post('/api/packages', async (req, res) => {
    try {
      const data = insertPackageSchema.parse(req.body);
      const pkg = await storage.createPackage(data);
      res.status(201).json(pkg);
    } catch (e) {
      if (e instanceof z.ZodError) {
        res.status(400).json(e.errors);
      } else {
        res.status(500).json({ message: "Internal Server Error" });
      }
    }
  });

  app.post('/api/bookings', async (req, res) => {
    try {
      const data = insertBookingSchema.parse(req.body);
      const booking = await storage.createBooking(data);
      res.status(201).json(booking);
    } catch (e) {
      if (e instanceof z.ZodError) {
        res.status(400).json(e.errors);
      } else {
        res.status(500).json({ message: "Internal Server Error" });
      }
    }
  });

  app.get('/api/bookings', async (req, res) => {
    const bookings = await storage.getBookings();
    res.json(bookings);
  });

  return httpServer;
}
