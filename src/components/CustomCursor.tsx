"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    // xPercent와 yPercent를 사용하여 항상 커서의 정중앙이 마우스 포인터에 위치하도록 설정합니다.
    gsap.set(cursor, { xPercent: -50, yPercent: -50, border: "0px solid white" });

    // 빠른 퍼포먼스와 '물리적 무게감'을 부여하는 트래커 설정
    const xTo = gsap.quickTo(cursor, "x", { duration: 0.6, ease: "power3.out" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.6, ease: "power3.out" });

    let isHovered = false; // 현재 호버 상태를 추적하여 중복 GSAP 호출 방지
    let isInitialized = false;

    const onMouseMove = (e: MouseEvent) => {
      // 최초 마우스 움직임 전에 초기 위치 즉시 동기화
      if (!isInitialized) {
        gsap.set(cursor, { x: e.clientX, y: e.clientY });
        gsap.to(cursor, { opacity: 1, duration: 0.3 }); // 처음엔 숨겨뒀다가 부드럽게 나타남
        isInitialized = true;
      } else {
        xTo(e.clientX);
        yTo(e.clientY);
      }

      // 호버 타겟 여부 판별
      const target = e.target as HTMLElement;
      const isTargetHovering = !!target.closest('[data-cursor-hover="true"]');

      if (isTargetHovering && !isHovered) {
        isHovered = true;
        // 마우스 호버 시 커서 크기 확대 및 스타일 변경
        gsap.to(cursor, {
          width: 80,
          height: 80,
          backgroundColor: "transparent",
          border: "2px solid white",
          duration: 0.5,
          ease: "expo.out",
        });
      } else if (!isTargetHovering && isHovered) {
        isHovered = false;
        // 마우스 호버 해제 시 기본 점 커서로 복구
        gsap.to(cursor, {
          width: 16,
          height: 16,
          backgroundColor: "white",
          border: "0px solid white",
          duration: 0.5,
          ease: "expo.out",
        });
      }
    };

    window.addEventListener("mousemove", onMouseMove);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 w-4 h-4 bg-white rounded-full pointer-events-none z-[100] flex items-center justify-center box-border opacity-0"
    />
  );
}
