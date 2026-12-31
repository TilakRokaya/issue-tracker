import { Suspense } from "react";
import IssueTable from "./issuetable";
import { io } from "next/cache";
import { Status } from "@/prisma/generated/enums";
import prisma from "@/app/lib/prisma";
import { Issue } from "@/prisma/generated/client";
import { PaginationDemo } from "@/components/Pagination";

interface Props {
  searchParams: Promise<{ status?: Status ,orderBy?: keyof Issue,page:string }>;
}

export default async function Issuepage({ searchParams }: Props) {
  await io()
  
  const params = await searchParams;
  const statusParam = params.status;
  const statuses = Object.values(Status);
  const status =
    statusParam && statuses.includes(statusParam) ? statusParam : undefined;
  console.log(statuses);

  const sortableColumns: (keyof Issue)[] = ["title", "status", "createdAt"];
  const orderBy =
    params.orderBy && sortableColumns.includes(params.orderBy)
      ? { [params.orderBy]: "asc" as const }
      : undefined;

      const page=parseInt(params.page)||1;
      const pagesize=10;

  const issues = await prisma.issue.findMany({
    where: { status },
    orderBy,
    skip:(page-1)*pagesize,
    take: pagesize 
  });

  const issueCount=await prisma.issue.count({where:{status}})

  return (
    <>
      <Suspense>
        <IssueTable issues={issues} searchParams={params} />
        <PaginationDemo pageSize={pagesize} currentPage={page} itemCount={issueCount}/>
      </Suspense>
      
    </>
  );
}
