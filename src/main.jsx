import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const Icon = ({ name, size = 24, stroke = 1.8 }) => {
  const paths = {
    monitor: <><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></>,
    camera: <><path d="M14 5h-3l-2 2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2-2Z"/><circle cx="12" cy="13" r="3.2"/></>,
    laptop: <><rect x="5" y="4" width="14" height="12" rx="1.5"/><path d="M2 20h20l-2-4H4l-2 4Z"/></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    wrench: <><path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18l3 3 5.3-5.3a5 5 0 0 0 6.4-6.4L14 12l-3-3 3.7-2.7Z"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    phone: <><path d="M5 3h4l2 5-3 2a15 15 0 0 0 6 6l2-3 5 2v4c0 1-1 2-2 2C10 21 3 14 3 5c0-1 1-2 2-2Z"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    plus: <path d="M12 5v14M5 12h14"/>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
};

const services = [
  { number: "01", icon: "monitor", title: "Computer services", copy: "Keep your devices performing at their best with reliable repairs, maintenance and troubleshooting.", tags: ["PC & laptop repair", "System tune-ups", "Software support"] },
  { number: "02", icon: "camera", title: "Camera installations", copy: "Feel more secure with thoughtfully planned CCTV systems and professional installation.", tags: ["CCTV installation", "Remote viewing setup", "Maintenance & support"] },
  { number: "03", icon: "laptop", title: "Computer sales & service", copy: "Find the right computer for work, study or home — with dependable support after purchase.", tags: ["Computer sales", "Setup & configuration", "After-sales service"] },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "Computer services", message: "" });
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => { e.preventDefault(); setSent(true); };

  const closeMenu = () => setMenuOpen(false);
  return (
    <>
      <div className="topline"><div className="wrap topline-inner"><span><span className="status-dot"/> Your trusted technology partner</span><span className="topline-right">Reliable support. Smarter security. Better technology.</span></div></div>
      <header className="header">
        <div className="wrap nav">
          <a className="brand" href="#home" onClick={closeMenu} aria-label="Perfect Systems home">
            <span className="brand-mark"><span/><span/><span/><span/></span>
            <span className="brand-name">perfect<span>systems</span><small>TECHNOLOGY SOLUTIONS</small></span>
          </a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation"><Icon name={menuOpen ? "close" : "menu"}/></button>
          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            <a href="#home" onClick={closeMenu}>Home</a><a href="#services" onClick={closeMenu}>Our services</a><a href="#about" onClick={closeMenu}>About us</a><a href="#process" onClick={closeMenu}>How we work</a>
            <a className="nav-cta" href="#contact" onClick={closeMenu}>Get in touch <Icon name="arrow" size={17}/></a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid"/>
          <div className="wrap hero-layout">
            <div className="hero-copy">
              <div className="eyebrow light"><span/> TECHNOLOGY, MADE SIMPLE</div>
              <h1>Technology that<br/>works <em>for you.</em></h1>
              <p className="hero-lead">From fixing everyday tech troubles to securing your space, Perfect Systems makes technology simpler, safer and more dependable.</p>
              <div className="hero-actions"><a className="btn btn-blue" href="#services">Explore our services <Icon name="arrow" size={18}/></a><a className="text-link light-link" href="#contact">Talk to our team <span>↗</span></a></div>
              <div className="hero-proof"><div className="proof-icon"><Icon name="shield" size={20}/></div><div><strong>Support you can count on</strong><small>Practical solutions, with people who care.</small></div></div>
            </div>
            <div className="hero-visual" aria-label="Modern computer workstation">
              <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/>
              <div className="visual-glow"/>
              <div className="screen-card">
                <div className="screen-top"><span/><span/><span/><b>PERFECT SYSTEMS</b></div>
                <div className="screen-content">
                  <div className="screen-label">SYSTEM STATUS <span>● ALL GOOD</span></div>
                  <div className="screen-graph"><div className="graph-bars">{[32,48,39,64,53,76,61,88,68,95,77,100,84,72,91,66,81,58,73,94].map((v,i)=><i key={i} style={{height:`${v}%`}}/>)}</div></div>
                  <div className="screen-bottom"><div><small>DEVICE HEALTH</small><strong>Excellent</strong></div><div className="health-ring"><span>98<small>%</small></span></div></div>
                </div>
              </div>
              <div className="float-chip chip-camera"><span className="chip-icon"><Icon name="camera" size={19}/></span><span><b>Smart security</b><small>Stay connected</small></span><i className="chip-check"><Icon name="check" size={13}/></i></div>
              <div className="float-chip chip-service"><span className="chip-icon"><Icon name="wrench" size={19}/></span><span><b>Expert support</b><small>Help when you need it</small></span></div>
              <div className="visual-caption"><span className="caption-line"/> BUILT AROUND YOUR NEEDS</div>
            </div>
          </div>
          <div className="hero-bottom"><div className="wrap hero-bottom-inner"><span>ONE PARTNER. THREE WAYS TO HELP.</span><div><span>COMPUTER CARE</span><b>·</b><span>SMART SECURITY</span><b>·</b><span>TECH THAT FITS</span></div></div></div>
        </section>

        <section className="services section" id="services">
          <div className="wrap">
            <div className="section-head"><div><div className="eyebrow"><span/> WHAT WE DO</div><h2>Technology solutions<br/>for <em>everyday life.</em></h2></div><p>Whether you need a quick fix, a safer property or a new computer, we're here to help you make the right move.</p></div>
            <div className="service-grid">{services.map((s) => <article className="service-card" key={s.number}><div className="service-card-top"><span className="service-icon"><Icon name={s.icon} size={25}/></span><span className="service-number">{s.number} / 03</span></div><h3>{s.title}</h3><p>{s.copy}</p><ul>{s.tags.map(t=><li key={t}><Icon name="check" size={15}/>{t}</li>)}</ul><a href="#contact" className="card-link">Discuss this service <Icon name="arrow" size={17}/></a></article>)}</div>
          </div>
        </section>

        <section className="about section" id="about">
          <div className="wrap about-layout">
            <div className="about-art">
              <div className="about-image"><div className="image-overlay"/><div className="about-image-copy"><span>THE RIGHT TECH.</span><strong>THE RIGHT<br/>SUPPORT.</strong></div></div>
              <div className="about-stamp"><span className="stamp-icon"><Icon name="shield" size={26}/></span><b>Dependable<br/>by design.</b></div>
              <div className="about-deco">PS<span>.</span></div>
            </div>
            <div className="about-copy"><div className="eyebrow"><span/> WHY PERFECT SYSTEMS</div><h2>Good technology<br/>starts with <em>good people.</em></h2><p>Technology should make life easier, not more complicated. That's why we focus on understanding what you need, recommending practical solutions and delivering service you can feel confident about.</p><p>From your personal computer to the security of your property, we're committed to making every interaction straightforward and every solution dependable.</p>
              <div className="value-list"><div><span><Icon name="check" size={17}/></span><b>Solutions built around you</b></div><div><span><Icon name="check" size={17}/></span><b>Clear advice, no unnecessary complexity</b></div><div><span><Icon name="check" size={17}/></span><b>Support beyond the installation or sale</b></div></div>
              <a className="btn btn-dark" href="#contact">Let's talk about your needs <Icon name="arrow" size={18}/></a>
            </div>
          </div>
        </section>

        <section className="process section" id="process">
          <div className="wrap">
            <div className="process-head"><div className="eyebrow light"><span/> A SIMPLE APPROACH</div><h2>From first hello to<br/><em>all taken care of.</em></h2><p>Getting the right technology support shouldn't be complicated. We keep the process clear at every step.</p></div>
            <div className="steps"><div className="step"><span className="step-no">01</span><div className="step-icon"><Icon name="mail" size={22}/></div><h3>Tell us what you need</h3><p>Share the issue, idea or goal you're looking to solve.</p></div><div className="step"><span className="step-no">02</span><div className="step-icon"><Icon name="wrench" size={22}/></div><h3>Get the right solution</h3><p>We'll discuss the practical options and next steps.</p></div><div className="step"><span className="step-no">03</span><div className="step-icon"><Icon name="check" size={22}/></div><h3>Enjoy peace of mind</h3><p>Get set up and supported, with help when you need it.</p></div></div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="wrap contact-layout">
            <div className="contact-copy"><div className="eyebrow"><span/> LET'S GET STARTED</div><h2>Have a tech need?<br/><em>We're listening.</em></h2><p>Tell us a little about what you're looking for. Our team can help you find the right next step.</p>
              <div className="contact-note"><div className="note-icon"><Icon name="clock" size={21}/></div><div><b>Let's make it simple.</b><span>Share your requirements and we'll take it from there.</span></div></div>
              <div className="contact-detail"><span><Icon name="shield" size={19}/></span><div><b>Personalised guidance</b><small>Recommendations based on what you actually need.</small></div></div>
            </div>
            <div className="contact-form-card">
              {sent ? <div className="success-state"><div className="success-icon"><Icon name="check" size={30}/></div><h3>Thanks for reaching out.</h3><p>Your message has been captured in this demo. Connect the form to your email or CRM to receive real enquiries.</p><button className="btn btn-dark" onClick={()=>{setSent(false);setForm({name:"",email:"",phone:"",service:"Computer services",message:""})}}>Send another message</button></div> :
              <form onSubmit={submit}><div className="form-title"><span>YOUR ENQUIRY</span><small>Fields marked * are required</small></div>
                <div className="field-row"><label>Your name *<input name="name" value={form.name} onChange={update} placeholder="Enter your name" required/></label><label>Email address *<input type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com" required/></label></div>
                <div className="field-row"><label>Phone number<input type="tel" name="phone" value={form.phone} onChange={update} placeholder="Your contact number"/></label><label>I'm interested in<select name="service" value={form.service} onChange={update}><option>Computer services</option><option>Camera installations</option><option>Computer sales & service</option><option>Something else</option></select></label></div>
                <label>How can we help? *<textarea name="message" value={form.message} onChange={update} placeholder="Tell us a little about what you need..." rows="4" required/></label>
                <button className="btn btn-blue submit-btn" type="submit">Send enquiry <Icon name="arrow" size={18}/></button><p className="form-privacy">Your details are only used to respond to your enquiry.</p>
              </form>}
            </div>
          </div>
        </section>
        <section className="final-cta"><div className="wrap final-cta-inner"><div><span>YOUR TECHNOLOGY. OUR PRIORITY.</span><h2>Let's get things working <em>perfectly.</em></h2></div><a className="btn btn-white" href="#contact">Start a conversation <Icon name="arrow" size={18}/></a></div></section>
      </main>
      <footer className="footer"><div className="wrap"><div className="footer-main"><a className="brand footer-brand" href="#home"><span className="brand-mark"><span/><span/><span/><span/></span><span className="brand-name">perfect<span>systems</span><small>TECHNOLOGY SOLUTIONS</small></span></a><p>Practical technology solutions.<br/>Dependable support for what matters.</p><div className="footer-links"><a href="#services">Services</a><a href="#about">About</a><a href="#process">Our approach</a><a href="#contact">Contact</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Perfect Systems. All rights reserved.</span><a href="#home">Back to top ↑</a></div></div></footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App /></React.StrictMode>);