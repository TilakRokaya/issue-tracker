import { Suspense } from "react";
import IssueTable from "./issuetable";
import delay from "delay";
import { io } from "next/cache";
import { Status } from "@/prisma/generated/enums";
import prisma from "@/app/lib/prisma";

interface Props {
  searchParams: Promise<{ status?: Status }>;
}

export default async function Issuepage({ searchParams }: Props) {
  await io()
  
  const { status: statusParam } = await searchParams;
  const statuses = Object.values(Status);
  const status =
    statusParam && statuses.includes(statusParam) ? statusParam : undefined;
  console.log(statuses);

  const issues = await prisma.issue.findMany({
    where: { status },
  });

  return (
    <>
      <Suspense>
        <IssueTable issues={issues}/>
        
      </Suspense>
      
    </>
  );
}
