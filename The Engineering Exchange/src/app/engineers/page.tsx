import { getAllEngineers } from "@/lib/data";
import { EngineerDirectoryClient } from "@/components/EngineerDirectoryClient";

export const dynamic = "force-dynamic";

interface EngineersPageProps {
  searchParams: Promise<{
    skill?: string;
    industry?: string;
    location?: string;
    availability?: string;
  }>;
}

export default async function EngineersPage({ searchParams }: EngineersPageProps) {
  const params = await searchParams;
  const initialEngineers = await getAllEngineers(params);

  return (
    <div className="min-h-screen bg-[#101214] pb-16">
      <EngineerDirectoryClient
        initialEngineers={initialEngineers}
        initialParams={params}
      />
    </div>
  );
}
