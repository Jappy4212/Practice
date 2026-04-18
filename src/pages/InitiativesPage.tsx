import Section from '../components/Section';

const initiatives = [
  {
    title: 'Green Schools Lab',
    description: 'A framework helping schools adopt composting, water harvesting, and eco-literacy programs.',
  },
  {
    title: 'Clean Air Corridors',
    description: 'Cross-city partnerships adding tree canopies and cycling lanes in pollution hotspots.',
  },
  {
    title: 'Plastic-Free Markets',
    description: 'Local vendor transition kit with reusable packaging grants and behavior campaigns.',
  },
];

export default function InitiativesPage() {
  return (
    <Section
      title="Our Key Initiatives"
      subtitle="High-impact projects designed to scale sustainability from neighborhoods to cities."
    >
      <div className="grid gap-5 md:grid-cols-3">
        {initiatives.map((initiative) => (
          <div key={initiative.title} className="rounded-2xl border border-eco-100 bg-white/75 p-6 shadow-soft dark:border-slate-700 dark:bg-slate-800/60">
            <h3 className="text-xl font-semibold text-eco-700 dark:text-eco-300">{initiative.title}</h3>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{initiative.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
