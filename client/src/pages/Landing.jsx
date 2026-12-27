
import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  FileStack,
  MapPin,
  ShieldCheck,
  Wrench,
  ArrowLeft,
  ArrowRight,
  Check
} from 'lucide-react';
import { Button } from '../components/ui';

const sections = [
  { id: 'home', label: 'Home' },
  { id: 'how-it-works', label: 'How it works' },
  { id: 'services', label: 'Services' },
  { id: 'trust', label: 'Trust & Safety' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'get-started', label: 'Get Started' }
];

const features = [
  {
    icon: Wrench,
    title: 'Describe the issue',
    description: 'Pick a category, add photos, and choose now or later.'
  },
  {
    icon: MapPin,
    title: 'Match nearby help',
    description: 'Verified technicians nearby see your request in real time.'
  },
  {
    icon: FileStack,
    title: 'Keep records',
    description: 'Store bills and warranties, then attach them to future repairs.'
  }
];

const services = [
  'Electrical',
  'Plumbing',
  'AC & Appliance',
  'Vehicle',
  'Electronics',
  'Home Maintenance'
];

const safetyItems = [
  'Live status from requested to completed',
  'Secure document access per account',
  'Demo payments — no live charges'
];

const testimonials = [
  {
    name: 'Neha S.',
    quote: 'Booked a fan repair in minutes. Status updates felt like a real product.'
  },
  {
    name: 'Vikram R.',
    quote: 'Warranty vault is the part I use every month — bills finally live in one place.'
  },
  {
    name: 'Anjali P.',
    quote: 'Clear pricing range before anyone arrived. No surprises.'
  }
];

