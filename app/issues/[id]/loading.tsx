import IssueStatusBadge from "@/components/IssueStatusBadge";
import { Card } from "@/components/ui/card";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";


export default function LoadingIssueDetailPage(){
    return(
    <div className="mx-6 my-6">
      <Skeleton/>
      <div className="flex gap-4 my-2">
        <div className="w-10">
       <Skeleton />
       </div>
       <div className="w-40">
        <Skeleton />
        </div>
      </div>
      <Card className="p-6">
        
         <Skeleton count={3}/>
       
      </Card>
    </div>
    )
}