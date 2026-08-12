import { useEffect, useRef, useState } from 'react';
import { SectionLabel } from '../components/SectionLabel';
import { ScrollReveal } from '../components/ScrollReveal';

interface AnimatedNumberProps {
  target: string;
  isVisible: boolean;
}

const AnimatedNumber: React.FC<AnimatedNumberProps> = ({ target, isVisible }) => {
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    if (!isVisible) return;

    const numericMatch = target.match(/[\d.]+/);
    if (!numericMatch) {
      setDisplay(target);
      return;
    }

    const numericValue = parseFloat(numericMatch[0]);
    const prefix = target.substring(0, target.indexOf(numericMatch[0]));
    const suffix = target.substring(target.indexOf(numericMatch[0]) + numericMatch[0].length);
    const hasDecimal = numericMatch[0].includes('.');
    const decimalPlaces = hasDecimal ? numericMatch[0].split('.')[1].length : 0;

    let startTime: number;
    const duration = 2000;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentValue = numericValue * eased;

      if (hasDecimal) {
        setDisplay(`${prefix}${currentValue.toFixed(decimalPlaces)}${suffix}`);
      } else {
        setDisplay(`${prefix}${Math.floor(currentValue)}${suffix}`);
      }

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setDisplay(target);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, target]);

  return <span>{display}</span>;
};

interface Metric {
  value: string;
  label: string;
}

const metrics: Metric[] = [
  { value: '14+', label: 'Research Programs' },
  { value: '40M+', label: 'Biological Data Points' },
  { value: '7', label: 'Scientific Domains' },
  { value: '96%', label: 'Analysis Efficiency' },
];

export const Impact: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (sectionRef.current) observer.unobserve(sectionRef.current);
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="impact" className="py-24 md:py-36 bg-[#fafbfc]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* SECTION HEADLINE */}
        <ScrollReveal direction="up" delay={0.1}>
          <div className="flex flex-col items-start space-y-6 max-w-3xl mb-16 md:mb-24">
            <SectionLabel number="06" text="Impact" />
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-zinc-950 tracking-tight leading-[1.02]">
              Numbers that <br />
              <span className="font-semibold text-zinc-950">speak for themselves.</span>
            </h2>
          </div>
        </ScrollReveal>

        {/* OVERSIZED EDITORIAL NUMBERS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 md:gap-y-16">
          {metrics.map((metric, idx) => (
            <ScrollReveal key={idx} direction="up" delay={0.08 * idx} duration={0.6}>
              <div className="space-y-3">
                <div className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-extralight text-zinc-950 tracking-tighter font-mono leading-none">
                  <AnimatedNumber target={metric.value} isVisible={isVisible} />
                </div>
                <div className="h-px w-12 bg-zinc-300" />
                <p className="text-sm md:text-base text-zinc-500 font-normal leading-relaxed">
                  {metric.label}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom note */}
        <ScrollReveal direction="up" delay={0.3}>
          <p className="mt-16 text-[11px] font-mono text-zinc-400 uppercase tracking-wider">
            Demonstration metrics for portfolio evaluation purposes
          </p>
        </ScrollReveal>

      </div>
    </section>
  );
};
