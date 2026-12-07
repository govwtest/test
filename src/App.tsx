import Chatbot from "./components/Chatbot";

export default function App() {
  return (
    <div className="w-full min-h-screen bg-[#F4F1E8] text-[#26302A] font-['Noto_Sans_KR',sans-serif] leading-[1.7]">
      <header className="max-w-[1120px] mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-3">
        <div className="font-['Noto_Serif_KR',serif] font-bold text-[24px] text-[#2F4A3A]">
          다향재{" "}
          <span className="text-[14px] font-medium text-[#5B665F]">
            茶香齋 태릉입구점
          </span>
        </div>
        <nav className="flex flex-wrap gap-5">
          <a
            href="#about"
            className="py-3 px-1 text-[15px] text-[#2F4A3A] no-underline hover:text-[#8A3F1E]"
          >
            소개
          </a>
          <a
            href="#menu"
            className="py-3 px-1 text-[15px] text-[#2F4A3A] no-underline hover:text-[#8A3F1E]"
          >
            차 메뉴
          </a>
          <a
            href="#class"
            className="py-3 px-1 text-[15px] text-[#2F4A3A] no-underline hover:text-[#8A3F1E]"
          >
            티 클래스
          </a>
          <a
            href="#visit"
            className="py-3 px-1 text-[15px] text-[#2F4A3A] no-underline hover:text-[#8A3F1E]"
          >
            오시는 길
          </a>
        </nav>
      </header>

      <section className="bg-[#2F4A3A] text-[#F4F1E8]">
        <div className="max-w-[1120px] mx-auto px-6 py-24 flex flex-wrap items-center gap-12">
          <div className="flex-[1_1_420px]">
            <p className="m-0 mb-4 text-[15px] tracking-[0.12em] text-[#D9C9A3]">
              태릉입구역 3번 출구 도보 4분
            </p>
            <h1 className="m-0 mb-6 font-['Noto_Serif_KR',serif] text-[52px] leading-[1.3] font-bold">
              한 잔의 차로
              <br />
              잠시 쉬어가는 곳
            </h1>
            <p className="m-0 mb-8 text-[18px] max-w-[480px] text-[#E6E0CF]">
              산지에서 직접 들여온 잎차와 매일 아침 우려내는 콜드브루 티.
              다향재는 서두르지 않는 시간을 위한 티 전문점입니다.
            </p>
            <a
              href="#visit"
              className="inline-block px-7 py-3.5 bg-[#D9C9A3] text-[#26302A] hover:text-[#8A3F1E] font-medium rounded-[2px] no-underline"
            >
              오시는 길 보기
            </a>
          </div>
          <div className="flex-[1_1_280px] flex justify-center">
            <div className="w-[260px] h-[260px] rounded-full border-2 border-[#D9C9A3] flex items-center justify-center">
              <div className="w-[200px] h-[200px] rounded-full bg-[#D9C9A3] text-[#2F4A3A] flex items-center justify-center font-['Noto_Serif_KR',serif] text-[72px] font-bold">
                茶
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="max-w-[1120px] mx-auto px-6 pt-[88px] pb-10">
        <h2 className="m-0 mb-6 font-['Noto_Serif_KR',serif] text-[32px] font-bold text-[#2F4A3A]">
          다향재 이야기
        </h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-8">
          <div>
            <h3 className="m-0 mb-2 text-[18px] font-bold">산지 직수입 잎차</h3>
            <p className="m-0 text-[#4A554E]">
              하동, 보성, 제주와 대만 아리산에서 계절마다 소량씩 들여와 찻잎의
              향이 살아 있습니다.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2 text-[18px] font-bold">주문 후 우리는 한 잔</h3>
            <p className="m-0 text-[#4A554E]">
              차마다 알맞은 온도와 시간으로 주문 즉시 우려냅니다. 두 번째 우림은
              무료로 제공해 드려요.
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2 text-[18px] font-bold">혼자도 함께도 편안하게</h3>
            <p className="m-0 text-[#4A554E]">
              1층은 바 좌석, 2층은 좌식 다실입니다. 노트북 없이 차와 대화에
              집중하는 공간으로 운영해요.
            </p>
          </div>
        </div>
      </section>

      <section id="menu" className="max-w-[1120px] mx-auto px-6 py-14">
        <h2 className="m-0 mb-2 font-['Noto_Serif_KR',serif] text-[32px] font-bold text-[#2F4A3A]">
          대표 차 메뉴
        </h2>
        <p className="m-0 mb-8 text-[#5B665F]">
          가격은 1인 포트 기준, 2~3잔 분량입니다.
        </p>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5">
          <div className="bg-[#FBF9F3] p-6 border border-[#DAD3BE]">
            <div className="text-[14px] text-[#8A3F1E]">녹차</div>
            <h3 className="mt-1 mb-2 font-['Noto_Serif_KR',serif] text-[20px] font-bold">
              하동 우전
            </h3>
            <p className="m-0 mb-3 text-[#4A554E] text-[15px]">
              이른 봄 첫 잎의 맑고 달큰한 향.
            </p>
            <strong className="font-bold">9,500원</strong>
          </div>
          <div className="bg-[#FBF9F3] p-6 border border-[#DAD3BE]">
            <div className="text-[14px] text-[#8A3F1E]">홍차</div>
            <h3 className="mt-1 mb-2 font-['Noto_Serif_KR',serif] text-[20px] font-bold">
              보성 발효홍차
            </h3>
            <p className="m-0 mb-3 text-[#4A554E] text-[15px]">
              꿀과 말린 과일 같은 부드러운 단맛.
            </p>
            <strong className="font-bold">9,000원</strong>
          </div>
          <div className="bg-[#FBF9F3] p-6 border border-[#DAD3BE]">
            <div className="text-[14px] text-[#8A3F1E]">우롱차</div>
            <h3 className="mt-1 mb-2 font-['Noto_Serif_KR',serif] text-[20px] font-bold">
              아리산 고산 우롱
            </h3>
            <p className="m-0 mb-3 text-[#4A554E] text-[15px]">
              난초 향과 깔끔한 여운이 긴 차.
            </p>
            <strong className="font-bold">12,000원</strong>
          </div>
          <div className="bg-[#FBF9F3] p-6 border border-[#DAD3BE]">
            <div className="text-[14px] text-[#8A3F1E]">허브·블렌딩</div>
            <h3 className="mt-1 mb-2 font-['Noto_Serif_KR',serif] text-[20px] font-bold">
              유자 모과 블렌드
            </h3>
            <p className="m-0 mb-3 text-[#4A554E] text-[15px]">
              카페인 없이 따뜻하게 마시는 겨울 한 잔.
            </p>
            <strong className="font-bold">8,500원</strong>
          </div>
        </div>
        <p className="mt-6 mb-0 text-[#5B665F] text-[15px]">
          디저트: 말차 파운드 5,500원 · 밤 양갱 4,500원 · 현미 스콘 4,800원
        </p>
      </section>

      <section id="class" className="bg-[#E7E1CF]">
        <div className="max-w-[1120px] mx-auto px-6 py-[72px] flex flex-wrap gap-10 items-start">
          <div className="flex-[1_1_340px]">
            <h2 className="m-0 mb-4 font-['Noto_Serif_KR',serif] text-[32px] font-bold text-[#2F4A3A]">
              티 클래스
            </h2>
            <p className="m-0 text-[#3E4942]">
              찻잎 고르기부터 우리는 법까지, 소규모로 진행하는 체험 수업입니다.
              네이버 예약 또는 전화로 신청해 주세요.
            </p>
          </div>
          <div className="flex-[1_1_340px] grid gap-4">
            <div className="bg-[#FBF9F3] px-6 py-5">
              <strong className="font-bold">입문 티 테이스팅</strong>
              <div className="text-[#5B665F] text-[15px]">
                매주 수요일 19:30 · 90분 · 35,000원 · 최대 6명
              </div>
            </div>
            <div className="bg-[#FBF9F3] px-6 py-5">
              <strong className="font-bold">다도 기초 원데이</strong>
              <div className="text-[#5B665F] text-[15px]">
                매월 둘째 토요일 14:00 · 2시간 · 48,000원 · 최대 8명
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="visit" className="max-w-[1120px] mx-auto px-6 py-[88px]">
        <h2 className="m-0 mb-8 font-['Noto_Serif_KR',serif] text-[32px] font-bold text-[#2F4A3A]">
          오시는 길
        </h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-10">
          <div>
            <h3 className="m-0 mb-2 text-[18px] font-bold">위치</h3>
            <p className="m-0 mb-5 text-[#4A554E]">
              서울 노원구 화랑로 000, 2층
              <br />
              지하철 6호선·7호선 태릉입구역 3번 출구에서 직진 후 첫 번째 골목
              우회전, 도보 약 4분
            </p>
            <h3 className="m-0 mb-2 text-[18px] font-bold">문의</h3>
            <p className="m-0 text-[#4A554E]">
              전화 02-000-0000
              <br />
              인스타그램 @dahyangjae_taereung
            </p>
          </div>
          <div>
            <h3 className="m-0 mb-2 text-[18px] font-bold">영업시간</h3>
            <p className="m-0 mb-5 text-[#4A554E]">
              평일 11:00 – 21:30 (라스트 오더 21:00)
              <br />
              주말·공휴일 10:00 – 22:00
              <br />
              매주 월요일 휴무
            </p>
            <h3 className="m-0 mb-2 text-[18px] font-bold">이용 안내</h3>
            <p className="m-0 text-[#4A554E]">
              주차장은 따로 없어 인근 공영주차장을 이용해 주세요. 반려동물 동반은
              어렵고, 단체 예약은 6인 이상부터 가능합니다.
            </p>
          </div>
        </div>
      </section>

      <footer className="bg-[#26302A] text-[#C9C4B3] px-6 py-8 text-center text-[14px]">
        다향재 태릉입구점 · 본 페이지는 가상의 매장을 예시로 구성한 안내
        페이지입니다.
      </footer>

      <Chatbot />
    </div>
  );
}
