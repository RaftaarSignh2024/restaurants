import { redirect } from 'next/navigation';
import { MASTER_SITES } from '@/data/sites';
import MasterHubClient from '@/components/MasterHubClient';

export default async function HomePage({
  searchParams
}: {
  searchParams: Promise<{ site?: string; go?: string }>;
}) {
  const params = await searchParams;
  const targetId = params.site || params.go;
  if (targetId) {
    const match = MASTER_SITES.find((s) => s.id === targetId);
    if (match) redirect(match.liveUrl);
  }

  return <MasterHubClient />;
}
