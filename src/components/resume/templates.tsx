import type { Education, Experience, Profile, Project } from "@/lib/profile";
import { contactParts, dateRange, isProfileEmpty } from "@/lib/profile";
import type { ResumeTemplateId } from "@/lib/resume";
import { cx } from "@/lib/utils";

const bulletsOf = (bullets: string[]) => bullets.map((bullet) => bullet.trim()).filter(Boolean);

const ExperienceList = ({ items, compact = false }: { items: Experience[]; compact?: boolean }) => (
  <div>
    {items.map((item) => (
      <div key={item.id} className={compact ? "mt-2" : "mt-3"}>
        <p>
          <span className="font-semibold">{item.role || "Role"}</span>
          {item.company ? `, ${item.company}` : ""}
          {item.location ? ` — ${item.location}` : ""}
        </p>
        <p className="text-[9.5pt] text-moss">{dateRange(item.start, item.end, item.current)}</p>
        <ul className="mt-1 list-disc pl-4">
          {bulletsOf(item.bullets).map((bullet, index) => (
            <li key={`${item.id}-${index}`} className="mt-0.5">
              {bullet}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

const EducationList = ({ items }: { items: Education[] }) => (
  <div>
    {items.map((item) => (
      <div key={item.id} className="mt-2">
        <p>
          <span className="font-semibold">{item.degree || "Degree"}</span>
          {item.school ? `, ${item.school}` : ""}
        </p>
        <p className="text-[9.5pt] text-moss">{[dateRange(item.start, item.end, false), item.details].filter(Boolean).join(" · ")}</p>
      </div>
    ))}
  </div>
);

const ProjectList = ({ items }: { items: Project[] }) => (
  <div>
    {items.map((item) => (
      <div key={item.id} className="mt-2">
        <p className="font-semibold">{item.name || "Project"}</p>
        {item.description ? <p>{item.description}</p> : null}
        {item.url ? <p className="text-[9.5pt] text-moss">{item.url}</p> : null}
      </div>
    ))}
  </div>
);

const Sheet = ({
  profile,
  children,
  className,
}: {
  profile: Profile;
  children: React.ReactNode;
  className?: string;
}) => (
  <article className={cx("print-sheet min-h-[297mm] bg-white p-[14mm] text-[11pt] leading-snug text-ink print:min-h-0", className)}>
    {isProfileEmpty(profile) ? (
      <p className="text-moss print:hidden">Add your name and a role. The page fills in as you type.</p>
    ) : (
      children
    )}
  </article>
);

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mt-4">
    <h3 className="border-b border-ink pb-0.5 text-[10pt] font-semibold tracking-[0.14em] uppercase">{title}</h3>
    {children}
  </section>
);

export const ClassicResume = ({ profile }: { profile: Profile }) => {
  const contact = contactParts(profile);
  return (
    <Sheet profile={profile}>
      <header className="text-center">
        <h2 className="font-display text-[26pt] leading-none">{profile.fullName || "Your name"}</h2>
        {profile.headline ? <p className="mt-1 text-[11pt]">{profile.headline}</p> : null}
        {contact.length ? <p className="mt-2 text-[9.5pt] text-moss">{contact.join("  ·  ")}</p> : null}
      </header>
      {profile.summary ? (
        <Section title="Summary">
          <p className="mt-2">{profile.summary}</p>
        </Section>
      ) : null}
      {profile.experience.length ? (
        <Section title="Experience">
          <ExperienceList items={profile.experience} />
        </Section>
      ) : null}
      {profile.projects.length ? (
        <Section title="Projects">
          <ProjectList items={profile.projects} />
        </Section>
      ) : null}
      {profile.skills.length ? (
        <Section title="Skills">
          <p className="mt-2">{profile.skills.join(" · ")}</p>
        </Section>
      ) : null}
      {profile.education.length ? (
        <Section title="Education">
          <EducationList items={profile.education} />
        </Section>
      ) : null}
    </Sheet>
  );
};

export const ModernResume = ({ profile }: { profile: Profile }) => {
  const contact = contactParts(profile);
  return (
    <Sheet profile={profile} className="border-t-[8px] border-t-mint">
      <header>
        <h2 className="font-display text-[28pt] leading-none">{profile.fullName || "Your name"}</h2>
        {profile.headline ? <p className="mt-2 text-[12pt] text-mint">{profile.headline}</p> : null}
        {contact.length ? <p className="mt-2 text-[9.5pt] text-moss">{contact.join("   ·   ")}</p> : null}
      </header>
      {profile.summary ? (
        <section className="mt-5">
          <h3 className="text-[9pt] font-semibold tracking-[0.16em] text-mint uppercase">Summary</h3>
          <p className="mt-1">{profile.summary}</p>
        </section>
      ) : null}
      {profile.experience.length ? (
        <section className="mt-4">
          <h3 className="text-[9pt] font-semibold tracking-[0.16em] text-mint uppercase">Experience</h3>
          <ExperienceList items={profile.experience} />
        </section>
      ) : null}
      {profile.skills.length ? (
        <section className="mt-4">
          <h3 className="text-[9pt] font-semibold tracking-[0.16em] text-mint uppercase">Skills</h3>
          <p className="mt-1">{profile.skills.join("  ·  ")}</p>
        </section>
      ) : null}
      {profile.projects.length ? (
        <section className="mt-4">
          <h3 className="text-[9pt] font-semibold tracking-[0.16em] text-mint uppercase">Projects</h3>
          <ProjectList items={profile.projects} />
        </section>
      ) : null}
      {profile.education.length ? (
        <section className="mt-4">
          <h3 className="text-[9pt] font-semibold tracking-[0.16em] text-mint uppercase">Education</h3>
          <EducationList items={profile.education} />
        </section>
      ) : null}
    </Sheet>
  );
};

export const CompactResume = ({ profile }: { profile: Profile }) => {
  const contact = contactParts(profile);
  return (
    <Sheet profile={profile} className="text-[10pt]">
      <header className="flex flex-wrap items-end justify-between gap-3 border-b border-ink pb-2">
        <div>
          <h2 className="font-display text-[20pt] leading-none">{profile.fullName || "Your name"}</h2>
          {profile.headline ? <p className="mt-1">{profile.headline}</p> : null}
        </div>
        {contact.length ? <p className="max-w-[90mm] text-right text-[8.5pt] text-moss">{contact.join(" · ")}</p> : null}
      </header>
      {profile.summary ? <p className="mt-2">{profile.summary}</p> : null}
      {profile.experience.length ? (
        <section className="mt-3">
          <h3 className="text-[9pt] font-semibold tracking-[0.12em] uppercase">Experience</h3>
          <ExperienceList items={profile.experience} compact />
        </section>
      ) : null}
      {profile.skills.length ? (
        <section className="mt-3">
          <h3 className="text-[9pt] font-semibold tracking-[0.12em] uppercase">Skills</h3>
          <p className="mt-1">{profile.skills.join(" · ")}</p>
        </section>
      ) : null}
      {profile.projects.length ? (
        <section className="mt-3">
          <h3 className="text-[9pt] font-semibold tracking-[0.12em] uppercase">Projects</h3>
          <ProjectList items={profile.projects} />
        </section>
      ) : null}
      {profile.education.length ? (
        <section className="mt-3">
          <h3 className="text-[9pt] font-semibold tracking-[0.12em] uppercase">Education</h3>
          <EducationList items={profile.education} />
        </section>
      ) : null}
    </Sheet>
  );
};

export const ResumeDocument = ({ profile, template }: { profile: Profile; template: ResumeTemplateId }) => {
  if (template === "modern") return <ModernResume profile={profile} />;
  if (template === "compact") return <CompactResume profile={profile} />;
  return <ClassicResume profile={profile} />;
};
