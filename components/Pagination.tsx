'use client'
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { useRouter, useSearchParams } from "next/navigation"


interface Props{
  itemCount:number,
  pageSize:number,
  currentPage:number
}

export function PaginationDemo({itemCount,pageSize,currentPage}:Props) {
  const router=useRouter();
  const searchParams=useSearchParams();

  const changePage=(page:number)=>{
    if(page<1||page>pageCount) return
    const params=new URLSearchParams(searchParams)
    params.set('page',page.toString())
    router.push('?'+params.toString())
  }

  const pageCount=Math.ceil(itemCount/pageSize)
  if(pageCount<=1)return null

  
  return (
    <>  
    <div className="flex items-center mx-6 my-6 gap-6">
    <div>page {currentPage} of {pageCount}</div>
    
        <Pagination  className="mx-0 w-auto justify-start">
        <PaginationContent>
          <PaginationItem >
            <PaginationPrevious  onClick={()=>changePage(currentPage-1)}/>
          </PaginationItem>
         
        <PaginationItem>
          <PaginationNext    onClick={()=>changePage(currentPage+1)}/>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
    </div>  
    </>

  )
}
