import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';

type SectionProps = {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
};

export default function Section({ title, subtitle, children, className = '' }: SectionProps) {
  const { ref, isVisible } = useInView<HTMLDivElement>();

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45 }}
      className={`mb-16 ${className}`}
    >
      <div className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">{title}</h2>
        {subtitle && <p className="mt-2 max-w-3xl text-slate-600 dark:text-slate-300">{subtitle}</p>}
      </div>
      {children}
    </motion.section>
  );
}
