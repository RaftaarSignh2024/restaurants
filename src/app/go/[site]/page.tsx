import { notFound, redirect } from 'next/navigation';
import { MASTER_SITES } from '@/data/sites';

export default async function GoRedirectPage({
  params
}: {
  params: Promise<{ site: string }>;
}) {
  const { site } = await params;
  const match = MASTER_SITES.find((s) => s.id === site);
  if (!match) notFound();

  redirect(match.liveUrl);
}
