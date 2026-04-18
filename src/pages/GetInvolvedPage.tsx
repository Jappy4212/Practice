import { FormEvent, useState } from 'react';
import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import Section from '../components/Section';
import FAQAccordion from '../components/FAQAccordion';

type FormState = {
  name: string;
  email: string;
  city: string;
};

const defaultState: FormState = { name: '', email: '', city: '' };

export default function GetInvolvedPage() {
  const [form, setForm] = useState<FormState>(defaultState);
  const [message, setMessage] = useState('');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.city) {
      setMessage('Please fill all fields to volunteer.');
      return;
    }
    const isValidEmail = /^\S+@\S+\.\S+$/.test(form.email);
    if (!isValidEmail) {
      setMessage('Please enter a valid email address.');
      return;
    }
    setMessage('Thanks for joining! Our coordinator will contact you shortly.');
    setForm(defaultState);
  };

  return (
    <>
      <Section title="Volunteer Signup" subtitle="Become a local climate champion in your city.">
        <form
          onSubmit={submit}
          className="grid gap-4 rounded-2xl border border-eco-100 bg-white/80 p-6 shadow-soft dark:border-slate-700 dark:bg-slate-800/60"
        >
          <input
            placeholder="Full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="rounded-lg border border-eco-200 bg-white px-4 py-3 outline-none ring-eco-300 focus:ring dark:border-slate-600 dark:bg-slate-900"
          />
          <input
            placeholder="Email address"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="rounded-lg border border-eco-200 bg-white px-4 py-3 outline-none ring-eco-300 focus:ring dark:border-slate-600 dark:bg-slate-900"
          />
          <input
            placeholder="Your city"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            className="rounded-lg border border-eco-200 bg-white px-4 py-3 outline-none ring-eco-300 focus:ring dark:border-slate-600 dark:bg-slate-900"
          />
          <button className="rounded-lg bg-eco-600 px-4 py-3 font-semibold text-white transition hover:bg-eco-700">Sign Up</button>
          {message && <p className="text-sm font-medium text-eco-700 dark:text-eco-300">{message}</p>}
        </form>
      </Section>

      <Section title="Upcoming Eco Events">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            { title: 'Tree Plantation Sprint', time: 'May 4 • 8:00 AM', place: 'Riverfront Park' },
            { title: 'Neighborhood Clean Drive', time: 'May 12 • 9:30 AM', place: 'Downtown District' },
          ].map((event) => (
            <article key={event.title} className="rounded-2xl bg-earth-100/80 p-6 shadow-sm dark:bg-slate-800/50">
              <h3 className="text-xl font-semibold">{event.title}</h3>
              <p className="mt-1 text-slate-600 dark:text-slate-300">{event.time}</p>
              <p className="text-slate-600 dark:text-slate-300">{event.place}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section title="Take the Eco Pledge">
        <div className="rounded-2xl bg-gradient-to-r from-eco-600 to-eco-500 p-8 text-white">
          <p className="text-xl font-semibold">“I pledge to reduce waste, conserve energy, and inspire one person each month to live sustainably.”</p>
          <button className="mt-5 rounded-full bg-white px-5 py-2 font-semibold text-eco-700 transition hover:bg-eco-50">I Pledge</button>
        </div>
      </Section>

      <Section title="Frequently Asked Questions">
        <FAQAccordion
          items={[
            { question: 'Do I need experience to volunteer?', answer: 'No. We provide training for all event roles.' },
            { question: 'How much time is required?', answer: 'You can contribute from 2 hours/month to full campaign leadership.' },
            { question: 'Can students join?', answer: 'Yes, students and youth groups are highly encouraged.' },
          ]}
        />
      </Section>

      <Section title="Share the Movement">
        <div className="flex flex-wrap gap-3">
          {[Facebook, Twitter, Linkedin, Instagram].map((Icon, idx) => (
            <button
              key={idx}
              className="rounded-full border border-eco-200 bg-white p-3 text-eco-700 transition hover:-translate-y-0.5 hover:bg-eco-100 dark:border-slate-700 dark:bg-slate-800 dark:text-eco-300"
              aria-label="share"
            >
              <Icon size={18} />
            </button>
          ))}
        </div>
      </Section>
    </>
  );
}
