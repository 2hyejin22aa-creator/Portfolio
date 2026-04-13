"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Register ScrollTrigger outside of component to avoid issues
gsap.registerPlugin(ScrollTrigger);

const sections = [
  {
    id: 1,
    category: "BUSINESS OPS & SYSTEM",
    headline: "비즈니스 운영 및 시스템 구축",
    description: "파편화된 실무 현장의 문제 진단 및 비효율 개선\n누구나 예외 없이 적용 가능한 구조화된 운영 시스템 설계",
  },
  {
    id: 2,
    category: "STORYBRAND MESSAGING",
    headline: "브랜드 스토리텔링 및 메시지 기획",
    description: "공급자 중심의 정보 배제 및 타겟 페인포인트 자극\n즉각적인 행동(결제/등록)을 유도하는 직관적 메시지 기획",
  },
  {
    id: 3,
    category: "AI-DRIVEN WORKFLOW",
    headline: "AI 기반 업무 프로세스 혁신",
    description: "최신 AI 툴의 실무 도입을 통한 업무 병목 현상 타파\n압도적인 리소스 절감 및 생산성 혁신 도출",
  },
  {
    id: 4,
    category: "TRAFFIC & MONETIZATION",
    headline: "트래픽 확보 및 수익화",
    description: "단순 노출을 넘어선 자발적인 타겟 트래픽 견인\n비즈니스 실 수익과 직결되는 자동화 파이프라인 구축",
  },
];

