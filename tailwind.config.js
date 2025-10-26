import formsPlugin from "@tailwindcss/forms";
// PERBAIKAN: Mengubah import ESM menjadi CJS require agar kompatibel dengan tool upgrade
// import defaultTheme from 'tailwindcss/defaultTheme';
const defaultTheme = require("tailwindcss/defaultTheme");

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,css}"],
  darkMode: "class", // Mengaktifkan mode gelap berbasis 'class'
  theme: {
    extend: {
      // Menentukan font kustom
      fontFamily: {
        sans: ["Inter", ...defaultTheme.fontFamily.sans],
        serif: ["Playfair Display", ...defaultTheme.fontFamily.serif],
      },
      // Menentukan palet warna kustom sesuai desain
      colors: {
        primary: {
          DEFAULT: "#F97316", // orange-500
          dark: "#FB923C", // orange-400
        },
        secondary: {
          DEFAULT: "#0D9488", // teal-600 (hijau tua pada desain)
          dark: "#2DD4BF", // teal-400
        },
        accent: {
          DEFAULT: "#10B981", // emerald-500
          dark: "#34D399", // emerald-400
        },
        neutral: {
          DEFAULT: "#374151", // gray-700
          dark: "#D1D5DB", // gray-300 (untuk teks mode gelap)
        },
        // Warna dasar untuk background dan teks
        "base-100": {
          DEFAULT: "#FFFFFF", // Latar belakang light mode
          dark: "#111827", // Latar belakang dark mode (gray-900)
        },
        "base-200": {
          DEFAULT: "#F3F4F6", // Latar belakang sekunder light (gray-100)
          dark: "#1F2937", // Latar belakang sekunder dark (gray-800)
        },
        "base-300": {
          DEFAULT: "#E5E7EB", // Border light (gray-200)
          dark: "#374151", // Border dark (gray-700)
        },
        "base-content": {
          DEFAULT: "#1F2937", // Teks utama light (gray-800)
          dark: "#F3F4F6", // Teks utama dark (gray-100)
        },
        "base-content-secondary": {
          DEFAULT: "#4B5563", // Teks sekunder light (gray-600)
          dark: "#9CA3AF", // Teks sekunder dark (gray-400)
        },
        // Warna semantik
        info: {
          DEFAULT: "#3B82F6", // blue-500
          dark: "#60A5FA", // blue-400
        },
        success: {
          DEFAULT: "#22C55E", // green-500
          dark: "#4ADE80", // green-400
        },
        warning: {
          DEFAULT: "#EAB308", // yellow-500
          dark: "#FACC15", // yellow-400
        },
        danger: {
          DEFAULT: "#EF4444", // red-500
          dark: "#F87171", // red-400
        },
      },
      // Latar belakang hero dari desain
      backgroundImage: {
        "hero-pattern":
          "url('https://placehold.co/1920x1080/a0c4b8/ffffff?text=Yoga+Background')", // Ganti dengan URL gambar asli
      },
    },
  },
  plugins: [
    formsPlugin, // Mendaftarkan plugin form
  ],
};
