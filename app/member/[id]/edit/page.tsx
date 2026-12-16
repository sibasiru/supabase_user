import MemberForm from "@/components/member/MemberForm";
import { notFound } from "next/navigation";
import { updateMember } from "@/app/member/action";
import { getMember } from "@/app/member/members";

export default async function EditMemberPage({ params }: PageProps<"/member/[id]/edit">) {
  const { id } = await params;
  const member = await getMember(Number(id));

  if (!member) notFound();

  return (
    <>
      <MemberForm action={updateMember} member={member} />
    </>
  );
}
