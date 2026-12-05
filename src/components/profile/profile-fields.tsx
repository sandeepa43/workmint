"use client";

import type { Education, Experience, Profile, Project } from "@/lib/profile";
import { createId, moveItem } from "@/lib/utils";
import { Button, Field, TextArea, TextInput } from "@/components/ui";
import { useState } from "react";

const SkillEditor = ({ skills, onChange }: { skills: string[]; onChange: (skills: string[]) => void }) => {
  const [draft, setDraft] = useState("");

  const addSkill = (value: string) => {
    const next = value.trim().replace(/,$/, "");
    if (!next) return;
    if (skills.some((skill) => skill.toLowerCase() === next.toLowerCase())) {
      setDraft("");
      return;
    }
    onChange([...skills, next]);
    setDraft("");
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      addSkill(draft);
    }
    if (event.key === "Backspace" && !draft && skills.length) onChange(skills.slice(0, -1));
  };

  return (
    <div className="rounded-lg border border-line bg-card p-2 focus-within:border-mint">
      <ul className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <li key={skill}>
            <button
              type="button"
              className="rounded-full bg-mint-soft px-2.5 py-1 text-xs text-ink"
              onClick={() => onChange(skills.filter((item) => item !== skill))}
              aria-label={`Remove ${skill}`}
            >
              {skill} ×
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-2 flex gap-2">
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a skill and press Enter"
          aria-label="Add a skill"
          className="w-full bg-transparent px-1 py-1 text-sm outline-none"
        />
        <Button variant="secondary" onClick={() => addSkill(draft)}>
          Add
        </Button>
      </div>
    </div>
  );
};

const ItemCard = ({
  title,
  index,
  total,
  onMove,
  onRemove,
  children,
}: {
  title: string;
  index: number;
  total: number;
  onMove: (direction: -1 | 1) => void;
  onRemove: () => void;
  children: React.ReactNode;
}) => (
  <div className="rounded-2xl border border-line bg-paper/60 p-4">
    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
      <p className="text-sm font-medium text-ink">{title}</p>
      <div className="flex gap-1">
        <Button variant="ghost" onClick={() => onMove(-1)} disabled={index === 0} aria-label={`Move ${title} up`}>
          Up
        </Button>
        <Button variant="ghost" onClick={() => onMove(1)} disabled={index === total - 1} aria-label={`Move ${title} down`}>
          Down
        </Button>
        <Button variant="danger" onClick={onRemove}>
          Remove
        </Button>
      </div>
    </div>
    {children}
  </div>
);

