import { autopixCta } from "@/lib/site";

export function CarCta({ content }: { content?: string }) {
  return (
    <aside className="my-8 rounded-2xl border border-line bg-stone/70 p-5">
      <p className="font-serif text-lg text-ink">자동차 쪽도 보고 싶다면</p>
      <p className="mt-1 text-sm leading-6 text-muted">
        나두의 자동차 용품 모음, 오토픽스입니다. 세차·소모품·실내·충전·안전용품을 한곳에 모아 두었습니다.
      </p>
      <a
        href={autopixCta(content)}
        className="mt-3 inline-flex min-h-11 items-center rounded-full bg-asphalt px-4 py-2 text-sm font-semibold text-bg hover:bg-copper-deep"
      >
        오토픽스로 가기
      </a>
    </aside>
  );
}
