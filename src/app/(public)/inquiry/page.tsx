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
import { Textarea } from "@/components/ui/textarea";

export const metadata = { title: "Project inquiry" };

export default function InquiryPage() {
  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-16 sm:px-6 lg:py-20">
      <div className="mb-8 space-y-2 text-center">
        <h1 className="font-heading text-3xl font-semibold tracking-tight">
          Start a project inquiry
        </h1>
        <p className="text-muted-foreground">
          Tell us about your project and we&apos;ll be in touch. Fields marked *
          are required.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Project details</CardTitle>
          <CardDescription>
            This becomes a scored lead inside ClientFlow OS.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Full name *</Label>
                <Input id="name" name="name" placeholder="Jane Doe" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="jane@company.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="company">Company</Label>
              <Input id="company" name="company" placeholder="Acme Co." />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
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
                <Label>Project type</Label>
                <Select>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="web">Website</SelectItem>
                    <SelectItem value="app">Web app</SelectItem>
                    <SelectItem value="brand">Branding</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="details">Project details *</Label>
              <Textarea
                id="details"
                name="details"
                rows={5}
                placeholder="What are you looking to build, and by when?"
              />
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            Submissions are wired up in a later phase.
          </p>
          <Button type="button">
            Submit inquiry
            <ArrowRight />
          </Button>
        </CardFooter>
      </Card>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Prefer a longer form? Use the{" "}
        <Link
          href="/intake"
          className="font-medium text-foreground underline-offset-4 hover:underline"
        >
          client intake
        </Link>{" "}
        instead.
      </p>
    </div>
  );
}
