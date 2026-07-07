export default function Footer() {
  return (
    <footer className="py-20 md:py-[80px] bg-[var(--paper)]">
      <div className="wrap">
        <div className="flex justify-between gap-10 flex-wrap pb-12 border-b border-[var(--stone-300)]">
          <div className="flex flex-col text-left">
            <a href="#" className="logo">
              Nature<span className="plus">+</span>
            </a>
            <p className="max-w-[280px] text-[var(--ink-soft)] text-sm mt-3.5 leading-relaxed">
              Carbon-negative construction materials, engineered from recycled plastic and industrial waste.
            </p>
          </div>

          <div className="flex gap-16 flex-wrap text-left">
            {/* Column 1 */}
            <div className="flex flex-col">
              <h4 className="font-mono text-[11.5px] text-[var(--ink-soft)] font-semibold uppercase tracking-[0.08em] mb-4">
                Company
              </h4>
              <ul className="flex flex-col gap-2.5 text-sm text-[var(--ink-soft)]">
                <li>
                  <a href="#solution" className="transition-colors hover:text-[var(--forest-700)]">
                    Technology
                  </a>
                </li>
                <li>
                  <a href="#products" className="transition-colors hover:text-[var(--forest-700)]">
                    Products
                  </a>
                </li>
                <li>
                  <a href="#awards" className="transition-colors hover:text-[var(--forest-700)]">
                    Awards
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 2 */}
            <div className="flex flex-col">
              <h4 className="font-mono text-[11.5px] text-[var(--ink-soft)] font-semibold uppercase tracking-[0.08em] mb-4">
                Resources
              </h4>
              <ul className="flex flex-col gap-2.5 text-sm text-[var(--ink-soft)]">
                <li>
                  <a href="#impact" className="transition-colors hover:text-[var(--forest-700)]">
                    Our impact
                  </a>
                </li>
                <li>
                  <a href="#industries" className="transition-colors hover:text-[var(--forest-700)]">
                    Industries
                  </a>
                </li>
                <li>
                  <a href="#" className="transition-colors hover:text-[var(--forest-700)]">
                    Research papers
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3 */}
            <div className="flex flex-col">
              <h4 className="font-mono text-[11.5px] text-[var(--ink-soft)] font-semibold uppercase tracking-[0.08em] mb-4">
                Get in touch
              </h4>
              <ul className="flex flex-col gap-2.5 text-sm text-[var(--ink-soft)]">
                <li>
                  <a href="mailto:hello@nature-plus.com" className="transition-colors hover:text-[var(--forest-700)]">
                    hello@nature-plus.com
                  </a>
                </li>
                <li>
                  <a href="#contact" className="transition-colors hover:text-[var(--forest-700)]">
                    Book a consultation
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex justify-between flex-wrap gap-2.5 pt-6 text-[12.5px] text-[var(--ink-soft)] font-medium">
          <span>© 2026 Nature+. All rights reserved.</span>
          <span>Carbon-negative infrastructure, since 2018.</span>
        </div>
      </div>
    </footer>
  );
}
