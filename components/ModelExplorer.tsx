"use client";

import { useMemo, useState } from "react";
import { ModelCard } from "@/components/ModelCard";
import { BIKE_TYPES, BRANDS, MODELS, typeLabel } from "@/data/catalog";
import type { BikeType } from "@/data/types";

export function ModelExplorer() {
  const [q, setQ] = useState("");
  const [type, setType] = useState<BikeType | "all">("all");
  const [brand, setBrand] = useState("all");
  const items = useMemo(() => {
    const query = q.trim().toLowerCase();
    return MODELS.filter((model) => {
      if (type !== "all" && model.type !== type) return false;
      if (brand !== "all" && model.brand !== brand) return false;
      if (!query) return true;
      const brandName = BRANDS.find((item) => item.slug === model.brand);
      const blob = `${model.nameKo} ${model.nameEn} ${brandName?.nameKo ?? ""} ${brandName?.nameEn ?? ""}`.toLowerCase();
      return blob.includes(query);
    });
  }, [q, type, brand]);

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="flex-1 text-sm">
          <span className="sr-only">모델 검색</span>
          <input
            value={q}
            onChange={(event) => setQ(event.target.value)}
            placeholder="이름 검색"
            className="w-full rounded-full border border-line bg-card px-4 py-2"
          />
        </label>
        <select
          aria-label="브랜드"
          value={brand}
          onChange={(event) => setBrand(event.target.value)}
          className="rounded-full border border-line bg-card px-3 py-2 text-sm"
        >
          <option value="all">모든 브랜드</option>
          {BRANDS.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.nameKo}
            </option>
          ))}
        </select>
      </div>
      <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setType("all")}
          className={`shrink-0 rounded-full px-3 py-1 text-sm ${type === "all" ? "bg-copper text-bg" : "border border-line"}`}
        >
          전체
        </button>
        {BIKE_TYPES.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setType(item)}
            className={`shrink-0 rounded-full px-3 py-1 text-sm ${type === item ? "bg-copper text-bg" : "border border-line"}`}
          >
            {typeLabel(item)}
          </button>
        ))}
      </div>
      <p className="mt-3 text-xs text-muted">{items.length}대</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((model) => (
          <ModelCard key={model.slug} model={model} />
        ))}
      </div>
    </div>
  );
}
