import React from 'react';
import { useSiteData } from '../../context/SiteDataContext.jsx';
import { SectionHeading } from '../ui/SectionHeading.jsx';
import { SkillIcon } from '../ui/SkillIcon.jsx';

export function Skills() {
  const { data } = useSiteData();
  const { title, items } = data.skills;

  return (
    <section id="skills" className="py-16 md:py-24">
      <div className="container-x">
        <SectionHeading title={title} />

        <ul className="mt-8 flex flex-wrap gap-3">
          {items.map((s) => (
            <li
              key={s.id}
              className="flex items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-2.5 text-[15px] text-ink/90 transition-colors hover:border-accent/60"
            >
              <SkillIcon slug={s.icon} name={s.name} url={s.iconUrl}/>
              {s.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
