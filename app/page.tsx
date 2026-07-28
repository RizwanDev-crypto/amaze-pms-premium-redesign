import { ContactForm } from "@/components/contact-form";
import { CountUp } from "@/components/count-up";
import { HeroVisual } from "@/components/hero-visual";
import { Icon } from "@/components/icons";
import { Logo } from "@/components/logo";
import { Navbar } from "@/components/navbar";
import { Reveal } from "@/components/reveal";
import { locations, services, strengths } from "@/data/site";

const metrics = [
  { value: 15000, suffix: "+", label: "trained professionals" },
  { value: 200, suffix: "+", label: "valued clients" },
  { value: 20, suffix: "M+", label: "sq. ft. managed" },
  { value: 5, suffix: "", label: "operating states" },
];

export default function Home() {
  return (
    <main id="top">
      <div className="scroll-progress" aria-hidden="true" />
      <Navbar />

      <section className="hero section-dark">
        <div className="hero-grid-bg" aria-hidden="true" />
        <div className="container hero-layout">
          <div className="hero-copy">
            <div className="eyebrow"><span /> Integrated property operations, reimagined</div>
            <h1>
              Built for properties that need to run <em>beautifully.</em>
            </h1>
            <p className="hero-lede">
              Amaze brings people, processes and technical expertise together to create safer,
              cleaner and more efficient spaces—at enterprise scale.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#contact">
                Request a proposal <Icon name="arrow" />
              </a>
              <a className="text-link" href="#services">
                Explore our services <span>↘</span>
              </a>
            </div>
            <div className="hero-proof">
              <div className="avatar-stack" aria-hidden="true"><i/><i/><i/><i/></div>
              <p><strong>Trusted across India</strong><span>Commercial, residential and institutional portfolios</span></p>
            </div>
          </div>
          <HeroVisual />
        </div>
        <div className="container hero-bottom">
          <span>Scroll to explore</span>
          <div className="scroll-line"><i /></div>
          <span>Since 2001</span>
        </div>
      </section>

      <section className="metrics-strip" aria-label="Company statistics">
        <div className="container metric-grid">
          {metrics.map((metric) => (
            <div className="metric" key={metric.label}>
              <strong><CountUp value={metric.value} suffix={metric.suffix} /></strong>
              <span>{metric.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section intro" id="about">
        <div className="container">
          <Reveal className="section-heading heading-wide">
            <div>
              <span className="kicker">One partner. Every detail.</span>
              <h2>Property management that works as one connected system.</h2>
            </div>
            <p>
              Founded in 2001, Amaze PMS provides integrated, in-house property management
              services across India—combining trained teams with disciplined operating systems.
            </p>
          </Reveal>

          <div className="capability-grid">
            <Reveal className="capability-visual" delay={80}>
              <div className="radar-card">
                <div className="radar-label"><span>Live operations view</span><b>AMAZE OS</b></div>
                <div className="radar-map" aria-hidden="true">
                  <svg viewBox="0 0 650 430">
                    <defs>
                      <radialGradient id="radarFill"><stop offset="0" stopColor="#75ffe0" stopOpacity=".3"/><stop offset="1" stopColor="#75ffe0" stopOpacity="0"/></radialGradient>
                    </defs>
                    <circle cx="325" cy="215" r="185" fill="url(#radarFill)" />
                    <circle cx="325" cy="215" r="160" fill="none" stroke="currentColor" strokeOpacity=".12" />
                    <circle cx="325" cy="215" r="105" fill="none" stroke="currentColor" strokeOpacity=".14" />
                    <circle cx="325" cy="215" r="52" fill="none" stroke="currentColor" strokeOpacity=".18" />
                    <path d="M325 215 465 125" stroke="#67eddc" strokeOpacity=".5" />
                    <path d="M110 320C204 230 245 337 325 215s154-44 215-126" fill="none" stroke="#6cf4dd" strokeOpacity=".7" />
                    {[[110,320],[223,277],[325,215],[415,186],[540,89],[463,125]].map(([x,y], index)=><g key={index}><circle cx={x} cy={y} r="8" fill="#0d222c" stroke="#74ffe2"/><circle cx={x} cy={y} r="3" fill="#74ffe2"/></g>)}
                  </svg>
                  <div className="radar-ping ping-a"/><div className="radar-ping ping-b"/>
                </div>
                <div className="radar-stats">
                  <div><small>Response</small><strong>14 min</strong></div>
                  <div><small>Sites online</small><strong>100%</strong></div>
                  <div><small>Open tasks</small><strong>24</strong></div>
                </div>
              </div>
            </Reveal>
            <div className="capability-copy">
              <Reveal delay={100}>
                <span className="number-label">01 / Integrated delivery</span>
                <h3>Less fragmentation.<br/>More accountability.</h3>
                <p>
                  From security and housekeeping to MEP, gardening, pest control, help desk,
                  parking and community operations—our teams work through one coordinated model.
                </p>
              </Reveal>
              <Reveal className="feature-list" delay={180}>
                {["All core services delivered in-house", "Site-specific SOPs and checklists", "Structured audits and improvement plans"].map((item)=><div key={item}><Icon name="check"/><span>{item}</span></div>)}
              </Reveal>
              <Reveal delay={220}><a className="inline-link" href="#services">See the complete service ecosystem <Icon name="arrow"/></a></Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section services-section" id="services">
        <div className="container">
          <Reveal className="section-heading">
            <div><span className="kicker">Our service ecosystem</span><h2>Expertise around every square foot.</h2></div>
            <p>Flexible modules that can operate independently or as one integrated facility-management solution.</p>
          </Reveal>
          <div className="service-grid">
            {services.map((service, index) => (
              <Reveal className="service-card" key={service.title} delay={(index % 4) * 70}>
                <div className="service-top"><span>{service.number}</span><div className="service-icon"><Icon name={service.icon}/></div></div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="service-tags">{service.tags.map((tag)=><span key={tag}>{tag}</span>)}</div>
                <div className="card-arrow"><Icon name="arrow"/></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section strength-section section-dark" id="strength">
        <div className="strength-orb" aria-hidden="true" />
        <div className="container strength-layout">
          <div className="strength-sticky">
            <Reveal>
              <span className="kicker kicker-light">Operational strength</span>
              <h2>Consistency is not a promise. It is a system.</h2>
              <p>Every site is supported by documented processes, training, audits, escalation and continuous improvement.</p>
              <div className="audit-chip"><span className="pulse-dot"/> Continuous performance monitoring</div>
            </Reveal>
          </div>
          <div className="strength-list">
            {strengths.map((strength, index) => (
              <Reveal className="strength-item" key={strength.title} delay={index * 65}>
                <span>0{index + 1}</span>
                <div><h3>{strength.title}</h3><p>{strength.text}</p></div>
                <Icon name="chevron" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section sectors-section">
        <div className="container">
          <Reveal className="section-heading heading-wide">
            <div><span className="kicker">Built for complex environments</span><h2>One operating standard. Many property types.</h2></div>
            <p>Our delivery model adapts to the rhythm, risks and expectations of every portfolio.</p>
          </Reveal>
          <div className="sector-grid">
            {[
              ["01", "Corporate campuses", "Productive, polished and people-ready workplaces."],
              ["02", "Residential communities", "Safer, cleaner and more responsive resident experiences."],
              ["03", "Industrial facilities", "Disciplined technical operations and compliance-led support."],
              ["04", "Institutions & healthcare", "High-accountability environments with rigorous service standards."],
            ].map(([number,title,text], index)=>(
              <Reveal className="sector-card" key={title} delay={index*70}>
                <span>{number}</span><h3>{title}</h3><p>{text}</p><div className="sector-line"/>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section presence-section" id="presence">
        <div className="container presence-layout">
          <div className="presence-copy">
            <Reveal>
              <span className="kicker">PAN-India capability</span>
              <h2>Local execution.<br/>Enterprise confidence.</h2>
              <p>
                Headquartered in Cyberabad, Hyderabad, Amaze supports operations across key southern and eastern Indian states—with scalable teams and common standards.
              </p>
            </Reveal>
            <Reveal className="location-list" delay={100}>
              {locations.map((location, index)=><div key={location}><span>0{index+1}</span><strong>{location}</strong><i/></div>)}
            </Reveal>
          </div>
          <Reveal className="india-visual" delay={140}>
            <div className="map-label">Operational presence</div>
            <svg viewBox="0 0 620 650" role="img" aria-label="Abstract map showing Amaze PMS operating presence in India">
              <defs><linearGradient id="indiaFill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#133d51"/><stop offset="1" stopColor="#071b24"/></linearGradient></defs>
              <path d="M255 55 350 79l38 57 77 24-12 64 51 49-30 51 16 70-70 36-40 80-57 84-28-53-51-55-26-73-62-43-15-66 46-42-20-63 50-38 19-61 69-15Z" fill="url(#indiaFill)" stroke="#6bf6dc" strokeOpacity=".34"/>
              <path d="M300 365c45 20 83 45 111 93" fill="none" stroke="#73ffe2" strokeOpacity=".28" strokeDasharray="5 12"/>
              {[[294,391,"Telangana"],[276,442,"Andhra Pradesh"],[242,418,"Karnataka"],[295,519,"Tamil Nadu"],[390,292,"Odisha"]].map(([x,y,label], index)=><g key={String(label)}><circle cx={Number(x)} cy={Number(y)} r="16" fill="#6ff6df" opacity=".09" className={`map-wave wave-${index}`}/><circle cx={Number(x)} cy={Number(y)} r="5" fill="#77ffe3"/><text x={Number(x)+14} y={Number(y)+5} fill="#dffcf7" fontSize="14">{label}</text></g>)}
            </svg>
            <div className="map-card"><small>Headquarters</small><strong>Cyberabad, Hyderabad</strong><span>4th Floor, High Mark Chambers</span></div>
          </Reveal>
        </div>
      </section>

      <section className="section contact-section section-dark" id="contact">
        <div className="contact-grid-bg" aria-hidden="true" />
        <div className="container contact-layout">
          <div className="contact-copy">
            <Reveal>
              <span className="kicker kicker-light">Start a conversation</span>
              <h2>Let&apos;s make your property work better.</h2>
              <p>Share your portfolio needs and our team will help shape the right operating model.</p>
            </Reveal>
            <Reveal className="contact-details" delay={100}>
              <a href="tel:+919100694137"><Icon name="phone"/><span><small>Call us</small><strong>+91 91006 94137</strong></span></a>
              <a href="mailto:Info@amazepms.com"><Icon name="mail"/><span><small>Email us</small><strong>Info@amazepms.com</strong></span></a>
              <div><Icon name="pin"/><span><small>Visit us</small><strong>Khajaguda X Road, Cyberabad</strong></span></div>
            </Reveal>
          </div>
          <Reveal className="form-shell" delay={120}><ContactForm /></Reveal>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-top">
          <div className="footer-brand"><Logo/><p>Integrated property management for safer, cleaner and more efficient spaces.</p></div>
          <div><strong>Navigate</strong><a href="#about">About</a><a href="#services">Services</a><a href="#strength">Our strength</a><a href="#presence">Presence</a></div>
          <div><strong>Services</strong><a href="#services">Facility management</a><a href="#services">Security</a><a href="#services">Housekeeping</a><a href="#services">MEP & technical</a></div>
          <div><strong>Connect</strong><a href="tel:+919100694137">+91 91006 94137</a><a href="mailto:Info@amazepms.com">Info@amazepms.com</a><span>Cyberabad, Hyderabad</span></div>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} Amaze Property Management Solutions Pvt Ltd.</span><span>Redesign concept · All rights reserved</span></div>
      </footer>
    </main>
  );
}
