import { withAuth } from "next-auth/middleware";

// Protect everything under /dashboard
export default withAuth({
  // Redirect to login if not authenticated
  pages: {
    signIn: "/auth/login",
  },
});

// Only run this middleware on these routes
export const config = {
  matcher: ["/dashboard/:path*", "/api/protected/:path*"],
};
