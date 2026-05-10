"use client";

import { useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function LandingPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.from(titleRef.current, {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: "power4.out",
      delay: 0.5,
    })
      .from(
        subRef.current,
        {
          opacity: 0,
          y: 30,
          duration: 0.8,
          ease: "power3.out",
        },
        "-=0.6"
      )
      .from(
        ctaRef.current,
        {
          opacity: 0,
          scale: 0.9,
          duration: 0.5,
          ease: "back.out(1.7)",
        },
        "-=0.4"
      );

    // Scroll animation for sections (placeholder)
    gsap.from(".feature-card", {
      scrollTrigger: {
        trigger: ".features-grid",
        start: "top 80%",
      },
      opacity: 0,
      y: 40,
      stagger: 0.2,
      duration: 0.8,
      ease: "power2.out",
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="flex flex-col min-h-screen">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-40 border-b border-gray-100 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center">
            <Link href="/" className="font-heading text-xl font-black text-[#0f172b]">
              XI KARTINI 8
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="flex items-center gap-8">
              <Link href="#features" className="text-sm font-medium text-gray-600 hover:text-[#0f172b]">
                Tentang
              </Link>
              <Link href="#gallery" className="text-sm font-medium text-gray-600 hover:text-[#0f172b]">
                Galeri
              </Link>
              <Link href="/login">
                <Button variant="outline" size="sm">
                  Masuk
                </Button>
              </Link>
              <Link href="/register">
                <Button size="sm">Daftar</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section ref={heroRef} className="relative flex flex-1 flex-col items-center justify-center pt-32 pb-20 px-4 text-center overflow-hidden">
        <div className="relative z-10 max-w-4xl space-y-6">
          <h1 ref={titleRef} className="font-heading text-5xl font-black tracking-tight text-[#0f172b] sm:text-7xl">
            Satu Hati, Satu <span className="text-gray-400">Visi</span>
          </h1>
          <p ref={subRef} className="mx-auto max-w-2xl text-lg text-gray-600 sm:text-xl">
            Platform digital resmi kelas XI Kartini 8. Ruang kolaborasi, informasi, dan dokumentasi perjalanan kita bersama.
          </p>
          <div ref={ctaRef} className="flex flex-wrap justify-center gap-4">
            <Link href="/register">
              <Button size="lg" className="px-10">
                Bergabung Sekarang
              </Button>
            </Link>
            <Link href="#features">
              <Button variant="ghost" size="lg" className="px-10">
                Pelajari Lebih Lanjut
              </Button>
            </Link>
          </div>
        </div>
        
        {/* Background elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-6xl -z-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-gray-50 rounded-full blur-3xl opacity-60 animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-gray-50 rounded-full blur-3xl opacity-60 animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
      </section>

      {/* Features Preview Section */}
      <section id="features" className="py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl font-bold text-[#0f172b]">Fasilitas Kita</h2>
            <div className="mt-2 h-1 w-20 bg-[#0f172b] mx-auto"></div>
          </div>
          <div className="features-grid grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Manajemen Tugas", desc: "Pantau tugas kelas secara terorganisir." },
              { title: "Dokumentasi", desc: "Simpan memori tak terlupakan kita." },
              { title: "Diskusi", desc: "Ruang bicara untuk kemajuan bersama." }
            ].map((feature, idx) => (
              <div key={idx} className="feature-card bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-gray-100 rounded-lg mb-6"></div>
                <h3 className="font-heading text-xl font-bold text-[#0f172b] mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-gray-500">
            © 2026 XI Kartini 8. Dibuat dengan dedikasi untuk kebersamaan.
          </p>
        </div>
      </footer>
    </div>
  );
}