export default function ExpertisePhilosophy() {
  const container = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // 텍스트 애니메이션
  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".expertise-text-content").forEach((text) => {
        gsap.fromTo(
          text,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.5,
            ease: "power3.out",
            scrollTrigger: {
              trigger: text,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    },
    { scope: container }
  );

  // Glimmering Starfield 애니메이션 (아주 은은하고 고급스럽게)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    
    // 파티클(별) 객체 배열 (밀도 소폭 제한)
    const particles: {x: number, y: number, radius: number, speed: number, alpha: number}[] = [];
    for(let i = 0; i < 150; i++) { // 가독성을 위해 개수를 200에서 150으로 줄임
       particles.push({
         x: Math.random() * width,
         y: Math.random() * height,
         radius: Math.random() * 1.5 + 0.1, 
         speed: Math.random() * 0.2 + 0.02, 
         alpha: Math.random() * 0.4 + 0.1 
       });
    }

    let animationFrameId: number;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      
      for(let i = 0; i < particles.length; i++) {
        let p = particles[i];
        
        ctx.beginPath();
        ctx.fillStyle = `rgba(200, 220, 255, ${p.alpha})`;
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2, false);
        ctx.fill();
        
        // 하늘로 부드럽게 상승
        p.y -= p.speed; 
        
        if(p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        
        p.alpha += (Math.random() - 0.5) * 0.015;
        if(p.alpha < 0.05) p.alpha = 0.05;
        if(p.alpha > 0.5) p.alpha = 0.5; // 최대 밝기 억제하여 텍스트 가랑비 방어
      }
      
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section id="expertise" ref={container} className="w-full bg-[#05060A] py-[30rem] md:py-[40rem] flex justify-center relative z-10 overflow-hidden text-shadow-deep">
      
      {/* 백그라운드 캔버스 우주 효과 (은은하게 깔림) */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full pointer-events-none opacity-50"
        style={{ zIndex: 0 }}
      />

      {/* 미세한 후광 효과로 우주의 공간감 부여 */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-blue-900/10 blur-[200px] rounded-full pointer-events-none z-[1]"></div>

      {/* 텍스트 섹션 (전체 좌우 정렬 유지) */}
      <div className="flex flex-col w-full max-w-[100rem] px-8 md:px-16 lg:px-32 relative z-10">
        <h2 
          className="expertise-text-content text-5xl md:text-8xl lg:text-[7rem] font-bold tracking-tight text-white mb-24 md:mb-40 text-left"
          style={{ textShadow: '0px 10px 30px rgba(0,0,0,0.9)' }}
        >
          EXPERTISE
        </h2>
        
        {/* 2x2 격자(Grid) 레이아웃 - 컨스텔레이션 맵 시스템 도입 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-32 md:gap-y-48 gap-x-20 md:gap-x-40 w-full relative py-12 md:py-20 md:px-8">
          
          {/* 가로 / 세로 십자 구분선 (Constellation Grid) */}
          {/* 1px 연한 블루톤(#E0F2F1) opacity 25% 가량의 라인 */}
          <div className="hidden md:block absolute top-0 bottom-0 left-1/2 w-[1px] bg-[#E0F2F1]/25 -translate-x-1/2 z-0 pointer-events-none"></div>
          <div className="hidden md:block absolute left-0 right-0 top-1/2 h-[1px] bg-[#E0F2F1]/25 -translate-y-1/2 z-0 pointer-events-none"></div>

          {/* 중앙 접합부 스타 조인트 (Glowing Dot) */}
          <div className="hidden md:block absolute top-1/2 left-1/2 w-2 h-2 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[0_0_15px_rgba(255,255,255,0.9)] z-0 pointer-events-none"></div>
          
          {/* 상하좌우 4끝단 스타 조인트 */}
          <div className="hidden md:block absolute top-0 left-1/2 w-1.5 h-1.5 bg-white/80 rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[0_0_8px_rgba(255,255,255,0.7)] z-0 pointer-events-none"></div>
          <div className="hidden md:block absolute bottom-0 left-1/2 w-1.5 h-1.5 bg-white/80 rounded-full -translate-x-1/2 translate-y-1/2 shadow-[0_0_8px_rgba(255,255,255,0.7)] z-0 pointer-events-none"></div>
          <div className="hidden md:block absolute left-0 top-1/2 w-1.5 h-1.5 bg-white/80 rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[0_0_8px_rgba(255,255,255,0.7)] z-0 pointer-events-none"></div>
          <div className="hidden md:block absolute right-0 top-1/2 w-1.5 h-1.5 bg-white/80 rounded-full translate-x-1/2 -translate-y-1/2 shadow-[0_0_8px_rgba(255,255,255,0.7)] z-0 pointer-events-none"></div>

          {/* 내부 4개 항목 요소들 */}
          {sections.map((section) => (
            <div
              key={section.id}
              className="expertise-text-content relative z-10 w-full flex flex-col items-start justify-start text-left md:px-12"
              data-cursor-hover="true"
              style={{ textShadow: '0px 8px 20px rgba(0,0,0,0.95)' }}
            >
              {/* 상단: Numbering (거대하고 밝게, 독립 라인 배치로 절대 기준선 확립) */}
              <span className="text-2xl md:text-3xl lg:text-4xl font-black text-white tracking-widest mb-6">
                0{section.id}
              </span>
              
              {/* 메인 카테고리 (강박적인 좌측 정렬) */}
              <h3 className="w-full text-left text-2xl md:text-3xl lg:text-4xl font-bold text-white uppercase tracking-tight break-keep mb-3">
                {section.category}
              </h3>
              
              {/* 중단: 한글 서브타이틀 (가독성 향상을 위해 블록화) */}
              <div className="w-full text-left mb-10 md:mb-12">
                <span className="text-sm md:text-base lg:text-lg font-medium text-[#E0F2F1]/80 tracking-widest break-keep">
                  ({section.headline})
                </span>
              </div>

              {/* 시각적 가로 구분선 (어떤 상황에서도 좌측 끝에 고정되도록) */}
              <div className="w-16 h-[2px] bg-[#E0F2F1]/60 mb-10 md:mb-12 self-start"></div>

              {/* 하단: 상세 본문 */}
              <p className="w-full text-left text-base md:text-lg lg:text-xl font-medium text-gray-300 leading-[1.8] tracking-tight max-w-xl break-keep whitespace-pre-line">
                {section.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
