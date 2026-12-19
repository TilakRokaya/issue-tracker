"use client"
import {
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
  AlertDialog,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Issue } from "@/prisma/generated/client";
import axios from "axios";
import { useRouter } from "next/navigation";

interface Props {
  issue: Issue;
}

function IssueDeleteButton({ issue }: Props) {
  const router=useRouter()
  return (
    <AlertDialog>
      <AlertDialogTrigger
        render={
          <Button className="bg-red-600 flex w-full rounded-xl border-b-2 h-10 ">
            {" "}
            Delete Issue{" "}
          </Button>
        }
      />

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete your
            account from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction 
          onClick={async()=>{
            await axios.delete('/api/issues/'+issue.id)
            router.replace('/issues')
            router.refresh()
          }}>
            Continue</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default IssueDeleteButton;
