import Link from "next/link";
import { getMembers } from "./members";

export default async function MemberList() {
  const members = await getMembers();

  return (
    <div className="member-list">
      <h1>회원 목록</h1>

      {members.length === 0 && <p className="member-empty">가입한 회원이 없습니다.</p>}

      {members.length > 0 && (
        <ul className="member-table">
          <li className="member-row member-head">
            <span className="member-id">번호</span>
            <span className="member-name">이름</span>
            <span className="member-email">이메일</span>
            <span className="member-date">가입일</span>
          </li>

          {members.map((member) => (
            <li key={member.id} className="member-row">
              <span className="member-id">{member.id}</span>

              <span className="member-name" key={member.id}>
                <Link href={`/member/${member.id}`}>{member.name}</Link>
              </span>

              <span className="member-email">{member.email}</span>
              <span className="member-date">{new Date(member.created_at).toLocaleDateString("ko-KR")}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
