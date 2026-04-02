//       <button
//         onClick={() => {
//           signOut();
//         }}
//         className=" cursor-pointer"
//       >
//         LOGOUT
//       </button>
// import { signOut } from "next-auth/react";

"use client";
import React from "react";
import {
  FaUserGraduate,
  FaBookOpen,
  FaChartLine,
  FaClock,
} from "react-icons/fa";
import { AiOutlineLogin } from "react-icons/ai";
import { MdAccessTime } from "react-icons/md";

export default function LandingPage() {
  return (
    <div className="font-sans text-gray-800">

      {/* ================= NAVBAR ================= */}
      <nav className="flex justify-between items-center px-6 py-4 shadow-md">
        <h1 className="text-xl font-bold text-blue-600 flex items-center gap-2">
          <FaUserGraduate /> SimuUjian
        </h1>

        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-blue-600">Home</a>
          <a href="#" className="hover:text-blue-600">Fitur</a>
          <a href="#" className="hover:text-blue-600">Harga</a>

          <a href="/login" className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700">
            <AiOutlineLogin /> Login
          </a>
        </div>
      </nav>

      {/* ================= HERO ================= */}
      <section className="text-center py-20 px-6 bg-blue-50">
        <h2 className="text-4xl font-bold mb-4">
          Platform Simulasi Ujian Terbaik
        </h2>

        <p className="text-gray-600 mb-6 max-w-xl mx-auto">
          Latihan ujian berbasis CBT dengan soal terbaru, pembahasan lengkap,
          dan analisis performa untuk membantu kamu lulus lebih cepat.
        </p>

        <button className="bg-blue-600 text-white px-6 py-3 rounded-xl text-lg hover:bg-blue-700 flex items-center gap-2 mx-auto transition hover:scale-105">
          <FaBookOpen /> Mulai Sekarang
        </button>
      </section>

      {/* ================= FITUR ================= */}
      <section className="py-16 px-6 text-center">
        <h3 className="text-3xl font-bold mb-12">Fitur Unggulan</h3>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="p-6 shadow-lg rounded-2xl hover:scale-105 transition">
            <FaClock className="text-4xl text-blue-600 mx-auto mb-4" />
            <h4 className="font-semibold text-lg mb-2">
              Simulasi Real Time
            </h4>
            <p className="text-gray-500">
              Rasakan pengalaman ujian seperti aslinya dengan sistem CBT dan timer otomatis.
            </p>
          </div>

          <div className="p-6 shadow-lg rounded-2xl hover:scale-105 transition">
            <FaBookOpen className="text-4xl text-blue-600 mx-auto mb-4" />
            <h4 className="font-semibold text-lg mb-2">
              Pembahasan Lengkap
            </h4>
            <p className="text-gray-500">
              Setiap soal dilengkapi pembahasan detail agar mudah dipahami.
            </p>
          </div>

          <div className="p-6 shadow-lg rounded-2xl hover:scale-105 transition">
            <FaChartLine className="text-4xl text-blue-600 mx-auto mb-4" />
            <h4 className="font-semibold text-lg mb-2">
              Analisis & Ranking
            </h4>
            <p className="text-gray-500">
              Pantau perkembangan nilai dan bandingkan dengan peserta lain.
            </p>
          </div>

        </div>
      </section>

      {/* ================= KEUNGGULAN ================= */}
      <section className="bg-gray-100 py-16 px-6 text-center">
        <h3 className="text-3xl font-bold mb-12">Kenapa Pilih Kami?</h3>

        <div className="grid md:grid-cols-3 gap-8">

          <div>
            <MdAccessTime className="text-4xl text-blue-600 mx-auto mb-3" />
            <h4 className="font-semibold text-lg">Soal Terupdate</h4>
            <p className="text-gray-500">
              Materi selalu mengikuti standar ujian terbaru.
            </p>
          </div>

          <div>
            <FaClock className="text-4xl text-blue-600 mx-auto mb-3" />
            <h4 className="font-semibold text-lg">Akses Fleksibel</h4>
            <p className="text-gray-500">
              Bisa digunakan kapan saja dan dimana saja.
            </p>
          </div>

          <div>
            <FaChartLine className="text-4xl text-blue-600 mx-auto mb-3" />
            <h4 className="font-semibold text-lg">Harga Terjangkau</h4>
            <p className="text-gray-500">
              Cocok untuk semua kalangan pelajar.
            </p>
          </div>

        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="py-20 text-center bg-blue-600 text-white">
        <h3 className="text-3xl font-bold mb-4">
          Siap Lulus Ujian Impianmu?
        </h3>

        <p className="mb-6">
          Mulai latihan sekarang dan tingkatkan peluang suksesmu!
        </p>

        <button className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold flex items-center gap-2 mx-auto hover:scale-105 transition">
          <FaUserGraduate /> Daftar Gratis
        </button>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="text-center py-6 text-gray-500">
        © 2026 SimuUjian. All rights reserved.
      </footer>

    </div>
  );
}