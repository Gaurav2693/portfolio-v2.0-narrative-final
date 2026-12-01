import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/reveal';
import { Clip } from '@/components/clip';
import { SectionLabel } from '@/components/chrome';

// "How I work" — a four-stage pipeline. AI shows up as tools with a job,
// the way Figma does, and each stage ends on the decision that stays with me.
// To use real brand marks later: give Tool an `icon` and render it before the name.

type ToolTag = { name: string; job: string; mine?: boolean };

const stages: { title: string; line: string; tools: ToolTag[]; decide: string }[] = [
  {
    title: 'Understand',
    line: 'Talk to the people who use it and read the data underneath it. The brief and the structure are written by me before any model sees them.',
    tools: [{ name: 'Me', job: 'research + brief', mine: true }, { name: 'Figma', job: 'flows · structure' }, { name: 'Claude', job: 'synthesis · sparring' }],
    decide: 'What we are solving, for whom, and what is out of scope.',
  },
  {
    title: 'Explore',
    line: 'Several directions, quickly. At least four worked variants per problem; when the answer matters, the same brief goes to two models and I keep the better reasoning.',
    tools: [{ name: 'Figma', job: 'screens · states' }, { name: 'Figma Make', job: 'quick variants' }, { name: 'Claude', job: 'alternatives' }, { name: 'GPT', job: 'images' }],
    decide: 'Which direction is worth testing, and what it will cost to build.',
  },
  {
    title: 'Prototype',
    line: 'I use AI to prototype in code, so reviews and tests happen on something that behaves. The model scaffolds; interaction, hierarchy and the cuts are mine.',
    tools: [{ name: 'Claude', job: 'code' }, { name: 'Figma Make', job: 'flows' }, { name: 'GPT', job: 'assets' }, { name: 'Me', job: 'taste · cuts', mine: true }],
    decide: 'A working thing settles the argument. I argue with working things.',
  },
  {
    title: 'Ship',
    line: 'Stay through the build with engineering, check what shipped against what was meant, and say where every number came from.',
    tools: [{ name: 'Design system', job: 'handoff' }, { name: 'Engineering', job: 'build · QA' }, { name: 'Me', job: 'status', mine: true }],
    decide: 'Shipped, in progress, proposed. Never blurred.',
  },
];

function Tool({ t }: { t: ToolTag }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded border px-2 py-1 text-[12px] leading-none ${t.mine ? 'border-ink bg-ink text-paper' : 'border-line text-ink'}`}>
      <span className="font-semibold">{t.name}</span>
      <span className={t.mine ? 'text-paper/70' : 'text-ink-3'}>{t.job}</span>
    </span>
  );
}

export function WithAI() {
  // Hover previews a stage; click pins it (click again, or click another, to change).
  const [hover, setHover] = useState<number | null>(null);
  const [pinned, setPinned] = useState<number | null>(null);
  const active = pinned ?? hover;
  return (
    <section id="with-ai" className="border-t border-line py-14">
      <div className="grid items-end gap-6 md:grid-cols-[1fr_auto]">
        <Reveal>
          <SectionLabel number="04">How I work</SectionLabel>
          <p className="-mt-3 max-w-[56ch] text-base leading-7 text-ink-2">
            Research first, then a prototype people can click. AI is a tool with a job, like Figma: it speeds up exploring and prototyping, and each stage ends on a decision that stays with me.
          </p>
        </Reveal>
        <Reveal className="-mb-4 justify-self-center md:justify-self-end"><Clip name="3d-play" label="Gaurav juggling a cube, a sphere and a small terrain tile" className="size-36 md:size-40" /></Reveal>
      </div>

      {/* Hover (or tap / focus) a stage and it takes more room; the others step back. */}
      <Reveal className="mt-8 flex flex-col gap-4 md:flex-row md:gap-0" onMouseLeave={() => setHover(null)}>
        {stages.map((s, i) => {
          const on = active === i;
          const dim = active !== null && !on;
          return (
            <div
              key={s.title}
              tabIndex={0}
              onMouseEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              onClick={() => setPinned(pinned === i ? null : i)}
              aria-pressed={pinned === i}
              style={{ flex: `${on ? 2.2 : 1} 1 0%` }}
              className={`relative grid min-w-0 cursor-pointer content-start gap-4 rounded-md border p-5 outline-none transition-[flex,opacity,background-color] duration-700 ease-[cubic-bezier(.22,1,.36,1)] md:rounded-none md:border-y md:border-l md:border-r-0 md:first:rounded-l-md md:last:rounded-r-md md:last:border-r ${on ? 'bg-panel md:z-10' : ''} ${pinned === i ? 'border-ink md:border-r md:border-ink' : 'border-line'} ${dim ? 'opacity-60' : 'opacity-100'}`}
            >
              {i < stages.length - 1 && <ArrowRight size={14} className="absolute -right-[7px] top-6 z-10 hidden rounded-full bg-paper text-ink-3 md:block" />}
              <div className="flex items-baseline gap-3">
                <span className="text-xs text-ink-3 tabular-nums">0{i + 1}</span>
                <h3 className="text-lg font-semibold tracking-tight">{s.title}</h3>
              </div>
              <p className="text-sm leading-6 text-ink-2">{s.line}</p>
              <div className="flex flex-wrap gap-1.5">{s.tools.map((t) => <Tool key={t.name + t.job} t={t} />)}</div>
              <p className="mt-auto border-t border-line pt-3 text-[13px] leading-5"><span className="text-ink-3">Decide · </span>{s.decide}</p>
            </div>
          );
        })}
      </Reveal>
    </section>
  );
}
