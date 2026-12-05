"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  ApplicationRecord,
  ApplicationStatus,
  JobAlert,
  NotificationItem,
  UnifiedJob,
  UserProfile,
} from "@/types/job";
import { DEFAULT_USER_PROFILE } from "@/lib/matching";
import {
  getCookie,
  loadFromLocalStorage,
  loadFromSessionStorage,
  saveToLocalStorage,
  saveToSessionStorage,
  setCookie,
} from "@/lib/client-storage";
import {
  ToastContainer,
  ToastItem,
  ToastVariant,
} from "@/components/ui/toast";

interface AppStoreContextValue {
  theme: "light" | "dark";
  toggleTheme: () => void;
  savedJobs: UnifiedJob[];
  toggleSaveJob: (job: UnifiedJob) => void;
  isJobSaved: (jobId: string) => boolean;
  applications: ApplicationRecord[];
  upsertApplication: (
    job: UnifiedJob,
    status: ApplicationStatus,
    notes?: string
  ) => void;
  updateApplicationStatus: (
    id: string,
    status: ApplicationStatus,
    notes?: string
  ) => void;
  removeApplication: (id: string) => void;
  profile: UserProfile;
  updateProfile: (profile: UserProfile) => void;
  alerts: JobAlert[];
  addAlert: (alert: Omit<JobAlert, "id" | "createdAt">) => void;
  toggleAlert: (id: string) => void;
  deleteAlert: (id: string) => void;
  notifications: NotificationItem[];
  markAllNotificationsRead: () => void;
  checkAlertsAgainstJobs: (jobs: UnifiedJob[]) => void;
  recentSearches: string[];
  recordSearch: (query: string) => void;
  hydrated: boolean;
  showToast: (message: string, variant?: ToastVariant, dedupKey?: string) => void;
  authUsername: string;
  logout: () => Promise<void>;
}

const AppStoreContext = createContext<AppStoreContextValue | null>(null);

const STORAGE_KEYS = {
  theme: "devjobs_theme",
  saved: "devjobs_saved_jobs",
  apps: "devjobs_applications",
  profile: "devjobs_profile",
  alerts: "devjobs_alerts",
  notifications: "devjobs_notifications",
};

const DEFAULT_ALERTS: JobAlert[] = [
  {
    id: "alert-gujarat-react",
    name: "React Developer jobs in Gujarat",
    keywords: ["React", "Next.js", "Frontend"],
    location: "Gujarat",
    remoteOnly: false,
    frequency: "daily",
    active: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "alert-worldwide-remote",
    name: "Frontend & Next.js remote jobs worldwide",
    keywords: ["React", "Next.js", "TypeScript", "Frontend"],
    location: "Worldwide",
    remoteOnly: true,
    frequency: "instant",
    active: true,
    createdAt: new Date().toISOString(),
  },
];

