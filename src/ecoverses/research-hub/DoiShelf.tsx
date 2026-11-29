import { ExternalLink } from 'lucide-react';

type DoiRecord = {
  title: string;
  type: string;
  summary: string;
  doi: string;
  image: { src: string; alt: string; width: number; height: number };
  palette: { card: string; image: string; accent: string };
  credit?: { name: string; source: string; license: string; licenseUrl: string };
};

const RECORDS: DoiRecord[] = [
  {
    title: 'The Bodhi Formula',
    type: 'Technical note',
    summary: 'If we understood ( truly understood) what our actions did, would they remain unaltered? From here, we derive the specific variables in the formula that make up transformation-induced perturbation: ignorance, amplification, transformation, and perturbation. Ultimately, it is the relationship with each that drives the whole. ',
    doi: '10.5281/zenodo.24632782',
    image: {
      src: '/doi/bodhi-formula.jpg',
      alt: 'Stone relief of the Bodhi tree and its shrine at Sanchi Stupa 1',
      width: 2459,
      height: 2782,
    },
    palette: {
      card: 'border-amber-900/20 bg-[#fcf7ee]',
      image: 'bg-[#efe2cf]',
      accent: 'text-amber-900',
    },
    credit: {
      name: 'Biswarup Ganguly',
      source: 'https://commons.wikimedia.org/wiki/File:Pipal_tree_temple_of_Bodh_Gaya_depicted_in_Sanchi_Stupa_1_Eastern_Gateway.jpg',
      license: 'CC BY 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
    },
  },
  {
    title: 'The Decoder Ring',
    type: 'Computational diagnostic assay',
    summary: 'Computer vision models fail in documented, identifiable patterns. This assay decodes these patterns shifting the narrative from scapegoating to identification. The user is not the problem. Properly laid fault is how solutions arise. Doing so alleviates harm, and resource consumption. ',
    doi: '10.5281/zenodo.20752473',
    image: {
      src: '/doi/decoder-ring.png',
      alt: 'Decoder Ring screenshot showing three examples of vision model failure patterns',
      width: 320,
      height: 216,
    },
    palette: {
      card: 'border-slate-800/20 bg-[#f5f7f9]',
      image: 'bg-[#e2e9ef]',
      accent: 'text-[#193d62]',
    },
  },
];

export const DOI_RECORD_COUNT = RECORDS.length;

export default function DoiShelf() {
  return (
    <section className="grid gap-5" aria-label="DOI records">
      {RECORDS.map(({ title, type, summary, doi, image, palette, credit }) => (
        <article
          key={doi}
          className={`grid overflow-hidden border sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] ${palette.card}`}
        >
          <figure className={`grid content-center justify-items-center gap-3 p-5 sm:p-6 ${palette.image}`}>
            <img {...image} className="h-auto max-h-56 w-auto max-w-full object-contain" />
            {credit && (
              <figcaption className="text-center text-xs leading-relaxed text-stone-700">
                <a href={credit.source} className="underline underline-offset-2">{credit.name}</a>
                {' · '}
                <a href={credit.licenseUrl} className="underline underline-offset-2">{credit.license}</a>
                {' · Wikimedia Commons'}
              </figcaption>
            )}
          </figure>
          <div className="self-center p-5 sm:p-8 lg:px-10">
            <div className={`font-mono text-[11px] font-bold uppercase tracking-wider ${palette.accent}`}>
              {type}
            </div>
            <h2 className="mt-2 font-serif text-3xl font-bold leading-tight text-stone-950 sm:text-4xl">{title}</h2>
            <p className="mt-3 max-w-prose text-base leading-relaxed text-stone-700">{summary}</p>
            <a
              href={`https://doi.org/${doi}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-5 inline-flex max-w-full flex-wrap items-center gap-x-3 gap-y-1 rounded-sm py-1 text-sm underline underline-offset-4 hover:decoration-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${palette.accent}`}
              aria-label={`Open ${title} on Zenodo (new tab)`}
            >
              <span className="inline-flex items-center gap-1.5 font-semibold">
                Open on Zenodo <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="break-all font-mono text-xs">{doi}</span>
            </a>
          </div>
        </article>
      ))}
    </section>
  );
}
