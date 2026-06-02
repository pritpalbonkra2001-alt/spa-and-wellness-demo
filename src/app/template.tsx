import { PageTransition } from "@/components/layout/PageTransition";

/**
 * App Router template — unlike layout.tsx, this re-mounts on every navigation,
 * giving each route a smooth enter transition.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
