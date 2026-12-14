import type { ReactNode } from 'react';

type SectionLink = readonly [fragment: string, label: string];

export function ClosingServiceIntro({
  title,
  description,
  directoryLink,
  actions,
  image,
}: {
  title: string;
  description: string;
  directoryLink: ReactNode;
  actions: ReactNode;
  image: ReactNode;
}) {
  return (
    <header className="nx-wrap nx-detail-hero closing-service-intro" data-closing-masthead="">
      {directoryLink}
      <div className="service-layout-title" data-service-masthead="brief-and-photo">
        <p className="nx-label">Closing Specialist</p>
        <h1>{title}</h1>
      </div>
      <div className="nx-detail-title">
        <p className="nx-lead">{description}</p>
        <div className="nx-actions">{actions}</div>
      </div>
      {image}
    </header>
  );
}

export function ClosingServiceReading({
  sections,
  children,
}: {
  sections: readonly SectionLink[];
  children: ReactNode;
}) {
  return (
    <div className="nx-wrap closing-service-reading" data-closing-reading="">
      <nav className="closing-service-menu" aria-labelledby="closing-service-contents">
        <p id="closing-service-contents">On this page</p>
        <ul>
          {sections.map(([fragment, label]) => (
            <li key={fragment}><a href={`#${fragment}`}>{label}</a></li>
          ))}
        </ul>
      </nav>
      <div className="closing-service-content">{children}</div>
    </div>
  );
}

export function ClosingServiceSection({
  stage,
  id,
  as: Tag = 'section',
  children,
}: {
  stage: 'scope' | 'workflow' | 'example' | 'handoff' | 'faq' | 'contact';
  id?: string;
  as?: 'section' | 'footer';
  children: ReactNode;
}) {
  return <Tag id={id} className="closing-service-section" data-closing-stage={stage}>{children}</Tag>;
}
