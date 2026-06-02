"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

/**
 * Demo contact form — validates and simulates submission.
 * // TODO: POST to an API route + email provider to make this live.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    // simulate a request
    await new Promise((r) => setTimeout(r, 900));
    setSending(false);
    setSent(true);
  };

  return (
    <div className="rounded-[1.75rem] border border-border bg-card/50 p-8">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-12 text-center"
          >
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-sage text-cocoa">
              <Check size={28} />
            </div>
            <h3 className="mt-6 font-serif text-3xl font-light text-cocoa">
              Thank you
            </h3>
            <p className="mt-2 text-muted-foreground">
              Your message has drifted our way. We&apos;ll reply within one day.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="grid gap-5"
          >
            <div className="grid gap-2">
              <Label htmlFor="c-name">Name</Label>
              <Input id="c-name" required placeholder="Your name" />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="c-email">Email</Label>
                <Input id="c-email" type="email" required placeholder="you@email.com" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="c-phone">Phone</Label>
                <Input id="c-phone" placeholder="Optional" />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="c-message">How can we help?</Label>
              <Textarea
                id="c-message"
                required
                placeholder="Tell us a little about what you're looking for…"
              />
            </div>
            <Button type="submit" variant="sage" disabled={sending} className="mt-2">
              {sending ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Sending…
                </>
              ) : (
                "Send Message"
              )}
            </Button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
