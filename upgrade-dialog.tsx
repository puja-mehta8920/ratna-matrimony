import { Crown, LockKeyhole } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export function UpgradeDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="overflow-hidden rounded-3xl border-gold/30 p-0 sm:max-w-md">
        <div className="bg-cream px-7 pb-5 pt-8 text-center">
          <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-gold-pale text-primary">
            <LockKeyhole className="size-6" />
          </div>
          <DialogHeader>
            <DialogTitle className="font-display text-3xl text-wine-deep">You’ve explored your 2 free profiles</DialogTitle>
            <DialogDescription className="pt-2 leading-6">
              Upgrade to keep discovering compatible matches, unlock contact details and send unlimited messages.
            </DialogDescription>
          </DialogHeader>
        </div>
        <div className="flex flex-col gap-3 px-7 pb-7">
          <Link to="/membership" className="primary-button w-full" onClick={() => onOpenChange(false)}>
            <Crown className="size-4" /> Explore membership plans
          </Link>
          <button type="button" onClick={() => onOpenChange(false)} className="h-10 text-sm font-semibold text-muted-foreground hover:text-primary">
            Continue browsing
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
