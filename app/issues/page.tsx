import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Suspense } from "react";
import IssueTable from "./issuetable";


export default  function Issuepage(){
    

    return(
       <>       
        <Button className="mx-4 my-4">
            <Link href="/issues/new">
                Report Issue
            </Link>
        </Button>
        
     <Suspense>
        <IssueTable/>
     </Suspense>
            
        </>

    );
}