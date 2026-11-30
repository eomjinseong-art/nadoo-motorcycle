import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-16">
      <h1 className="font-serif text-4xl">없는 페이지</h1>
      <p className="mt-3 text-muted">주소가 바뀌었거나, 아직 없는 모델입니다.</p>
      <Link href="/" className="mt-6 inline-block text-copper underline">
        홈으로
      </Link>
    </div>
  );
}
