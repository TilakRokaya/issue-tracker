import prisma from "@/app/lib/prisma";
import { Card } from "@/components/ui/card";
import { io } from "next/cache";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import  IssueStatusBadge  from "@/components/IssueStatusBadge"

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
      <Card className="pl-3 text-md">{issue?.description}</Card>
    </div>
  );
}

export default function IssueDetail({ params }: Props) {
  return (
    <>
      <Suspense>
        <IssueContent params={params} />
      </Suspense>
    </>
  );
}
