import React from 'react';
import { useSiteData } from '../../context/SiteDataContext.jsx';
import { SectionHeading } from '../ui/SectionHeading.jsx';

export function Education() {
  const { data } = useSiteData();
  const { title, items } = data.education;

  return (
    <section id="education" className="border-y border-line bg-surface/30 py-16 md:py-20">
      <div className="container-x">
        <SectionHeading title={title} />

        <ul className="mt-8 divide-y divide-line border-y border-line">
          {items.map((item) => (
            <li key={item.id} className="grid grid-cols-1 gap-2 py-6 md:grid-cols-12 md:gap-8">
              <p className="text-muted md:col-span-4">{item.period}</p>
              <div className="md:col-span-8">
                <h3 className="font-display text-2xl text-ink">{item.school}</h3>
                <p className="mt-1 text-ink/75">
                  {item.degree}
                  {item.gpa ? `, ${item.gpa}` : ''}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
