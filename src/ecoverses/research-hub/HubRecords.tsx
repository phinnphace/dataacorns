import { ArrowRight } from 'lucide-react';

export const HUB_AUDITS_HASH = '#/research-hub/audits';
export const HUB_MATERIALS_HASH = '#/research-hub/materials';

const AUDITS = [
  {
    id: 'gwo-audit',
    title: 'GWO-CTransNet Reproducibility Audit',
    paragraphs: [
      'A CPU-only reproduction attempt of the GWO-CTransNet method reported by Hashi and colleagues. The audit examines the Sign MNIST benchmark, the reported search runtime, and the implementation choices left unspecified in the published method.',
    ],
    links: [
      { label: 'Read the paper under audit', href: 'https://doi.org/10.1038/s41598-025-27390-2' },
    ],
  },
];

const MATERIALS = [
  {
    id: 'matc-identitytaskforce',
    title: 'Madison College Identity Impact Team',
    paragraphs: [
      'The Student & Employee Identity Impact Team reviewed how Madison College collected and used demographic information across admissions, employee systems, and student self-service. Its data and systems work expanded the identity options people could report while supporting required institutional reporting.',
      'Phinn Markson served on the data and systems subcommittee and wrote the proposed public-facing language on why the college asks for identity information, how it uses that information, and how misuse can cause harm.',
    ],
    links: [],
  },
  {
    id: 'mayo-sogi',
    title: 'Mayo Clinic Admissions Survey Redesign',
    paragraphs: [
      'The public case study documents the redesign of sexual orientation and gender identity questions in graduate admissions, including the survey methodology and analysis of response patterns.',
    ],
    links: [
      { label: 'Read the public case study and results', href: '/mayo_sogi_case_study.html' },
      { label: 'Open the Survey Design Ecoverse', href: '#/survey-design' },
    ],
  },
];

type HubRecordsProps = { shelf: 'audits' } | { shelf: 'materials'; materialId?: string };

export default function HubRecords(props: HubRecordsProps) {
  const title = props.shelf === 'audits' ? 'Audits' : 'Project materials';
  const records = props.shelf === 'audits'
    ? AUDITS
    : MATERIALS.filter(record => !props.materialId || props.materialId === record.id);

  return (
    <section aria-labelledby="hub-shelf-heading" className="space-y-5">
      <h2 id="hub-shelf-heading" className="font-serif text-3xl font-bold tracking-tight text-stone-950 sm:text-4xl">
        {title}
      </h2>
      {records.map(record => (
        <article key={record.id} className="border border-stone-300 bg-[#fbfaf7] p-6 shadow-[0_4px_14px_rgba(57,45,29,0.06)] sm:p-8">
          <h3 className="font-serif text-2xl font-bold leading-tight text-stone-950 sm:text-3xl">{record.title}</h3>
          {record.paragraphs.map(paragraph => (
            <p key={paragraph} className="mt-3 max-w-3xl text-sm leading-relaxed text-stone-600 sm:text-base">{paragraph}</p>
          ))}
          {record.links.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
              {record.links.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-800 underline underline-offset-4 hover:text-amber-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-700">
                    {label} <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </article>
      ))}
      {records.length === 0 && (
        <p className="text-stone-700">
          This item could not be found. <a href={HUB_MATERIALS_HASH} className="text-amber-800 underline">Browse project materials</a>.
        </p>
      )}
    </section>
  );
}
