import React from "react";
import ProjectCard from "../components/ProjectCard";

// Import images
import bebasTanggunganImage from "../assets/images/bebas_tanggungan.png";
import tracerStudyImage from "../assets/images/tracer_study.png";
import k3FamilymartImage from "../assets/images/k3_familymart.png";
import hrisImage from "../assets/images/hris.jpeg";
import filmImage from "../assets/images/kelompok-film.jpg";

const Projects = () => {
  const allProjects = [
    {
      id: 1,
      title: "SISFOR Bebas Tanggungan",
      description:
        "Sistem informasi untuk proses bebas tanggungan mahasiswa. Bertanggung jawab pada backend, database design (ERD & normalisasi), fitur upload & verifikasi dokumen, dan otomasi alur approval administrasi.",
      longDescription:
        "Sistem web yang dikembangkan untuk mengelola proses bebas tanggungan mahasiswa secara digital. Mencakup perancangan database relasional lengkap, fitur upload dokumen dengan validasi, alur approval bertingkat (diterima/ditolak), dan integrasi backend dengan antarmuka pengguna agar proses administrasi berjalan otomatis dan transparan.",
      image: bebasTanggunganImage,
      technologies: ["PHP", "SQL Server", "Bootstrap", "JavaScript"],
      githubUrl: "https://github.com/intanfirds/Empati-Bebas-Tanggungan",
      liveUrl: "https://drive.google.com/file/d/1_emwg36BbBlYU9RmNOcexjazXBM1u7l4/view?usp=sharing",
      category: "Full Stack Web",
      featured: true,
      period: "Sep 2024 – Des 2024",
    },
    {
      id: 2,
      title: "SISFOR Tracer Study",
      description:
        "Sistem tracer alumni berbasis Laravel & MySQL. Berperan sebagai Project Manager & Back-End Developer, membangun dashboard grafik sebaran alumni (profesi, instansi, masa tunggu kerja) dan autentikasi pengguna.",
      longDescription:
        "Aplikasi web yang dikembangkan untuk mengumpulkan, mengelola, dan menganalisis data alumni. Menggunakan Eloquent ORM & Controller Laravel untuk mengelola logika bisnis dan relasi data. Fitur utama: autentikasi pengguna, form input alumni, dashboard grafik interaktif, dan laporan sebaran alumni untuk evaluasi kurikulum.",
      image: tracerStudyImage,
      technologies: ["Laravel", "MySQL", "Google Charts", "PHP", "EmailJS", "JavaScript"],
      githubUrl: "https://github.com/intanfirds/tracer_study",
      liveUrl: "https://vercel-deploy-tracer-landing.vercel.app/",
      category: "Back End & Data Analytics",
      featured: true,
      period: "Mar 2025 – Jun 2025",
    },
    {
      id: 3,
      title: "Web K3 Family Mart",
      description:
        "Sistem K3 untuk manajemen keselamatan toko ritel Family Mart. Berkontribusi pada data preparation dan pengolahan data untuk kebutuhan pengembangan sistem K3.",
      longDescription:
        "Website yang memusatkan pelaporan dan pemantauan keselamatan dan kesehatan kerja di jaringan toko Family Mart. Berkontribusi dalam penyiapan dan pengolahan data untuk kebutuhan pengembangan sistem, memastikan kepatuhan terhadap standar K3 industri ritel.",
      image: k3FamilymartImage,
      technologies: ["Laravel", "JavaScript", "PHP"],
      githubUrl: "https://github.com/intanfirds/websiteK3",
      liveUrl: null,
      category: "Data Preparation",
      featured: true,
      period: "Sep 2025 – Okt 2025",
    },
    {
      id: 4,
      title: "Aplikasi Mobile HRIS — Modul Letter",
      description:
        "Fitur laporan seluruh letter karyawan dan Fitur Balasan pada aplikasi mobile HRIS berbasis Flutter. Mengerjakan front-end (UI Flutter/Dart), back-end (logika bisnis), dan desain database untuk modul letter.",
      longDescription:
        "Modul letter pada aplikasi mobile HRIS yang dikembangkan dalam proyek kelompok menggunakan Flutter. Mencakup pengelolaan dan pelaporan berbagai jenis surat karyawan dalam lingkungan perusahaan. Mengerjakan keseluruhan stack: UI/UX Flutter/Dart, logika bisnis back-end, dan perancangan skema database untuk modul.",
      image: hrisImage,
      technologies: ["Flutter", "Dart"],
      githubUrl: "https://github.com/Huseinfa/pbl",
      liveUrl: null,
      category: "Full Stack Mobile",
      featured: false,
      period: "Nov 2025 – Des 2025",
    },
    {
      id: 5,
      title: "Sistem Rekomendasi Film",
      description:
        "Website sistem rekomendasi film menggunakan pendekatan hybrid: Content-Based Filtering (CBF), Naïve Bayes, dan Simple Additive Weighting (SAW). Bertanggung jawab pada back-end dan pengolahan data.",
      longDescription:
        "Sistem rekomendasi film yang menggabungkan tiga metode untuk menghasilkan rekomendasi yang lebih akurat. Content-Based Filtering untuk kemiripan konten, Naïve Bayes (Teorem Bayes) untuk probabilitas preferensi pengguna, dan Simple Additive Weighting (SAW) untuk pembobotan kriteria. Bertanggung jawab pada pengembangan back-end dan implementasi ketiga algoritma rekomendasi.",
      image: filmImage,
      technologies: ["PHP", "JavaScript", "MySQL", "CBF", "Naïve Bayes", "SAW"],
      githubUrl: "https://github.com/DapedGuardiola/NextWatch-projects",
      liveUrl: "https://drive.google.com/drive/folders/1FylFjdiQBPBKCf4lYvkH6lBAc81V4-5L",
      liveLabel: "Dokumentasi",
      category: "Back-End & Data",
      featured: false,
      period: "Mar 2026 – Jun 2026",
    },
  ];

  const categories = [
    "Data Engineer",
    "Back-End Developer",
    "Database Engineer",
    "Full Stack Developer",
    "Mobile Developer (Flutter)",
    "Project Manager",
    "Data Analyst",
    "Geospatial & AI Developer",
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--deep-navy)",
        color: "var(--slate)",
        padding: "100px 1.5rem 3rem 1.5rem",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header Section */}
        <section style={{ padding: "2.5rem 0 1.5rem" }}>
          <div className="numbered-heading projects">My Projects</div>

          <p
            style={{
              fontSize: "1.05rem",
              lineHeight: "1.75",
              maxWidth: "660px",
              marginBottom: "2.5rem",
              color: "var(--slate)",
            }}
          >
            Sistem informasi, aplikasi mobile, dan proyek data yang saya bangun sebagai Data
            Engineer, Back-End Developer, Database Engineer, Project Manager, dan Full Stack Mobile
            Developer. Setiap proyek berfokus pada penyelesaian masalah bisnis menggunakan Laravel,
            PostgreSQL/PostGIS, SQL Server/MySQL, Flutter, dan analisis data.
          </p>

          {/* Project Stats */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
              gap: "1.5rem",
              marginBottom: "3rem",
            }}
          >
            <div className="glass glass-hover" style={{ padding: "1.5rem", textAlign: "center" }}>
              <div
                style={{
                  fontSize: "2.25rem",
                  fontWeight: "bold",
                  color: "var(--green)",
                  fontFamily: "var(--font-mono)",
                  marginBottom: "0.35rem",
                }}
              >
                {allProjects.length}
              </div>
              <div style={{ color: "var(--light-slate)", fontSize: "0.9rem" }}>
                Featured Projects
              </div>
            </div>

            <div className="glass glass-hover" style={{ padding: "1.5rem", textAlign: "center" }}>
              <div
                style={{
                  fontSize: "2.25rem",
                  fontWeight: "bold",
                  color: "var(--green)",
                  fontFamily: "var(--font-mono)",
                  marginBottom: "0.35rem",
                }}
              >
                2+
              </div>
              <div style={{ color: "var(--light-slate)", fontSize: "0.9rem" }}>
                Years Project &amp; Intern Exp.
              </div>
            </div>

            <div className="glass glass-hover" style={{ padding: "1.5rem", textAlign: "center" }}>
              <div
                style={{
                  fontSize: "2.25rem",
                  fontWeight: "bold",
                  color: "var(--green)",
                  fontFamily: "var(--font-mono)",
                  marginBottom: "0.35rem",
                }}
              >
                20+
              </div>
              <div style={{ color: "var(--light-slate)", fontSize: "0.9rem" }}>Technologies</div>
            </div>
          </div>

          {/* Role Badges */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem", marginBottom: "2.5rem" }}>
            <div
              style={{
                color: "var(--light-slate)",
                fontSize: "0.9rem",
                alignSelf: "center",
                marginRight: "0.4rem",
              }}
            >
              Peran yang pernah saya kerjakan:
            </div>
            {categories.map((category) => (
              <span key={category} className="role-pill">
                {category}
              </span>
            ))}
          </div>
        </section>

        {/* Projects Grid */}
        <section style={{ padding: "1rem 0 2rem" }}>
          <div className="projects-grid">
            {allProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section style={{ textAlign: "center", padding: "5rem 0 2.5rem" }}>
          <h2
            style={{
              fontSize: "clamp(1.6rem, 3vw, 2rem)",
              color: "var(--lightest-slate)",
              marginBottom: "1rem",
            }}
          >
            Tertarik untuk bekerja sama?
          </h2>
          <p
            style={{
              fontSize: "1.02rem",
              color: "var(--slate)",
              marginBottom: "2rem",
              maxWidth: "520px",
              margin: "0 auto 2rem auto",
              lineHeight: "1.7",
            }}
          >
            Saya terbuka untuk peluang kerja, freelance, dan kolaborasi proyek. Jangan ragu untuk
            menghubungi saya!
          </p>
          <a
            href="https://wa.me/6285706567078"
            target="_blank"
            rel="noopener noreferrer"
            className="premium-btn"
          >
            <span>💬 Chat via WhatsApp</span>
          </a>
        </section>
      </div>
    </div>
  );
};

export default Projects;