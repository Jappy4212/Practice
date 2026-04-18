import Section from '../components/Section';

const timeline = [
  { year: '2021', text: 'Campaign founded by climate educators and civic organizers.' },
  { year: '2023', text: 'Launched national clean-river drives across 14 regions.' },
  { year: '2025', text: 'Reached 50,000 volunteer milestone and published impact dashboard.' },
  { year: '2026', text: 'Scaling to global partnerships and youth-led innovation labs.' },
];

const team = [
  { name: 'Ari Watson', role: 'Campaign Director' },
  { name: 'Lina Kumar', role: 'Sustainability Strategist' },
  { name: 'Mason Reed', role: 'Community Outreach Lead' },
  { name: 'Nora Adebayo', role: 'Impact Data Analyst' },
];

export default function AboutPage() {
  return (
    <>
      <Section
        title="Mission & Vision"
        subtitle="Our mission is to accelerate local climate action through inclusive community programs. Our vision is a resilient world where nature and people thrive together."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-white/80 p-6 shadow-soft dark:bg-slate-800/60">
            <h3 className="text-xl font-semibold">Mission</h3>
            <p className="mt-2 text-slate-600 dark:text-slate-300">
              Mobilize citizens, schools, and businesses to build practical, measurable sustainability systems.
            </p>
          </div>
          <div className="rounded-2xl bg-white/80 p-6 shadow-soft dark:bg-slate-800/60">
            <h3 className="text-xl font-semibold">Vision</h3>
            <p className="mt-2 text-slate-600 dark:text-slate-300">
              A future where every neighborhood has clean air, green spaces, and circular resource practices.
            </p>
          </div>
        </div>
      </Section>

      <Section title="Our Journey">
        <ol className="space-y-4 border-l-2 border-eco-300 pl-5 dark:border-eco-700">
          {timeline.map((item) => (
            <li key={item.year} className="relative rounded-xl bg-white/70 p-4 shadow-sm dark:bg-slate-800/50">
              <span className="absolute -left-[1.55rem] mt-1 inline-block h-3 w-3 rounded-full bg-eco-600" />
              <p className="text-sm font-semibold text-eco-700 dark:text-eco-300">{item.year}</p>
              <p className="text-slate-600 dark:text-slate-300">{item.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Meet the Team">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <div key={member.name} className="rounded-xl border border-eco-100 bg-white/80 p-5 text-center shadow-sm dark:border-slate-700 dark:bg-slate-800/60">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-eco-100 font-bold text-eco-700 dark:bg-eco-800 dark:text-eco-200">
                {member.name.split(' ').map((v) => v[0]).join('')}
              </div>
              <h3 className="font-semibold">{member.name}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-300">{member.role}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Sustainability Principles">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            'Community-led decision-making and equitable participation.',
            'Circular economy mindset: reduce, reuse, regenerate.',
            'Data transparency for every initiative and funding stream.',
            'Long-term resilience over short-term optics.'
          ].map((principle) => (
            <div key={principle} className="rounded-xl bg-earth-100/80 p-4 dark:bg-slate-800/60">
              {principle}
            </div>
          ))}
        </div>
      </Section>

      <Section title="Why This Matters">
        <p className="max-w-4xl text-lg text-slate-700 dark:text-slate-300">
          Climate change impacts health, jobs, food security, and future opportunity. By acting now, communities can reduce risk, restore ecosystems, and unlock a fairer, cleaner economy for everyone.
        </p>
      </Section>
    </>
  );
}
