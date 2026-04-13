"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function HeroMarquee() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // 텍스트 컨테이너(2개의 동일한 텍스트 그룹 포함)를 가로 너비의 50%만큼 이동시킵니다.
      // 50% 이동 후 무한 반복되므로 끊김 없이 부드럽게 이어지는 효과를 연출합니다.
      gsap.to(".marquee-inner", {
        xPercent: -50,
        repeat: -1,
        duration: 20, // 텍스트가 흘러가는 속도
        ease: "none",
      });
    },
    { scope: container }
  );

  // 텍스트 길이가 짧아졌으므로 무한 스크롤 끊김을 방지하기 위해 문자열을 넉넉하게 반복합니다.
  const text = "LEE HYE JIN — LEE HYE JIN — LEE HYE JIN — LEE HYE JIN — ";

  return (
    <div
      ref={container}
      data-cursor-hover="true"
      className="relative w-full overflow-hidden flex whitespace-nowrap py-4 selection:bg-black selection:text-white cursor-none"
    >
      <div className="marquee-inner flex w-max text-[8vw] sm:text-[6vw] md:text-[5vw] lg:text-[4vw] font-black uppercase text-black tracking-tighter">
        <span className="pr-4">{text}</span>
        <span className="pr-4">{text}</span>
      </div>
    </div>
  );
}
