import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { connection } from 'next/server'; // or `io` from 'next/cache' if using that export
import IssueForm from '../../_components/IssueForm';
import prisma from '@/app/lib/prisma';

interface Props {
  params: Promise<{ id: string }>;
}

async function IssueEditor({ params }: Props) {
  await connection();
  const { id } = await params;
  const issueId = Number.parseInt(id, 10);

  if (Number.isNaN(issueId)) {
    notFound();
  }

  const issue = await prisma.issue.findUnique({
    where: { id: issueId },
  });

  if (!issue) {
    notFound();
  }

  return <IssueForm issue={issue} />;
}

export default function EditIssuePage({ params }: Props) {
  return (
    <Suspense fallback={<div>Loading issue...</div>}>
      <IssueEditor params={params} />
    </Suspense>
  );
}