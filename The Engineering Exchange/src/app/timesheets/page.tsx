import { getTimesheets } from "@/lib/data";
import { TimesheetsClient } from "@/components/TimesheetsClient";

export const dynamic = "force-dynamic";

export default async function TimesheetsPage() {
  const list = await getTimesheets();

  return (
    <div className="min-h-screen bg-[#101214] py-10">
      <TimesheetsClient initialTimesheets={list} />
    </div>
  );
}
