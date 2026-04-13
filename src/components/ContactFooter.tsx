"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Link from "next/link";

export default function ContactFooter() {
  const container = useRef<HTMLElement>(null);

  useGSAP(() => {
    // Reveal 애니메이션 추가 공간
  }, { scope: container });

  return (
    <section 
      id="contact" 
      ref={container} 
      className="w-full bg-[#111111] text-white pt-[30rem] md:pt-[40rem] pb-64 flex justify-center relative overflow-hidden border-none"
    >
      <div className="flex flex-col w-full max-w-[100rem] px-8 md:px-16 lg:px-32 relative z-10">
        
          {/* 단일 열(Single Column) 글로벌 에이전시 레이아웃 */}
          
          <div className="w-full flex flex-col items-start w-full">
            
            {/* 거대 영문 카피 & 서브 카피 영역 */}
            <div className="w-full flex flex-col items-start gap-8 md:gap-12 pb-16">
              <h2 className="text-[5rem] md:text-[8rem] lg:text-[11rem] xl:text-[13rem] leading-[0.85] font-black tracking-tighter text-white uppercase text-left w-full">
                Ready <br className="hidden md:block"/>
                to scale?
              </h2>
              <p className="text-gray-500 font-medium tracking-[0.1em] text-sm md:text-lg lg:text-xl">
                막혀있던 매출 병목, 확실한 시스템으로 뚫어냅니다.
              </p>
            </div>

            {/* 수평선 (Divider) 및 반걸친 거대 원형 버튼 영역 */}
            <div className="w-full relative my-8 mb-20 md:mb-24">
              {/* 실제 가로선 */}
              <div className="w-full h-px bg-[#333333]"></div>
              
              {/* 우측 거대 블루 원형 버튼 (가로선에 수직 중앙으로 완벽하게 걸쳐짐) */}
              <Link 
                href="/contact"
                className="absolute right-4 md:right-12 lg:right-24 top-1/2 -translate-y-1/2 w-36 h-36 md:w-48 md:h-48 lg:w-56 lg:h-56 bg-[#4052FF] hover:bg-white text-white hover:text-black rounded-full flex items-center justify-center transition-colors duration-700 ease-out shadow-[0_0_40px_rgba(64,82,255,0.4)] hover:shadow-[0_0_60px_rgba(255,255,255,0.6)] z-20 group overflow-hidden"
                data-cursor-hover="true"
              >
                <span className="font-bold tracking-widest text-sm md:text-base lg:text-lg transition-transform duration-500 ease-out group-hover:scale-110">
                  Get in touch
                </span>
              </Link>
            </div>

            {/* 연락처 블록 (좌측 하단으로 완벽한 수직 일치 이동) */}
            <div className="w-full flex flex-col items-start gap-8 pb-10">

              {/* 직접 이메일 주소가 적힌 다크 라운드 캡슐 버튼 */}
              <a 
                href="mailto:zeo.owner@gmail.com"
                className="group w-fit px-12 md:px-16 py-6 md:py-8 rounded-full bg-[#1A1A1A] hover:bg-blue-600 border border-[#333333] hover:border-blue-500 transition-all duration-[600ms] ease-out flex items-center justify-center shadow-lg hover:shadow-2xl hover:-translate-y-2 overflow-hidden relative"
                data-cursor-hover="true"
              >
                <span className="text-white font-bold tracking-widest text-sm md:text-base uppercase transition-colors duration-500 relative z-10">
                  zeo.owner@gmail.com
                </span>
              </a>

              {/* 4개의 소셜 미디어 아이콘 전용 - 완벽한 좌측 정렬 */}
              <div className="flex items-center gap-2 md:gap-4 flex-wrap mt-2">
                <a 
                  href="https://open.kakao.com/o/sCHnO8pi" 
                  target="_blank" rel="noreferrer"
                  data-cursor-hover="true" 
                  className="w-14 h-14 md:w-16 md:h-16 rounded-full border border-[#333333] flex justify-center items-center hover:border-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl overflow-hidden group"
                >
                  <img src="/kakao.jpg" alt="카카오톡" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                </a>
                <a 
                  href="https://blog.naver.com/jinleeev" 
                  target="_blank" rel="noreferrer"
                  data-cursor-hover="true" 
                  className="w-14 h-14 md:w-16 md:h-16 rounded-full border border-[#333333] flex justify-center items-center hover:border-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl overflow-hidden group"
                >
                  <img src="/naver.jpg" alt="네이버 블로그" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                </a>
                <a 
                  href="https://www.instagram.com/no_eul__2?igsh=ZWNzY2t6anJnNzRk" 
                  target="_blank" rel="noreferrer"
                  data-cursor-hover="true" 
                  className="w-14 h-14 md:w-16 md:h-16 rounded-full border border-[#333333] flex justify-center items-center hover:border-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl overflow-hidden group"
                >
                  <img src="/insta.jpg" alt="인스타그램" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                </a>
                <a 
                  href="https://www.youtube.com/@aldcong" 
                  target="_blank" rel="noreferrer"
                  data-cursor-hover="true" 
                  className="w-14 h-14 md:w-16 md:h-16 rounded-full border border-[#333333] flex justify-center items-center hover:border-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl overflow-hidden group"
                >
                  <img src="/youtube.jpg" alt="유튜브" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                </a>
              </div>

            </div>
          </div>
        
        {/* 꼬리말 (전체 레이아웃 기준 좌우 공간/정렬 규격 유지) */}
        <div className="mt-40 border-t border-[#333333] pt-16 flex flex-col md:flex-row justify-between items-center gap-8 text-gray-500 font-normal uppercase text-xs tracking-[0.2em] w-full relative z-10">
          <span>© 2026 Portfolio</span>
          <span>SEOUL, SOUTH KOREA</span>
        </div>
      </div>
    </section>
  );
}
