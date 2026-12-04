import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { Stagger, StaggerItem } from '../components/Reveal';
import { Link } from '../lib/router';
import { detailPages } from '../lib/chapters';

/**
 * The home page's index of the detailed reporting: one card per detail page.
 * The cards carry no figures: the counts live on the pages themselves.
 */
export const ExploreSection: React.FC = () => (
  <section
    id="explore"
    className="section-padding bg-ink text-canvas-surface border-b border-charcoal-800"
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
      <SectionHeading
        index="05"
        eyebrow="The Work in Detail"
        title="Explore the Results"
        tone="dark"
        description="The four artefacts this project delivered — the user stories, the test cases written against them, the bugs those cases found, and the summary report. Each opens on its own page."
      />

      <Stagger className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4 mt-8">
        {detailPages.map((page) => (
          <StaggerItem key={page.path} className="h-full">
            <Link
              to={page.path}
              className="group flex flex-col h-full rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6 hover:border-accent/50 hover:bg-white/[0.06] transition-all duration-300 hover:-translate-y-1 no-underline"
            >
              <div className="flex items-center justify-between gap-3 mb-5">
                <span className="font-tech text-[10px] tracking-ultra uppercase text-white/35">
                  {page.index} / {page.eyebrow}
                </span>
              </div>

              <h3 className="font-display font-bold text-xl text-white mb-2 leading-tight">
                {page.title}
              </h3>
              <p className="text-xs text-white/55 leading-relaxed mb-5 flex-1">
                {page.blurb}
              </p>

              <div className="pb-5 mb-5 border-b border-white/10" />

              <span className="inline-flex items-center justify-between gap-2 w-full px-4 py-2.5 rounded-full bg-white/[0.07] text-white text-xs font-semibold group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                <span>Explore {page.short}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  </section>
);