function safeLoad<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function Providers({
  children,
  authUsername,
}: {
  children: React.ReactNode;
  authUsername: string;
}) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 5 * 60 * 1000,
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [savedJobs, setSavedJobs] = useState<UnifiedJob[]>([]);
  const [applications, setApplications] = useState<ApplicationRecord[]>([]);
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_USER_PROFILE);
  const [alerts, setAlerts] = useState<JobAlert[]>(DEFAULT_ALERTS);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const showToast = (
    message: string,
    variant: ToastVariant = "info",
    dedupKey?: string
  ) => {
    const id = dedupKey || `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => {
      const filtered = prev.filter((t) => t.id !== id && t.message !== message);
      return [...filtered, { id, message, variant }].slice(-4);
    });
    setTimeout(() => {
      dismissToast(id);
    }, 3500);
  };

  useEffect(() => {
    const cookieTheme = getCookie("devjobs_theme") as "light" | "dark" | null;
    const savedTheme =
      cookieTheme || loadFromLocalStorage<"light" | "dark">(STORAGE_KEYS.theme, "light");
    setTheme(savedTheme);
    document.documentElement.classList.toggle("dark", savedTheme === "dark");

    setSavedJobs(loadFromLocalStorage<UnifiedJob[]>(STORAGE_KEYS.saved, []));
    setApplications(loadFromLocalStorage<ApplicationRecord[]>(STORAGE_KEYS.apps, []));
    const storedProfile = loadFromLocalStorage<Partial<UserProfile>>(
      STORAGE_KEYS.profile,
      {}
    );
    const mergedProfile = { ...DEFAULT_USER_PROFILE, ...storedProfile };
    if (
      !mergedProfile.resumeUrl ||
      mergedProfile.resumeUrl.endsWith(".pdf")
    ) {
      mergedProfile.resumeUrl = DEFAULT_USER_PROFILE.resumeUrl;
    }
    setProfile(mergedProfile);
    setCookie("devjobs_candidate", mergedProfile.name);
    setCookie("devjobs_preferred_location", mergedProfile.preferredLocation);

    setAlerts(loadFromLocalStorage<JobAlert[]>(STORAGE_KEYS.alerts, DEFAULT_ALERTS));
    setNotifications(
      loadFromLocalStorage<NotificationItem[]>(STORAGE_KEYS.notifications, [])
    );
    setRecentSearches(loadFromSessionStorage<string[]>("devjobs_recent_searches", []));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveToLocalStorage(STORAGE_KEYS.saved, savedJobs);
  }, [savedJobs, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    saveToLocalStorage(STORAGE_KEYS.apps, applications);
  }, [applications, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    saveToLocalStorage(STORAGE_KEYS.profile, profile);
    setCookie("devjobs_candidate", profile.name);
    setCookie("devjobs_preferred_location", profile.preferredLocation);
  }, [profile, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    saveToLocalStorage(STORAGE_KEYS.alerts, alerts);
  }, [alerts, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    saveToLocalStorage(STORAGE_KEYS.notifications, notifications);
  }, [notifications, hydrated]);

  const recordSearch = (query: string) => {
    const clean = query.trim();
    if (!clean) return;
    setRecentSearches((prev) => {
      const next = [clean, ...prev.filter((q) => q !== clean)].slice(0, 8);
      saveToSessionStorage("devjobs_recent_searches", next);
      return next;
    });
  };

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      document.documentElement.classList.toggle("dark", next === "dark");
      saveToLocalStorage(STORAGE_KEYS.theme, next);
      setCookie("devjobs_theme", next);
      return next;
    });
  };

  const toggleSaveJob = (job: UnifiedJob) => {
    const exists = savedJobs.some((j) => j.id === job.id);
    setSavedJobs((prev) => {
      if (exists) return prev.filter((j) => j.id !== job.id);
      return [job, ...prev];
    });
    if (exists) {
      showToast("🗑️ Job removed from favorites.", "info", `save-${job.id}`);
    } else {
      showToast("❤️ Job added to your favorites!", "success", `save-${job.id}`);
    }
  };

  const isJobSaved = (jobId: string) => savedJobs.some((j) => j.id === jobId);

  const upsertApplication = (
    job: UnifiedJob,
    status: ApplicationStatus,
    notes = ""
  ) => {
    const now = new Date().toISOString();
    setApplications((prev) => {
      const existing = prev.find((a) => a.jobId === job.id);
      if (existing) {
        return prev.map((a) =>
          a.jobId === job.id
            ? { ...a, status, notes: notes || a.notes, updatedAt: now }
            : a
        );
      }
      const record: ApplicationRecord = {
        id: `app-${job.id}`,
        jobId: job.id,
        jobTitle: job.title,
        company: job.company,
        location: job.location,
        applyUrl: job.applyUrl,
        source: job.source,
        status,
        notes,
        resumeAttached: profile.resumeFileName,
        appliedAt: now,
        updatedAt: now,
      };
      return [record, ...prev];
    });
  };

  const updateApplicationStatus = (
    id: string,
    status: ApplicationStatus,
    notes?: string
  ) => {
    setApplications((prev) =>
      prev.map((a) =>
        a.id === id
          ? {
              ...a,
              status,
              notes: notes !== undefined ? notes : a.notes,
              updatedAt: new Date().toISOString(),
            }
          : a
      )
    );
  };

  const removeApplication = (id: string) => {
    setApplications((prev) => prev.filter((a) => a.id !== id));
  };

  const updateProfile = (next: UserProfile) => setProfile(next);

  const addAlert = (alert: Omit<JobAlert, "id" | "createdAt">) => {
    setAlerts((prev) => [
      {
        ...alert,
        id: `alert-${Date.now()}`,
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
  };

  const toggleAlert = (id: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, active: !a.active } : a))
    );
  };

  const deleteAlert = (id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const checkAlertsAgainstJobs = (jobs: UnifiedJob[]) => {
    if (!alerts.length || !jobs.length) return;
    setNotifications((prev) => {
      const existingKeys = new Set(prev.map((n) => `${n.alertId}::${n.jobId}`));
      const additions: NotificationItem[] = [];

      for (const alert of alerts.filter((a) => a.active)) {
        const matching = jobs.filter((job) => {
          if (alert.remoteOnly && !job.isRemote) return false;
          if (
            alert.location &&
            alert.location.toLowerCase() !== "worldwide" &&
            !job.location.toLowerCase().includes(alert.location.toLowerCase()) &&
            !job.state.toLowerCase().includes(alert.location.toLowerCase()) &&
            !job.country.toLowerCase().includes(alert.location.toLowerCase())
          ) {
            return false;
          }
          const hay = `${job.title} ${job.skills.join(" ")}`.toLowerCase();
          return alert.keywords.some((kw) => hay.includes(kw.toLowerCase()));
        });

        for (const job of matching.slice(0, 2)) {
          const dedupKey = `${alert.id}::${job.id}`;
          if (!existingKeys.has(dedupKey)) {
            existingKeys.add(dedupKey);
            additions.push({
              id: `notif-${alert.id}-${job.id}`,
              alertId: alert.id,
              title: alert.name,
              message: `${job.title} at ${job.company} (${job.location})`,
              jobId: job.id,
              read: false,
              createdAt: new Date().toISOString(),
            });
          }
        }
      }

      if (additions.length === 0) return prev;
      return [...additions, ...prev].slice(0, 30);
    });
  };

  const logout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // redirect to login regardless
    } finally {
      queryClient.clear();
      window.location.replace("/login");
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      <AppStoreContext.Provider
        value={{
          theme,
          toggleTheme,
          savedJobs,
          toggleSaveJob,
          isJobSaved,
          applications,
          upsertApplication,
          updateApplicationStatus,
          removeApplication,
          profile,
          updateProfile,
          alerts,
          addAlert,
          toggleAlert,
          deleteAlert,
          notifications,
          markAllNotificationsRead,
          checkAlertsAgainstJobs,
          recentSearches,
          recordSearch,
          hydrated,
          showToast,
          authUsername,
          logout,
        }}
      >
        {children}
        <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      </AppStoreContext.Provider>
    </QueryClientProvider>
  );
}

export function useAppStore() {
  const ctx = useContext(AppStoreContext);
  if (!ctx) {
    throw new Error("useAppStore must be used inside Providers");
  }
  return ctx;
}
