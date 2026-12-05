"use client";

import { useDraftsStore } from "@/stores/drafts-store";
import { useInvoiceStore } from "@/stores/invoice-store";
import { useJobsStore } from "@/stores/jobs-store";
import { useProfileStore } from "@/stores/profile-store";
import { useEffect, useState } from "react";

export const useHydratedStores = () => {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let active = true;
    void Promise.all([
      useProfileStore.persist.rehydrate(),
      useInvoiceStore.persist.rehydrate(),
      useJobsStore.persist.rehydrate(),
      useDraftsStore.persist.rehydrate(),
    ]).finally(() => {
      if (active) setHydrated(true);
    });
    return () => {
      active = false;
    };
  }, []);

  return hydrated;
};
