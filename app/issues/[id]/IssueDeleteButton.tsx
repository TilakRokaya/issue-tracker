"use client";
import Spinner from "@/components/Spinner";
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
import { useState } from "react";

interface Props {
  issue: Issue;
}

function IssueDeleteButton({ issue }: Props) {
  const router = useRouter();
  const [error, setError] = useState(false);
  const [deleting,setDeleting]=useState(false);

  const deleteIssue = async () => {
    try {
      setDeleting(true)
      await axios.delete("/api/issues/" + issue.id);
      router.replace("/issues/lists");
      router.refresh();
    } catch (error) {
      setDeleting(false)
      setError(true);
    }
  };

  return (
    <>
      <AlertDialog>
        <AlertDialogTrigger
          render={
            <Button disabled={deleting} className="bg-red-600 flex w-full rounded-xl border-b-2 h-10 ">
              {" "}
              Delete Issue{" "}
              {deleting &&<Spinner/>}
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
            <AlertDialogAction onClick={deleteIssue}>Continue</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={error} onOpenChange={setError}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Error</AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogDescription>
            This issue couldn't be deleted
          </AlertDialogDescription>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setError(false)}>
              OK
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

export default IssueDeleteButton;
