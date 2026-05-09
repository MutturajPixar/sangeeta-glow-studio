import { Separator } from "@/components/ui/separator";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer className="bg-card border-t border-border">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <img
                src="/assets/generated/studio-logo.dim_200x200.png"
                alt="Sangeeta Glow Studio"
                className="size-10 rounded-full object-cover"
              />
              <div>
                <div className="font-display text-base font-semibold text-foreground">
                  Sangeeta Glow Studio
                </div>
                <div className="text-xs text-muted-foreground font-body">
                  by Sangeeta Kareli
                </div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground font-body leading-relaxed">
              Enhancing Beauty. Empowering You.
              <br />
              Professional beauty services with experienced beauticians
              dedicated to your glow.
            </p>
            <div className="flex items-center gap-3 mt-1">
              <a
                href="https://instagram.com"
                aria-label="Instagram"
                className="size-8 rounded-full bg-muted/60 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-smooth"
              >
                <Instagram className="size-4" />
              </a>
              <a
                href="https://facebook.com"
                aria-label="Facebook"
                className="size-8 rounded-full bg-muted/60 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-smooth"
              >
                <Facebook className="size-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">
              Quick Links
            </h3>
            <nav className="flex flex-col gap-2">
              {[
                { label: "Our Services", href: "/services" },
                { label: "Book Appointment", href: "/book" },
                { label: "My Appointments", href: "/appointments" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm text-muted-foreground hover:text-primary font-body transition-colors duration-200"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">
              Contact Us
            </h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2 text-sm text-muted-foreground font-body">
                <MapPin className="size-4 text-primary mt-0.5 shrink-0" />
                <span>Contact us for studio location details</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground font-body">
                <Phone className="size-4 text-primary shrink-0" />
                <a
                  href="tel:+919876543210"
                  className="hover:text-primary transition-colors duration-200"
                >
                  +91 98765 43210
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground font-body">
                <Mail className="size-4 text-primary shrink-0" />
                <a
                  href="mailto:hello@sangeetaglowstudio.com"
                  className="hover:text-primary transition-colors duration-200"
                >
                  hello@sangeetaglowstudio.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-border" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground font-body">
          <span>© {year} Sangeeta Glow Studio. All rights reserved.</span>
          <span>
            Built with love using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