export default function Landing() {
  const containerRef = useRef(null);
  const wheelLockedRef = useRef(false);
  const wheelFrameRef = useRef(null);
  const activeSectionRef = useRef(0);
  const [activeSection, setActiveSection] = useState(0);

  activeSectionRef.current = activeSection;

  const goToSection = (index) => {
    const container = containerRef.current;
    if (!container) return;

    const nextIndex = Math.max(0, Math.min(index, sections.length - 1));
    const target = container.children[nextIndex];

    if (window.innerWidth > 760) {
      target?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'start'
      });
    } else {
      target?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }

    setActiveSection(nextIndex);
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const updateActiveSection = () => {
      const isMobile = window.innerWidth <= 760;
      const panels = Array.from(container.children);

      let closestIndex = 0;
      let closestDistance = Infinity;

      panels.forEach((panel, index) => {
        const rect = panel.getBoundingClientRect();
        const distance = isMobile
          ? Math.abs(rect.top)
          : Math.abs(rect.left);

        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      setActiveSection(closestIndex);
    };

    const handleKeyDown = (event) => {
      if (
        event.target instanceof HTMLElement &&
        ['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target.tagName)
      ) return;

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        goToSection(activeSectionRef.current + 1);
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goToSection(activeSectionRef.current - 1);
      }
    };

    // Move one panel per wheel gesture and animate it more slowly.
    const handleWheel = (event) => {
      if (window.innerWidth <= 760) return;

      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY)
        ? event.deltaX
        : event.deltaY;

      if (Math.abs(delta) < 12 || wheelLockedRef.current) return;

      event.preventDefault();
      wheelLockedRef.current = true;

      const direction = delta > 0 ? 1 : -1;
      const nextIndex = Math.max(
        0,
        Math.min(activeSectionRef.current + direction, sections.length - 1)
      );
      const target = container.children[nextIndex];

      if (!target || nextIndex === activeSectionRef.current) {
        wheelLockedRef.current = false;
        return;
      }

      const startLeft = container.scrollLeft;
      const distance = target.offsetLeft - startLeft;
      const duration = 850;
      const startTime = performance.now();

      const animateScroll = (currentTime) => {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const easedProgress = progress < 0.5
          ? 4 * progress * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 3) / 2;

        container.scrollLeft = startLeft + distance * easedProgress;

        if (progress < 1) {
          wheelFrameRef.current = window.requestAnimationFrame(animateScroll);
        } else {
          setActiveSection(nextIndex);
          window.setTimeout(() => {
            wheelLockedRef.current = false;
          }, 180);
        }
      };

      wheelFrameRef.current = window.requestAnimationFrame(animateScroll);
    };

    container.addEventListener('scroll', updateActiveSection);
    container.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('resize', updateActiveSection);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      container.removeEventListener('scroll', updateActiveSection);
      container.removeEventListener('wheel', handleWheel);
      window.removeEventListener('resize', updateActiveSection);
      window.removeEventListener('keydown', handleKeyDown);

      if (wheelFrameRef.current) {
        window.cancelAnimationFrame(wheelFrameRef.current);
      }
    };
  }, []);

  return (
    <div className="landing-page horizontal-landing">

      <header className="landing-header">
        <Link to="/" className="brand">
          <span className="brand-icon">F</span>
          FixMate
        </Link>

        <nav className="landing-nav">
          {sections.map((section, index) => (
            <button
              key={section.id}
              className={activeSection === index ? 'nav-link active' : 'nav-link'}
              onClick={() => goToSection(index)}
            >
              {section.label}
            </button>
          ))}
        </nav>

        <div className="header-actions">
          <Link to="/login">
            <Button variant="ghost">Sign in</Button>
          </Link>

          <Link to="/register">
            <Button>Get Started</Button>
          </Link>
        </div>
      </header>

      <main className="horizontal-panels" ref={containerRef}>

        {/* PANEL 1: HOME */}
        <section className="horizontal-panel hero-section" id="home">
          <div className="panel-inner hero-layout">

            <motion.div
              className="hero-content"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <p className="hero-label">ON-DEMAND REPAIRS</p>

              <h1 className="hero-title">
                Repairs.
                <br />
                Warranties.
                <br />
                <span>Simplified.</span>
              </h1>

              <p className="hero-description">
                Book trusted technicians when you need them and keep
                every bill, warranty and service record in one place.
              </p>

              <div className="hero-actions">
                <Link to="/register">
                  <Button>Book a Service</Button>
                </Link>

                <Link to="/login">
                  <Button variant="ghost">Explore FixMate</Button>
                </Link>
              </div>

              <div className="hero-trust">
                <ShieldCheck size={19} />
                <span>Simple. Reliable. Organized.</span>
              </div>
            </motion.div>

            <motion.div
              className="request-card"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
            >
              <div className="request-inner">
                <p className="request-label">ACTIVE REQUEST</p>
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

                <div className="request-status">
                  <CheckCircle2 size={18} />
                  Technician request created
                </div>
              </div>
            </motion.div>

          </div>
        </section>

        {/* PANEL 2: HOW IT WORKS */}
        <section className="horizontal-panel content-section" id="how-it-works">
          <div className="panel-inner">
            <p className="hero-label">SIMPLE PROCESS</p>

            <h2 className="section-title">
              How FixMate works
            </h2>

            <p className="panel-description">
              Everything you need to manage repairs, in three simple steps.
            </p>

            <div className="feature-grid">
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <motion.div
                    key={feature.title}
                    className="feature-card"
                    whileHover={{ y: -7 }}
                  >
                    <span className="feature-number">
                      0{index + 1}
                    </span>

                    <Icon className="feature-icon" size={32} />

                    <h3 className="feature-title">
                      {feature.title}
                    </h3>

                    <p className="feature-description">
                      {feature.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* PANEL 3: SERVICES */}
        <section className="horizontal-panel content-section services-section" id="services">
          <div className="panel-inner">
            <p className="hero-label">WHAT WE HELP WITH</p>

            <h2 className="section-title">
              Popular services
            </h2>

            <p className="panel-description">
              Find the right help for everyday repairs and maintenance.
            </p>

            <div className="services-grid">
              {services.map((service, index) => (
                <motion.div
                  key={service}
                  className="service-card"
                  whileHover={{ scale: 1.04 }}
                >
                  <span className="service-number">
                    0{index + 1}
                  </span>

                  <Wrench size={24} />

                  <h3>{service}</h3>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* PANEL 4: TRUST AND SAFETY */}
        <section className="horizontal-panel content-section" id="trust">
          <div className="panel-inner">
            <p className="hero-label">BUILT AROUND TRUST</p>

            <h2 className="section-title">
              Your services. Your records. Your control.
            </h2>

            <div className="information-grid">
              <div className="info-card">
                <ShieldCheck className="feature-icon" size={34} />

                <h2 className="info-title">
                  Why verified technicians?
                </h2>

                <p className="info-description">
                  Every technician completes a demo identity check.
                  Admin approval is required before they can accept jobs.
                  Ratings stay attached to completed work.
                </p>
              </div>

              <div className="info-card">
                <FileStack className="feature-icon" size={34} />

                <h2 className="info-title">
                  Digital warranty vault
                </h2>

                <p className="info-description">
                  Upload purchase bills and warranty cards.
                  We sort by expiry so you never miss a window —
                  without claiming manufacturer coverage.
                </p>
              </div>
            </div>

            <div className="safety-grid">
              {safetyItems.map((item) => (
                <div className="safety-card" key={item}>
                  <CheckCircle2 size={19} className="check-icon" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PANEL 5: TESTIMONIALS */}
        <section className="horizontal-panel content-section" id="reviews">
          <div className="panel-inner">
            <p className="hero-label">CUSTOMER EXPERIENCES</p>

            <h2 className="section-title">
              What customers say
            </h2>

            <p className="panel-description">
              A simpler way to handle everyday service needs.
            </p>

            <div className="testimonial-grid">
              {testimonials.map((testimonial) => (
                <blockquote
                  key={testimonial.name}
                  className="testimonial-card"
                >
                  <span className="testimonial-quote">“</span>

                  <p>{testimonial.quote}</p>

                  <footer className="testimonial-author">
                    {testimonial.name}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* PANEL 6: GET STARTED */}
        <section className="horizontal-panel content-section" id="get-started">
          <div className="panel-inner final-panel">
            <div className="cta-section">
              <p className="hero-label">GET STARTED WITH FIXMATE</p>

              <h2 className="cta-title">
                Ready when something breaks.
              </h2>

              <p className="cta-description">
                Create a customer account or apply as a technician.
                Manage your service experience in one place.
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

              <div className="cta-check">
                <Check size={17} />
                <span>Easy registration · Organized service records</span>
              </div>
            </div>

            <footer className="landing-footer">
              FixMate · Local demo marketplace · Not affiliated with any ride-hailing brand
            </footer>
          </div>
        </section>

      </main>

      {/* HORIZONTAL NAVIGATION CONTROLS */}
      <div className="horizontal-controls">
        <button
          className="scroll-control"
          onClick={() => goToSection(activeSection - 1)}
          disabled={activeSection === 0}
          aria-label="Previous section"
        >
          <ArrowLeft size={20} />
        </button>

        <div className="section-progress">
          {sections.map((section, index) => (
            <button
              key={section.id}
              className={activeSection === index ? 'progress-dot active' : 'progress-dot'}
              onClick={() => goToSection(index)}
              aria-label={`Go to ${section.label}`}
              aria-current={activeSection === index ? 'step' : undefined}
            />
          ))}
        </div>

        <span className="section-count">
          {String(activeSection + 1).padStart(2, '0')} / 06
        </span>

        <button
          className="scroll-control"
          onClick={() => goToSection(activeSection + 1)}
          disabled={activeSection === sections.length - 1}
          aria-label="Next section"
        >
          <ArrowRight size={20} />
        </button>
      </div>

    </div>
  );
}
