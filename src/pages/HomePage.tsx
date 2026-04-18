import { Link } from 'react-router-dom';
import { Leaf, Recycle, Sprout, Users2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Section from '../components/Section';
import StatCard from '../components/StatCard';

const problems = [
  { title: 'Rising Emissions', description: 'Cities are heating up due to fossil-heavy systems.', icon: Leaf },
  { title: 'Waste Overflow', description: 'Landfills are outgrowing local communities and habitats.', icon: Recycle },
  { title: 'Biodiversity Loss', description: 'Native species continue to disappear from key ecosystems.', icon: Sprout },
];

const initiatives = [
  { name: 'Urban Forest Revival', detail: 'Planting native trees in heat-vulnerable neighborhoods.' },
  { name: 'Zero-Waste Schools', detail: 'Helping schools achieve composting and recycling milestones.' },
  { name: 'Solar for Communities', detail: 'Funding rooftop solar in low-income housing blocks.' },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden rounded-3xl border border-white/40 bg-eco-radial bg-eco-900 p-8 text-white shadow-glass sm:p-12">
        <div className="relative z-10 max-w-3xl">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
            <Users2 size={14} /> Eco Movement 2026
          </p>
          <h1 className="text-4xl font-black leading-tight sm:text-6xl">Restore Nature. Empower People. Build a Greener Tomorrow.</h1>
          <p className="mt-4 text-eco-100 sm:text-lg">
            Eco Campaign is a community-first climate action initiative turning local passion into measurable environmental impact.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/get-involved" className="rounded-full bg-white px-5 py-3 font-semibold text-eco-800 transition hover:-translate-y-0.5 hover:shadow-soft">
              Join the Campaign
            </Link>
            <Link to="/about" className="rounded-full border border-white/60 px-5 py-3 font-semibold text-white transition hover:bg-white/20">
              Learn Our Vision
            </Link>
          </div>
        </div>
      </section>

      <Section
        title="The Challenge We Face"
        subtitle="Climate urgency is real, but coordinated community action can rewrite the story."
        className="mt-16"
      >
        <div className="grid gap-5 md:grid-cols-3">
          {problems.map(({ title, description, icon: Icon }) => (
            <motion.article
              whileHover={{ y: -5 }}
              key={title}
              className="rounded-2xl border border-eco-100 bg-white/80 p-6 shadow-soft dark:border-slate-700 dark:bg-slate-800/60"
            >
              <Icon className="mb-4 text-eco-600 dark:text-eco-300" />
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{description}</p>
            </motion.article>
          ))}
        </div>
      </Section>

      <Section title="Campaign Goals" subtitle="What we commit to by 2030.">
        <div className="grid gap-4 md:grid-cols-3">
          {['Cut local waste by 45%', 'Plant 1 million native trees', 'Train 100k climate volunteers'].map((goal) => (
            <div key={goal} className="rounded-xl border border-eco-100 bg-white/80 p-5 font-medium shadow-sm dark:border-slate-700 dark:bg-slate-800/60">
              {goal}
            </div>
          ))}
        </div>
      </Section>

      <Section title="Our Impact So Far" subtitle="Transparent, data-backed progress.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Trees Planted" value={320} suffix="k+" />
          <StatCard label="Plastic Removed" value={1400} suffix="t" />
          <StatCard label="Active Volunteers" value={58} suffix="k" />
          <StatCard label="Cities Engaged" value={42} />
        </div>
      </Section>

      <Section title="Featured Initiatives" subtitle="Programs creating practical environmental wins.">
        <div className="grid gap-4 md:grid-cols-3">
          {initiatives.map((initiative) => (
            <div key={initiative.name} className="rounded-2xl border border-earth-200 bg-earth-100/60 p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800/50">
              <h3 className="text-lg font-semibold text-eco-800 dark:text-eco-300">{initiative.name}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{initiative.detail}</p>
            </div>
          ))}
        </div>
      </Section>

      <section className="rounded-3xl bg-gradient-to-r from-eco-700 to-eco-500 p-8 text-white shadow-soft sm:p-10">
        <h2 className="text-3xl font-bold">Be the generation that changed the climate narrative.</h2>
        <p className="mt-3 text-eco-100">Take the pledge, attend events, and inspire action in your community today.</p>
        <Link to="/get-involved" className="mt-6 inline-block rounded-full bg-white px-5 py-3 font-semibold text-eco-700 transition hover:bg-eco-50">
          Start Now
        </Link>
      </section>
    </>
  );
}
