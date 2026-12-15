import { ClosingServiceIntro, ClosingServiceReading, ClosingServiceSection } from './services/closing-service-layout';
import { ServiceReviewPacket, ServiceReviewQuestion } from './services/service-review-packet';
import { OperatingNotes } from "./services/OperatingNotes";
import { ConfirmedDirectory, confirmedOfferings, type Offering } from './services/confirmed-offerings';
import ScopeExample from './services/ScopeExample';
import Image from 'next/image';
import { serviceEditorial } from './services/editorial';
import './services/service-directory.css';
import type {ReactNode} from 'react';
import d from './refresh-data.json';
import reviews from './refresh-reviews.json';
import {ExperienceMotion} from './experience-motion';
import {LibraryBrowser} from './library-browser';
type Service=typeof d.services[number];
export function Action({children='Book a free consultation',href='/contact-us',quiet=false}:{children?:ReactNode;href?:string;quiet?:boolean}){return <a href={href} className={'nx-button'+(quiet?' nx-quiet':'')}>{children}<span aria-hidden="true">↗</span></a>}
export function Photo({name,src,alt='',priority=false}:{name?:string;src?:string;alt?:string;priority?:boolean}){return <div className="nx-photo"><img src={src||'/refresh-20261113/'+name+'.webp'} alt={(name&&d.photos[name as keyof typeof d.photos]?.alt)||alt||d.brand+' team working together'} style={{objectPosition:name?d.photos[name as keyof typeof d.photos]?.position:undefined}} width="2200" height="1467" loading={priority?'eager':'lazy'} fetchPriority={priority?'high':undefined}/></div>}
export function SiteHeader(){return <header data-site-header="sticky" className={'nx-header nx-'+d.theme}><a className="nx-brand" href="/" aria-label={d.brand+' home'}><span className="nx-brand-row"><img src="/refresh-20261113/logo.svg" alt="" width="34" height="34"/><strong>{d.short}</strong></span><small>Powered by StealthAgents</small></a><nav aria-label="Main navigation"><a href="/">Home</a><a href="/services">Services</a><a className="nx-nav-contact" href="/contact-us">Contact Us <span aria-hidden="true">↗</span></a></nav></header>}
export function SiteFooter(){return <footer data-site-footer="true" className={'nx-footer nx-'+d.theme}><div className="nx-wrap nx-footer-grid"><div><a className="site-footer-brand-link nx-footer-brand" href="/"><img className="site-footer-brand-icon" src="/refresh-20261113/logo.svg" alt="" width="36" height="36" /><span>{d.brand}</span></a><p>{d.footer}</p><a href="/contact-us">Talk about your team ↗</a></div><div><h2>Services</h2>{d.services.map(s=><a href={'/services/'+s.slug} key={s.slug}>{s.title}</a>)}</div><div data-footer-menu="true"><h2>Explore</h2><a href="/">Home</a><a href="/about">About</a><a href="/blog">Blog</a><a href="/research">Research</a><a href="/contact-us">Contact Us</a><h2 className="nx-legal-heading">Legal</h2><a href="/privacy">Privacy Policy</a><a href="/terms">Terms of Service</a></div><div className="nx-parent"><h2>Parent company</h2><a className="nx-sa-logo" href="https://stealthagents.com/"><img src="/refresh-20261113/stealth-agents-logo.png" width="149" height="50" alt="StealthAgents"/></a><p>StealthAgents recruits, employs, and supports the remote professionals who deliver this work. {d.brand} is a StealthAgents subsidiary.</p><a href="https://stealthagents.com/">Powered by StealthAgents ↗</a></div></div><div className="nx-wrap nx-footer-bottom"><span>© {new Date().getFullYear()} {d.brand}</span><span>Administrative support. Your team retains professional judgment and final decisions.</span></div></footer>}
function Wrap({children,className=''}:{children:ReactNode;className?:string}){return <main id="main-content" className={'nx-page nx-'+d.theme+' '+className}><ExperienceMotion/>{children}</main>}
function Hero(){const title=<h1>{d.heading[0]}<br/><em>{d.heading[1]}</em></h1>;const actions=<div className="nx-actions"><Action/><Action href="/services" quiet>Explore our services</Action></div>;
 if(d.theme==='growth')return <section className="nx-growth-hero nx-wrap"><div className="nx-growth-title"><p className="nx-label">Business development, thoughtfully supported</p>{title}</div><div className="nx-growth-stage"><div><p className="nx-lead">{d.intro}</p>{actions}</div><Photo name="home" priority alt="Business development colleagues preparing a sales conversation"/></div><div className="nx-signal-row">{d.words.map(w=><span key={w}>{w}</span>)}</div></section>;
 if(d.theme==='closing')return <section className="nx-closing-hero nx-wrap"><div className="nx-closing-title"><p className="nx-label">The work behind a well-prepared closing</p>{title}</div><div className="nx-closing-composition"><Photo name="home" priority alt="Real estate professionals reviewing a property transaction"/><div className="nx-closing-note"><p className="nx-lead">{d.intro}</p>{actions}<p className="nx-caption">Documents. Dates. People. Brought together.</p></div></div></section>;
 if(d.theme==='success')return <section className="nx-success-hero"><div className="nx-wrap"><div><p className="nx-label">Customer success, supported</p>{title}<p className="nx-lead">{d.intro}</p>{actions}</div><div className="nx-success-picture"><Photo name="home" priority alt="Customer success professionals having a thoughtful account conversation"/><div className="nx-picture-caption"><span>Keep the relationship human.</span><span aria-hidden="true">↗</span></div></div></div></section>;
 return <section className="nx-education-hero nx-wrap"><div className="nx-education-top"><div><p className="nx-label">For the people who make learning happen</p>{title}</div><div><p className="nx-lead">{d.intro}</p>{actions}</div></div><div className="nx-education-photos"><Photo name="home" priority alt="Educators collaborating in a welcoming learning environment"/><div className="nx-education-note"><p>Thoughtful support.<br/>Every school day.</p><span>Programs, people, and the details that connect them.</span></div></div></section>;
}
type ServiceCardData = Pick<Service, "slug" | "title" | "description" | "image" | "alt"> & Partial<Pick<Service, "position">>;
function ServiceCard({s}:{s:ServiceCardData}){return <article className="nx-service-card"><a href={'/services/'+s.slug} className="nx-card-image" aria-label={s.title}><img src={s.image} alt={s.alt} width="1100" height="735" loading="lazy" style={{objectPosition:s.position}}/></a><div className="nx-card-copy"><h3><a href={'/services/'+s.slug}>{s.title}</a></h3><p>{s.description}</p><a className="nx-text-link" href={'/services/'+s.slug}>Explore this service <span aria-hidden="true">↗</span></a></div></article>}
function Catalog({all=false}:{all?:boolean}){return <section className={'nx-wrap nx-catalog'+(all?' nx-directory':'')} id="services-directory"><div className="nx-section-heading"><div><p className="nx-label">{all?'Find your starting point':'Where we can help'}</p><h2>{all?({growth:'Build a better opportunity workflow.',closing:'Choose the support your files need.',success:'The right help, at the right moment.',education:'A little more support. A lot more focus.'}[d.theme]):d.serviceHeading}</h2></div><p>{all?'Explore the responsibilities, preparation, and review process behind each role. Begin with a focused queue and connect related work as your team settles into a rhythm.':d.intro}</p></div><div className="nx-service-grid">{d.services.slice(0,all?8:4).map(s=><ServiceCard key={s.slug} s={s}/>)}</div>{!all&&<div className="nx-catalog-more"><Action href="/services" quiet>Explore all eight services</Action></div>}</section>}
function Story(){return <section className="nx-story"><div className="nx-wrap"><div className="nx-story-heading"><p className="nx-label">A more considered working day</p><h2>{d.storyHeading}</h2><p className="nx-reveal-copy">{d.story}</p></div><div className="nx-principles">{d.words.map((w,i)=><article key={w}><span className="nx-symbol" aria-hidden="true">{['↗','↔','✳'][i]}</span><h3>{w}</h3><p>{[d.services[0].description,d.services[2].description,d.services[4].description][i]}</p><a href={'/services/'+d.services[i*2].slug}>See how it works ↗</a></article>)}</div></div></section>}
function Handoff(){return <section className="nx-wrap nx-handoff"><div><p className="nx-label">A useful first brief</p><h2>{d.theme==='education'?'Built around your program.':d.theme==='closing'?'Your process, carefully supported.':d.theme==='success'?'Support that fits your customer team.':'A role shaped around real work.'}</h2><p>Start with the work you already know. We help define a role around your tools, working hours, and review process, so the first handoff has a clear purpose.</p><Action/></div><div className="nx-handoff-rows"><details open><summary>Bring a real example</summary><p>A current queue or representative record helps clarify the inputs, the expected output, and where work gets stuck. Use a sanitized example when discussing private records.</p></details><details><summary>Name the decision owner</summary><p>Your manager sets priorities and retains consequential decisions. The assistant prepares the record, follows approved instructions, and routes exceptions with context.</p></details><details><summary>Agree on the review rhythm</summary><p>Choose a manageable first scope, inspect completed work together, and keep corrections attached to the source. Expand the role after the handoff is working reliably.</p></details></div></section>}
export function Reviews(){return <section className="nx-reviews" aria-label="StealthAgents client reviews"><div className="nx-wrap nx-review-heading"><p className="nx-label">StealthAgents client reviews</p><h2>Good people make a difference.</h2></div><div className="nx-review-window"><div className="nx-review-track">{[...reviews,...reviews].map((r,i)=><blockquote key={i} aria-hidden={i>=reviews.length?true:undefined}><p>“{r.quote}”</p><cite>{r.name}</cite></blockquote>)}</div></div><p className="nx-wrap nx-review-source">Client feedback published by our parent company, <a href="https://stealthagents.com/services/">StealthAgents</a>.</p></section>}
export function Team(){return <section className="nx-team"><div className="nx-wrap nx-team-grid"><Photo src="/refresh-20261113/bacolod-team.png" alt="The StealthAgents team together in Bacolod"/><div><a className="nx-sa-logo" href="https://stealthagents.com/"><img src="/refresh-20261113/stealth-agents-logo.png" width="149" height="50" alt="StealthAgents"/></a><p className="nx-label">Our parent company</p><h2>A real team behind your support.</h2><p>{d.brand} is a StealthAgents subsidiary. StealthAgents recruits, employs, and supports the remote professionals delivering your work, with help through matching, onboarding, and ongoing account support.</p><p>You bring the goals and retain the decisions. We help organize dependable day-to-day support around your team.</p><a className="nx-text-link" href="https://stealthagents.com/">Meet StealthAgents ↗</a></div></div></section>}
function Reading(){return <section className="nx-wrap nx-reading"><div className="nx-section-heading"><h2>{d.theme==='closing'?'From the closing desk.':d.theme==='education'?'Keep the conversation growing.':d.theme==='success'?'A fresh perspective on the work.':'Ideas for your next move.'}</h2><p>Practical guidance and source-led research for the people designing better support.</p></div><div className="nx-reading-grid">{(['blog','research'] as const).map(k=><a href={'/'+k} key={k}><Photo name={k} alt={k==='blog'?'Professionals discussing practical ideas':'A team reviewing research and source material'}/><div><h3>{k==='blog'?'Blog':'Research'} <span aria-hidden="true">↗</span></h3><p>{k==='blog'?'Useful guidance for the everyday work.':'Evidence, context, and questions worth asking.'}</p></div></a>)}</div></section>}
function Closing(){return <section className="nx-final"><div className="nx-wrap"><h2>{d.close}</h2><div><p>Tell us what needs attention. We’ll help you turn the work into a clear support role.</p><Action/></div></div></section>}
function FAQ(){return <section className="nx-wrap nx-faq"><h2>A few things to know.</h2><div><details><summary>Can we start with one service?</summary><p>Yes. A focused first queue makes it easier to define a useful output, review the work, and refine the instructions before expanding responsibilities.</p></details><details><summary>Who makes the decisions?</summary><p>Your organization retains strategy, approvals, policy, and professional judgment. The assistant handles the preparation and coordination you authorize.</p></details><details><summary>What happens after the inquiry?</summary><p>After your request is accepted, you can choose a time for a free conversation. We discuss your priorities, tools, working hours, and the responsibilities you want to delegate.</p></details></div></section>}
export function HomeExperience(){return <Wrap><Hero/>{d.theme==='closing'?<><Story/><Catalog/></>:<><Catalog/><Story/></>}<Handoff/><Reviews/><Reading/><FAQ/><Closing/></Wrap>}
function PageHero({title,intro,image,label}:{title:string;intro:string;image:string;label:string}){return <header className="nx-page-hero"><div className="nx-wrap"><div className="nx-page-heading"><p className="nx-label">{label}</p><h1>{title}</h1><p className="nx-lead">{intro}</p><div className="nx-actions"><Action/><Action href="/services#services-directory" quiet>Explore the services</Action></div></div><Photo name={image} priority/></div></header>}
const directoryGroups = [
  [
    "contract-file",
    "Contract file and milestones",
    [
      "closing-checklist-support",
      "document-coordination",
      "date-milestone-tracking"
    ]
  ],
  [
    "signing-desk",
    "Closing and signing coordination",
    [
      "closing-file-preparation",
      "signing-appointment-coordination",
      "stakeholder-updates",
      "closing-exception-follow-up"
    ]
  ],
  [
    "records",
    "Post-closing records",
    [
      "post-closing-records"
    ]
  ]
] as const;

