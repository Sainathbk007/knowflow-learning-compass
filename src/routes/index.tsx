import { createFileRoute, redirect } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";

// The learner dashboard is the home of the app; "/" forwards there.
export const Route = createFileRoute("/")({
  head: () => pageHead("Home", "Know Flow AI — one adaptive learning agent for your whole study journey."),
  beforeLoad: () => {
    throw redirect({ to: "/dashboard" });
  },
});
