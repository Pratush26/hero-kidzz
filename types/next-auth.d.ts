import NextAuth from "next-auth";

declare module "next-auth" {
  interface User {
    role?: "employee" | "seller" | "customer" | "admin";
  }

  interface Session {
    user: {
      role?: "employee" | "seller" | "customer" | "admin";
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: "employee" | "seller" | "customer" | "admin";
  }
}