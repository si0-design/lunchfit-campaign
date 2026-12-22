/** 예시 책장에 꽂힌 책. 제목, 평점, 가격은 모두 지어낸 값입니다. */
export type SampleBook = {
  title: string;
  /** 책장에서의 높이(%) */
  height: number;
  rating: number;
  price: number;
  color: string;
};

export const sampleBooks: SampleBook[] = [
  { title: "느린 오후의 문장", height: 78, rating: 4.6, price: 16800, color: "#a9bfd8" },
  { title: "숫자로 읽는 도시", height: 92, rating: 3.4, price: 24000, color: "#efe6e2" },
  { title: "작은 회의의 기술", height: 70, rating: 4.2, price: 18500, color: "#d2a25f" },
  { title: "겨울 정원 일기", height: 84, rating: 3.8, price: 15000, color: "#8f7ba8" },
  { title: "함께 일하는 마음", height: 96, rating: 4.7, price: 27000, color: "#dcb6cb" },
  { title: "첫 문장 쓰는 법", height: 66, rating: 3.1, price: 13500, color: "#a9bfd8" },
  { title: "기록하는 팀", height: 88, rating: 4.4, price: 19800, color: "#dcb6cb" },
  { title: "물결의 언어", height: 74, rating: 3.9, price: 22000, color: "#efe6e2" },
  { title: "오래된 지도", height: 90, rating: 4.5, price: 32000, color: "#d2a25f" },
  { title: "질문의 온도", height: 80, rating: 4.1, price: 17200, color: "#8f7ba8" },
  { title: "밤의 도서관", height: 97, rating: 3.6, price: 21000, color: "#a9bfd8" },
  { title: "손으로 만든 집", height: 72, rating: 4.3, price: 25500, color: "#efe6e2" },
  { title: "걷는 사람들", height: 86, rating: 2.9, price: 14000, color: "#dcb6cb" },
  { title: "데이터와 산책", height: 94, rating: 4.8, price: 19000, color: "#efe6e2" },
  { title: "여름의 끝에서", height: 68, rating: 3.3, price: 12800, color: "#d2a25f" },
  { title: "일의 모양", height: 82, rating: 4.0, price: 28000, color: "#8f7ba8" },
  { title: "조용한 리더", height: 91, rating: 3.7, price: 23000, color: "#a9bfd8" },
  { title: "빛을 옮기는 일", height: 76, rating: 4.2, price: 34000, color: "#dcb6cb" },
  { title: "바다로 간 편지", height: 87, rating: 3.5, price: 16000, color: "#efe6e2" },
  { title: "생각의 서랍", height: 71, rating: 4.4, price: 26000, color: "#a9bfd8" },
  { title: "다정한 문서", height: 95, rating: 3.2, price: 18000, color: "#8f7ba8" },
  { title: "새벽의 계산", height: 79, rating: 4.6, price: 29500, color: "#d2a25f" },
  { title: "나무의 시간표", height: 89, rating: 3.8, price: 20500, color: "#dcb6cb" },
  { title: "이름 없는 거리", height: 73, rating: 3.0, price: 15500, color: "#efe6e2" },
];
