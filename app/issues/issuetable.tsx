import { io } from "next/cache";
import prisma from "../lib/prisma";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import IssueStatusBadge from "@/components/IssueStatusBadge"
import IssueAction from "./issueaction";
import Link from "next/link";


export default async function IssueTable(){
    await io();
  
    const issues=await prisma.issue.findMany()
    return(

        <div>
        <IssueAction/>
        <div className="border-2 rounded-md  mx-4">
        <Table>
        <TableHeader>
            <TableRow >
                <TableHead className="font-bold text-lg">Issue </TableHead>
                <TableHead className="font-bold text-lg hidden md:table-cell">Status </TableHead>
                <TableHead className="font-bold text-lg hidden md:table-cell">Created </TableHead>
            </TableRow>
        </TableHeader>
        <TableBody>
            {issues.map((issue)=>(
                <TableRow key={issue.id}>
                    <TableCell>
                        <Link className="text-violet-500 hover:underline" href={`/issues/${issue.id}`}>
                        {issue.title}
                        </Link>
                        <div className="block md:hidden"><IssueStatusBadge status={issue.status}/></div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell"><IssueStatusBadge status={issue.status}/></TableCell>
                    <TableCell className="hidden md:table-cell">{issue.createdAt.toDateString()}</TableCell>
                </TableRow>
            ))}
        </TableBody>
     </Table>
        </div>
        </div>
       
    )

}
