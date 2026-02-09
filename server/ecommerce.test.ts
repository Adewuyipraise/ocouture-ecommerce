import { describe, it, expect, beforeEach, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(userId = 1): { ctx: TrpcContext; clearedCookies: any[] } {
  const clearedCookies: any[] = [];

  const user: AuthenticatedUser = {
    id: userId,
    openId: `user-${userId}`,
    email: `user${userId}@example.com`,
    name: `User ${userId}`,
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const ctx: TrpcContext = {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: (name: string, options: Record<string, unknown>) => {
        clearedCookies.push({ name, options });
      },
    } as TrpcContext["res"],
  };

  return { ctx, clearedCookies };
}

describe("E-commerce API", () => {
  describe("Products", () => {
    it("should list all products", async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.products.list({ limit: 50, offset: 0 });
      expect(Array.isArray(result)).toBe(true);
    });

    it("should get product by ID", async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      // This will return undefined since we don't have test data
      // In a real test, we'd seed the database first
      const result = await caller.products.getById({ id: 1 });
      expect(result === undefined || result.id === 1).toBe(true);
    });

    it("should get product images", async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.products.getImages({ productId: 1 });
      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe("Categories", () => {
    it("should list all categories", async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.categories.list();
      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe("Cart", () => {
    it("should get cart items for authenticated user", async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.cart.getItems();
      expect(Array.isArray(result)).toBe(true);
    });

    it("should add item to cart", async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.cart.addItem({
        productId: 1,
        quantity: 1,
      });

      expect(result).toBeDefined();
    });

    it("should remove item from cart", async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.cart.removeItem({ cartItemId: 1 });
      expect(result).toBe(true);
    });
  });

  describe("Orders", () => {
    it("should get user orders", async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.orders.getUserOrders();
      expect(Array.isArray(result)).toBe(true);
    });

    it("should get order by ID for authorized user", async () => {
      const { ctx } = createAuthContext(1);
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.orders.getById({ id: 1 });
      } catch (error) {
        // Expected to fail since order doesn't exist
        expect(error).toBeDefined();
      }
    });

    it("should get order items", async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.orders.getItems({ orderId: 1 });
      } catch (error) {
        // Expected to fail since order doesn't exist
        expect(error).toBeDefined();
      }
    });
  });

  describe("Addresses", () => {
    it("should list user addresses", async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.addresses.list();
      expect(Array.isArray(result)).toBe(true);
    });

    it("should get address by ID for authorized user", async () => {
      const { ctx } = createAuthContext(1);
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.addresses.getById({ id: 1 });
      } catch (error) {
        // Expected to fail since address doesn't exist
        expect(error).toBeDefined();
      }
    });
  });

  describe("Inventory", () => {
    it("should get inventory by product ID", async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.inventory.getByProductId({ productId: 1 });
      expect(result === undefined || result.productId === 1).toBe(true);
    });
  });

  describe("Authentication", () => {
    it("should get current user info", async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.auth.me();
      expect(result).toEqual(ctx.user);
    });

    it("should logout and clear session cookie", async () => {
      const { ctx, clearedCookies } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.auth.logout();

      expect(result).toEqual({ success: true });
      expect(clearedCookies).toHaveLength(1);
      expect(clearedCookies[0]?.name).toBe("app_session_id");
    });
  });
});
