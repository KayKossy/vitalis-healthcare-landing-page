import doctorAvatar from "./assets/doctor-avatar.jpg";
import heroPhoto from "./assets/healthcare-hero.jpg";

type ArrowProps = {
  diagonal?: boolean;
};

const Arrow = ({ diagonal = false }: ArrowProps) => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    {diagonal ? (
      <path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    ) : (
      <path d="M3 8h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    )}
  </svg>
);

function Logo() {
  return <a className="logo" href="#" aria-label="Vitalis home"><span className="logo-mark">✳</span>Vitalis</a>;
}

function Navbar() {
  return (
    <header className="navbar">
      <Logo />
      <nav className="nav-links" aria-label="Main navigation">
        <a className="active" href="#">Home</a>
        <a href="#care">Experience</a>
        <a href="#features">Features</a>
        <a href="#accessibility">Accessibility</a>
        <a href="#clinic">Clinic OS</a>
        <a href="#about">About</a>
      </nav>
      <a className="button button-lime button-nav" href="#get-started">Book a Demo <Arrow diagonal /></a>
    </header>
  );
}

function DoctorCard() {
  return (
    <div className="doctor-card">
      <img src={doctorAvatar} alt="" />
      <span><b>Dr. Sarah Jenkins</b><small><i /> Available Now</small></span>
      <span className="doctor-arrow"><Arrow diagonal /></span>
    </div>
  );
}

function ProgressCard() {
  return (
    <div className="progress-card">
      <span className="progress-title">Your Progress</span>
      <small>Health plan completion</small>
      <div className="progress-ring"><span><b>44%</b><small>Plan Completion</small></span></div>
    </div>
  );
}

function AppointmentCard() {
  return (
    <div className="appointment-card">
      <span className="appointment-icon">▣</span>
      <span><b>Upcoming Appointment</b><small>April 24 · 10:30 AM</small></span>
      <Arrow diagonal />
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="care">
      <div className="hero-copy">
        <p className="eyebrow"><span /> CARE THAT MOVES WITH YOU</p>
        <h1>Healthcare<br />that feels<br />more human.</h1>
        <p className="hero-description">Vitalis simplifies the healthcare journey from booking to reviewing results.</p>
        <a className="button button-blue" href="#get-started">Book Session <Arrow /></a>
        <div className="rating-card"><span className="rating-star">★</span><span><b>4.9</b><small>Patient Rating</small></span></div>
      </div>
      <div className="hero-photo">
        <img src={heroPhoto} alt="A doctor listening carefully to a patient" />
        <DoctorCard />
        <ProgressCard />
        <AppointmentCard />
      </div>
    </section>
  );
}

function PhonePreview({ kind }: { kind: "lime-phone" }) {
  return (
    <div className={`phone-preview ${kind}`}>
      <div className="phone-speaker" />
      <div className="phone-brand">✳ <b>Vitalis</b></div>
      <div className="phone-greeting">Good morning,<br /><b>Alexandra</b></div>
      <div className="phone-info"><span>Next appointment</span><b>Dr. Sarah Jenkins</b><small>Apr 24 · 10:30 AM</small></div>
      <div className="phone-action">View details <Arrow diagonal /></div>
      <div className="phone-nav"><span>⌂</span><span>▣</span><span>♡</span><span>◉</span></div>
    </div>
  );
}

function Features() {
  return (
    <section className="features" id="features">
      <article className="feature-panel visit-panel">
        <div className="feature-copy">
          <p>01 / BEFORE YOUR VISIT</p>
          <h2>Feel ready<br />before you<br /><em>arrive.</em></h2>
          <span>Appointments, details, preparation — everything in one place.</span>
          <a href="#get-started">Explore patient care <Arrow diagonal /></a>
        </div>
        <PhonePreview kind="lime-phone" />
      </article>
      <article className="feature-panel progress-panel">
        <div className="feature-copy">
          <p>02 / YOUR HEALTH, AT A GLANCE</p>
          <h2>Track your<br />progress.<br /><em>Feel the change.</em></h2>
          <span>See what’s working and keep every next step in view.</span>
          <a href="#get-started">Explore your dashboard <Arrow diagonal /></a>
        </div>
        <div className="mini-chart">
          <div className="chart-label">Wellness overview <span>Last 30 days⌄</span></div>
          <div className="chart-score">72 <small>/ 100</small><span>+12% this month</span></div>
          <svg viewBox="0 0 300 110" preserveAspectRatio="none" aria-label="Wellness progress chart">
            <path d="M0 85 C30 77 35 58 68 67S105 82 133 50 176 66 202 38 238 48 260 27 285 25 300 8" fill="none" stroke="#b8e339" strokeWidth="4" />
            <path d="M0 85 C30 77 35 58 68 67S105 82 133 50 176 66 202 38 238 48 260 27 285 25 300 8 L300 110 L0 110Z" fill="url(#chart-fill)" opacity=".22" />
            <defs><linearGradient id="chart-fill" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#b8e339" /><stop offset="1" stopColor="#b8e339" stopOpacity="0" /></linearGradient></defs>
          </svg>
          <div className="chart-days"><span>1 Apr</span><span>8 Apr</span><span>15 Apr</span><span>24 Apr</span></div>
        </div>
      </article>
    </section>
  );
}

function CareSteps() {
  return (
    <section className="care-steps" id="accessibility">
      <div>
        <p className="eyebrow"><span /> YOUR CARE, CONNECTED</p>
        <h2>From the first hello<br />to feeling <em>better.</em></h2>
      </div>
      <p className="steps-intro">Every step of your care journey, thoughtfully brought together. So you can focus on what matters: you.</p>
      <div className="steps-grid">
        <article><span>01</span><h3>Book with ease</h3><p>Find the right care and a time that works for you.</p></article>
        <article><span>02</span><h3>Feel prepared</h3><p>Know what to expect before you walk through the door.</p></article>
        <article><span>03</span><h3>Keep moving forward</h3><p>Stay connected to your care and track the little wins.</p></article>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="final-cta" id="get-started">
      <p>BETTER CARE STARTS HERE</p>
      <h2>Your health journey,<br /><em>made more human.</em></h2>
      <a className="button button-lime" href="mailto:hello@vitalis.example">Book a Demo <Arrow diagonal /></a>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer" id="about">
      <Logo />
      <span>© 2025 Vitalis. All rights reserved.</span>
      <nav aria-label="Footer navigation"><a href="#care">Patient care</a><a href="#clinic">Clinic OS</a><a href="#about">About</a><a href="mailto:hello@vitalis.example">Contact</a></nav>
      <span className="social-links">FAQ　 Instagram　 LinkedIn</span>
    </footer>
  );
}

export default function App() {
  return <div className="page-shell"><Navbar /><main><Hero /><Features /><CareSteps /><FinalCta /></main><Footer /></div>;
}
