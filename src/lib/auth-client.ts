import { createAuthClient } from "better-auth/react";
// The browser and auth route share the same deployment origin. Let Better Auth
// use that origin instead of a server-only env var or a localhost fallback.
export const authClient = createAuthClient();

export const { signIn, signUp, useSession } = authClient;
