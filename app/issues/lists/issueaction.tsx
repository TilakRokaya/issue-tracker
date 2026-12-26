import { Button } from "@base-ui/react/button";
import Link from "next/link";
import IssueStatusFilter from "./IssueStatusFilter";

export default function IssueAction() {
  return (
    <div className="flex justify-between">
      <div className="mx-3 my-4 p-2">
        <IssueStatusFilter />
      </div>
      <Button className="mx-4 my-4 p-2 border-2 rounded-xl bg-blue-600 text-white ">
        <Link href="/issues/new">Report Issue</Link>
      </Button>
    </div>
  );
}
