import { useState, useEffect } from 'react';
import { Trash2, Recycle, FlaskConical, Construction } from 'lucide-react';
import Reveal from './Reveal';

const blobPaths = [
  "M180,60 C230,50 300,80 320,140 C345,205 330,260 280,300 C230,340 150,345 100,310 C55,280 40,220 55,165 C68,115 130,70 180,60 Z",
  "M180,70 C240,55 300,95 310,150 C325,210 300,255 260,285 C215,320 150,325 105,295 C65,270 55,215 65,165 C75,120 135,85 180,70 Z",
  "M170,90 C225,75 285,100 300,150 C312,195 290,235 250,260 C210,285 155,290 120,265 C85,240 80,195 90,155 C100,120 130,105 170,90 Z",
  "M120,80 L280,80 C302,80 320,98 320,120 L320,280 C320,302 302,320 280,320 L120,320 C98,320 80,302 80,280 L80,120 C80,98 98,80 120,80 Z"
];

const captions = [
  "Stage 01 — Raw plastic waste",
  "Stage 02 — Sorted and recycled",
  "Stage 03 — Engineered composite",
  "Stage 04 — Infrastructure-ready block"
];

const blobColors = ["#8A5A2E", "#4F8862", "#1F4A34", "#123123"];

export default function Solution() {
  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
    }, 3200);

    return () => clearInterval(timer);
  }, [isPaused]);

  const steps = [
    {
      title: 'Plastic waste',
      desc: 'Low-value plastic and industrial waste is sourced from local partners and municipalities.',
      icon: Trash2,
    },
    {
      title: 'Recycling',
      desc: 'Waste is sorted, cleaned, and processed through our patented recycling technique.',
      icon: Recycle,
    },
    {
      title: 'Material engineering',
      desc: 'Processed material is engineered into a high-strength, waterproof paving composite.',
      icon: FlaskConical,
    },
    {
      title: 'Sustainable infrastructure',
      desc: 'Laid on-site as paver blocks and road solutions, built for heavy-traffic durability.',
      icon: Construction,
    },
  ];

  return (
    <section id="solution" className="py-20 md:py-[130px]">
      <div className="wrap">
        <Reveal>
          <div className="max-w-[640px] mb-16">
            <div className="eyebrow">Our solution</div>
            <h2 className="text-3xl md:text-[44px] leading-[1.12] mt-4">
              From waste stream to work site.
            </h2>
            <p className="text-[var(--ink-soft)] text-base md:text-[17px] mt-4">
              The same waste that used to be a liability becomes the raw material for infrastructure that performs to industry standard.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div 
            className="process-rail mb-12 relative"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="process-track" id="process-track">
              {steps.map((step, idx) => {
                const IconComponent = step.icon;
                const isActive = activeStep === idx;
                return (
                  <div
                    key={idx}
                    className={`process-step cursor-pointer ${isActive ? 'active' : ''}`}
                    onMouseEnter={() => setActiveStep(idx)}
                  >
                    <div className="process-dot">
                      <IconComponent size={22} />
                    </div>
                    <h3>
                      {step.title}
                    </h3>
                    <p>
                      {step.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Visual Morpher Block */}
        <Reveal>
          <div className="blob-stage mt-[70px] grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-[var(--paper-2)] border border-[var(--stone-300)] rounded-[28px] p-8 md:p-14">
            <div className="flex flex-col items-center justify-center">
              <div className="blob-visual w-64 h-64 md:w-80 md:h-80 relative">
                <svg viewBox="0 0 400 400" className="w-full h-full">
                  <path
                    className="blob-shape"
                    d={blobPaths[activeStep]}
                    style={{ fill: blobColors[activeStep] }}
                  />
                </svg>
              </div>
              <div className="blob-caption font-mono text-[12.5px] text-[var(--moss-500)] text-center mt-[18px] tracking-[0.06em] uppercase">
                {captions[activeStep]}
              </div>
            </div>

            <div className="blob-copy">
              <h3 className="text-2xl font-semibold mb-[14px] text-[var(--forest-950)]">
                Watch the transformation.
              </h3>
              <p className="text-[var(--ink-soft)] text-[15.5px] mb-[22px] leading-relaxed">
                Each stage of the process reshapes the material — from irregular waste, through engineering, into a uniform, load-bearing paving block. Step through the stages on the left to see it happen.
              </p>
              <div className="blob-tag-row flex gap-2 flex-wrap" id="blob-tags">
                {['Waste', 'Recycled', 'Engineered', 'Infrastructure-ready'].map((tag, idx) => {
                  const isActive = activeStep === idx;
                  return (
                    <button
                      key={idx}
                      onClick={() => {
                        setActiveStep(idx);
                        setIsPaused(true);
                      }}
                      className={`blob-tag font-mono text-[11.5px] py-1.5 px-3 rounded-full transition-colors duration-300 ${
                        isActive
                          ? 'bg-[var(--lime-400)] text-[var(--forest-950)] font-semibold'
                          : 'bg-[var(--stone-300)] text-[var(--ink-soft)] hover:bg-[var(--moss-300)] hover:text-white'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
