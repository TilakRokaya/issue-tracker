import { Issue } from "@/prisma/generated/client";
import { Button } from "@base-ui/react/button";
import Link from "next/link";
import { FaRegEdit } from "react-icons/fa";

export default function EditIssueButton({issue}:{issue:Issue}){
    return(
        <>
        <Link href={`/issues/${issue.id}/edit`} className="w-full">
         
          <Button className=" flex w-full rounded-xl border-b-2 bg-violet-500 items-center justify-center text-white p-2 text-sm md:mt-6 ">
           <FaRegEdit className="mx-1 my-1" />
            Edit Issue
          </Button>
        </Link>
        </>
    )

}
 
 