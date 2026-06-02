"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { MEMBERSHIPS } from "@/lib/constants";
import { cn, formatPrice } from "@/lib/utils";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

export function PricingTiers() {
  const [annual, setAnnual] = useState(false);

  return (
    <div>
      {/* Toggle */}
      <div className="mb-14 flex items-center justify-center gap-4">
        <span
          className={cn(
            "text-xs uppercase tracking-nav transition-colors",
            !annual ? "text-cocoa" : "text-taupe",
          )}
        >
          Monthly
        </span>
        <Switch
          checked={annual}
          onCheckedChange={setAnnual}
          aria-label="Toggle annual billing"
        />
        <span
          className={cn(
            "text-xs uppercase tracking-nav transition-colors",
            annual ? "text-cocoa" : "text-taupe",
          )}
        >
          Annual
          <span className="ml-2 rounded-full bg-sage px-2 py-0.5 text-[0.6rem] text-cocoa">
            2 months free
          </span>
        </span>
      </div>

      <Stagger className="grid items-start gap-6 lg:grid-cols-3">
        {MEMBERSHIPS.map((tier) => {
          const price = annual ? tier.annual : tier.monthly;
          const unit = annual ? "/year" : "/month";
          return (
            <StaggerItem key={tier.name}>
              <div
                className={cn(
                  "flex h-full flex-col rounded-[1.75rem] border p-8 transition-shadow",
                  tier.featured
                    ? "border-cocoa bg-cocoa text-ivory shadow-xl lg:-translate-y-4"
                    : "border-border bg-card",
                )}
              >
                {tier.featured && (
                  <span className="mb-4 self-start rounded-full bg-sage px-3 py-1 text-[0.6rem] uppercase tracking-nav text-cocoa">
                    Most loved
                  </span>
                )}
                <h3
                  className={cn(
                    "font-serif text-3xl font-light",
                    tier.featured ? "text-ivory" : "text-cocoa",
                  )}
                >
                  {tier.name}
                </h3>
                <p
                  className={cn(
                    "mt-1 text-sm italic",
                    tier.featured ? "text-ivory/70" : "text-muted-foreground",
                  )}
                >
                  {tier.tagline}
                </p>

                <div className="mt-6 flex items-baseline gap-1">
                  <span className="font-serif text-5xl font-light">
                    {formatPrice(price)}
                  </span>
                  <span
                    className={cn(
                      "text-sm",
                      tier.featured ? "text-ivory/60" : "text-taupe",
                    )}
                  >
                    {unit}
                  </span>
                </div>

                <ul className="mt-8 flex-1 space-y-3.5">
                  {tier.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-3 text-sm">
                      <Check
                        size={16}
                        className={cn(
                          "mt-0.5 shrink-0",
                          tier.featured ? "text-sage" : "text-clay",
                        )}
                      />
                      <span
                        className={
                          tier.featured ? "text-ivory/85" : "text-cocoa/80"
                        }
                      >
                        {perk}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Button
                    asChild
                    variant={tier.featured ? "sage" : "outline"}
                    className="w-full"
                  >
                    <Link href="/contact">Become a Member</Link>
                  </Button>
                </div>
              </div>
            </StaggerItem>
          );
        })}
      </Stagger>
    </div>
  );
}
