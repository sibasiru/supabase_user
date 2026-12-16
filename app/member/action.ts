"use server";

import { pool } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createMember(_prev: string, formData: FormData): Promise<string> {
  const email = String(formData.get("email")).trim();
  const name = String(formData.get("name")).trim();
  const password = String(formData.get("password")).trim();
  const passwordConfirm = String(formData.get("passwordConfirm")).trim();
  if (!email || !name || !password) {
    return "입력란은 모두 채워주세요.";
  }
  if (password !== passwordConfirm) {
    return "비밀번호가 일치하지 않습니다.";
  }

  try {
    const joined_email = await pool.query("SELECT email FROM public.members WHERE email = $1", [email]);
    if (joined_email.rowCount > 0) return "이미 가입한 회원입니다.";
    await pool.query("INSERT INTO public.members (email, name, password) VALUES ($1, $2, $3)", [email, name, password]);
  } catch (error) {
    console.log(error);
    return "회원가입 실패";
  }
  revalidatePath("/member");

  redirect("/member");
}
export async function updateMember(_prev: string, formData: FormData): Promise<string> {
  const email = String(formData.get("email"));
  const name = String(formData.get("name"));
  const id = Number(formData.get("id"));
  try {
    const dup_email = await pool.query("SELECT email FROM public.members WHERE email = $1", [email]);
    if (dup_email.rowCount > 0) return "이미 있는 아이디입니다.";
    const result = await pool.query("UPDATE public.members SET email = $1, name = $2 WHERE id = $3", [email, name, id]);
    if (result.rewCount === 0) return "수정할 내용이 없습니다.";
  } catch (error) {
    console.log(error);
    return "회원 정보 수정 실패";
  }
  revalidatePath("/member");
  redirect(`/member/${id}`);
}

export async function deleteMember(_prev: string, formData: FormData): Promise<string> {
  const id = Number(formData.get("id"));

  try {
    const result = await pool.query("DELETE FROM public.members WHERE id = $1", [id]);
    if (result.rowCount === 0) return "삭제할 회원이 없습니다.";
  } catch (error) {
    console.log(error);
    return "회원 삭제 실패";
  }
  revalidatePath("/member");
  revalidatePath(`/member/${id}`);
  redirect("/member");
}
