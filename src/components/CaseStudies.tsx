"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const caseStudies = [
  {
    id: 1,
    title: "CONVERSION",
    subtitle: "세일즈 퍼널 최적화",
    metric: "등록률 10% → 60% 달성",
    image: "/work1.jpg", 
    aspect: "aspect-[4/5] md:w-[85%]",
  },
  {
    id: 2,
    title: "INBOUND",
    subtitle: "인바운드 채널 구축",
    metric: "리드 확보 80% 달성",
    image: "/work2.jpg", 
    aspect: "aspect-square md:w-[100%] ml-auto",
  },
  {
    id: 3,
    title: "EFFICIENCY",
    subtitle: "운영 프로세스 고도화",
    metric: "휴먼 에러 5% 미만 달성",
    image: "/work3.jpg", 
    aspect: "aspect-[3/4] md:w-[90%]",
  },
  {
    id: 4,
    title: "MONETIZATION",
    subtitle: "콘텐츠 기반 수익 모델 설계",
    metric: "수익 파이프라인 작동 검증",
    image: "/work4.jpg", 
    aspect: "aspect-[4/3] md:w-[85%] mx-auto",
  },
];

export default function CaseStudies() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // 갤러리 피드 스크롤 Reveal 애니메이션
      gsap.utils.toArray<HTMLElement>(".reveal-card").forEach((item) => {
        gsap.fromTo(
          item,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    },
    { scope: container }
  );

  return (
    <section
      id="work"
      ref={container}
      className="w-full bg-[#FFFFFF] text-black py-[20rem] md:py-[30rem] flex justify-center relative border-none"
    >
      <div className="w-full max-w-[100rem] px-8 md:px-16 lg:px-32 flex flex-col">
        {/* WORK 대제목 */}
        <h2 className="reveal-card text-5xl md:text-[6rem] lg:text-[7rem] font-bold tracking-tight mb-24 md:mb-32 text-black border-b border-gray-200 pb-16">
          WORK
        </h2>

        {/* 비대칭 매서니(Asymmetrical Masonry) 그리드 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-32 md:gap-y-0 gap-x-12 lg:gap-x-24 w-full">
          {caseStudies.map((item, i) => (
            <Link
              href={`/work/${item.id}`}
              key={item.id}
              className={`reveal-card group flex flex-col w-full ${i % 2 !== 0 ? 'md:mt-[240px]' : 'md:mb-[240px]'} cursor-pointer`}
              data-cursor-hover="true"
            >
              {/* 이미지 컨테이너 (고품질 스탁 비주얼 화이트 테마) */}
              <div className={`overflow-hidden w-full ${item.aspect} bg-gray-100 group-hover:shadow-2xl transition-shadow duration-[1.2s] ease-out`}>
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-all duration-[1.2s] ease-out" 
                />
              </div>

              {/* 하단 3줄 캡션 */}
              <div className={`flex flex-col mt-6 gap-1 md:gap-[2px] text-sm md:text-base font-medium tracking-tight text-gray-600 ${item.aspect.includes('mx-auto') ? 'mx-auto md:w-[85%]' : item.aspect.includes('ml-auto') ? 'ml-auto md:w-[100%]' : 'md:w-[85%]'}`}>
                <span className="text-black font-bold uppercase tracking-[0.1em] mb-1">{item.title}</span>
                <span>{item.subtitle}</span>
                <span>{item.metric}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
