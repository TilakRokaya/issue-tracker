import { Button } from "@base-ui/react/button";
import Link from "next/link";

export default function IssueAction() {
  return (
    <div>
      <Button className="mx-4 my-4 p-2 border-2 rounded-xl bg-blue-600 text-white ">
        <Link href="/issues/new">Report Issue</Link>
      </Button>
    </div>
  );
}
