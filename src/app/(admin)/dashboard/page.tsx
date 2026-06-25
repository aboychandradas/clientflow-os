import {
  ArrowRight,
  BarChart3,
  Bell,
  CircleDollarSign,
  Receipt,
  UserPlus,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata = { title: "Dashboard" };

const stats = [
  {
    label: "Pipeline value",
    value: "$48,200",
    hint: "14 active leads",
    icon: CircleDollarSign,
  },
  {
    label: "Open invoices",
    value: "$12,750",
    hint: "6 awaiting payment",
    icon: Receipt,
  },
  { label: "New leads", value: "8", hint: "this week", icon: UserPlus },
  { label: "Win rate", value: "62%", hint: "last 90 days", icon: BarChart3 },
];

const nextActions = [
  { title: "Follow up with Acme Co.", meta: "Lead • no reply in 5 days" },
  { title: "Send proposal to Brightline", meta: "Lead • qualified" },
  { title: "Invoice #1042 is overdue", meta: "Invoice • 3 days late" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight">
            Dashboard
          </h1>
          <p className="text-sm text-muted-foreground">
            A preview of your workspace. Live data arrives in a later phase.
          </p>
        </div>
        <Badge variant="secondary">Demo data</Badge>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardDescription>{stat.label}</CardDescription>
                  <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="size-4" />
                  </span>
                </div>
                <CardTitle className="text-2xl">{stat.value}</CardTitle>
                <p className="text-xs text-muted-foreground">{stat.hint}</p>
              </CardHeader>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Pipeline overview</CardTitle>
            <CardDescription>Lead stages across your active deals.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex h-48 items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground">
              Charts arrive with the dashboard phase
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Next actions</CardTitle>
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Bell className="size-4" />
              </span>
            </div>
            <CardDescription>Rule-based recommendations.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {nextActions.map((action) => (
              <div
                key={action.title}
                className="flex items-start justify-between gap-3 rounded-lg border p-3"
              >
                <div className="space-y-0.5">
                  <p className="text-sm font-medium">{action.title}</p>
                  <p className="text-xs text-muted-foreground">{action.meta}</p>
                </div>
                <ArrowRight className="size-4 shrink-0 text-muted-foreground" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
