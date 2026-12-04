import React from 'react';
import {
  Users,
  PenLine,
  Eye,
  PlayCircle,
  FileText,
  Database,
  Share2,
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { Reveal, Stagger, StaggerItem } from '../components/Reveal';

/**
 * How the team worked, as opposed to what it tested.
 *
 * The other chapters report the subject of the work — the disciplines, the
 * levels, the schedule. This one reports the method: how the storefront was
 * divided, what every module owed, and the rule that kept six people's output
 * reading as one document. The numbering is honest here: these steps really
 * did happen in this order, and each one depended on the one before it.
 */

interface Step {
  id: string;
  title: string;
  body: string;
  Icon: React.ComponentType<{ className?: string }>;
}

const steps: Step[] = [
  {
    id: 'own',
    title: 'One owner per module',
    body: 'The storefront was divided into functional modules, and each one was given a single owner. Every user story, case workbook and bug report in this project has a name against it.',
    Icon: Users,
  },
  {
    id: 'write',
    title: 'The story before the cases',
    body: 'Each owner wrote the user story for their module first, with its acceptance criteria, so the scope was fixed in writing before a single test case was designed against it.',
    Icon: PenLine,
  },
  {
    id: 'review',
    title: 'Nobody reviewed their own work',
    body: 'A second member read every story and every workbook before execution began, and what they raised was resolved in the document rather than noted and left.',
    Icon: Eye,
  },
  {
    id: 'run',
    title: 'Executed against one format',
    body: 'Every case carries an ID, preconditions, steps, test data, a priority and an expected result. The verdict recorded against it is the one the tester observed.',
    Icon: PlayCircle,
  },
  {
    id: 'report',
    title: 'Written up where it was found',
    body: 'Each defect was reported against the module that produced it, with reproduction steps, expected and actual behaviour, a severity and a priority.',
    Icon: FileText,
  },
];

export const HowWeWorkedSection: React.FC = () => (
  <section
    id="how-we-worked"
    className="section-padding bg-canvas bg-canvas-texture border-b border-canvas-border"
  >
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
      <SectionHeading
        index="04"
        eyebrow="The Working Method"
        title="How We Worked"
        description="Six people, one document. The rules below are what kept ten modules from reading like ten different projects — who owned what, what every module owed, and what had to happen before a case could be run."
      />

      {/* The method as a sequence: each step depended on the one before it. */}
      <Stagger className="mt-8 border-t border-canvas-border">
        {steps.map((step, i) => (
          <StaggerItem key={step.id}>
            <div className="group grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-6 sm:py-7 border-b border-canvas-border transition-colors duration-300 hover:bg-canvas-surface/60">
              {/* Step marker */}
              <div className="md:col-span-3 flex items-center gap-3.5 min-w-0">
                <span className="font-tech text-[11px] tracking-ultra text-accent shrink-0 tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="h-px w-5 bg-ink/15 shrink-0 hidden md:block" />
                <span className="w-9 h-9 rounded-full bg-canvas-muted text-ink flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                  <step.Icon className="w-4 h-4" />
                </span>
              </div>

              <h3 className="md:col-span-4 text-base sm:text-lg font-display font-bold text-ink leading-snug min-w-0">
                {step.title}
              </h3>

              <p className="md:col-span-5 text-sm text-ink-muted font-light leading-relaxed min-w-0">
                {step.body}
              </p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>

      {/* What held the method together, on the inverted surface the system
          reserves for a closing statement. */}
      <Reveal delay={0.1}>
        <div className="mt-8 sm:mt-10 rounded-2xl sm:rounded-3xl bg-ink text-canvas-surface border border-charcoal-800 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-charcoal-800">
            <div className="p-6 sm:p-7 lg:p-8">
              <div className="flex items-center gap-2.5 mb-3">
                <Database className="w-4 h-4 text-accent shrink-0" />
                <span className="font-tech text-[10px] tracking-ultra uppercase text-charcoal-400">
                  One source of truth
                </span>
              </div>
              <h4 className="text-lg sm:text-xl font-display font-bold text-canvas-surface mb-2 leading-snug">
                The workbooks are the record
              </h4>
              <p className="text-sm text-charcoal-400 font-light leading-relaxed">
                This site is generated from the delivered workbooks by a script,
                not transcribed from them. Nothing on it is retyped by hand, so
                the report and the evidence behind it cannot drift apart.
              </p>
            </div>

            <div className="p-6 sm:p-7 lg:p-8">
              <div className="flex items-center gap-2.5 mb-3">
                <Share2 className="w-4 h-4 text-accent shrink-0" />
                <span className="font-tech text-[10px] tracking-ultra uppercase text-charcoal-400">
                  Shared ground
                </span>
              </div>
              <h4 className="text-lg sm:text-xl font-display font-bold text-canvas-surface mb-2 leading-snug">
                The seams belonged to everyone
              </h4>
              <p className="text-sm text-charcoal-400 font-light leading-relaxed">
                Where one module hands over to the next — catalogue to cart,
                registration to account — no single owner could test it alone.
                The integration cases and the end-to-end purchase journey were
                run as shared work.
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);