export const ProfileFields = ({ profile, onChange }: { profile: Profile; onChange: (profile: Profile) => void }) => {
  const patch = (partial: Partial<Profile>) => onChange({ ...profile, ...partial });

  const updateExperience = (id: string, partial: Partial<Experience>) =>
    patch({ experience: profile.experience.map((item) => (item.id === id ? { ...item, ...partial } : item)) });

  const updateEducation = (id: string, partial: Partial<Education>) =>
    patch({ education: profile.education.map((item) => (item.id === id ? { ...item, ...partial } : item)) });

  const updateProject = (id: string, partial: Partial<Project>) =>
    patch({ projects: profile.projects.map((item) => (item.id === id ? { ...item, ...partial } : item)) });

  const handleAddExperience = () =>
    patch({
      experience: [
        ...profile.experience,
        { id: createId(), role: "", company: "", location: "", start: "", end: "", current: false, bullets: [] },
      ],
    });

  const handleAddEducation = () =>
    patch({
      education: [...profile.education, { id: createId(), school: "", degree: "", start: "", end: "", details: "" }],
    });

  const handleAddProject = () =>
    patch({ projects: [...profile.projects, { id: createId(), name: "", url: "", description: "" }] });

  return (
    <div className="grid gap-8">
      <section className="grid gap-4">
        <h2 className="font-display text-2xl text-ink">Contact</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name" htmlFor="full-name">
            <TextInput id="full-name" value={profile.fullName} onChange={(event) => patch({ fullName: event.target.value })} autoComplete="name" />
          </Field>
          <Field label="Headline" htmlFor="headline" hint="The line under your name. Frontend engineer, accountant, designer.">
            <TextInput id="headline" value={profile.headline} onChange={(event) => patch({ headline: event.target.value })} />
          </Field>
          <Field label="Email" htmlFor="email">
            <TextInput id="email" type="email" value={profile.email} onChange={(event) => patch({ email: event.target.value })} autoComplete="email" />
          </Field>
          <Field label="Phone" htmlFor="phone">
            <TextInput id="phone" value={profile.phone} onChange={(event) => patch({ phone: event.target.value })} autoComplete="tel" />
          </Field>
          <Field label="Location" htmlFor="location">
            <TextInput id="location" value={profile.location} onChange={(event) => patch({ location: event.target.value })} />
          </Field>
          <Field label="Website" htmlFor="website">
            <TextInput id="website" value={profile.website} onChange={(event) => patch({ website: event.target.value })} />
          </Field>
          <Field label="LinkedIn" htmlFor="linkedin">
            <TextInput id="linkedin" value={profile.linkedin} onChange={(event) => patch({ linkedin: event.target.value })} />
          </Field>
        </div>
      </section>

      <section>
        <Field label="Summary" htmlFor="summary" hint="Three or four lines. What you do, who it is for, and a proof point.">
          <TextArea id="summary" value={profile.summary} onChange={(event) => patch({ summary: event.target.value })} />
        </Field>
      </section>

      <section>
        <Field label="Skills" hint="Press Enter after each skill. These show up on the resume, the bio, and the emails.">
          <SkillEditor skills={profile.skills} onChange={(skills) => patch({ skills })} />
        </Field>
      </section>

      <section className="grid gap-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-2xl text-ink">Experience</h2>
          <Button variant="secondary" onClick={handleAddExperience}>
            Add role
          </Button>
        </div>
        {profile.experience.length === 0 ? <p className="text-sm text-moss">Add the roles you want a stranger to remember.</p> : null}
        {profile.experience.map((item, index) => (
          <ItemCard
            key={item.id}
            title={item.role || `Role ${index + 1}`}
            index={index}
            total={profile.experience.length}
            onMove={(direction) => patch({ experience: moveItem(profile.experience, index, direction) })}
            onRemove={() => patch({ experience: profile.experience.filter((entry) => entry.id !== item.id) })}
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Role" htmlFor={`role-${item.id}`}>
                <TextInput id={`role-${item.id}`} value={item.role} onChange={(event) => updateExperience(item.id, { role: event.target.value })} />
              </Field>
              <Field label="Company" htmlFor={`company-${item.id}`}>
                <TextInput id={`company-${item.id}`} value={item.company} onChange={(event) => updateExperience(item.id, { company: event.target.value })} />
              </Field>
              <Field label="Location" htmlFor={`where-${item.id}`}>
                <TextInput id={`where-${item.id}`} value={item.location} onChange={(event) => updateExperience(item.id, { location: event.target.value })} />
              </Field>
              <Field label="Start" htmlFor={`start-${item.id}`}>
                <TextInput id={`start-${item.id}`} value={item.start} placeholder="2023" onChange={(event) => updateExperience(item.id, { start: event.target.value })} />
              </Field>
              <Field label="End" htmlFor={`end-${item.id}`}>
                <TextInput
                  id={`end-${item.id}`}
                  value={item.current ? "Present" : item.end}
                  disabled={item.current}
                  placeholder="2025"
                  onChange={(event) => updateExperience(item.id, { end: event.target.value })}
                />
              </Field>
              <label className="mt-6 flex items-center gap-2 text-sm text-ink">
                <input
                  type="checkbox"
                  checked={item.current}
                  onChange={(event) => updateExperience(item.id, { current: event.target.checked, end: event.target.checked ? "" : item.end })}
                />
                I currently work here
              </label>
            </div>
            <div className="mt-3">
              <Field label="Bullets" htmlFor={`bullets-${item.id}`} hint="One achievement per line. Start with a verb. Add a number when you have one.">
                <TextArea
                  id={`bullets-${item.id}`}
                  value={item.bullets.join("\n")}
                  onChange={(event) =>
                    updateExperience(item.id, {
                      bullets: event.target.value
                        .split("\n")
                        .slice(0, 8)
                        .map((line) => line.slice(0, 400)),
                    })
                  }
                />
              </Field>
            </div>
          </ItemCard>
        ))}
      </section>

      <section className="grid gap-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-2xl text-ink">Education</h2>
          <Button variant="secondary" onClick={handleAddEducation}>
            Add education
          </Button>
        </div>
        {profile.education.map((item, index) => (
          <ItemCard
            key={item.id}
            title={item.school || `School ${index + 1}`}
            index={index}
            total={profile.education.length}
            onMove={(direction) => patch({ education: moveItem(profile.education, index, direction) })}
            onRemove={() => patch({ education: profile.education.filter((entry) => entry.id !== item.id) })}
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="School" htmlFor={`school-${item.id}`}>
                <TextInput id={`school-${item.id}`} value={item.school} onChange={(event) => updateEducation(item.id, { school: event.target.value })} />
              </Field>
              <Field label="Degree" htmlFor={`degree-${item.id}`}>
                <TextInput id={`degree-${item.id}`} value={item.degree} onChange={(event) => updateEducation(item.id, { degree: event.target.value })} />
              </Field>
              <Field label="Start" htmlFor={`edu-start-${item.id}`}>
                <TextInput id={`edu-start-${item.id}`} value={item.start} onChange={(event) => updateEducation(item.id, { start: event.target.value })} />
              </Field>
              <Field label="End" htmlFor={`edu-end-${item.id}`}>
                <TextInput id={`edu-end-${item.id}`} value={item.end} onChange={(event) => updateEducation(item.id, { end: event.target.value })} />
              </Field>
            </div>
            <div className="mt-3">
              <Field label="Details" htmlFor={`edu-details-${item.id}`}>
                <TextInput id={`edu-details-${item.id}`} value={item.details} onChange={(event) => updateEducation(item.id, { details: event.target.value })} />
              </Field>
            </div>
          </ItemCard>
        ))}
      </section>

      <section className="grid gap-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-2xl text-ink">Projects</h2>
          <Button variant="secondary" onClick={handleAddProject}>
            Add project
          </Button>
        </div>
        {profile.projects.map((item, index) => (
          <ItemCard
            key={item.id}
            title={item.name || `Project ${index + 1}`}
            index={index}
            total={profile.projects.length}
            onMove={(direction) => patch({ projects: moveItem(profile.projects, index, direction) })}
            onRemove={() => patch({ projects: profile.projects.filter((entry) => entry.id !== item.id) })}
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Name" htmlFor={`project-${item.id}`}>
                <TextInput id={`project-${item.id}`} value={item.name} onChange={(event) => updateProject(item.id, { name: event.target.value })} />
              </Field>
              <Field label="Link" htmlFor={`project-url-${item.id}`}>
                <TextInput id={`project-url-${item.id}`} value={item.url} onChange={(event) => updateProject(item.id, { url: event.target.value })} />
              </Field>
            </div>
            <div className="mt-3">
              <Field label="Description" htmlFor={`project-desc-${item.id}`}>
                <TextArea id={`project-desc-${item.id}`} value={item.description} onChange={(event) => updateProject(item.id, { description: event.target.value })} />
              </Field>
            </div>
          </ItemCard>
        ))}
      </section>
    </div>
  );
};
