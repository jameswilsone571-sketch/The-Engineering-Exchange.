import { getEngineerById } from "@/lib/data";
import { notFound } from "next/navigation";
import { EngineerProfileClient } from "@/components/EngineerProfileClient";

export const dynamic = "force-dynamic";

interface EngineerPageProps {
  params: Promise<{ id: string }>;
}

export default async function EngineerDetailPage({ params }: EngineerPageProps) {
  const { id } = await params;
  const engineer = await getEngineerById(Number(id));

  if (!engineer) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#101214] py-10">
      <EngineerProfileClient engineer={engineer} />
    </div>
  );
}
