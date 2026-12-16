"use client";

import { Member } from "@/lib/types";
import { useActionState } from "react";

type MemberFormProps = {
  action: (prev: string, formData: FormData) => Promise<string>;
  member?: Member;
};

export default function MemberForm({ action, member }: MemberFormProps) {
  const [state, formAction, pending] = useActionState(action, "");

  return (
    <form action={formAction} className="signup-form">
      <h1>회원가입</h1>

      <label>
        이름
        <input type="hidden" name="id" value={member?.id} />
        <input name="name" required placeholder="홍길동" defaultValue={member?.name} />
      </label>

      <label>
        이메일
        <input type="email" name="email" required placeholder="example@email.com" defaultValue={member?.email} />
      </label>

      <label>
        비밀번호
        <input
          type="password"
          name="password"
          required
          minLength={8}
          placeholder="8자 이상"
          defaultValue={member && "********"}
        />
      </label>
      {!member && (
        <label>
          비밀번호 확인
          <input type="password" name="passwordConfirm" required minLength={8} />
        </label>
      )}
      {!member ? (
        <button type="submit" disabled={pending}>
          {pending ? "가입 중 ..." : "가입하기"}
        </button>
      ) : (
        <button type="submit" disabled={pending}>
          {pending ? "수정 중 ..." : "수정하기"}
        </button>
      )}
      <p className="signup-message">{state}</p>
    </form>
  );
}
