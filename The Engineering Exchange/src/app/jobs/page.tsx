import { getAllJobs } from "@/lib/data";
import { JobMarketplaceClient } from "@/components/JobMarketplaceClient";

export const dynamic = "force-dynamic";

interface JobsPageProps {
  searchParams: Promise<{
    keyword?: string;
    industry?: string;
    location?: string;
    jobType?: string;
  }>;
}

export default async function JobsPage({ searchParams }: JobsPageProps) {
  const params = await searchParams;
  const initialJobs = await getAllJobs(params);

  return (
    <div className="min-h-screen bg-[#101214] pb-16">
      <JobMarketplaceClient initialJobs={initialJobs} initialParams={params} />
    </div>
  );
}
