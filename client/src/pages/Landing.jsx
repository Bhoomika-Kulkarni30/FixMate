import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, FileStack, MapPin, ShieldCheck, Wrench } from 'lucide-react';
import { Button } from '../components/ui';

const fade = { initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } };

export default function Landing() {
  return (
    <div className="landing-page">
      <header className="landing-header">
        <div className="brand">
          <span className="brand-icon">F</span>
          FixMate
        </div>

        <div className="header-actions">
          <Link to="/login"><Button variant="ghost">Sign in</Button></Link>
          <Link to="/register"><Button>Get Started</Button></Link>
        </div>
      </header>

      <section className="hero-section">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="hero-label">ON-DEMAND REPAIRS</p>

          <h1 className="hero-title">
            Repairs. Warranties. Simplified.
          </h1>

          <p className="hero-description">
            Book trusted technicians when you need them and keep every bill, warranty and service record in one place.
          </p>

          <div className="hero-actions">
            <Link to="/register"><Button>Book a Service</Button></Link>
            <Link to="/register"><Button variant="ghost">Get Started</Button></Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="request-card"
        >
          <div className="request-inner">
            <p className="request-label">Active request</p>

            <p className="request-title">Fan not working</p>

            <p className="request-details">
              Rajesh Kumar · Verified · 1.8 km away
            </p>

            <div className="map-preview">
              <div className="map-point map-point-one" />
              <div className="map-point map-point-two" />

              <p className="map-label">
                Map preview · demo locations
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="content-section">
        <motion.h2 {...fade} className="section-title">
          How FixMate works
        </motion.h2>

        <div className="feature-grid">
          {[
            { icon: Wrench, t: 'Describe the issue', d: 'Pick a category, add photos, and choose now or later.' },
            { icon: MapPin, t: 'Match nearby help', d: 'Verified technicians nearby see your request in real time.' },
            { icon: FileStack, t: 'Keep records', d: 'Store bills and warranties, then attach them to future repairs.' },
          ].map((s) => (
            <motion.div key={s.t} {...fade} className="feature-card">
              <s.icon className="feature-icon" />

              <h3 className="feature-title">
                {s.t}
              </h3>

              <p className="feature-description">
                {s.d}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="content-section services-section">
        <h2 className="section-title">
          Popular services
        </h2>

        <div className="services-grid">
          {['Electrical', 'Plumbing', 'AC & Appliance', 'Vehicle', 'Electronics', 'Home Maintenance'].map((c) => (
            <div key={c} className="service-card">
              {c}
            </div>
          ))}
        </div>
      </section>

      <section className="content-section information-grid">
        <div className="info-card">
          <ShieldCheck className="feature-icon" />

          <h2 className="info-title">
            Why verified technicians?
          </h2>

          <p className="info-description">
            Every technician completes a demo identity check. Admin approval is required before they can accept jobs. Ratings stay attached to completed work.
          </p>
        </div>

        <div className="info-card">
          <FileStack className="feature-icon" />

          <h2 className="info-title">
            Digital warranty vault
          </h2>

          <p className="info-description">
            Upload purchase bills and warranty cards. We sort by expiry so you never miss a window — without claiming manufacturer coverage.
          </p>
        </div>
      </section>

      <section className="content-section">
        <h2 className="section-title">
          Trust & safety
        </h2>

        <ul className="safety-grid">
          {['Live status from requested to completed', 'Secure document access per account', 'Demo payments — no live charges'].map((t) => (
            <li key={t} className="safety-card">
              <CheckCircle2 className="check-icon" size={18} />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="content-section">
        <h2 className="section-title">
          What customers say
        </h2>

        <div className="testimonial-grid">
          {[
            { n: 'Neha S.', q: 'Booked a fan repair in minutes. Status updates felt like a real product.' },
            { n: 'Vikram R.', q: 'Warranty vault is the part I use every month — bills finally live in one place.' },
            { n: 'Anjali P.', q: 'Clear pricing range before anyone arrived. No surprises.' },
          ].map((t) => (
            <blockquote key={t.n} className="testimonial-card">
              “{t.q}”

              <footer className="testimonial-author">
                {t.n}
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="content-section">
        <div className="cta-section">
          <h2 className="cta-title">
            Ready when something breaks.
          </h2>

          <p className="cta-description">
            Create a customer account or apply as a technician.
          </p>

          <div className="cta-actions">
            <Link to="/register">
              <Button className="cta-primary-button">
                Get Started
              </Button>
            </Link>

            <Link to="/register/technician">
              <Button
                variant="ghost"
                className="cta-technician-button"
              >
                Join as technician
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <footer className="landing-footer">
        FixMate · Local demo marketplace · Not affiliated with any ride-hailing brand
      </footer>
    </div>
  );
}