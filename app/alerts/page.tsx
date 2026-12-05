"use client";

import React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Bell, Plus, Trash2 } from "lucide-react";
import { formatRelativeDate } from "@/lib/utils";
import { useAppStore } from "@/components/providers";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

const alertSchema = z.object({
  name: z.string().min(3, "Alert name must be at least 3 characters"),
  keywords: z.string().min(2, "Enter at least one keyword"),
  location: z.string().min(1, "Enter a location or Worldwide"),
  frequency: z.enum(["instant", "daily", "weekly"]),
  remoteOnly: z.boolean(),
});

type AlertFormValues = z.infer<typeof alertSchema>;

export default function AlertsPage() {
  const {
    alerts,
    addAlert,
    toggleAlert,
    deleteAlert,
    notifications,
    markAllNotificationsRead,
    showToast,
  } = useAppStore();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AlertFormValues>({
    resolver: zodResolver(alertSchema),
    defaultValues: {
      name: "",
      keywords: "React, Next.js",
      location: "Ahmedabad",
      frequency: "daily",
      remoteOnly: false,
    },
  });

  const onSubmit = (values: AlertFormValues) => {
    addAlert({
      name: values.name,
      keywords: values.keywords
        .split(",")
        .map((k) => k.trim())
        .filter(Boolean),
      location: values.location,
      frequency: values.frequency,
      remoteOnly: values.remoteOnly,
      active: true,
    });
    showToast("🔔 Job alert created successfully!", "success", "alert-add");
    reset();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Job Alerts &amp; Notifications
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Get notified in-app when new React, Next.js, or Frontend jobs match your criteria without duplicate alerts.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Create Alert Form */}
        <Card className="p-5">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Create New Alert
            </h2>

            <div>
              <label className="mb-1 block text-xs font-medium">
                Alert Name
              </label>
              <Input
                {...register("name")}
                placeholder="e.g. React Developer jobs in Ahmedabad"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium">
                Keywords (comma-separated)
              </label>
              <Input
                {...register("keywords")}
                placeholder="React, Next.js, TypeScript"
              />
              {errors.keywords && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.keywords.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium">
                Location (City, State, India, or Worldwide)
              </label>
              <Input
                {...register("location")}
                placeholder="Ahmedabad, Gujarat, or Worldwide"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium">
                Digest Frequency
              </label>
              <Select {...register("frequency")}>
                <option value="instant">Instant (In-App)</option>
                <option value="daily">Daily Digest</option>
                <option value="weekly">Weekly Digest</option>
              </Select>
            </div>

            <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer">
              <input type="checkbox" {...register("remoteOnly")} />
              Remote jobs only
            </label>

            <Button type="submit" className="w-full">
              <Plus className="h-4 w-4" />
              Save Job Alert
            </Button>
          </form>
        </Card>

        {/* Active Alerts + Recent Matches */}
        <div className="space-y-6 lg:col-span-2">
          <Card className="p-5 space-y-3">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Your Active Alerts ({alerts.length})
            </h2>
            <div className="space-y-2.5">
              {alerts.map((a) => (
                <div
                  key={a.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 p-3 dark:border-slate-800"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-slate-900 dark:text-white">
                        {a.name}
                      </span>
                      <Badge variant={a.active ? "success" : "secondary"}>
                        {a.active ? "Active" : "Paused"}
                      </Badge>
                      <Badge variant="outline">{a.frequency}</Badge>
                    </div>
                    <div className="mt-1 text-xs text-slate-500">
                      Keywords: {a.keywords.join(", ")} • Location: {a.location}
                      {a.remoteOnly ? " (Remote Only)" : ""}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => toggleAlert(a.id)}
                    >
                      {a.active ? "Pause" : "Enable"}
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => deleteAlert(a.id)}
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Matched Notifications ({notifications.length})
              </h2>
              {notifications.length > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={markAllNotificationsRead}
                >
                  Mark all read
                </Button>
              )}
            </div>
            {notifications.length === 0 ? (
              <div className="py-6 text-center text-xs text-slate-500">
                <Bell className="mx-auto mb-2 h-6 w-6 text-slate-400" />
                No matched notifications yet. Browse jobs or click Refresh on the Dashboard to evaluate live jobs against your alerts.
              </div>
            ) : (
              <div className="space-y-2">
                {notifications.map((n) => (
                  <Link
                    key={n.id}
                    href={n.jobId ? `/jobs/${encodeURIComponent(n.jobId)}` : "/jobs"}
                    className="block rounded-xl border border-[#F3E8DD] p-3 transition-colors hover:border-orange-300 dark:border-stone-800"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-orange-600">
                        {n.title}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        {formatRelativeDate(n.createdAt)}
                      </span>
                    </div>
                    <div className="mt-1 text-sm text-slate-800 dark:text-slate-200">
                      {n.message}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
