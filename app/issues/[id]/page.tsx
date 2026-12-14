import prisma from "@/app/lib/prisma";
import { Card } from "@/components/ui/card";
import { io } from "next/cache";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import  IssueStatusBadge  from "@/components/IssueStatusBadge"
import ReactMarkdown from 'react-markdown';
import delay from "delay";


interface Props {
  params: Promise<{ id: string }>;
}

export async function IssueContent({ params }: Props) {

  await io();
  const { id } = await params;
  const issueid = Number.parseInt(id, 10);
  if (Number.isNaN(issueid)) notFound();

  const issue = await prisma.issue.findUnique({
    where: { id: issueid },
  });

  if (!issue) notFound();
  return (
    <div className="mx-6 my-6">
      <h1 className="text-3xl font-bold">{issue?.title}</h1>
      <div className="flex gap-4 my-2">
        <span><IssueStatusBadge status={issue.status}/></span>
        <p>{issue?.createdAt.toDateString()}</p>
      </div>
      <Card className="p-6">
        <div className="prose dark:prose-invert max-w-none prose-headings:my-2 prose-p:my-2 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
          <ReactMarkdown>{issue.description}</ReactMarkdown>
        </div>
      </Card>
    </div>
  );
}

export default async function IssueDetail({ params }: Props) {
    await delay(2000)
  return (
    <>
      <Suspense>
        <IssueContent params={params} />
      </Suspense>
    </>
  );
}
