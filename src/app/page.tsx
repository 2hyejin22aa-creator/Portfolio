import Header from "@/components/Header";
import HeroMarquee from "@/components/HeroMarquee";
import AboutExperience from "@/components/AboutExperience";
import CaseStudies from "@/components/CaseStudies";
import ExpertisePhilosophy from "@/components/ExpertisePhilosophy";
import ContactFooter from "@/components/ContactFooter";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex min-h-screen flex-col items-center p-0">
        {/* Hero 섹션: 사이트 첫 화면 */}
        <section className="relative h-screen w-full flex flex-col md:flex-row overflow-hidden bg-white pt-24 md:pt-32">
          
          {/* 1. 좌측 영역 (인물 사진 45% 너비 제한 및 좌측 여백) */}
          <div className="w-full md:w-[45%] h-[50vh] md:h-full relative flex-shrink-0 z-0 pointer-events-none select-none ml-[2vw]">
            <img 
              src="/profile.png" 
              alt="Profile" 
              className="w-full h-full object-cover" 
              style={{ objectPosition: 'top center' }}
            />
          </div>

          {/* 2. 우측 영역 (메인 텍스트 중앙 배치 55%) */}
          <div className="w-full md:w-[55%] h-[50vh] md:h-full flex flex-col justify-center px-8 md:px-12 lg:px-24 xl:px-32 relative z-10 pb-16 md:pb-0 text-left">
            <div className="flex flex-col gap-8 md:gap-12 max-w-3xl">
              <h1 className="text-4xl md:text-5xl lg:text-[4.5rem] xl:text-[5.5rem] font-black text-black tracking-tight break-keep leading-[1.1] whitespace-pre-line">
                {`문제를 발견하고\n구조를 잡고\n시스템을 만듭니다.`}
              </h1>
              <p className="text-base md:text-lg lg:text-xl text-black leading-[1.8] font-normal tracking-tight break-keep whitespace-pre-line">
                {`5년간의 오프라인 실무 현장에서 쌓은 타겟 이해도를 바탕으로\n기준을 세우고 비즈니스의 비효율을 해결하는 운영·서비스 기획자입니다.`}
              </p>
            </div>
          </div>

          {/* 3. 하단 영역 (마키 텍스트 - 사진 위에 자연스럽게 겹치기) */}
          <div className="absolute bottom-0 left-0 w-full z-20 pb-4 md:pb-6 opacity-80 overflow-hidden pointer-events-none">
            <HeroMarquee />
          </div>
        </section>
        {/* About & Experience 섹션 */}
        <AboutExperience />

        {/* Case Studies (Work) 섹션 */}
        <CaseStudies />

        {/* Expertise & Philosophy 섹션 */}
        <ExpertisePhilosophy />
      </main>
      <ContactFooter />
    </>
  );
}
