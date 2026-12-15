import IssueStatusBadge from "@/components/IssueStatusBadge";
import { Card } from "@/components/ui/card";
import { Issue } from "@/prisma/generated/client";
import ReactMarkdown from "react-markdown";

export default function EditIssueDetail({issue}:{issue:Issue}){
    return(
        <>
        <div className="mx-6 my-6">
          <h1 className="text-3xl font-bold">{issue?.title}</h1>
          <div className="flex gap-4 my-2">
            <span>
              <IssueStatusBadge status={issue.status} />
            </span>
            <p>{issue?.createdAt.toDateString()}</p>
          </div>
          <Card className="p-6">
            <div className="prose dark:prose-invert max-w-none prose-headings:my-2 prose-p:my-2 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
              <ReactMarkdown>{issue.description}</ReactMarkdown>
            </div>
          </Card>
        </div>
        </>
    )
}