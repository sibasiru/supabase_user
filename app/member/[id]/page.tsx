import Link from "next/link";
import { notFound } from "next/navigation";
import { getMember } from "@/app/member/members";
import DeleteMemberForm from "@/components/member/DeleteMemberForm";

export default async function MemberDetailPage({ params }: PageProps<"/member/[id]">) {
  // URL의 회원 번호
  const { id } = await params;
  const member = await getMember(Number(id));

  if (!member) notFound();

  return (
    <div className="member-detail">
      <h1>회원 정보</h1>

      <dl>
        <dt>번호</dt>
        <dd>{member.id}</dd>
        <dt>이름</dt>
        <dd>{member.name}</dd>
        <dt>이메일</dt>
        <dd>{member.email}</dd>
        <dt>가입일</dt>
        <dd>{new Date(member.created_at).toLocaleDateString("ko-KR")}</dd>
      </dl>

      <div className="member-actions">
        <Link href={`/member/${member.id}/edit`} className="member-btn">
          수정
        </Link>

        <DeleteMemberForm id={member.id} />
        <Link href="/member" className="member-back">
          목록으로
        </Link>
      </div>
    </div>
  );
}
