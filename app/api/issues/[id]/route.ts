import authOptions from "@/app/auth/authOptions";
import prisma from "@/app/lib/prisma";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import z from "zod";

const IssueSchema = z.object({
  title: z.string().min(1).max(255),
  description: z.string().min(5).max(65535),
});

const PatchSchema=z.object({
  title: z.string().min(1,"title is required").max(255).optional(),
  description: z.string().min(5).max(65535).optional(),
  assignedToUserId:z.string().min(1,"required more than 1 word").max(255).optional().nullable()
})

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const session=await getServerSession(authOptions)
  if(!session) return NextResponse.json({},{status:401})
  const body = await request.json();
  const { id } = await params;
  const issueId = Number.parseInt(id, 10);

  const validation = PatchSchema.safeParse(body);

  if (!validation.success)
    return NextResponse.json(validation.error, { status: 400 });

  if(body.assignedToUserId){
    const user=await prisma.user.findUnique({where:{id:body.assignedToUserId}})
    if(!user) return NextResponse.json({error:"invalide user"},{status:400})
  }

  const issue = await prisma.issue.findUnique({
    where: { id: issueId },
  });

  if (!issue)
    return NextResponse.json({ error: "Invalid issue" }, { status: 404 });

  const updateIssue = await prisma.issue.update({
    where: { id: issue.id },
    data: {
      title: body.title,
      description: body.description,
      assignedToUserId:body.assignedToUserId
    },
  });

  return NextResponse.json(updateIssue, { status: 200 });
}

export async function DELETE(
    request:NextRequest,
      {params}:{params:Promise<{id:string}>}
){
    const {id}=await params
    const issueId=Number.parseInt(id,10)
    const issue=await prisma.issue.findUnique({
        where:{id:issueId}
    })
    if(!issue)
        return NextResponse.json({error:"issue not available"},{status:404})

    await prisma.issue.delete({
        where:{id:issueId}
    })
    return NextResponse.json({})
}
