"use client";

import { ImportDetails } from "@/components/profile/import-details";
import { ProfileFields } from "@/components/profile/profile-fields";
import { SavedNote, ToolShell } from "@/components/tool-shell";
import { guides } from "@/lib/guides";
import { Button } from "@/components/ui";
import { useHydratedStores } from "@/components/use-hydrated";
import { profileSchema } from "@/lib/profile";
import { downloadText, slugify } from "@/lib/utils";
import { useProfileStore } from "@/stores/profile-store";
import { useState } from "react";

export const ProfileEditor = () => {
  const hydrated = useHydratedStores();
  const profile = useProfileStore((state) => state.profile);
  const customized = useProfileStore((state) => state.customized);
  const setProfile = useProfileStore((state) => state.setProfile);
  const loadDemo = useProfileStore((state) => state.loadDemo);
  const startBlank = useProfileStore((state) => state.startBlank);
  const [message, setMessage] = useState("");
  const [confirmBlank, setConfirmBlank] = useState(false);

  if (!hydrated) return <p className="px-6 py-16 text-moss">Opening your profile…</p>;

  const handleExport = () => {
    downloadText(`${slugify(profile.fullName || "workmint-profile")}.json`, JSON.stringify(profile, null, 2), "application/json");
  };

  const handleImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    try {
      const parsed = profileSchema.safeParse(JSON.parse(await file.text()));
      if (!parsed.success) {
        setMessage("That file is not a WorkMint profile.");
        return;
      }
      setProfile(parsed.data);
      setMessage("Profile imported on this device.");
    } catch {
      setMessage("Could not read that file.");
    }
  };

  const handleBlank = () => {
    if (customized && !confirmBlank) {
      setConfirmBlank(true);
      return;
    }
    startBlank();
    setConfirmBlank(false);
    setMessage("");
  };

  return (
    <ToolShell guide={guides.profile}>
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <Button variant="secondary" onClick={handleExport}>
          Export JSON
        </Button>
        <label className="inline-flex cursor-pointer items-center rounded-full border border-line bg-card px-4 py-2 text-sm font-medium">
          Import JSON
          <input type="file" accept="application/json,.json" className="sr-only" onChange={handleImport} />
        </label>
        <Button variant="secondary" onClick={loadDemo}>
          Load sample
        </Button>
        <Button variant="ghost" onClick={handleBlank}>
          {confirmBlank ? "Confirm blank profile" : "Start blank"}
        </Button>
      </div>
      <div className="mb-6">
        <ImportDetails onApply={setProfile} />
      </div>
      {message ? <p className="mb-4 text-sm text-moss">{message}</p> : null}
      {!customized ? (
        <p className="mb-6 rounded-2xl border border-gold-soft bg-gold-soft/60 px-4 py-3 text-sm text-ink">
          This is sample data for Asha Menon so the tools are not empty. It stays on this device until you replace it.
        </p>
      ) : (
        <div className="mb-6">
          <SavedNote />
        </div>
      )}
      <ProfileFields profile={profile} onChange={setProfile} />
    </ToolShell>
  );
};
