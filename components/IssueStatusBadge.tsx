import { Status } from "@/prisma/generated/enums";
import { Badge } from "./ui/badge";


interface Props{
    status:Status
}

const statusMap:Record<Status,{label:string,className:string}>={
    OPEN:{label:'Open',className:'bg-red-50 text-red-700 dark:bg-blue-950 dark:text-blue-300'},
    IN_PROGRESS:{label:'In Progress',className:"bg-violet-50 text-violet-700 dark:bg-blue-950 dark:text-blue-300"},
    CLOSED:{label:'Close',className:"bg-green-50 text-green-700 dark:bg-blue-950 dark:text-blue-green"}
}

export default function IssueBadgeColor({status}:Props){
   return(
    <Badge className={statusMap[status].className}>{statusMap[status].label}</Badge>
   );
    
}