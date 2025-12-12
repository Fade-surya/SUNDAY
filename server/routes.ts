import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { insertProductSchema, insertOrderSchema, insertCategorySchema, insertAdminSchema, loginSchema } from "@shared/schema";

const JWT_SECRET = process.env.SESSION_SECRET || "sunday-secret-key";
const ADMIN_EMAIL = "assooryamsu80@gmail.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";

// Middleware to verify admin token
function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { email: string; id: string };
    (req as any).admin = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
}

// Initialize primary admin
async function initializePrimaryAdmin() {
  const existingAdmin = await storage.getAdminByEmail(ADMIN_EMAIL);
  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);
    await storage.createAdmin({
      email: ADMIN_EMAIL,
      password: hashedPassword,
      name: "Primary Admin",
      isPrimary: true,
    });
    console.log("Primary admin created");
  }
}

// Initialize default categories
async function initializeCategories() {
  const existingCategories = await storage.getCategories();
  if (existingCategories.length === 0) {
    const defaultCategories = [
      { name: "Clothing", slug: "clothing", icon: "shirt" },
      { name: "Accessories", slug: "accessories", icon: "watch" },
      { name: "Electronics", slug: "electronics", icon: "smartphone" },
      { name: "Home & Living", slug: "home", icon: "gift" },
    ];
    for (const cat of defaultCategories) {
      await storage.createCategory(cat);
    }
    console.log("Default categories created");
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Initialize data
  await initializePrimaryAdmin();
  await initializeCategories();

  // ===== PUBLIC ROUTES =====

  // Get all products
  app.get("/api/products", async (req, res) => {
    try {
      const { featured, limit, sort } = req.query;
      let products = await storage.getProducts();
      
      if (featured === "true") {
        products = products.filter(p => p.featured);
      }
      
      if (sort === "newest") {
        products.sort((a, b) => {
          const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
          const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
          return dateB - dateA;
        });
      }
      
      if (limit) {
        products = products.slice(0, parseInt(limit as string));
      }
      
      res.json(products);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch products" });
    }
  });

  // Get single product
  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.getProduct(req.params.id);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch product" });
    }
  });

  // Get all categories
  app.get("/api/categories", async (req, res) => {
    try {
      const categories = await storage.getCategories();
      res.json(categories);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch categories" });
    }
  });

  // Create order (public)
  app.post("/api/orders", async (req, res) => {
    try {
      const parsed = insertOrderSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid order data", errors: parsed.error.errors });
      }
      const order = await storage.createOrder(parsed.data);
      res.status(201).json(order);
    } catch (error) {
      res.status(500).json({ message: "Failed to create order" });
    }
  });

  // ===== ADMIN AUTH ROUTES =====

  // Admin login
  app.post("/api/admin/login", async (req, res) => {
    try {
      const parsed = loginSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid credentials" });
      }

      const { email, password } = parsed.data;
      const admin = await storage.getAdminByEmail(email);
      
      if (!admin) {
        return res.status(401).json({ message: "Invalid email or password" });
      }

      const isValid = await bcrypt.compare(password, admin.password);
      if (!isValid) {
        return res.status(401).json({ message: "Invalid email or password" });
      }

      const token = jwt.sign(
        { id: admin.id, email: admin.email },
        JWT_SECRET,
        { expiresIn: "24h" }
      );

      res.json({
        token,
        email: admin.email,
        name: admin.name,
        isPrimary: admin.isPrimary,
      });
    } catch (error) {
      res.status(500).json({ message: "Login failed" });
    }
  });

  // ===== ADMIN PROTECTED ROUTES =====

  // Get all orders (admin)
  app.get("/api/admin/orders", authMiddleware, async (req, res) => {
    try {
      const orders = await storage.getOrders();
      res.json(orders);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch orders" });
    }
  });

  // Update order status
  app.patch("/api/admin/orders/:id", authMiddleware, async (req, res) => {
    try {
      const { status } = req.body;
      const order = await storage.updateOrderStatus(req.params.id, status);
      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }
      res.json(order);
    } catch (error) {
      res.status(500).json({ message: "Failed to update order" });
    }
  });

  // Create product (admin)
  app.post("/api/admin/products", authMiddleware, async (req, res) => {
    try {
      const parsed = insertProductSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid product data", errors: parsed.error.errors });
      }
      const product = await storage.createProduct(parsed.data);
      res.status(201).json(product);
    } catch (error) {
      res.status(500).json({ message: "Failed to create product" });
    }
  });

  // Update product (admin)
  app.put("/api/admin/products/:id", authMiddleware, async (req, res) => {
    try {
      const product = await storage.updateProduct(req.params.id, req.body);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      res.status(500).json({ message: "Failed to update product" });
    }
  });

  // Delete product (admin)
  app.delete("/api/admin/products/:id", authMiddleware, async (req, res) => {
    try {
      await storage.deleteProduct(req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete product" });
    }
  });

  // Get all admins
  app.get("/api/admin/admins", authMiddleware, async (req, res) => {
    try {
      const admins = await storage.getAdmins();
      // Don't return passwords
      const safeAdmins = admins.map(({ password, ...admin }) => admin);
      res.json(safeAdmins);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch admins" });
    }
  });

  // Create admin (only primary admin)
  app.post("/api/admin/admins", authMiddleware, async (req, res) => {
    try {
      const currentAdmin = await storage.getAdminByEmail((req as any).admin.email);
      if (!currentAdmin?.isPrimary) {
        return res.status(403).json({ message: "Only primary admin can create admins" });
      }

      const parsed = insertAdminSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid admin data", errors: parsed.error.errors });
      }

      const existing = await storage.getAdminByEmail(parsed.data.email);
      if (existing) {
        return res.status(400).json({ message: "Email already exists" });
      }

      const hashedPassword = await bcrypt.hash(parsed.data.password, 10);
      const admin = await storage.createAdmin({
        ...parsed.data,
        password: hashedPassword,
        isPrimary: false,
      });

      const { password, ...safeAdmin } = admin;
      res.status(201).json(safeAdmin);
    } catch (error) {
      res.status(500).json({ message: "Failed to create admin" });
    }
  });

  // Delete admin (only primary admin)
  app.delete("/api/admin/admins/:id", authMiddleware, async (req, res) => {
    try {
      const currentAdmin = await storage.getAdminByEmail((req as any).admin.email);
      if (!currentAdmin?.isPrimary) {
        return res.status(403).json({ message: "Only primary admin can delete admins" });
      }

      const adminToDelete = await storage.getAdmin(req.params.id);
      if (!adminToDelete) {
        return res.status(404).json({ message: "Admin not found" });
      }

      if (adminToDelete.isPrimary) {
        return res.status(400).json({ message: "Cannot delete primary admin" });
      }

      await storage.deleteAdmin(req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete admin" });
    }
  });

  return httpServer;
}
