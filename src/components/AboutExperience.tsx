"use client";

import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    id: 1,
    role: "Operation & Consulting Manager",
    company: "교육 서비스 운영 총괄 (입시컨설팅학원 부지사장)",
    description: "결정권자(학부모) 심리 분석 기반의 심층 상담 구조 설계 및\n등록 전환율·매출 지표 성장 주도",
    hoverImage: "/exp0.jpg",
    details: ["/exp1.jpg", "/exp2.jpg", "/exp3.jpg", "/exp4.jpg", "/exp5.jpg", "/exp6.jpg", "/exp7.jpg"],
  },
  {
    id: 2,
    role: "Education Program Operator",
    company: "영유아 교육 프로그램 운영 (유치원 교사)",
    description: "안정적 교육 과정 운영 및 학부모 밀착 소통을 통한 브랜드 신뢰도 관리\n영유아 간식 품질 개선 성과로 공모전 '대상' 수상 및 기관 평판 향상",
    hoverImage: "/exp8.jpg",
    details: ["/exp8.jpg", "/exp9.jpg", "/exp10.jpg"],
  }
];

export default function AboutExperience() {
  const container = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const detailContainerRef = useRef<HTMLDivElement>(null);
  
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const [openRow, setOpenRow] = useState<number | null>(null);

  useGSAP(
    () => {
      if (!imageRef.current || !container.current) return;

      // 플로팅 이미지 초기화
      gsap.set(imageRef.current, { scale: 0, opacity: 0 });

      // 빠른 마우스 트래킹을 위한 quickTo 등록
      const xTo = gsap.quickTo(imageRef.current, "x", { duration: 0.6, ease: "power3.out" });
      const yTo = gsap.quickTo(imageRef.current, "y", { duration: 0.6, ease: "power3.out" });

      const handleMouseMove = (e: MouseEvent) => {
        // 상세뷰 열린 상태에서는 트래킹 비활성화 방어 처리
        if (openRow !== null) return;
        xTo(e.clientX + 30);
        yTo(e.clientY + 30);
      };

      container.current.addEventListener("mousemove", handleMouseMove);

      // 본문 리스트 Reveal 애니메이션
      const elements = gsap.utils.toArray(".reveal-up") as HTMLElement[];
      elements.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 80 },
          {
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: "power3.out",
          }
        );
      });

      return () => {
        container.current?.removeEventListener("mousemove", handleMouseMove);
      };
    },
    { scope: container, dependencies: [openRow] } // openRow 변경 시 effect 갱신
  );

  // 별도의 캐스케이딩 갤러리 애니메이션 Effect
  useEffect(() => {
    if (openRow !== null && detailContainerRef.current) {
      setTimeout(() => {
        const images = gsap.utils.toArray(`.detail-image-${openRow}`) as HTMLElement[];
        if (images.length === 0) return;
        gsap.fromTo(
          images,
          { y: 150, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 1.2, stagger: 0.2, ease: "power4.out" }
        );
      }, 50); // DOM 마운트 대기용 미세 지연시간
    }
  }, [openRow]);

  const handleMouseEnter = (image: string) => {
    if (openRow !== null) return; // 상세 내역이 켜졌을 땐 덮어쓰기 금지
    setActiveImage(image);
    gsap.to(imageRef.current, { scale: 1, opacity: 1, duration: 0.4, ease: "power3.out" });
  };

  const handleMouseLeaveList = () => {
    gsap.to(imageRef.current, { scale: 0, opacity: 0, duration: 0.3, ease: "power2.in" });
  };

  const handleRowClick = (id: number) => {
    if (openRow === id) return;
    setOpenRow(id);
    // 상세 내역을 열면 혼선을 막기 위해 트레일 플로팅 박스를 감춤
    gsap.to(imageRef.current, { scale: 0, opacity: 0, duration: 0.3, ease: "power2.in" });
  };

  const closeExpandedView = (e: React.MouseEvent) => {
    e.stopPropagation();
    // 닫을 때는 먼저 썸네일들이 빠르게 흩뿌려지듯 퇴장한 뒤 DOM 레이아웃 복귀
    const images = gsap.utils.toArray(`.detail-image-${openRow}`) as HTMLElement[];
    gsap.to(images, {
      y: 50,
      opacity: 0,
      duration: 0.4,
      stagger: 0.05,
      ease: "power2.in",
      onComplete: () => {
        setOpenRow(null);
      }
    });
  };

  return (
    <section
      ref={container}
      className="w-full bg-[#111111] text-white pt-48 md:pt-64 pb-[30rem] md:pb-[40rem] flex justify-center border-none relative"
      onMouseLeave={handleMouseLeaveList}
    >
      <div className="w-full max-w-[100rem] px-8 md:px-16 lg:px-32 flex flex-col relative z-20">
        <h2 className="text-5xl md:text-7xl lg:text-[7rem] font-bold tracking-tight text-white mb-24 md:mb-32 text-left">
          EXPERIENCE
        </h2>

        <div className="flex flex-col w-full mt-8 md:mt-12 group" ref={detailContainerRef}>
          {experiences.map((item, index) => (
            <div key={item.id} className="flex flex-col w-full">
              {/* 리스트 본문. 클릭해서 열림 */}
              <div
                className={`reveal-up grid grid-cols-1 md:grid-cols-[4fr_6fr] gap-8 md:gap-x-[10vw] pt-16 md:pt-24 pb-16 md:pb-24 border-t ${index === experiences.length - 1 && openRow !== item.id ? 'border-b' : ''} border-[#333333] w-full cursor-pointer transition-colors duration-500 -mx-4 md:-mx-8 px-4 md:px-8 ${openRow === item.id ? 'bg-[#1a1a1a]' : 'hover:bg-[#161616]'}`}
                data-cursor-hover="true"
                onMouseEnter={() => handleMouseEnter(item.hoverImage)}
                onClick={() => handleRowClick(item.id)}
              >
                <div className="flex flex-col gap-2 text-left pr-4 md:pr-0">
                  <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white break-keep uppercase group-hover/card:text-blue-500">
                    {item.role.split(' ').slice(0, 2).join(' ')}<br className="hidden lg:block"/> {item.role.split(' ').slice(2).join(' ')}
                  </h3>
                  <p className="text-sm md:text-base text-[#888888] font-semibold tracking-widest uppercase mt-4">
                    {item.company}
                  </p>
                </div>
                <div className="flex items-start">
                  <p 
                    className="text-lg md:text-xl lg:text-2xl text-gray-300 leading-[1.8] font-normal tracking-tight text-left whitespace-pre-line break-keep"
                    style={{ wordBreak: 'break-word', hyphens: 'auto', lineBreak: 'loose' as any }}
                  >
                    {item.description}
                  </p>
                </div>
              </div>

              {/* [확장 영역] 캐스케이딩 이미지 폭포수 피드 */}
              {openRow === item.id && (
                <div className="w-full flex flex-col pt-12 md:pt-24 pb-32">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-8">
                    <span className="text-xs md:text-sm font-bold text-gray-500 tracking-[0.3em] uppercase">Detailed Process Overview</span>
                    <button 
                      onClick={closeExpandedView}
                      data-cursor-hover="true"
                      className="text-xs md:text-sm font-bold text-[#F8F9FA] hover:text-black hover:bg-[#F8F9FA] uppercase tracking-[0.2em] px-8 py-4 border border-gray-600 rounded-full transition-all duration-300 flex items-center justify-center min-w-[120px]"
                    >
                      [ 접기 / CLOSE ]
                    </button>
                  </div>
                  
                  <div className="flex flex-col gap-8 md:gap-16 w-full">
                    {item.details.map((src, i) => (
                      <div 
                        key={i} 
                        className={`detail-image-${item.id} w-full opacity-0 rounded-[20px] bg-black overflow-hidden shadow-2xl relative flex`}
                        style={{ willChange: 'transform, opacity' }}
                      >
                        <img 
                          src={src} 
                          alt={`Detail Portfolio ${i}`} 
                          className="w-full h-auto block grayscale hover:grayscale-0 transition-opacity duration-1000"
                        />
                      </div>
                    ))}
                  </div>

                  {/* 하단에도 접기 버튼 배치하여 편의성 도모 */}
                  <div className="w-full flex justify-center mt-24">
                    <button 
                      onClick={closeExpandedView}
                      data-cursor-hover="true"
                      className="text-xs md:text-sm font-bold text-[#F8F9FA] hover:text-black hover:bg-[#F8F9FA] uppercase tracking-[0.2em] px-8 py-4 border border-gray-600 rounded-full transition-all duration-300"
                    >
                      [ 접기 / CLOSE ]
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Floating Image Tracker */}
      <div
        ref={imageRef}
        className="fixed top-0 left-0 w-[280px] h-[180px] md:w-[350px] md:h-[220px] pointer-events-none z-[100] overflow-hidden shadow-2xl bg-[#0a0a0a] rounded-2xl hidden md:block border border-gray-800"
        style={{ willChange: "transform" }}
      >
        <img
          src={activeImage || "/exp0.jpg"}
          alt="Experience Snapshot"
          className="w-full h-full object-cover pointer-events-none transition-opacity duration-300"
        />
      </div>
    </section>
  );
}
