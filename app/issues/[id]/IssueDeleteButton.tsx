import { Button } from "@/components/ui/button"
import { Issue } from "@/prisma/generated/client"

interface Props{
    issue:Issue
}

function IssueDeleteButton({issue}:Props) {
  return (
    <Button className="bg-red-600 flex w-full rounded-xl border-b-2 h-10 ">Delete Issue</Button>
  )
}

export default IssueDeleteButton