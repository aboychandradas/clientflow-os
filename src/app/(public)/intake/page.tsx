import Link from "next/link";
import { ArrowRight } from "lucide-react";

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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

export const metadata = { title: "Client intake" };

export default function IntakePage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 lg:py-20">
      <div className="mb-8 space-y-2 text-center">
        <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
          Client intake
        </h1>
        <p className="text-muted-foreground">
          A few details so we can scope your project accurately.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Intake questionnaire</CardTitle>
          <CardDescription>
            Takes about 3 minutes. Fields marked * are required.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <section className="space-y-5">
            <h2 className="text-sm font-medium text-muted-foreground">
              About you
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="i-name">Full name *</Label>
                <Input id="i-name" placeholder="Jane Doe" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="i-email">Email *</Label>
                <Input
                  id="i-email"
                  type="email"
                  placeholder="jane@company.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="i-company">Company</Label>
                <Input id="i-company" placeholder="Acme Co." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="i-website">Website</Label>
                <Input id="i-website" type="url" placeholder="https://…" />
              </div>
            </div>
          </section>

          <Separator />

          <section className="space-y-5">
            <h2 className="text-sm font-medium text-muted-foreground">
              Your project
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Primary service *</Label>
                <Select>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="web">Website</SelectItem>
                    <SelectItem value="app">Web application</SelectItem>
                    <SelectItem value="brand">Branding &amp; design</SelectItem>
                    <SelectItem value="consult">Consulting</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Timeline</Label>
                <Select>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a timeline" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="asap">ASAP</SelectItem>
                    <SelectItem value="1-3m">1–3 months</SelectItem>
                    <SelectItem value="3-6m">3–6 months</SelectItem>
                    <SelectItem value="flexible">Flexible</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Budget range</Label>
                <Select>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a budget" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="lt5k">Under $5k</SelectItem>
                    <SelectItem value="5-15k">$5k–$15k</SelectItem>
                    <SelectItem value="15-50k">$15k–$50k</SelectItem>
                    <SelectItem value="gt50k">$50k+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>How did you hear about us?</Label>
                <Select>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select an option" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="referral">Referral</SelectItem>
                    <SelectItem value="search">Search</SelectItem>
                    <SelectItem value="social">Social</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="i-goals">Project goals *</Label>
              <Textarea
                id="i-goals"
                rows={5}
                placeholder="What outcomes are you hoping for?"
              />
            </div>
          </section>
        </CardContent>
        <CardFooter className="flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            Submissions are wired up in a later phase.
          </p>
          <Button type="button">
            Submit intake
            <ArrowRight />
          </Button>
        </CardFooter>
      </Card>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Just have a quick question?{" "}
        <Link
          href="/contact"
          className="font-medium text-foreground underline-offset-4 hover:underline"
        >
          Contact us
        </Link>{" "}
        instead.
      </p>
    </div>
  );
}
