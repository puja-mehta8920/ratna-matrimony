import { Heart, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { Logo } from "@/components/logo";

export function SiteFooter() {
  return (
    <footer className="bg-wine-deep text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1.2fr] lg:px-8">
        <div>
          <Logo inverse />
          <p className="mt-5 max-w-sm text-sm leading-7 text-cream/70">A thoughtful matrimonial experience for people looking for a genuine partnership, built on shared values and meaningful conversation.</p>
          <p className="mt-4 flex items-center gap-2 text-xs text-gold-light"><Heart className="size-3.5 fill-current" /> Made for new beginnings</p>
        </div>
        <div>
          <h2 className="text-sm font-bold text-gold-light">Explore</h2>
          <div className="mt-4 flex flex-col gap-3 text-sm text-cream/75">
            <Link to="/about" className="hover:text-cream">About us</Link>
            <Link to="/matches" className="hover:text-cream">Browse matches</Link>
            <Link to="/membership" className="hover:text-cream">Membership plans</Link>
            <Link to="/register" className="hover:text-cream">Create account</Link>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-bold text-gold-light">Information</h2>
          <div className="mt-4 flex flex-col gap-3 text-sm text-cream/75">
            <Link to="/contact" className="hover:text-cream">Contact us</Link>
            <Link to="/privacy" className="hover:text-cream">Privacy policy</Link>
            <Link to="/terms" className="hover:text-cream">Terms & conditions</Link>
            <Link to="/login" className="hover:text-cream">Member login</Link>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-bold text-gold-light">Get in touch</h2>
          <div className="mt-4 space-y-4 text-sm leading-6 text-cream/75">
            <a href="tel:+919818877983" className="flex items-center gap-3 hover:text-cream"><Phone className="size-4 shrink-0 text-gold" /> +91 98188 77983</a>
            <a href="mailto:info@ratnamatrimony.com" className="flex items-center gap-3 break-all hover:text-cream"><Mail className="size-4 shrink-0 text-gold" /> info@ratnamatrimony.com</a>
            <p className="flex gap-3"><MapPin className="mt-1 size-4 shrink-0 text-gold" /> Plot no 1, Ring Road,<br />New Delhi – 110024</p>
          </div>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-cream/55 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 shadiwebsite. All rights reserved.</p>
          <p>Profiles and transactions on this demo are illustrative.</p>
        </div>
      </div>
    </footer>
  );
}