function ServiceDirectory() {
  return <section className="nx-wrap service-stage-directory file-directory" id="services-directory" aria-labelledby="directory-title">
    <h2 id="directory-title">Closing support from contract to archive</h2>
    <nav aria-label="Service categories">
      {directoryGroups.map(([id, title]) => <a key={id} href={`#${id}`}>{title}</a>)}
    </nav>
    {directoryGroups.map(([id, title, slugs]) => (
      <section className="service-stage" id={id} key={id} aria-labelledby={`${id}-group`}>
        <h3 id={`${id}-group`}>{title}</h3>
        <div className="nx-service-grid">
          {d.services.filter(({ slug }) => slugs.some((item) => item === slug)).map((service) => <ServiceCard key={service.slug} s={service} />)}
        </div>
      </section>
    ))}
  </section>;
}

export function ServicesExperience(){return <Wrap className="nx-services"><PageHero title={d.serviceHeading} intro={d.intro} image="services" label={d.brand+' / Services'}/><ServiceDirectory/><ConfirmedDirectory /><Handoff/><Story/><FAQ/><Closing/></Wrap>}
function List({items}:{items:string[]}){return <ul className="nx-list">{items.map((x,i)=><li key={i}>{x}</li>)}</ul>}
type ServiceExperienceProps =
  | { s: Service; offering?: never; slug?: never }
  | { s?: never; offering: Offering; slug: string };

