import { motion } from 'motion/react';
import type { Language } from '@/app/data/translations';
import { translations } from '@/app/data/translations';

interface ExperienceProps {
  language: Language;
}

const reveal = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: 'easeOut' as const },
};

const bodyStyle = {
  fontSize: 'clamp(15px, 1.6vw, 19px)',
  fontWeight: 300,
  letterSpacing: '-0.01em',
  lineHeight: 1.75,
};

const labelStyle = {
  fontSize: '14px',
  letterSpacing: '0.02em',
};

export function Experience({ language }: ExperienceProps) {
  const t = translations[language].experience;

  return (
    <section id="experience" className="bg-black py-32 px-6 md:px-16">
      <div className="max-w-[1200px] mx-auto">
        <motion.h2
          {...reveal}
          className="text-white tracking-tight mb-16"
          style={{
            fontSize: 'clamp(32px, 5vw, 72px)',
            fontWeight: 400,
            letterSpacing: '-0.03em',
            lineHeight: 1,
          }}
        >
          {t.title}
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
          <motion.div {...reveal}>
            <p className="text-white/40 mb-8 tracking-tight" style={labelStyle}>
              {t.experienceLabel}
            </p>
            <div className="space-y-10">
              {t.jobs.map((job) => (
                <div key={job.company}>
                  <p className="text-white tracking-tight" style={{ fontSize: '19px', fontWeight: 400 }}>
                    {job.role}
                  </p>
                  <p className="text-white/60 mt-1 tracking-tight" style={{ fontSize: '15px' }}>
                    {job.company} · {job.period}
                  </p>
                  <p className="text-white/75 mt-4 tracking-tight" style={bodyStyle}>
                    {job.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div {...reveal}>
            <p className="text-white/40 mb-8 tracking-tight" style={labelStyle}>
              {t.educationLabel}
            </p>
            <div className="space-y-8">
              {t.education.map((item) => (
                <div key={item.title}>
                  <p className="text-white tracking-tight" style={{ fontSize: '19px', fontWeight: 400 }}>
                    {item.title}
                  </p>
                  <p className="text-white/60 mt-1 tracking-tight" style={{ fontSize: '15px' }}>
                    {item.institution} · {item.period}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
