import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Bell,
  FileSignature,
  Receipt,
  ShieldCheck,
  Sparkles,
  UserPlus,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const features = [
  {
    icon: UserPlus,
    title: "Lead capture & scoring",
    description:
      "Public inquiry and intake forms feed a pipeline with rule-based lead scores — no AI required.",
  },
  {
    icon: Users,
    title: "Clients & projects",
    description:
      "Convert won leads into clients, then track every project, contact, and note in one place.",
  },
  {
    icon: FileSignature,
    title: "Proposal builder",
    description:
      "Assemble branded proposals from reusable templates and send them in minutes.",
  },
  {
    icon: Receipt,
    title: "Invoices & payments",
    description:
      "Generate clean invoices, track status, and export polished PDFs for your clients.",
  },
  {
    icon: Bell,
    title: "Smart reminders",
    description:
      "Rule-based follow-ups and invoice reminders tell you exactly who to contact next.",
  },
  {
    icon: BarChart3,
    title: "Dashboard insights",
    description:
      "See pipeline value, outstanding invoices, and next actions the moment you sign in.",
  },
];

const steps = [
  {
    icon: UserPlus,
    title: "Capture",
    description: "Leads arrive through your public inquiry and intake forms.",
  },
  {
    icon: Sparkles,
    title: "Qualify",
    description: "Each lead is scored by transparent rules so you focus on the best ones.",
  },
  {
    icon: FileSignature,
    title: "Propose",
    description: "Turn a qualified lead into a client with a templated proposal.",
  },
  {
    icon: Receipt,
    title: "Get paid",
    description: "Invoice, send reminders, and export PDFs — all in one workspace.",
  },
];

const stats = [
  { value: "1", label: "Workspace for your whole client workflow" },
  { value: "5", label: "Stages from first lead to paid invoice" },
  { value: "0", label: "Paid AI APIs — smart features are rule-based" },
];

const previewTiles = [
  { label: "Pipeline value", value: "$48,200" },
  { label: "Open invoices", value: "$12,750" },
  { label: "Active leads", value: "14" },
  { label: "Win rate", value: "62%" },
];

export default function LandingPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,var(--muted),transparent)]" />
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-28">
          <div className="space-y-6">
            <Badge variant="secondary" className="gap-1.5">
              <Sparkles className="size-3" />
              The client OS for independents
            </Badge>
            <h1 className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Run your entire client business in one place
            </h1>
            <p className="max-w-xl text-lg text-muted-foreground text-pretty">
              ClientFlow OS brings leads, proposals, invoices, and reminders
              together for freelancers, agencies, and small teams — with smart,
              rule-based actions and zero paid AI.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-11 px-6 text-base">
                <Link href="/inquiry">
                  Start an inquiry
                  <ArrowRight />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-11 px-6 text-base"
              >
                <Link href="/dashboard">View the dashboard</Link>
              </Button>
            </div>
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <ShieldCheck className="size-4" />
              No credit card • Demo workspace included
            </p>
          </div>

          <div className="rounded-2xl border bg-card p-2 shadow-xl ring-1 ring-foreground/5">
            <div className="rounded-xl border bg-background">
              <div className="flex items-center gap-1.5 border-b px-4 py-3">
                <span className="size-2.5 rounded-full bg-muted-foreground/30" />
                <span className="size-2.5 rounded-full bg-muted-foreground/30" />
                <span className="size-2.5 rounded-full bg-muted-foreground/30" />
                <span className="ml-3 text-xs text-muted-foreground">
                  clientflow.os/dashboard
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 p-4">
                {previewTiles.map((tile) => (
                  <div
                    key={tile.label}
                    className="rounded-lg border bg-card p-3"
                  >
                    <p className="text-xs text-muted-foreground">
                      {tile.label}
                    </p>
                    <p className="mt-1 font-heading text-xl font-semibold">
                      {tile.value}
                    </p>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between gap-3 border-t px-4 py-3">
                <div className="flex items-center gap-2 text-sm">
                  <span className="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Bell className="size-4" />
                  </span>
                  Next action: follow up with Acme Co.
                </div>
                <Badge variant="outline">Today</Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y bg-muted/30">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-4 py-8 sm:px-6 lg:px-8">
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Built for the way independents actually work
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-lg font-semibold text-muted-foreground/70">
            <span>Freelancers</span>
            <span>Agencies</span>
            <span>Consultants</span>
            <span>Studios</span>
            <span>Small teams</span>
          </div>
        </div>
      </section>

      <section id="features" className="scroll-mt-20">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl space-y-3 text-center">
            <Badge variant="secondary">Everything in one OS</Badge>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              From first inquiry to paid invoice
            </h2>
            <p className="text-muted-foreground text-pretty">
              Stop stitching together a CRM, a doc tool, and a spreadsheet.
              ClientFlow OS covers the whole journey.
            </p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title}>
                  <CardHeader>
                    <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="size-5" />
                    </span>
                    <CardTitle className="mt-3">{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section id="workflow" className="scroll-mt-20 border-t bg-muted/30">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl space-y-3 text-center">
            <Badge variant="secondary">How it works</Badge>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              A simple, repeatable workflow
            </h2>
            <p className="text-muted-foreground text-pretty">
              Four stages, fully guided by transparent rules — so you always
              know the next step.
            </p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="rounded-xl border bg-card p-5"
                >
                  <span className="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <Icon className="size-5" />
                  </span>
                  <p className="mt-4 text-xs font-medium text-muted-foreground">
                    Step {index + 1}
                  </p>
                  <p className="font-heading text-lg font-semibold">
                    {step.title}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-16 sm:grid-cols-3 sm:px-6 lg:px-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-heading text-4xl font-semibold tracking-tight">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-muted-foreground text-balance">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t bg-muted/30">
        <div className="mx-auto w-full max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Ready to organize your client work?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground text-pretty">
            Send your first inquiry or jump straight into the demo dashboard to
            see ClientFlow OS in action.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-11 px-6 text-base">
              <Link href="/inquiry">
                Start an inquiry
                <ArrowRight />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-11 px-6 text-base"
            >
              <Link href="/contact">Talk to us</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