const specialistAudience: Record<string, string> = {
  coordination: 'teams coordinating documents, dates, and transaction participants.',
  closing: 'teams preparing files, appointments, and settlement handoffs.',
  'post-closing': 'teams keeping final records, delivery, and follow-up traceable.',
  controls: 'teams organizing evidence, open questions, and reviewer decisions.',
};

const specialistControls = [
  'Connect each status to its dated source and approved file reference.',
  'Record missing evidence alongside the person assigned to review it.',
  'Confirm any change to the handoff with the authorized owner.',
];

export function ServiceExperience(props: ServiceExperienceProps) {
  const { s, offering } = props;
  const slug = s ? s.slug : props.slug;
  const editorial = s && serviceEditorial[slug];
  const [scope, evidence, ...examples] = offering?.editorial?.sections ?? [];
  const title = s ? editorial?.[0] ?? s.title : offering.editorial?.heading ?? offering.title;
  const description = s ? s.description : offering.deliverable;
  const controls = s?.controls ?? specialistControls;
  const workflow = s ? s.workflow : offering.workflow;
  const related = offering
    ? Object.entries(confirmedOfferings)
      .filter(([candidate, item]) => candidate !== slug && item.group === offering.group)
      .slice(0, 3)
      .map(([candidate, item]) => ({ slug: candidate, title: item.title, description: item.deliverable, image: item.photo, alt: item.alt }))
    : d.services.filter(item => item.slug !== slug).slice(0, 3);
  const faqs = s?.faqs ?? (offering ? [
    { question: 'What should be included in the first example?', answer: `${offering.deliverable} Use fictional or redacted records when scoping the work.` },
    { question: 'Where do exceptions go?', answer: offering.owner },
    ...(offering.editorial?.questions ?? []),
  ] : []);
  const sections = [
    ['scope', 'Scope'],
    ['workflow', 'Workflow'],
    ['working-example', 'Worked example'],
    ['review-handoff', 'Owner handoff'],
    ['review-packet', 'Review checklist'],
    ['service-questions', 'FAQ'],
  ] as const;
  const schema = s ? {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.title,
    description: s.description,
    url: `https://${d.domain}/services/${s.slug}`,
    provider: { '@type': 'Organization', name: d.brand },
  } : null;

  return (
    <Wrap className="nx-detail">
      {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />}
      <ClosingServiceIntro
        title={title}
        description={description}
        directoryLink={<a className="nx-back" href={offering ? "/services#additional-services" : "/services"}>{offering ? "All services" : "← All services"}</a>}
        image={s ? <Photo src={s.image} alt={s.alt} priority /> : (
          <div className="nx-photo"><Image src={offering.photo} alt={offering.alt} fill priority sizes="(max-width: 800px) 90vw, 46vw" /></div>
        )}
        actions={<>
          <Action>{offering ? "Discuss this workflow" : "Discuss this service"}</Action>
          <Action href="#scope" quiet>Explore the scope</Action>
        </>}
      />
      <ClosingServiceReading sections={sections}>
        <ClosingServiceSection stage="scope" id="scope">
          {offering && <span id="offering-scope" className="closing-legacy-anchor" />}
          <p className="nx-label">The work in context</p>
          <h2>A clearer view of the file.</h2>
          <p className="nx-lead">{s?.intro ?? scope?.paragraphs[0] ?? description}</p>
          <p className="nx-audience">Designed for {s ? s.audience.charAt(0).toLowerCase() + s.audience.slice(1) : specialistAudience[offering.group]}</p>
          <div className="closing-scope-detail">
            <h2>A clear role.<br />Useful work in return.</h2>
            <p>Agree on the responsibilities and expected outputs before the role begins. These are the practical pieces your manager can inspect and refine.</p>
            <div className="nx-scope-grid">
              <article><h3>{scope?.heading ?? "What we work on"}</h3><List items={s?.work ?? scope?.paragraphs.slice(1) ?? workflow} /></article>
              <article><h3>{evidence?.heading ?? "What you receive"}</h3><List items={s?.outputs ?? [description, ...(evidence?.paragraphs ?? [])]} /></article>
            </div>
            <details className="nx-inputs" open>
              <summary>What helps us get started</summary>
              <List items={s?.inputs ?? ["A sample file with the transaction and source references", "The current instructions and named reviewing owner"]} />
            </details>
          </div>
        </ClosingServiceSection>
        <ClosingServiceSection stage="workflow" id="workflow">
          {offering && <span id="offering-workflow" className="closing-legacy-anchor" />}
          <p className="nx-label">A working relationship</p>
          <h2>Easy to follow.<br />Easy to review.</h2>
          <p>Good support is visible in the record. Your team should be able to trace an update, see what remains open, and understand who needs to decide.</p>
          <div className="closing-workflow-columns">
            <div>
              <h3>A practical way to begin</h3>
              <ol>{workflow.map(step => <li key={step}>{step}</li>)}</ol>
            </div>
            <div><h3>How we check the work</h3><List items={controls} /></div>
          </div>
        </ClosingServiceSection>
        <ClosingServiceSection stage="example">
          {offering ? (
            <section id="working-example" className="closing-example-content">
              <span id="offering-example" className="closing-legacy-anchor" />
              <h2>How a real exception reaches the right owner</h2>
              <p>{offering.example}</p>
            </section>
          ) : <OperatingNotes slug={slug} className="closing-example-content" />}
          <div className="closing-scenario-notes">
            <h2>Where this fits in the working day.</h2>
            {s ? s.scenarios.map(scenario => <p key={scenario}>{scenario}</p>) : (
              <>
                {examples.map(({ heading, paragraphs }) => (
                  <div key={heading}>
                    <h3>{heading}</h3>
                    {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                  </div>
                ))}
                <ScopeExample id={title} />
              </>
            )}
          </div>
        </ClosingServiceSection>
        <ClosingServiceSection stage="handoff" id="review-handoff">
          {offering && <>
            <span id="offering-handoff" className="closing-legacy-anchor" />
            <h2>The handoff your team can review</h2>
            <p>{offering.deliverable}</p>
            <Action>Discuss your handoff</Action>
          </>}
          {editorial && (
            <>
              <h2>{editorial[1]}</h2>
              <p>{editorial[2]}</p>
              <Action>Discuss your handoff</Action>
            </>
          )}
          {offering ? (
            <><h3>Who owns the decision</h3><List items={[offering.owner]} /></>
          ) : (
            <>{editorial ? <h3>Decisions stay with you</h3> : <h2>Decisions stay with you</h2>}<List items={s.boundaries} /></>
          )}
        </ClosingServiceSection>
        <ServiceReviewPacket slug={slug} />
        <ClosingServiceSection stage="faq" id="service-questions">
          {offering && <span id="offering-faq" className="closing-legacy-anchor" />}
          <h2>Before we begin.</h2>
          {faqs.map(({ question, answer }) => (
            <details key={question}><summary>{question}</summary><p>{answer}</p></details>
          ))}
          <ServiceReviewQuestion slug={slug} />
        </ClosingServiceSection>
        <section className="nx-related">
          <div className="nx-section-heading">
            <h2>Connect the next piece.</h2>
            <p>Explore related responsibilities that may fit naturally alongside this role.</p>
          </div>
          <div>{related.map(item => <ServiceCard s={item} key={item.slug} />)}</div>
        </section>
        <ClosingServiceSection stage="contact">
          <h2>{offering ? "Plan the first handoff" : d.close}</h2>
          <p>{offering ? "Bring a representative task, its approved source and the name of the reviewer." : "Tell us what needs attention. We’ll help you turn the work into a clear support role."}</p>
          {offering ? <Action>Schedule a consultation</Action> : <Action />}
        </ClosingServiceSection>
      </ClosingServiceReading>
    </Wrap>
  );
}
export function ContactExperience({children}:{children:ReactNode}){return <Wrap className="nx-contact"><section className="nx-wrap nx-contact-grid"><aside><p className="nx-label">A free first conversation</p><h1>{d.contact}</h1><p>{d.intro}</p><div className="nx-contact-note"><h2>Start with the work.</h2><p>Tell us what takes time, where work gets stuck, and what useful support would look like.</p><ul><li>The responsibilities you want to delegate</li><li>Your systems and working hours</li><li>The person who will review the work</li></ul><strong>No complete job description needed.</strong></div></aside><div className="nx-form-panel" id="consultation-form"><h2>Book a free consultation</h2><p className="nx-form-intro">Share your details. After your request is accepted, choose a time to talk.</p>{children}<p className="nx-privacy">Your details are used to respond to your request. <a href="/privacy">Privacy Policy</a></p></div></section><Team/><Reviews/><Handoff/><FAQ/></Wrap>}
export function AboutExperience(){return <Wrap className="nx-about"><PageHero title={d.storyHeading} intro={d.story} image="services" label={d.brand}/><Story/><Team/><Handoff/><Reviews/><Closing/></Wrap>}
const libraryTitles={growth:['Notes for your next opportunity.','A clearer view of the market.'],closing:['A considered closing desk.','Context behind the closing.'],success:['Keep the relationship growing.','Better questions. Clearer context.'],education:['Ideas for a well-run learning day.','Evidence for thoughtful education support.']};
export function LibraryExperience({kind}:{kind:'blog'|'research'}){return <Wrap className={'nx-library nx-'+kind}><header className="nx-library-hero nx-wrap"><div><p className="nx-label">{kind==='blog'?'Blog':'Research'} / {d.brand}</p><h1>{libraryTitles[d.theme as keyof typeof libraryTitles][kind==='blog'?0:1]}</h1><p className="nx-lead">{kind==='blog'?'Practical guides for the decisions, handoffs, and recurring work behind your team.':'Source-led briefs that make the evidence, context, and limits easier to understand.'}</p><a className="nx-text-link" href="#library">Find your next read ↓</a></div><Photo name={kind} priority/></header><LibraryBrowser kind={kind} posts={d[kind]}/><Handoff/><Closing/></Wrap>}
