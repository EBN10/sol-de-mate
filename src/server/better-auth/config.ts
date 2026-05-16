import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";

import { env } from "~/env";
import { db } from "~/server/db";

const googleClientId = env.BETTER_AUTH_GOOGLE_CLIENT_ID;
const googleClientSecret = env.BETTER_AUTH_GOOGLE_CLIENT_SECRET;

export const isGoogleAuthEnabled =
  !!googleClientId && !!googleClientSecret;

const socialProviders = isGoogleAuthEnabled
  ? {
      google: {
        clientId: googleClientId!,
        clientSecret: googleClientSecret!,
        redirectURI: `${env.BETTER_AUTH_URL}/api/auth/callback/google`,
      },
    }
  : undefined;

export const auth = betterAuth({
  baseURL: env.BETTER_AUTH_URL,
  database: drizzleAdapter(db, {
    provider: "pg", // or "pg" or "mysql"
  }),
  ...(socialProviders ? { socialProviders } : {}),
  plugins: [nextCookies()],
});

export type Session = typeof auth.$Infer.Session;
