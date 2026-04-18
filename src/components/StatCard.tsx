import { useCounter } from '../hooks/useCounter';
import { useInView } from '../hooks/useInView';

type StatCardProps = {
  label: string;
  value: number;
  suffix?: string;
};

export default function StatCard({ label, value, suffix = '' }: StatCardProps) {
  const { ref, isVisible } = useInView<HTMLDivElement>();
  const count = useCounter(value, 1300, isVisible);

  return (
    <div
      ref={ref}
      className="rounded-2xl border border-white/40 bg-white/60 p-6 shadow-soft backdrop-blur dark:border-slate-700/50 dark:bg-slate-800/40"
    >
      <p className="text-4xl font-extrabold text-eco-700 dark:text-eco-300">
        {count}
        {suffix}
      </p>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{label}</p>
    </div>
  );
}
