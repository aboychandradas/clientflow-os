import { ArrowRight, Mail, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const metadata = { title: "Contact" };

const contactInfo = [
  {
    icon: Mail,
    title: "Email us",
    detail: "hello@clientflow.os",
  },
  {
    icon: ShieldCheck,
    title: "Private by default",
    detail: "We never share your details.",
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6 lg:py-20">
      <div className="mb-10 max-w-2xl space-y-2">
        <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
          Get in touch
        </h1>
        <p className="text-muted-foreground">
          Questions about ClientFlow OS or a potential project? Send a message.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Send a message</CardTitle>
            <CardDescription>
              We usually reply within one business day.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="c-name">Name *</Label>
                  <Input id="c-name" placeholder="Jane Doe" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="c-email">Email *</Label>
                  <Input
                    id="c-email"
                    type="email"
                    placeholder="jane@company.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="c-subject">Subject</Label>
                <Input id="c-subject" placeholder="How can we help?" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="c-message">Message *</Label>
                <Textarea
                  id="c-message"
                  rows={6}
                  placeholder="Write your message…"
                />
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground">
              Submissions are wired up in a later phase.
            </p>
            <Button type="button">
              Send message
              <ArrowRight />
            </Button>
          </CardFooter>
        </Card>

        <div className="space-y-4">
          {contactInfo.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title}>
                <CardContent className="flex items-start gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </span>
                  <div className="space-y-0.5">
                    <p className="font-medium">{item.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {item.detail}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
