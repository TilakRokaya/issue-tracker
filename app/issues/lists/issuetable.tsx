import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import IssueStatusBadge from "@/components/IssueStatusBadge";
import IssueAction from "./issueaction";
import Link from "next/link";
import { Issue } from "@/prisma/generated/client";
import {  ArrowUp } from "lucide-react";

interface Props {
  issues: Issue[];
  searchParams: { status?: string; orderBy?: keyof Issue };
}

const columns: { label: string; value: keyof Issue; className?: string }[] = [
  { label: "Issue", value: "title" },
  {
    label: "Status",
    value: "status",
    className: "font-bold text-lg hidden md:table-cell",
  },
  {
    label: "Created",
    value: "createdAt",
    className: "font-bold text-lg hidden md:table-cell ",
  },
];

export default async function IssueTable({ issues, searchParams }: Props) {
  return (
    <div>
      <IssueAction />
      <div className="border-2 rounded-md  mx-4">
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map((column) => (
                <TableHead key={column.value} className="font-bold text-lg">
                  <Link
                    href={{
                      query: { ...searchParams, orderBy : column.value }
                    }}
                  >
                    {column.label}
                  </Link>
                  {column.value===searchParams.orderBy && <ArrowUp className="inline"/>}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {issues.map((issue) => (
              <TableRow key={issue.id}>
                <TableCell>
                  <Link
                    className="text-violet-500 hover:underline"
                    href={`/issues/${issue.id}`}
                  >
                    {issue.title}
                  </Link>
                  <div className="block md:hidden">
                    <IssueStatusBadge status={issue.status} />
                  </div>
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  <IssueStatusBadge status={issue.status} />
                </TableCell>
                <TableCell className="hidden md:table-cell">
                  {issue.createdAt.toDateString()}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
