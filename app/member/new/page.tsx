import MemberForm from "@/components/member/MemberForm";
import { createMember } from "@/app/member/action";
export default function NewMemberPage() {
  return (
    <>
      <h1>회원가입</h1>
      <MemberForm action={createMember} />
    </>
  );
}
