import prisma from "@/app/lib/prisma"
import { io } from "next/cache";
import { notFound } from "next/navigation";
import { Suspense } from "react";


interface Props{
    params:Promise<{id:string}>;
}

export  async function IssueContent({params}:Props){
    await io()
    const {id}=await params
    const issueid=Number.parseInt(id,10)
    if(Number.isNaN(issueid))
        notFound()
    
  const issue= await prisma.issue.findUnique({
    where:{id:issueid}
 })

 if(!issue)
    notFound()
    return(
       <>
        <p>{issue?.title}</p>
        <p>{issue?.description}</p>
        <p>{issue?.status}</p>
        <p>{issue?.createdAt.toDateString()}</p>
      </>
    )
}

export default function IssueDetail({params}:Props){
    return(
        <>
        <Suspense>
            <IssueContent params={params}/>
        </Suspense>
        </>
    )
}