import JobBoard from "../../components/JobBoard";
import { listCollection } from "../../lib/db";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Careers",
  description:
    "Explore open engineering, training and business roles at BizBein Innovations in Zirakpur, Punjab.",
};

export default async function CareersPage() {
  const jobs = await listCollection("jobs");

  return (
    <main className="wrap sec">
      <h1 className="h1">Careers at BizBein</h1>
      <p className="lead">
        Join our engineering and technical training teams in Zirakpur, Punjab.
        Openings are managed live from our admin portal.
      </p>
      <JobBoard initialJobs={jobs} />
    </main>
  );
}
