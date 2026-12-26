import prisma from "@/app/lib/prisma";
import { io } from "next/cache";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import delay from "delay";
import EditIssueDetail from "./EditIssueDetail";
import EditIssueButton from "./EditIssueButton";
import IssueDeleteButton from "./IssueDeleteButton";
import { getServerSession } from "next-auth";
import authOptions from "@/app/auth/authOptions";
import AssignSelect from "./AssignSelect";

interface Props {
  params: Promise<{ id: string }>;
}

export async function IssueContent({ params }: Props) {
  const session=await getServerSession(authOptions)
  await io();
  const { id } = await params;
  const issueid = Number.parseInt(id, 10);
  if (Number.isNaN(issueid)) notFound();

  const issue = await prisma.issue.findUnique({
    where: { id: issueid },
  });

  if (!issue) notFound();
  return (
    <div className="grid grid-cols-1 gap-2  md:grid-cols-5 ">
      <div className="md:col-span-4">
        <EditIssueDetail issue={issue} />
      </div>
      {session &&<div className="flex flex-col gap-3 px-4 md:col-span-1 md:pr-4 ">
<<<<<<< HEAD
        <AssignSelect/>
=======
        <AssignSelect issue={issue}/>
>>>>>>> AssignUser
        <EditIssueButton issue={issue} />
        <IssueDeleteButton issue={issue}/>
      </div>}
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
