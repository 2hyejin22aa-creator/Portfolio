"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Header() {
  const headerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    // 페이지 로드 시 위에서 슬라이드 다운
    gsap.from(headerRef.current, {
      y: -100,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out",
      delay: 0.1, // 아주 약간의 지연
    });
  }, { scope: headerRef });

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 w-full z-50 py-6 px-6 md:px-12 lg:px-24 flex justify-between items-center bg-transparent mix-blend-difference pointer-events-auto"
    >
      <div className="font-bold text-xl tracking-tight uppercase text-white cursor-pointer select-none">
        <a href="#">PORTFOLIO©</a>
      </div>
      
      <nav className="flex gap-8 text-sm uppercase font-medium tracking-widest text-white select-none">
        <a href="#work" className="hover:text-gray-400 transition-colors">Work</a>
        <a href="#expertise" className="hover:text-gray-400 transition-colors">Expertise</a>
        <a href="#contact" className="hover:text-gray-400 transition-colors">Contact</a>
      </nav>
    </header>
  );
}
