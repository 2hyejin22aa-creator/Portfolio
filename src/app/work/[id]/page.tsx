import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import ContactFooter from "@/components/ContactFooter";

// 실무 포스터 데이터
const caseStudiesData = [
  { 
    id: "1", 
    title: "CONVERSION", 
    subtitle: "세일즈 퍼널 최적화", 
    challenge: "저조한 초기 전환율 극복 장치 마련", 
    strategy: "세일즈 PT 개편", 
    result: "[전환율] 10% → 60% 달성", 
    image: "/work1.jpg" 
  },
  { 
    id: "2", 
    title: "INBOUND", 
    subtitle: "인바운드 채널 구축", 
    challenge: "유료 매체 의존도 탈피", 
    strategy: "콘텐츠 파이프라인 구축", 
    result: "[인바운드] 80% 유입 전환", 
    image: "/work2.jpg" 
  },
  { 
    id: "3", 
    title: "EFFICIENCY", 
    subtitle: "운영 프로세스 고도화", 
    challenge: "막대한 행정 및 응대 리소스 낭비", 
    strategy: "시각 매뉴얼 도입", 
    result: "[효율화] 10분 → 10초 단축", 
    image: "/work3.jpg" 
  },
  { 
    id: "4", 
    title: "MONETIZATION", 
    subtitle: "콘텐츠 기반 수익 모델 설계", 
    challenge: "정보성 트래픽의 능동적 수익화 한계", 
    strategy: "제휴 마케팅 자동화 수익 모델 구축", 
    result: "[수익화] 실적 검증 완료", 
    image: "/work4.jpg" 
  },
];

export function generateStaticParams() {
  return caseStudiesData.map((caseStudy) => ({
    id: caseStudy.id,
  }));
}

export default async function WorkDetail({ params }: { params: Promise<{ id: string }> }) {
  // Next.js 15에서는 pages props의 params를 await해야 합니다.
  const resolvedParams = await params;
  const { id } = resolvedParams;
  
  const caseStudy = caseStudiesData.find((study) => study.id === id);

  if (!caseStudy) {
    notFound();
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#FFFFFF] text-[#111111] px-12 md:px-24 lg:px-48 pt-48 pb-48 flex flex-col w-full relative">
        <div className="max-w-[100rem] mx-auto w-full pt-16">
          
          {/* 뒤로 가기 링크 */}
          <div className="mb-32">
            <Link 
              href="/#work" 
              className="group flex items-center gap-6 w-fit px-8 py-4 rounded-full border border-gray-300 hover:border-black transition-colors duration-500 ease-out"
              data-cursor-hover="true"
            >
              <span className="text-gray-500 group-hover:text-black transition-colors font-bold uppercase tracking-widest text-xs translate-x-2 group-hover:-translate-x-2 duration-500 ease-out">
                &larr;
              </span>
              <span className="text-gray-500 group-hover:text-black transition-colors font-bold uppercase tracking-widest text-xs">
                Back to Case Studies
              </span>
            </Link>
          </div>

          {/* 타이틀 및 3단 논리 구조 블록 */}
          <div className="flex flex-col mb-32 border-b border-gray-200 pb-24">
            <span className="text-sm md:text-base font-bold tracking-widest text-gray-400 mb-8 block uppercase">
              Case Study / 0{caseStudy.id}
            </span>
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight text-black mb-24">
              {caseStudy.title}
            </h1>
            
            {/* 3단 논리 구조 [CHALLENGE / STRATEGY / KEY RESULT] */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-24 w-full">
              {/* CHALLENGE */}
              <div className="flex flex-col gap-6">
                <span className="text-xs md:text-sm font-bold text-gray-500 tracking-[0.2em] uppercase border-b border-gray-200 pb-6 block">
                  Challenge
                </span>
                <p className="text-base md:text-lg text-gray-700 leading-[1.8] font-medium break-keep">
                  {caseStudy.challenge}
                </p>
              </div>
              
              {/* STRATEGY */}
              <div className="flex flex-col gap-6">
                <span className="text-xs md:text-sm font-bold text-gray-500 tracking-[0.2em] uppercase border-b border-gray-200 pb-6 block">
                  Strategy
                </span>
                <p className="text-base md:text-lg text-gray-900 leading-[1.8] font-bold break-keep">
                  {caseStudy.strategy}
                </p>
              </div>

              {/* KEY RESULT */}
              <div className="flex flex-col gap-6">
                <span className="text-xs md:text-sm font-bold text-blue-600 tracking-[0.2em] uppercase border-b border-blue-200 pb-6 block">
                  Key Result
                </span>
                <p className="text-base md:text-lg text-blue-600 leading-[1.8] font-bold break-keep">
                  {caseStudy.result}
                </p>
              </div>
            </div>
          </div>

          {/* 실무 포스터(Document Poster) 이미지 컨테이너 (화이트 테마) */}
          <div className="flex flex-col w-full bg-gray-50 rounded-3xl overflow-hidden border border-gray-200 relative min-h-[50vh] p-4 md:p-8 hover:shadow-2xl transition-all duration-700">
            {/* 윈도우 데코레이션 스타일 */}
            <div className="flex gap-2 mb-6 ml-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
            
            <img
              src={caseStudy.image}
              alt={caseStudy.title}
              className="w-full h-auto object-contain rounded-xl shadow-lg border border-gray-100"
              data-cursor-hover="true"
            />
          </div>
          
        </div>
      </main>
      
      {/* 풋터 */}
      <ContactFooter />
    </>
  );
}
