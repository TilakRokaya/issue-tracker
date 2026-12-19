import prisma from "@/app/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import z from "zod";

const IssueSchema = z.object({
  title: z.string().min(1).max(255),
  description: z.string().min(5).max(255),
});

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const body = await request.json();
  const { id } = await params;
  const issueId = Number.parseInt(id, 10);

  const validation = IssueSchema.safeParse(body);

  if (!validation.success)
    return NextResponse.json(validation.error, { status: 400 });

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
