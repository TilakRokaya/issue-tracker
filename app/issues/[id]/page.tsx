import prisma from "@/app/lib/prisma";
import { io } from "next/cache";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import delay from "delay";
import EditIssueDetail from "./EditIssueDetail";
import EditIssueButton from "./EditIssueButton";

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
    <div className="grid grid-cols-1  md:grid-cols-2 ">
      <div>
        <EditIssueDetail issue={issue} />
      </div>
      <div>
        <EditIssueButton issue={issue} />
      </div>
    </div>
  );
}

export default async function IssueDetail({ params }: Props) {
  await delay(2000);
  return (
    <>
      <Suspense>
        <IssueContent params={params} />
      </Suspense>
    </>
  );
}
