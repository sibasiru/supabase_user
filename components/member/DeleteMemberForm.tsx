"use client";

import { deleteMember } from "@/app/member/action";
import { useActionState } from "react";

export default function DeleteMemberForm({ id }: { id: number }) {
  const [state, formAction, pending] = useActionState(deleteMember, "");

  return (
    <form action={formAction}>
      <input type="hidden" name="id" value={id} />
      <button type="submit" disabled={pending}>
        {pending ? "삭제 중 ..." : "삭제하기"}
      </button>
      <p>{state}</p>
    </form>
  );
}
