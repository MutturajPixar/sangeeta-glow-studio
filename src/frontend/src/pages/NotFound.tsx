import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";

export default function NotFound() {
  return (
    <Layout>
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <div className="mb-6 flex size-20 items-center justify-center rounded-full bg-primary/10">
          <Sparkles className="size-10 text-primary" />
        </div>
        <h1 className="font-display text-5xl font-semibold text-foreground mb-3">
          404
        </h1>
        <p className="font-display text-xl text-muted-foreground mb-2">
          Page not found
        </p>
        <p className="text-muted-foreground font-body text-sm max-w-sm mb-8">
          The page you're looking for doesn't exist. Let's get you back to your
          glow journey.
        </p>
        <Button asChild size="lg" className="font-body">
          <Link to="/" data-ocid="notfound.home_link">
            Back to Home
          </Link>
        </Button>
      </div>
    </Layout>
  );
}
