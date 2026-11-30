import type { Model } from "@/data/types";

const ROWS: { key: keyof Model; label: string }[] = [
  { key: "engine", label: "엔진" },
  { key: "cc", label: "배기량" },
  { key: "power", label: "출력" },
  { key: "torque", label: "토크" },
  { key: "weight", label: "무게" },
  { key: "seat", label: "시트고" },
  { key: "fuel", label: "연료탱크" },
  { key: "topSpeed", label: "최고속도" },
  { key: "years", label: "생산" },
];

export function SpecTable({ model }: { model: Model }) {
  return (
    <table className="w-full border-collapse text-sm">
      <caption className="mb-2 text-left text-xs text-muted">제원 · {model.specYear}</caption>
      <tbody>
        {ROWS.map((row) => {
          const raw = model[row.key];
          const value = raw === "" || raw === null || raw === undefined ? "공개된 제조사 수치 없음" : String(raw);
          const electric = model.cc === 0;
          const shown =
            row.key === "cc"
              ? electric
                ? "해당 없음 (전기)"
                : `${Number(raw).toLocaleString("ko-KR")} cc`
              : value;
          const label = row.key === "fuel" && electric ? "배터리" : row.label;
          return (
            <tr key={row.key} className="border-b border-line">
              <th scope="row" className="w-28 py-2 pr-3 text-left font-medium text-muted">
                {label}
              </th>
              <td className="py-2 text-ink">{shown}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
