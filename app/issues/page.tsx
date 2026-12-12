import { Suspense } from "react";
import IssueTable from "./issuetable";
import delay from "delay";

export default async function Issuepage() {
  await delay(2000);

  return (
    <>
      <Suspense>
        <IssueTable />
      </Suspense>
    </>
  );
}
