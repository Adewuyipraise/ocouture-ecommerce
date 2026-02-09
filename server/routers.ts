import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { getDb } from "./db";
import { 
  getAllProducts, 
  getProductById, 
  getProductsByCategory, 
  getProductImages,
  getCategories,
  getCartItems,
  addToCart,
  removeFromCart,
  getUserOrders,
  getOrderById,
  getOrderItems,
  getUserAddresses,
  getAddressById,
  getInventory,
} from "./db";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Products
  products: router({
    list: publicProcedure
      .input(z.object({
        limit: z.number().default(50),
        offset: z.number().default(0),
      }))
      .query(async ({ input }) => {
        return getAllProducts(input.limit, input.offset);
      }),

    getById: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return getProductById(input.id);
      }),

    getByCategory: publicProcedure
      .input(z.object({
        categoryId: z.number(),
        limit: z.number().default(20),
        offset: z.number().default(0),
      }))
      .query(async ({ input }) => {
        return getProductsByCategory(input.categoryId, input.limit, input.offset);
      }),

    getImages: publicProcedure
      .input(z.object({ productId: z.number() }))
      .query(async ({ input }) => {
        return getProductImages(input.productId);
      }),
  }),

  // Categories
  categories: router({
    list: publicProcedure
      .query(async () => {
        return getCategories();
      }),
  }),

  // Cart
  cart: router({
    getItems: protectedProcedure
      .query(async ({ ctx }) => {
        return getCartItems(ctx.user.id);
      }),

    addItem: protectedProcedure
      .input(z.object({
        productId: z.number(),
        quantity: z.number().min(1),
      }))
      .mutation(async ({ ctx, input }) => {
        return addToCart(ctx.user.id, input.productId, input.quantity);
      }),

    removeItem: protectedProcedure
      .input(z.object({ cartItemId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        return removeFromCart(input.cartItemId);
      }),
  }),

  // Orders
  orders: router({
    getUserOrders: protectedProcedure
      .query(async ({ ctx }) => {
        return getUserOrders(ctx.user.id);
      }),

    getById: protectedProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ ctx, input }) => {
        const order = await getOrderById(input.id);
        if (!order || order.userId !== ctx.user.id) {
          throw new Error("Order not found or unauthorized");
        }
        return order;
      }),

    getItems: protectedProcedure
      .input(z.object({ orderId: z.number() }))
      .query(async ({ ctx, input }) => {
        const order = await getOrderById(input.orderId);
        if (!order || order.userId !== ctx.user.id) {
          throw new Error("Order not found or unauthorized");
        }
        return getOrderItems(input.orderId);
      }),
  }),

  // Addresses
  addresses: router({
    list: protectedProcedure
      .query(async ({ ctx }) => {
        return getUserAddresses(ctx.user.id);
      }),

    getById: protectedProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ ctx, input }) => {
        const address = await getAddressById(input.id);
        if (!address || address.userId !== ctx.user.id) {
          throw new Error("Address not found or unauthorized");
        }
        return address;
      }),
  }),

  // Inventory
  inventory: router({
    getByProductId: publicProcedure
      .input(z.object({ productId: z.number() }))
      .query(async ({ input }) => {
        return getInventory(input.productId);
      }),
  }),
});

export type AppRouter = typeof appRouter;
