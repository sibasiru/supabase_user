"use client";

import Link from "next/link";
import { Fragment } from "react/jsx-runtime";

export default function ErrorPage() {
  return (
    // 프레그먼트 태크 : DOM에 포함되지 않는다.
    // JSX 전용 문법
    <>
      <h1>오류가 발생했습니다.</h1>
      <Link href="/">홈으로 돌아가기</Link>
    </>
  );
}
