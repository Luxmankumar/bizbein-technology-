import Link from "next/link";
import { notFound } from "next/navigation";
import EnrollForm from "../../../components/EnrollForm";
import { programs } from "../../../lib/data";

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const program = programs.find((p) => p.slug === params.slug);
  if (!program) return { title: "Program Not Found" };
  return { title: program.title, description: program.summary };
}

export default function ProgramDetailPage({ params }) {
  const program = programs.find((p) => p.slug === params.slug);
  if (!program) notFound();

  return (
    <main className="wrap sec">
      <Link href="/training" style={{ color: "var(--r)", fontWeight: 600 }}>
        ← All Training Programs
      </Link>
      <div className="two" style={{ marginTop: 18 }}>
        <div>
          <small style={{ color: "var(--r)", fontWeight: 700 }}>{program.duration}</small>
          <h1 className="h1">{program.title}</h1>
          <p className="lead">{program.summary}</p>
          <div className="card" style={{ marginTop: 20 }}>
            <h3>Program highlights</h3>
            <ul className="list-clean">
              {program.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <p>
              <strong>Mode:</strong> {program.mode}
            </p>
            <p>
              <strong>Eligibility:</strong> {program.eligibility}
            </p>
          </div>
        </div>
        <EnrollForm defaultProgram={program.title} />
      </div>
    </main>
  );
}
