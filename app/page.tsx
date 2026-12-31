import { PaginationDemo } from "@/components/Pagination";



interface Props{
  searchParams:Promise<{page:string}> 
}

export default async function Home({searchParams}:Props) {
  const params=await searchParams
  return (
    <>
    
    <PaginationDemo itemCount={100} pageSize={10} currentPage={parseInt(params.page)  }/>
  
    </>
  );
}
export const instant=false
