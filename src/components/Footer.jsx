import { ArrowUp } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-12 px-6 bg-card relative border-t border-border mt-12 pt-8">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Left Side - Copyright */}
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} GauravJat.co. All rights reserved.
        </p>

        {/* Center - Links */}
        <div className="flex gap-6 text-sm text-muted-foreground">
          <a
            href="/terms"
            className="hover:text-primary transition-colors"
          >
            Terms & Conditions
          </a>
          <a
            href="/privacy"
            className="hover:text-primary transition-colors"
          >
            Privacy Policy
          </a>
          <a
            href="/contact"
            className="hover:text-primary transition-colors"
          >
            Contact
          </a>
        </div>

        {/* Right Side - Back to Top */}
        <a
          href="#hero"
          className="p-2 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors"
        >
          <ArrowUp size={20} />
        </a>
      </div>
    </footer>
  );
};
