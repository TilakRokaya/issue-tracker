import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { connection } from 'next/server'; // or `io` from 'next/cache' if using that export
import IssueForm from '../../_components/IssueForm';
import prisma from '@/app/lib/prisma';
import delay from 'delay';
import IssueFormSkeleton from '../../_components/IssueFormSkeleton';

interface Props {
  params: Promise<{ id: string }>;
}

async function IssueEditor({ params }: Props) {
  await delay(2000)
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
    <Suspense fallback={<IssueFormSkeleton/>}>
      <IssueEditor params={params} />
    </Suspense>
  );
}