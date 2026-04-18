import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

type Item = { question: string; answer: string };

export default function FAQAccordion({ items }: { items: Item[] }) {
  const [active, setActive] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = active === index;
        return (
          <div
            key={item.question}
            className="rounded-xl border border-eco-100 bg-white/70 p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800/50"
          >
            <button
              onClick={() => setActive(isOpen ? null : index)}
              className="flex w-full items-center justify-between gap-4 text-left"
            >
              <span className="font-semibold text-slate-800 dark:text-slate-100">{item.question}</span>
              <ChevronDown
                className={`transition ${isOpen ? 'rotate-180 text-eco-600' : 'text-slate-500 dark:text-slate-300'}`}
              />
            </button>
            {isOpen && <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{item.answer}</p>}
          </div>
        );
      })}
    </div>
  );
}
