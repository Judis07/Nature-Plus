import Reveal from './Reveal';

export default function CTA() {
  return (
    <section id="contact" className="py-20 md:py-[130px]">
      <div className="wrap">
        <Reveal>
          <div className="bg-gradient-to-br from-[var(--forest-700)] to-[var(--forest-950)] rounded-[32px] mx-0 md:mx-10 py-16 px-8 md:py-[90px] md:px-[60px] text-center relative overflow-hidden">
            <div className="eyebrow on-dark justify-center mb-[18px]">
              Get started
            </div>
            <h2 className="text-white text-3xl sm:text-4xl md:text-[48px] max-w-[640px] mx-auto mb-[18px] font-semibold leading-tight">
              Let's build a greener future together.
            </h2>
            <p className="text-white/90 max-w-[480px] mx-auto mb-9 text-base md:text-[16.5px] leading-relaxed">
              Tell us about the site, the load it needs to carry, and the timeline. We'll take it from there.
            </p>
            <div className="flex gap-[14px] justify-center flex-wrap relative z-10">
              <a href="#" className="btn btn-primary">Book a consultation</a>
              <a href="#" className="btn btn-ghost-dark">Contact us</a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
