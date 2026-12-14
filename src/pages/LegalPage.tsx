import { Link, useParams } from 'react-router-dom';
import { FileWarning } from 'lucide-react';
import { LEGAL_DOCUMENTS } from '../data/legal';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';

export function LegalPage() {
  const { slug } = useParams<{ slug: string }>();
  const doc = LEGAL_DOCUMENTS.find((d) => d.slug === slug) || LEGAL_DOCUMENTS[0];

  return (
    <div>
      <SeoHead
        title={`${doc.title} | 24/7 Cleaning & Property Care`}
        description={doc.summary}
      />

      <section className="bg-[#141413] text-[#F5F2EC] border-b border-[#262420]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-4">
          <div className="[&_a]:text-[#A8A29E] [&_a:hover]:text-white [&_span]:text-[#F5F2EC]">
            <Breadcrumbs items={[{ label: doc.title }]} />
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white">
            {doc.title}
          </h1>
          <p className="text-sm text-[#D6D1C7] max-w-2xl">{doc.summary}</p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <aside className="lg:col-span-4 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#8E6D28]">
            Legal &amp; Policy Directory
          </p>
          <nav className="bg-white border border-[#E7E2D8] rounded-xl p-3 space-y-1">
            {LEGAL_DOCUMENTS.map((item) => (
              <Link
                key={item.slug}
                to={`/legal/${item.slug}`}
                className={`block px-3 py-2 rounded-md text-xs font-medium transition-colors ${
                  item.slug === doc.slug
                    ? 'bg-[#141413] text-[#FAF8F4]'
                    : 'text-[#57534E] hover:bg-[#FAF8F4] hover:text-[#141413]'
                }`}
              >
                {item.title}
              </Link>
            ))}
          </nav>
        </aside>

        <article className="lg:col-span-8 bg-white border border-[#E7E2D8] rounded-xl p-6 sm:p-8 space-y-6">
          <div className="p-4 rounded-lg bg-[#FAF8F4] border border-[#E7E2D8] flex items-start gap-2.5 text-xs text-[#57534E]">
            <FileWarning className="w-4 h-4 text-[#8E6D28] shrink-0 mt-0.5" />
            <span>{doc.lastReviewedNote}</span>
          </div>

          <div className="space-y-6">
            {doc.sections.map((sec) => (
              <section key={sec.heading} className="space-y-2.5">
                <h2 className="font-display text-2xl font-semibold text-[#141413]">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-sm text-[#57534E] leading-relaxed">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
