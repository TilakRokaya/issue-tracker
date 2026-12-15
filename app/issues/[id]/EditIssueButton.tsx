import { Issue } from "@/prisma/generated/client";
import { Button } from "@base-ui/react/button";
import Link from "next/link";
import { FaRegEdit } from "react-icons/fa";

export default function EditIssueButton({issue}:{issue:Issue}){
    return(
        <>
        <Link href={`/issues/${issue.id}/edit`}>
         
          <Button className="my-6 border-b-2  mx-6 p-2 bg-violet-500 rounded-xl flex ">
           <FaRegEdit className="mx-1 my-1" />
            Edit Issue
          </Button>
        </Link>
        </>
    )

}
 
 