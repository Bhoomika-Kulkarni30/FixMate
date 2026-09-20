import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, FileStack, MapPin, ShieldCheck, Wrench } from 'lucide-react';
import { Button } from '../components/ui';

const fade = { initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true } };

export default function Landing() {
  return (
    <div className="bg-bg">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
        <div className="flex items-center gap-2 font-extrabold text-brand">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white">F</span>
          FixMate
        </div>
        <div className="flex gap-2">
          <Link to="/login"><Button variant="ghost">Sign in</Button></Link>
          <Link to="/register"><Button>Get Started</Button></Link>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 md:grid-cols-2 md:py-20">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-sm font-semibold tracking-wide text-brand">ON-DEMAND REPAIRS</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">Repairs. Warranties. Simplified.</h1>
          <p className="mt-4 max-w-md text-muted">
            Book trusted technicians when you need them and keep every bill, warranty and service record in one place.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/register"><Button>Book a Service</Button></Link>
            <Link to="/register"><Button variant="ghost">Get Started</Button></Link>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="rounded-3xl border border-line bg-white p-6 shadow-sm">
          <div className="rounded-2xl bg-brand-soft p-5">
            <p className="text-sm text-brand">Active request</p>
            <p className="mt-1 text-lg font-bold">Fan not working</p>
            <p className="text-sm text-muted">Rajesh Kumar · Verified · 1.8 km away</p>
            <div className="mt-4 h-36 rounded-xl bg-[linear-gradient(180deg,#d1fae5,#f0fdf4)] relative overflow-hidden">
              <div className="absolute left-8 top-10 h-3 w-3 rounded-full bg-brand" />
              <div className="absolute right-10 bottom-8 h-3 w-3 rounded-full bg-ink" />
              <p className="absolute bottom-3 left-3 text-xs text-muted">Map preview · demo locations</p>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <motion.h2 {...fade} className="text-2xl font-bold">How FixMate works</motion.h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            { icon: Wrench, t: 'Describe the issue', d: 'Pick a category, add photos, and choose now or later.' },
            { icon: MapPin, t: 'Match nearby help', d: 'Verified technicians nearby see your request in real time.' },
            { icon: FileStack, t: 'Keep records', d: 'Store bills and warranties, then attach them to future repairs.' },
          ].map((s) => (
            <motion.div key={s.t} {...fade} className="rounded-2xl border border-line bg-white p-5">
              <s.icon className="text-brand" />
              <h3 className="mt-3 font-semibold">{s.t}</h3>
              <p className="mt-1 text-sm text-muted">{s.d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="text-2xl font-bold">Popular services</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
          {['Electrical', 'Plumbing', 'AC & Appliance', 'Vehicle', 'Electronics', 'Home Maintenance'].map((c) => (
            <div key={c} className="rounded-2xl border border-line bg-white px-4 py-6 text-sm font-semibold">{c}</div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-2">
        <div className="rounded-2xl border border-line bg-white p-6">
          <ShieldCheck className="text-brand" />
          <h2 className="mt-3 text-xl font-bold">Why verified technicians?</h2>
          <p className="mt-2 text-sm text-muted">Every technician completes a demo identity check. Admin approval is required before they can accept jobs. Ratings stay attached to completed work.</p>
        </div>
        <div className="rounded-2xl border border-line bg-white p-6">
          <FileStack className="text-brand" />
          <h2 className="mt-3 text-xl font-bold">Digital warranty vault</h2>
          <p className="mt-2 text-sm text-muted">Upload purchase bills and warranty cards. We sort by expiry so you never miss a window — without claiming manufacturer coverage.</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="text-2xl font-bold">Trust & safety</h2>
        <ul className="mt-4 grid gap-3 md:grid-cols-3">
          {['Live status from requested to completed', 'Secure document access per account', 'Demo payments — no live charges'].map((t) => (
            <li key={t} className="flex items-start gap-2 rounded-2xl bg-white p-4 text-sm"><CheckCircle2 className="mt-0.5 text-brand" size={18} />{t}</li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="text-2xl font-bold">What customers say</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {[
            { n: 'Neha S.', q: 'Booked a fan repair in minutes. Status updates felt like a real product.' },
            { n: 'Vikram R.', q: 'Warranty vault is the part I use every month — bills finally live in one place.' },
            { n: 'Anjali P.', q: 'Clear pricing range before anyone arrived. No surprises.' },
          ].map((t) => (
            <blockquote key={t.n} className="rounded-2xl border border-line bg-white p-5 text-sm">
              “{t.q}”
              <footer className="mt-3 font-semibold">{t.n}</footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="rounded-3xl bg-brand px-6 py-10 text-white md:px-12">
          <h2 className="text-2xl font-bold">Ready when something breaks.</h2>
          <p className="mt-2 text-emerald-50">Create a customer account or apply as a technician.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link to="/register"><Button className="bg-white text-brand hover:bg-emerald-50">Get Started</Button></Link>
            <Link to="/register/technician"><Button variant="ghost" className="border-white/30 bg-transparent text-white hover:bg-white/10">Join as technician</Button></Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-line px-4 py-8 text-center text-sm text-muted">
        FixMate · Local demo marketplace · Not affiliated with any ride-hailing brand
      </footer>
    </div>
  );
}
