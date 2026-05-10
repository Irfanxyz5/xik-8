"use client";

import { useAuth } from "@/hooks/use-auth";

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="font-heading text-3xl font-bold tracking-tight text-[#0f172b]">
          Halo, {user?.user_metadata?.full_name?.split(" ")[0] || "Teman"}! 👋
        </h1>
        <p className="text-gray-600">
          Selamat datang kembali di pusat kendali XI Kartini 8.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Tugas Mendatang", value: "3", sub: "2 hari lagi" },
          { label: "Kas Terkumpul", value: "Rp 450k", sub: "Bulan ini" },
          { label: "Anggota Aktif", value: "36", sub: "Siswa" },
          { label: "Agenda Terdekat", value: "Rapat", sub: "Besok" },
        ].map((stat, i) => (
          <div
            key={i}
            className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
          >
            <p className="text-sm font-medium text-gray-500">{stat.label}</p>
            <p className="mt-2 text-2xl font-bold text-[#0f172b]">{stat.value}</p>
            <p className="mt-1 text-xs text-gray-400">{stat.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="font-heading text-lg font-bold text-[#0f172b] mb-4">
            Pengumuman Terbaru
          </h2>
          <div className="space-y-4">
            {[1, 2].map((_, i) => (
              <div key={i} className="flex gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="h-10 w-10 shrink-0 rounded-full bg-gray-100 flex items-center justify-center">
                   📢
                </div>
                <div>
                   <p className="text-sm font-medium text-[#0f172b]">Rapat Persiapan Class Meeting</p>
                   <p className="text-xs text-gray-500">Diterbitkan 2 jam yang lalu oleh Ketua Kelas</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="font-heading text-lg font-bold text-[#0f172b] mb-4">
            Aktivitas Kelas
          </h2>
          <div className="space-y-4">
            {[1, 2].map((_, i) => (
              <div key={i} className="flex gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="h-10 w-10 shrink-0 rounded-full bg-gray-100 flex items-center justify-center">
                   📸
                </div>
                <div>
                   <p className="text-sm font-medium text-[#0f172b]">Foto baru diunggah ke Galeri</p>
                   <p className="text-xs text-gray-500">Kategori: Olahraga • 5 jam yang lalu</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
