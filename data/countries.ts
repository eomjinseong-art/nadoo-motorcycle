export type Country = {
  slug: string;
  nameKo: string;
  nameEn: string;
  blurb: string;
  brands: { slug: string; note?: string }[];
};

export const COUNTRIES: Country[] = [
  {
    slug: "usa",
    nameKo: "미국",
    nameEn: "USA",
    blurb: "크루저와 투어러의 본고장. 전기 브랜드도 여기서 갈라져 나왔습니다.",
    brands: [
      { slug: "harley-davidson" },
      { slug: "indian" },
      { slug: "buell", note: "1983–2009, 이후 이름이 갈라짐" },
      { slug: "zero" },
      { slug: "livewire", note: "할리에서 갈라진 전기 브랜드" },
    ],
  },
  {
    slug: "italy",
    nameKo: "이탈리아",
    nameEn: "Italy",
    blurb: "스포츠, 스쿠터, 소량 생산. 데스모와 V트윈, 그리고 베스파.",
    brands: [
      { slug: "ducati" },
      { slug: "aprilia" },
      { slug: "vespa", note: "피아지오 그룹" },
      { slug: "moto-guzzi" },
      { slug: "mv-agusta" },
      { slug: "benelli", note: "이름은 이탈리아, 지금 생산은 중국 첸장" },
      { slug: "bimota" },
      { slug: "energica" },
      { slug: "beta" },
      { slug: "cagiva", note: "생산은 끝났고, 이름은 역사에 남음" },
      { slug: "lambretta" },
    ],
  },
  {
    slug: "japan",
    nameKo: "일본",
    nameEn: "Japan",
    blurb: "대량생산의 기준. 커브부터 리터 스포츠까지 한 나라가 다 만들었습니다.",
    brands: [{ slug: "honda" }, { slug: "yamaha" }, { slug: "suzuki" }, { slug: "kawasaki" }],
  },
  {
    slug: "uk",
    nameKo: "영국",
    nameEn: "United Kingdom",
    blurb: "병렬 트윈과 싱글의 옛 중심. 히클리 트라이엄프와 새 노턴이 그 이름을 잇습니다.",
    brands: [
      { slug: "triumph" },
      { slug: "norton" },
      { slug: "royal-enfield", note: "이름은 영국, 지금의 공장은 인도" },
      { slug: "brough-superior" },
    ],
  },
  {
    slug: "germany",
    nameKo: "독일",
    nameEn: "Germany",
    blurb: "박서와 샤프트. 장거리의 기준이 여기서 나왔습니다.",
    brands: [{ slug: "bmw" }],
  },
  {
    slug: "austria",
    nameKo: "오스트리아",
    nameEn: "Austria",
    blurb: "오렌지 공장과, 그 아래로 모인 엔듀로 브랜드.",
    brands: [
      { slug: "ktm" },
      { slug: "husqvarna", note: "출발은 스웨덴, 지금 로드·엔듀로는 피에러 그룹" },
      { slug: "gasgas", note: "출발은 스페인, 지금 같은 그룹" },
    ],
  },
  {
    slug: "sweden",
    nameKo: "스웨덴",
    nameEn: "Sweden",
    blurb: "허스크바나의 출발점. 지금의 양산은 오스트리아 그룹 안에 있습니다.",
    brands: [{ slug: "husqvarna", note: "기원" }],
  },
  {
    slug: "spain",
    nameKo: "스페인",
    nameEn: "Spain",
    blurb: "트라이얼과 엔듀로. 가스가스의 고향입니다.",
    brands: [{ slug: "gasgas", note: "기원" }],
  },
  {
    slug: "india",
    nameKo: "인도",
    nameEn: "India",
    blurb: "세계에서 가장 많이 만드는 나라. 350 싱글과 풀서가 여기서 나옵니다.",
    brands: [
      { slug: "hero" },
      { slug: "bajaj" },
      { slug: "tvs" },
      { slug: "royal-enfield", note: "현재 생산" },
      { slug: "jawa", note: "체코 이름을 인도에서 다시 만듦" },
    ],
  },
  {
    slug: "korea",
    nameKo: "한국",
    nameEn: "Korea",
    blurb: "1990–2000년대 대림과 효성. 지금은 이름이 갈라지거나 생산이 줄었습니다.",
    brands: [
      { slug: "hyosung" },
      { slug: "daelim", note: "이후 DNA모터스로 이름이 이어진 차가 있습니다" },
    ],
  },
  {
    slug: "taiwan",
    nameKo: "대만",
    nameEn: "Taiwan",
    blurb: "스쿠터의 큰 공장. 김코와 SYM.",
    brands: [{ slug: "kymco" }, { slug: "sym" }],
  },
  {
    slug: "china",
    nameKo: "중국",
    nameEn: "China",
    blurb: "CF모토가 대표이고, 베넬리의 현재 생산도 이쪽입니다.",
    brands: [
      { slug: "cfmoto" },
      { slug: "benelli", note: "현재 생산" },
    ],
  },
  {
    slug: "czech",
    nameKo: "체코",
    nameEn: "Czechia",
    blurb: "2행정 자와. 그 이름이 지금도 새 차의 배지에 있습니다.",
    brands: [{ slug: "jawa", note: "기원" }],
  },
  {
    slug: "russia",
    nameKo: "러시아",
    nameEn: "Russia",
    blurb: "사이드카가 기본에 가까운 박서. 우랄.",
    brands: [{ slug: "ural" }],
  },
  {
    slug: "canada",
    nameKo: "캐나다",
    nameEn: "Canada",
    blurb: "BRP의 세 바퀴. 캔암 스파이더와 라이커.",
    brands: [{ slug: "can-am" }],
  },
  {
    slug: "france",
    nameKo: "프랑스",
    nameEn: "France",
    blurb: "푸조 모터사이클. 스쿠터와 세 바퀴.",
    brands: [{ slug: "peugeot" }],
  },
];
