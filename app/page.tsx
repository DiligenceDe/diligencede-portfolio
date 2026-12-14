'use client';

import { useState } from 'react';

const services = [
  { n: '01', title: 'Cloud Data Engineering', desc: 'Design and build reliable data platforms on Azure, Databricks, Microsoft Fabric and Snowflake.', tags: ['Azure', 'Databricks', 'Fabric'] },
  { n: '02', title: 'ETL & ELT Engineering', desc: 'Metadata-driven ingestion, incremental processing, orchestration and dependable data movement.', tags: ['ADF', 'PySpark', 'SQL'] },
  { n: '03', title: 'Lakehouse & Warehousing', desc: 'Medallion architectures, Delta Lake, dimensional models and analytics-ready data products.', tags: ['Delta Lake', 'Unity Catalog', 'Star Schema'] },
  { n: '04', title: 'Optimization & Modernization', desc: 'Improve Spark workloads, tune SQL, strengthen data quality and modernize legacy pipelines.', tags: ['Spark', 'Performance', 'Data Quality'] },
];
const tech = ['Azure Data Factory', 'Azure Databricks', 'ADLS Gen2', 'PySpark', 'Spark SQL', 'Delta Lake', 'Microsoft Fabric', 'Snowflake', 'Python', 'SQL', 'Unity Catalog', 'GitHub CI/CD'];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const email = 'hello@diligencede.com';
  const copyEmail = async () => { try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 1800); } catch { window.location.href = `mailto:${email}`; } };
  return <main>
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="nav-wrap"><nav className="nav container">
      <a className="brand" href="#home" aria-label="DiligenceDE home"><span className="brand-mark">D<span>.</span></span><span className="brand-name">Diligence<span>DE</span><small>DATA ENGINEERING</small></span></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? '✕' : '☰'}</button>
      <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
        <a href="#services" onClick={() => setMenuOpen(false)}>Services</a><a href="#work" onClick={() => setMenuOpen(false)}>Selected work</a><a href="#approach" onClick={() => setMenuOpen(false)}>Approach</a><a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Let&apos;s talk <span>↗</span></a>
      </div>
    </nav></header>

    <section className="hero container" id="home">
      <div className="hero-copy">
        <div className="eyebrow"><span className="pulse"/> INDEPENDENT DATA ENGINEERING CONSULTANCY</div>
        <h1>Make your data<br/>work <span className="gradient-text">smarter.</span></h1>
        <p className="hero-lede">We engineer modern data platforms that turn complex pipelines into trusted, scalable business intelligence.</p>
        <div className="hero-actions"><a className="button button-primary" href="#work">Explore our work <span>↗</span></a><a className="button button-ghost" href="#services">What we do <span>↓</span></a></div>
        <div className="hero-proof"><div className="proof-avatars"><i>D</i><i>DE</i><i>+</i></div><span>Practical engineering. Measurable outcomes.</span></div>
      </div>
      <div className="hero-visual" aria-label="Illustration of a modern data engineering pipeline">
        <div className="visual-grid"/><div className="orbit orbit-a"/><div className="orbit orbit-b"/>
        <div className="data-node node-source"><span className="node-icon">▤</span><b>DATA SOURCES</b><small>SQL · APIs · Events</small></div>
        <div className="data-node node-process"><span className="node-icon">⌘</span><b>PROCESSING</b><small>Transform · Validate</small></div>
        <div className="data-node node-lake"><span className="node-icon">◈</span><b>LAKEHOUSE</b><small>Bronze · Silver · Gold</small></div>
        <div className="data-node node-insight"><span className="node-icon">⌁</span><b>INSIGHTS</b><small>Analytics · AI</small></div>
        <svg className="flow-lines" viewBox="0 0 520 430" fill="none" aria-hidden="true"><path d="M125 117 C205 117 180 190 252 190"/><path d="M320 190 C385 190 345 110 420 110"/><path d="M320 230 C375 230 360 315 420 315"/><path d="M125 315 C190 315 190 230 252 230"/><circle cx="252" cy="190" r="4"/><circle cx="420" cy="110" r="4"/><circle cx="420" cy="315" r="4"/></svg>
        <div className="visual-caption"><span className="caption-dot"/> DATA FLOW / ARCHITECTURE 001</div>
      </div>
      <div className="hero-bottom"><span>ENGINEERING THE DATA FOUNDATION</span><span>SCROLL TO EXPLORE ↓</span></div>
    </section>

    <section className="ticker" aria-label="Technology expertise"><div className="ticker-track">{['AZURE DATA FACTORY','DATABRICKS','PYSPARK','DELTA LAKE','MICROSOFT FABRIC','SNOWFLAKE','SQL ENGINEERING','AZURE DATA FACTORY','DATABRICKS','PYSPARK','DELTA LAKE','MICROSOFT FABRIC','SNOWFLAKE','SQL ENGINEERING'].map((t,i)=><span key={i}>{t}<b>✳</b></span>)}</div></section>

    <section className="section container" id="services"><div className="section-heading"><div><div className="eyebrow">01 / WHAT WE DO</div><h2>Engineering built<br/>for <span className="gradient-text">what&apos;s next.</span></h2></div><p className="section-intro">From first ingestion to analytics-ready data products, we help teams build the foundations to move faster with confidence.</p></div>
      <div className="service-grid">{services.map(s=><article className="service-card" key={s.n}><div className="service-top"><span>{s.n} / CAPABILITY</span><span className="arrow">↗</span></div><h3>{s.title}</h3><p>{s.desc}</p><div className="tag-row">{s.tags.map(t=><span className="tag" key={t}>{t}</span>)}</div></article>)}</div>
    </section>

    <section className="section work-section" id="work"><div className="container"><div className="section-heading"><div><div className="eyebrow">02 / SELECTED WORK</div><h2>Real systems.<br/><span className="gradient-text">End-to-end thinking.</span></h2></div><p className="section-intro">A practical look at how we approach architecture, ingestion, transformation, governance and delivery.</p></div>
      <article className="project-card"><div className="project-info"><div className="project-label"><span className="project-index">FEATURED CASE STUDY / 001</span><span className="status-pill"><i/> REFERENCE IMPLEMENTATION</span></div><h3>AdventureWorks<br/><span>Modern Data Platform</span></h3><p>A metadata-driven Azure lakehouse that moves operational data through governed Bronze, Silver and Gold layers — with quality checks, incremental processing and recovery built in.</p><div className="project-tags"><span>Azure Data Factory</span><span>ADLS Gen2</span><span>Databricks</span><span>PySpark</span><span>Delta Lake</span><span>Unity Catalog</span></div><a className="text-link" href="#contact">Discuss a similar solution <span>↗</span></a></div>
        <div className="project-architecture"><div className="arch-header"><span>PLATFORM OVERVIEW</span><span>AZURE / LAKEHOUSE</span></div><div className="arch-source"><span className="arch-icon">▤</span><div><b>AdventureWorks OLTP</b><small>Operational source · SQL Server</small></div></div><div className="arch-connector">↓ <small>ADF · metadata-driven ingestion</small></div><div className="medallion"><div className="medal bronze"><b>01</b><strong>BRONZE</strong><small>Raw landing</small></div><div className="medal silver"><b>02</b><strong>SILVER</strong><small>Validated Delta</small></div><div className="medal gold"><b>03</b><strong>GOLD</strong><small>Business model</small></div></div><div className="arch-footer"><span>◈ DATABRICKS + DELTA LAKE</span><span>● GOVERNED</span></div></div>
      </article>
      <div className="project-note"><span>MORE PROJECTS IN THE PIPELINE</span><span>Fabric · Streaming · Snowflake <b>↗</b></span></div>
    </div></section>

    <section className="section container" id="approach"><div className="section-heading"><div><div className="eyebrow">03 / HOW WE WORK</div><h2>Clarity at every<br/><span className="gradient-text">data stage.</span></h2></div><p className="section-intro">Good engineering is more than moving data. It is about creating systems people can trust, understand and operate.</p></div>
      <div className="approach-grid"><div className="approach-step"><span>01</span><h3>Understand</h3><p>Align on the business outcome, source landscape, constraints and success measures.</p></div><div className="approach-step"><span>02</span><h3>Architect</h3><p>Shape the right platform, data model, security boundaries and delivery plan.</p></div><div className="approach-step"><span>03</span><h3>Engineer</h3><p>Build robust pipelines with quality, observability, performance and recovery in mind.</p></div><div className="approach-step"><span>04</span><h3>Enable</h3><p>Document, hand over and help teams confidently own their data platform.</p></div></div>
    </section>

    <section className="tech-section" id="about"><div className="container tech-layout"><div><div className="eyebrow">04 / TECHNOLOGY TOOLKIT</div><h2>Built on the<br/><span className="gradient-text">modern data stack.</span></h2><p className="section-intro">Deep practical experience across cloud data engineering, distributed processing and modern analytics platforms.</p><div className="tech-footnote">THE RIGHT TOOL FOR THE RIGHT DATA PROBLEM.</div></div><div className="tech-cloud">{tech.map((t,i)=><span className={i===0||i===1||i===6?'featured-tech':''} key={t}>{t}<b>↗</b></span>)}</div></div></section>

    <section className="section container about-strip"><div className="about-mark">D<span>.</span></div><div><div className="eyebrow">05 / ABOUT DILIGENCEDE</div><h2>Independent by design.<br/><span className="gradient-text">Committed to delivery.</span></h2><p>DiligenceDE is an independent data engineering consultancy focused on practical cloud data solutions. We bring hands-on engineering discipline to every engagement — from a single pipeline to an end-to-end lakehouse platform.</p></div></section>

    <section className="contact-section" id="contact"><div className="container contact-inner"><div className="eyebrow">06 / START A CONVERSATION</div><h2>Have a data challenge?<br/><span className="gradient-text">Let&apos;s engineer a solution.</span></h2><p>Tell us what you&apos;re building, fixing or trying to unlock. We&apos;d be glad to explore how we can help.</p><div className="contact-actions"><a className="button button-primary" href={`mailto:${email}?subject=${encodeURIComponent('Project enquiry - DiligenceDE')}`}>Start a project enquiry <span>↗</span></a><button className="button button-ghost copy-button" onClick={copyEmail}>{copied ? 'Email copied ✓' : email + '  ⧉'}</button></div><div className="contact-meta"><span>INDEPENDENT CONSULTANCY</span><span>REMOTE / WORLDWIDE</span></div></div></section>

    <footer className="footer"><div className="container footer-inner"><a className="brand" href="#home"><span className="brand-mark">D<span>.</span></span><span className="brand-name">Diligence<span>DE</span><small>DATA ENGINEERING</small></span></a><span>© {new Date().getFullYear()} DiligenceDE. Built with diligence.</span><a href="#home">BACK TO TOP ↑</a></div></footer>
  </main>;
}
