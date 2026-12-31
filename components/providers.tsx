"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  ApplicationRecord,
  ApplicationStatus,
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
  recentlyViewed: UnifiedJob[];
  recordRecentlyViewed: (job: UnifiedJob) => void;
  clearRecentlyViewed: () => void;
  profile: UserProfile;
  updateProfile: (profile: UserProfile) => void;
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
  recentViewed: "devjobs_recent_viewed",
  profile: "devjobs_profile",
};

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
  const [recentlyViewed, setRecentlyViewed] = useState<UnifiedJob[]>([]);
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_USER_PROFILE);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, variant: ToastVariant = "info", dedupKey?: string) => {
      const id =
        dedupKey ||
        `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => {
        const filtered = prev.filter((t) => t.id !== id && t.message !== message);
        return [...filtered, { id, message, variant }].slice(-4);
      });
      setTimeout(() => {
        dismissToast(id);
      }, 3200);
    },
    [dismissToast]
  );

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      const cookieTheme = getCookie("devjobs_theme") as "light" | "dark" | null;
      const savedTheme =
        cookieTheme ||
        loadFromLocalStorage<"light" | "dark">(STORAGE_KEYS.theme, "light");
      setTheme(savedTheme);
      document.documentElement.classList.toggle("dark", savedTheme === "dark");

      setSavedJobs(loadFromLocalStorage<UnifiedJob[]>(STORAGE_KEYS.saved, []));
      setApplications(
        loadFromLocalStorage<ApplicationRecord[]>(STORAGE_KEYS.apps, [])
      );
      setRecentlyViewed(
        loadFromLocalStorage<UnifiedJob[]>(STORAGE_KEYS.recentViewed, [])
      );

      const storedProfile = loadFromLocalStorage<Partial<UserProfile>>(
        STORAGE_KEYS.profile,
        {}
      );
      const mergedProfile = { ...DEFAULT_USER_PROFILE, ...storedProfile };
      if (!mergedProfile.resumeUrl || mergedProfile.resumeUrl.endsWith(".pdf")) {
        mergedProfile.resumeUrl = DEFAULT_USER_PROFILE.resumeUrl;
      }
      setProfile(mergedProfile);
      setCookie("devjobs_candidate", mergedProfile.name);
      setCookie("devjobs_preferred_location", mergedProfile.preferredLocation);

      setRecentSearches(
        loadFromSessionStorage<string[]>("devjobs_recent_searches", [])
      );
      setHydrated(true);
    });
    return () => {
      active = false;
    };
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
    saveToLocalStorage(STORAGE_KEYS.recentViewed, recentlyViewed);
  }, [recentlyViewed, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    saveToLocalStorage(STORAGE_KEYS.profile, profile);
    setCookie("devjobs_candidate", profile.name);
    setCookie("devjobs_preferred_location", profile.preferredLocation);
  }, [profile, hydrated]);

  const recordSearch = useCallback((query: string) => {
    const clean = query.trim();
    if (!clean) return;
    setRecentSearches((prev) => {
      const next = [clean, ...prev.filter((q) => q !== clean)].slice(0, 8);
      saveToSessionStorage("devjobs_recent_searches", next);
      return next;
    });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      document.documentElement.classList.toggle("dark", next === "dark");
      saveToLocalStorage(STORAGE_KEYS.theme, next);
      setCookie("devjobs_theme", next);
      return next;
    });
  }, []);

  const toggleSaveJob = useCallback(
    (job: UnifiedJob) => {
      setSavedJobs((prev) => {
        const exists = prev.some((j) => j.id === job.id);
        if (exists) {
          showToast("Removed from Saved Jobs", "info", `save-${job.id}`);
          return prev.filter((j) => j.id !== job.id);
        }
        showToast("Saved to your opportunities", "success", `save-${job.id}`);
        return [job, ...prev];
      });
    },
    [showToast]
  );

  const isJobSaved = useCallback(
    (jobId: string) => savedJobs.some((j) => j.id === jobId),
    [savedJobs]
  );

  const upsertApplication = useCallback(
    (job: UnifiedJob, status: ApplicationStatus, notes = "") => {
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
    },
    [profile.resumeFileName]
  );

  const updateApplicationStatus = useCallback(
    (id: string, status: ApplicationStatus, notes?: string) => {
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
    },
    []
  );

  const removeApplication = useCallback((id: string) => {
    setApplications((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const recordRecentlyViewed = useCallback((job: UnifiedJob) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((j) => j.id !== job.id);
      return [job, ...filtered].slice(0, 40);
    });
  }, []);

  const clearRecentlyViewed = useCallback(() => {
    setRecentlyViewed([]);
  }, []);

  const updateProfile = useCallback((next: UserProfile) => setProfile(next), []);

  const logout = useCallback(async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // redirect to login regardless
    } finally {
      queryClient.clear();
      window.location.replace("/login");
    }
  }, [queryClient]);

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
          recentlyViewed,
          recordRecentlyViewed,
          clearRecentlyViewed,
          profile,
          updateProfile,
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
