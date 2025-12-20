import NextAuth from "next-auth";

declare module "next-auth" {
  interface User {
    role?: "user" | "admin" | "seller";
  }

  interface Session {
    user: {
      role?: "user" | "admin" | "seller";
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: "user" | "admin" | "seller";
  }
}