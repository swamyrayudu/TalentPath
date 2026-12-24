interface UserSession {
  id?: string;
  name?: string;
  email?: string;
  image?: string;
  role?: string;
  emailVerified?: boolean | string | null;
}
import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
import { DrizzleAdapter } from '@auth/drizzle-adapter';
import { db } from './db';
import { users } from './db/schema';
import { eq } from 'drizzle-orm';

// Side effect import to initialize the background worker only in development
if (process.env.NODE_ENV !== 'production') {
  import('./email-worker')
    .then(() => console.log('[Worker] Worker imported successfully in development'))
    .catch((err) => console.error('[Worker] Error loading worker:', err));
}

/**
 * NextAuth Configuration
 * 
 * PERFORMANCE OPTIMIZATIONS:
 * - JWT callback only fetches from DB on initial sign-in (not every request)
 * - Role and user data cached in JWT token
 * - Session provider configured with refetch interval to prevent excessive API calls
 * - Manual session updates supported via trigger='update' for role changes
 */
export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: DrizzleAdapter(db),
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      allowDangerousEmailAccountLinking: true,
    }),
  ],
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
    updateAge: 7 * 24 * 60 * 60, // Only update session every 7 days (reduced from 24h)
  },
  // Disable unnecessary redirects and session checks
  useSecureCookies: process.env.NODE_ENV === 'production',
  callbacks: {
    async jwt({ token, user, trigger }) {
      // Initial sign in - store user data in token
      if (user) {
        token.id = user.id;
        token.email = user.email;
        token.name = user.name;
        token.picture = user.image;
        
        // Fetch role only on initial sign-in and update last login time
        if (token.email) {
          // Update last login time
          await db.update(users)
            .set({ lastLoginAt: new Date() })
            .where(eq(users.email, token.email as string));
          
          const dbUser = await db.query.users.findFirst({
            where: eq(users.email, token.email as string),
            columns: {
              role: true,
              emailVerified: true,
            },
          });
          
          if (dbUser) {
            token.role = dbUser.role;
            token.emailVerified = dbUser.emailVerified;
          }
        }
      }

      // Manual session update (e.g., role change): read the role again from the database.
      // Never copy what the browser sends, or anyone could claim another email or the admin role.
      if (trigger === 'update' && token.email) {
        const dbUser = await db.query.users.findFirst({
          where: eq(users.email, token.email as string),
          columns: { role: true, emailVerified: true },
        });
        if (dbUser) {
          token.role = dbUser.role;
          token.emailVerified = dbUser.emailVerified;
        }
        return token;
      }

      // Only refetch from DB if token doesn't have role (backward compatibility)
      // or if explicitly requested via trigger
      if (!token.role && token.email) {
        const dbUser = await db.query.users.findFirst({
          where: eq(users.email, token.email as string),
          columns: {
            id: true,
            name: true,
            email: true,
            image: true,
            role: true,
            emailVerified: true,
          },
        });

        if (dbUser) {
          token.id = dbUser.id;
          token.name = dbUser.name;
          token.email = dbUser.email;
          token.picture = dbUser.image;
          token.role = dbUser.role;
          token.emailVerified = dbUser.emailVerified;
        }
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        const userSession = session.user as UserSession;
        userSession.id = token.id as string;
        userSession.name = token.name as string;
        userSession.email = token.email as string;
        userSession.image = token.picture as string;
        userSession.role = typeof token.role === 'string' ? token.role : 'user';
        userSession.emailVerified = typeof token.emailVerified === 'boolean' || typeof token.emailVerified === 'string' || token.emailVerified === null
          ? token.emailVerified
          : null;
      }
      return session;
    },
  },
  events: {
    async createUser({ user }) {
      if (user.email) {
        try {
          if (process.env.NODE_ENV === 'production') {
            const { sendWelcomeEmail } = await import('./mail');
            await sendWelcomeEmail(user.email, user.name || 'User');
            console.log(`[NextAuth Event] Successfully sent welcome email directly to user: ${user.email}`);
          } else {
            const { emailQueue } = await import('./email-queue');
            await emailQueue.add('sendWelcomeEmail', {
              email: user.email,
              name: user.name || 'User',
            });
            console.log(`[NextAuth Event] Successfully queued welcome email job for user: ${user.email}`);
          }
        } catch (error) {
          console.error('[NextAuth Event] Failed to send/queue welcome email:', error);
        }
      }
    },
  },
  pages: {
    signIn: '/',
  },
});

