import { Suspense } from "react";
import IssueTable from "./issuetable";
import delay from "delay";
import { io } from "next/cache";

export default async function Issuepage() {
  await io()
  


  return (
    <>
      <Suspense>
        <IssueTable />
        
      </Suspense>
      
    </>
  );
}
