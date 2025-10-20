import { reactive } from "vue";

const form = reactive({
  name: "",
  email: "",
  message: "",
});

const handleSubmit = () => {
  alert(`Terima kasih, ${form.name}! Pesan Anda telah terkirim.`);
  form.name = "";
  form.email = "";
  form.message = "";
};

const projects = [
  {
    title: "Website Absensi Online",
    description: "Sistem absensi otomatis menggunakan kartu tab siswa.",
    link: "C:/Users/SISWA/Desktop/absensi%20online%20tab/tugas%20Rizki%20khomaruddin/index.html",
  },
  {
    title: "Aplikasi Jual Beli Dompet dan Tas",
    description: "Aplikasi sederhana untuk mengatur tugas harian dengan penyimpanan lokal.",
    link: "C:/Users/SISWA/Desktop/tugas RPL/index.html",
  },
  {
    title: "Pembuatan Figma Absensi",
    description: "Desain interaktif dengan animasi halus dan CTA menarik.",
    link: "https://www.figma.com/design/eXKX6i7xyR1VKNnO6UsDwX/Untitled?node-id=0-1",
  },
];