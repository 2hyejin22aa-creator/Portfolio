"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Link from "next/link";
import Image from "next/image";

export default function ContactPage() {
  const container = useRef<HTMLDivElement>(null);
  const marqueeInner = useRef<HTMLDivElement>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // zeo.owner@gmail.com 으로 전송하기 위한 Formspree 엔드포인트
    // Formspree 가입 후 폼을 생성하고 고유 폼 ID로 아래 주소를 교체해 주세요.
    const formspreeEndpoint = "https://formspree.io/f/YOUR_FORM_ID";

    if (formspreeEndpoint.includes("YOUR_FORM_ID")) {
      // 엔드포인트가 설정되지 않은 경우 (데모용 시뮬레이션: 1.5초 후 성공 처리)
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
      }, 1500);
      return;
    }

    try {
      const response = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(e.currentTarget),
      });

      if (response.ok) {
        setIsSuccess(true);
      } else {
        alert("전송 중 오류가 발생했습니다. 다시 시도해 주세요.");
      }
    } catch (error) {
      alert("네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.");
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    // 텍스트 리빌 애니메이션 적용
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".reveal-text",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 1.2,
          ease: "power3.out",
          delay: 0.2,
        }
      );

      gsap.fromTo(
        ".form-item",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.15, duration: 1, ease: "power2.out", delay: 0.8 }
      );
    }, container);

    // 무한 텍스트 마르키 애니메이션 (배경)
    if (marqueeInner.current) {
      gsap.to(marqueeInner.current, {
        xPercent: -50,
        ease: "none",
        duration: 25,
        repeat: -1,
      });
    }

    return () => ctx.revert();
  }, []);

  return (
    <main 
      ref={container} 
      className="relative min-h-screen w-full bg-black text-white selection:bg-blue-500 selection:text-white pt-32 pb-40 overflow-hidden flex flex-col items-center justify-start"
    >
      {/* 백그라운드 구름/안개 은은한 그래디언트 효과 */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-[60vh] bg-gradient-to-b from-neutral-800/20 to-transparent blur-3xl opacity-60"></div>
        <div className="absolute top-[20%] left-[-10%] w-[50vw] h-[50vw] bg-zinc-600/10 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: '8s' }}></div>
        <div className="absolute bottom-[20%] right-[-10%] w-[60vw] h-[60vw] bg-zinc-800/10 rounded-full blur-[150px] animate-pulse" style={{ animationDuration: '12s' }}></div>
      </div>

      {/* 배경 자이언트 마르키 텍스트 (Marquee) */}
      <div className="absolute top-[15vh] md:top-[12vh] left-0 w-[200vw] overflow-hidden opacity-[0.03] flex pointer-events-none z-0 mix-blend-screen">
        <div ref={marqueeInner} className="flex whitespace-nowrap">
          <h1 className="text-[12rem] md:text-[20rem] font-bold uppercase tracking-tighter mix-blend-overlay pl-10 pr-10">
            CONSULTANT • OPERATION & CONSULTANCY MANAGER • BRAND POTENTIAL MAXIMIZATION • SUSTAINABLE GROWTH • CONSULTANT • OPERATION & CONSULTANCY MANAGER • BRAND POTENTIAL MAXIMIZATION • SUSTAINABLE GROWTH •
          </h1>
        </div>
      </div>

      <div className="relative z-10 w-full max-w-4xl px-6 md:px-12 flex flex-col items-center">
        
        {/* 상단 닫기/돌아가기 헤더 */}
        <div className="w-full flex justify-between items-center mb-16 md:mb-24 reveal-text">
          <Link href="/" className="group flex items-center gap-2 hover:text-gray-300 transition-colors">
            <span className="w-6 h-[1px] bg-white group-hover:w-4 transition-all duration-300"></span>
            <span className="text-sm font-semibold tracking-widest uppercase">BACK</span>
          </Link>
          <div className="w-10 h-10 rounded-full overflow-hidden border border-[#333333] hover:border-white transition-colors cursor-pointer">
            <img src="/me.jpg" alt="Profile" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* 거대 타이포그래피 (중앙 정렬) */}
        <h2 className="reveal-text text-4xl md:text-6xl lg:text-7xl font-black text-center leading-[1.2] tracking-tight mb-16 break-keep w-full">
          비즈니스의 비효율을 걷어내고 <br />
          <span className="text-gray-400">성장 구조를 설계합니다.</span>
        </h2>

        {/* 본문 카피 (중앙 정렬) */}
        <div className="w-full flex flex-col items-center gap-6 justify-center text-center opacity-80 mb-24 max-w-2xl break-keep">
          <p className="reveal-text text-base md:text-lg font-light text-gray-300 leading-relaxed tracking-wide">
            감이나 관행에 의존하던 방식을 버리고 원활한 운영 시스템을 설계합니다.
          </p>
          <p className="reveal-text text-base md:text-lg font-medium text-gray-400 tracking-wide">
            파편화된 업무를 하나로 묶어 리소스를 절감하고 성장의 속도를 높이세요!
          </p>
        </div>

        {/* 프리미엄 폼 영역 */}
        {isSuccess ? (
          <div className="w-full flex flex-col items-center justify-center py-24 gap-6 border-t border-[#222222]">
            <div className="w-20 h-20 rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center mb-4 shadow-xl">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/000000/svg">
                <path d="M20 6L9 17L4 12" stroke="#4dabf7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <p className="text-2xl md:text-3xl font-bold text-white tracking-tight break-keep text-center">
              문의가 성공적으로 전송되었습니다.
            </p>
            <p className="text-gray-400 text-sm md:text-base tracking-wide text-center">
              검토 후 빠르게 연락드리겠습니다.
            </p>
            <button 
              onClick={() => setIsSuccess(false)}
              className="mt-8 px-6 py-3 border border-[#333333] hover:border-white text-gray-400 hover:text-white rounded-full transition-all text-sm tracking-widest uppercase font-medium"
            >
              뒤로 돌아가기
            </button>
          </div>
        ) : (
        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-12 md:gap-16 pt-8 border-t border-[#222222]">
          
          {/* 01. NAME */}
          <div className="form-item group flex flex-col items-start w-full relative">
            <div className="flex items-center gap-6 w-full mb-6 relative z-10">
              <span className="text-gray-600 font-normal text-sm md:text-base tracking-widest">01</span>
              <label htmlFor="name" className="text-xl md:text-2xl font-medium tracking-tight text-white group-focus-within:text-blue-200 transition-colors">
                성함 (직급)
              </label>
            </div>
            <input 
              type="text" 
              id="name"
              name="name"
              required
              placeholder="담당자님의 성함을 입력해 주세요 *" 
              className="w-full bg-transparent border-0 border-b border-[#333333] pb-4 text-gray-300 font-light text-lg md:text-xl placeholder-gray-600 focus:outline-none focus:border-white focus:ring-0 transition-colors ml-[2.5rem] md:ml-[3.5rem] pr-4 max-w-[calc(100%-3.5rem)]"
            />
          </div>

          {/* 02. EMAIL */}
          <div className="form-item group flex flex-col items-start w-full relative">
            <div className="flex items-center gap-6 w-full mb-6 relative z-10">
              <span className="text-gray-600 font-normal text-sm md:text-base tracking-widest">02</span>
              <label htmlFor="email" className="text-xl md:text-2xl font-medium tracking-tight text-white group-focus-within:text-blue-200 transition-colors">
                답변 받으실 이메일
              </label>
            </div>
            <input 
              type="email" 
              id="email"
              name="email"
              required
              placeholder="example@email.com *" 
              className="w-full bg-transparent border-0 border-b border-[#333333] pb-4 text-gray-300 font-light text-lg md:text-xl placeholder-gray-600 focus:outline-none focus:border-white focus:ring-0 transition-colors ml-[2.5rem] md:ml-[3.5rem] pr-4 max-w-[calc(100%-3.5rem)]"
            />
          </div>

          {/* 03. PROJECT TYPE */}
          <div className="form-item group flex flex-col items-start w-full relative">
            <div className="flex items-center gap-6 w-full mb-6 relative z-10">
              <span className="text-gray-600 font-normal text-sm md:text-base tracking-widest">03</span>
              <label htmlFor="project" className="text-xl md:text-2xl font-medium tracking-tight text-white group-focus-within:text-blue-200 transition-colors">
                문의 유형
              </label>
            </div>
            <div className="w-full ml-[2.5rem] md:ml-[3.5rem] max-w-[calc(100%-3.5rem)] relative">
              <select 
                id="project"
                name="project"
                required
                className="w-full appearance-none bg-transparent border-0 border-b border-[#333333] pb-4 text-gray-300 font-light text-lg md:text-xl focus:outline-none focus:border-white focus:ring-0 transition-colors pr-10 cursor-pointer"
                defaultValue=""
              >
                <option value="" disabled className="text-gray-600 bg-neutral-900">상담이 필요한 분야를 선택해 주세요...</option>
                <option value="운영 효율화" className="text-white bg-neutral-900">운영 효율화</option>
                <option value="전략 컨설팅" className="text-white bg-neutral-900">전략 컨설팅</option>
                <option value="CX 관리" className="text-white bg-neutral-900">CX 관리</option>
                <option value="콘텐츠 파이프라인" className="text-white bg-neutral-900">콘텐츠 파이프라인</option>
              </select>
              {/* 화살표 아이콘 */}
              <div className="absolute right-0 top-1/2 -translate-y-[calc(50%+8px)] pointer-events-none">
                <svg width="14" height="8" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/000000/svg">
                  <path d="M1 1L7 7L13 1" stroke="#666666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          </div>

          {/* 04. MESSAGE */}
          <div className="form-item group flex flex-col items-start w-full relative">
            <div className="flex items-center gap-6 w-full mb-6 relative z-10">
              <span className="text-gray-600 font-normal text-sm md:text-base tracking-widest">04</span>
              <label htmlFor="message" className="text-xl md:text-2xl font-medium tracking-tight text-white group-focus-within:text-blue-200 transition-colors">
                문의 내용
              </label>
            </div>
            <textarea 
              id="message"
              name="message"
              required
              placeholder="현재 겪고 있는 상황 혹은 해결하고 싶은 고민을 편하게 남겨주세요." 
              rows={3}
              className="w-full bg-transparent border-0 border-b border-[#333333] pb-4 text-gray-300 font-light text-lg md:text-xl placeholder-gray-600 focus:outline-none focus:border-white focus:ring-0 transition-colors ml-[2.5rem] md:ml-[3.5rem] pr-4 max-w-[calc(100%-3.5rem)] resize-y"
            ></textarea>
          </div>

          {/* 거대 제출 버튼 */}
          <div className="form-item w-full flex justify-center mt-12 md:mt-24 mb-16">
            <button 
              type="submit"
              disabled={isSubmitting}
              className="group flex justify-center items-center px-12 py-8 md:px-16 md:py-10 bg-white hover:bg-blue-600 text-black hover:text-white rounded-full transition-all duration-[600ms] ease-out shadow-lg shadow-white/10 hover:shadow-2xl hover:shadow-blue-500/30 overflow-hidden transform hover:-translate-y-2 disabled:opacity-50 disabled:cursor-wait"
            >
              <span className="font-bold tracking-widest text-lg md:text-2xl uppercase relative z-10 break-keep">
                {isSubmitting ? "전송 중..." : "상담 신청 완료하기"}
              </span>
            </button>
          </div>

        </form>
        )}

        {/* 최하단 중앙 정렬 컨택 섹션 */}
        <div className="form-item w-full flex flex-col items-center gap-8 mt-12 pt-16 border-t border-[#222222]">
          <span className="text-sm font-semibold tracking-widest text-gray-500 uppercase text-center">CONTACT ↗</span>

          {/* 원형 SNS 아이콘 및 이메일 텍스트 (중앙 정렬) */}
          <div className="flex flex-col items-center gap-4 mt-2">
            <div className="flex items-center justify-center gap-2 md:gap-4 flex-wrap">
              <a 
                href="https://open.kakao.com/o/sCHnO8pi" 
                target="_blank" rel="noreferrer"
                className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-[#333333] flex justify-center items-center hover:border-white transition-all duration-300 hover:-translate-y-1 overflow-hidden group"
              >
                <img src="/kakao.jpg" alt="카카오톡" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
              </a>
              <a 
                href="https://blog.naver.com/jinleeev" 
                target="_blank" rel="noreferrer"
                className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-[#333333] flex justify-center items-center hover:border-white transition-all duration-300 hover:-translate-y-1 overflow-hidden group"
              >
                <img src="/naver.jpg" alt="네이버 블로그" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
              </a>
              <a 
                href="https://www.instagram.com/no_eul__2?igsh=ZWNzY2t6anJnNzRk" 
                target="_blank" rel="noreferrer"
                className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-[#333333] flex justify-center items-center hover:border-white transition-all duration-300 hover:-translate-y-1 overflow-hidden group"
              >
                <img src="/insta.jpg" alt="인스타그램" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
              </a>
              <a 
                href="https://www.youtube.com/@aldcong" 
                target="_blank" rel="noreferrer"
                className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-[#333333] flex justify-center items-center hover:border-white transition-all duration-300 hover:-translate-y-1 overflow-hidden group"
              >
                <img src="/youtube.jpg" alt="유튜브" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
              </a>
              <a 
                href="mailto:zeo.owner@gmail.com" 
                target="_blank" rel="noreferrer"
                className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-[#333333] flex justify-center items-center hover:border-white transition-all duration-300 hover:-translate-y-1 overflow-hidden group"
              >
                <img src="/email.jpg" alt="이메일" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
              </a>
            </div>
            <span className="text-gray-400 font-medium tracking-widest text-sm md:text-base mt-2 text-center">
              zeo.owner@gmail.com
            </span>
          </div>
        </div>

      </div>
    </main>
  );
}
