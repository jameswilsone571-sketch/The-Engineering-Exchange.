import { getJobById } from "@/lib/data";
import { notFound } from "next/navigation";
import { JobDetailClient } from "@/components/JobDetailClient";

export const dynamic = "force-dynamic";

interface JobDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function JobDetailPage({ params }: JobDetailPageProps) {
  const { id } = await params;
  const job = await getJobById(Number(id));

  if (!job) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#101214] py-10">
      <JobDetailClient job={job} />
    </div>
  );
}
