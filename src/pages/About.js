import React from "react";

const About = () => {
  const skills = {
    "Back-End": ["Laravel (MVC, Blade, Eloquent ORM)", "PHP", "REST API & Automation"],
    "Database & Spatial": [
      "PostgreSQL / PostGIS",
      "MySQL & SQL Server",
      "ERD, Normalisasi & SQL Rules",
      "GeoServer (SLD) & GeoNetwork",
    ],
    "Data & AI": [
      "Data Quality Scoring",
      "AI Chat Agent & Hybrid Embedding",
      "Power BI & Data Visualization",
      "Data Analysis & Excel",
    ],
    "Frontend & Mobile": ["React / JavaScript", "HTML, CSS, Bootstrap", "Flutter & Dart"],
    Tools: ["GitHub", "n8n", "VS Code", "Figma & Canva"],
  };

  const internship = {
    period: "Juli 2026 – Desember 2026",
    position: "Data Engineer Intern (Back-End & Data)",
    organization: "Lab Applied Informatics, Politeknik Negeri Malang",
    collaboration: "kolaborasi dengan PT Link Apisindo & Kementerian Komunikasi dan Digital Jawa Timur",
    highlights: [
      "Membangun otomasi unggah dan publikasi mapset pada platform Satu Peta: membaca berkas CSV, XLSX, SHP, GDB, dan tabel PDF, membentuk/mencocokkan geometri, lalu memublikasikan layer ke GeoServer dan metadata ke GeoNetwork sesuai template XML terbaru BIG.",
      "Memublikasikan 433 tabel beserta style (SLD) ke GeoServer dan membuat otomasi integrasi data mapset Satu Peta ke Lab dengan satu klik.",
      "Merancang dan membangun sistem penilaian kualitas data (skema PostgreSQL/PostGIS, aturan SQL, skor berbobot untuk kelengkapan, konsistensi, dan kemutakhiran) yang terintegrasi dengan alur unggah dan dashboard GeoFusion.",
      "Mengembangkan chat agent analitik: intent, prompt dekomposisi rencana analisis, validasi SQL, orkestrasi dispatcher, pencarian hybrid berbasis embedding (pengujian model Gemma vs Qwen), serta penambahan knowledge level kecamatan dan desa.",
      "Memigrasikan proses AI generate metadata dari n8n ke proyek satupeta-ms dan mengembangkan fitur frontend (manajemen peta, tampilan peta hasil chat agent, dataset table panel, animasi loading).",
    ],
    technologies: [
      "PostgreSQL / PostGIS",
      "GeoServer",
      "SLD",
      "GeoNetwork (XML BIG)",
      "SQL",
      "GeoFusion",
      "AI Chat Agent",
      "Embedding (Gemma vs Qwen)",
      "n8n",
      "Frontend Maps",
    ],
  };

  const otherExperiences = [
    {
      period: "Juni 2026",
      company: "Play It 2026",
      position: "Anggota Sie Kesekretariatan",
      description:
        "Bertanggung jawab atas administrasi dan dokumentasi kegiatan dalam kepanitiaan acara Play It 2026.",
    },
    {
      period: "Nov 2025 – Des 2025",
      company: "Proyek Kelompok",
      position: "Full Stack Mobile Developer (Flutter)",
      description:
        "Mengembangkan fitur laporan seluruh letter karyawan pada aplikasi mobile HRIS berbasis Flutter. Mengerjakan front-end (UI Flutter/Dart), back-end (logika bisnis), dan desain database untuk modul letter.",
    },
    {
      period: "Mar 2025 – Jun 2025",
      company: "Proyek Kampus",
      position: "Project Manager & Back-End Developer",
      description:
        "Memimpin pengembangan Sistem Informasi Tracer Study menggunakan Laravel dan MySQL. Membangun dashboard grafik sebaran alumni, autentikasi pengguna, dan mengelola pembagian tugas tim.",
    },
    {
      period: "Sep 2024 – Des 2024",
      company: "Proyek Kampus",
      position: "Full Stack Developer & Database Engineer",
      description:
        "Mengembangkan Sistem Informasi Bebas Tanggungan menggunakan Bootstrap, PHP, dan SQL Server. Mendesain ERD, membangun fitur upload dokumen, dan otomasi alur verifikasi administrasi.",
    },
    {
      period: "2023 – 2025",
      company: "MTs Almaarif 01 Singosari",
      position: "Pembina Pramuka",
      description:
        "Melatih kepemimpinan, komunikasi, dan kerja tim siswa melalui kegiatan rutin dan proyek lapangan.",
    },
  ];

  const bidangKeahlian = [
    "Data Engineer",
    "Back-End Developer",
    "Database Engineer",
    "Data Analyst",
    "Data Scientist",
    "BI Developer",
    "System Analyst",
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
      <div style={{ maxWidth: "1080px", margin: "0 auto" }}>
        {/* About Me & Skills */}
        <section className="section" style={{ paddingTop: "2.5rem", paddingBottom: "3.5rem" }}>
          <div className="numbered-heading about">About Me</div>

          <div className="about-bio-grid">
            <div style={{ display: "flex", flexDirection: "column", gap: "1.15rem" }}>
              <p style={{ lineHeight: "1.75" }}>
                Halo! Saya <span style={{ color: "var(--green)" }}>Intan Firdausi</span>, mahasiswa
                D-IV Sistem Informasi Bisnis di Politeknik Negeri Malang yang berfokus pada{" "}
                <span style={{ color: "var(--green)" }}>
                  back-end development, database engineering, dan data analytics
                </span>
                .
              </p>

              <p style={{ lineHeight: "1.75" }}>
                Melalui pengalaman magang sebagai{" "}
                <span style={{ color: "var(--green)" }}>
                  Data Engineer Intern (Back-End &amp; Data)
                </span>{" "}
                di Lab Applied Informatics Polinema (kolaborasi PT Link Apisindo &amp; Kementerian Komunikasi dan Digital Jawa
                Timur), saya terlibat langsung membangun otomasi publikasi mapset Satu Peta ke
                GeoServer/GeoNetwork, sistem penilaian kualitas data berbasis PostgreSQL/PostGIS,
                hingga pengembangan chat agent analitik dengan pencarian hybrid berbasis embedding.
              </p>

              <p style={{ lineHeight: "1.75" }}>
                Sebelumnya, saya juga aktif mengerjakan berbagai proyek sistem informasi berbasis
                Laravel, SQL Server/MySQL, Flutter, dan Power BI dengan peran mulai dari Back-End
                Developer, Database Engineer, hingga Project Manager. Tersertifikasi{" "}
                <span style={{ color: "var(--green)" }}>Associate Data Scientist</span> melalui
                program Digital Talent Scholarship Komdigi 2025.
              </p>
            </div>

            {/* Technical Skills Card */}
            <div className="glass" style={{ padding: "1.75rem" }}>
              <h3
                style={{
                  color: "var(--lightest-slate)",
                  marginBottom: "1.25rem",
                  fontSize: "1.15rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                <span style={{ color: "var(--green)", fontFamily: "var(--font-mono)" }}>{"//"}</span>
                Tech Stack &amp; Skills
              </h3>

              <div className="skills-grid">
                {Object.entries(skills).map(([category, items]) => (
                  <div key={category}>
                    <h4
                      style={{
                        color: "var(--green)",
                        fontSize: "0.78rem",
                        fontFamily: "var(--font-mono)",
                        letterSpacing: "0.05em",
                        marginBottom: "0.5rem",
                      }}
                    >
                      {category.toUpperCase()}
                    </h4>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
                      {items.map((skill, index) => (
                        <div
                          key={index}
                          style={{ display: "flex", alignItems: "flex-start", gap: "0.45rem" }}
                        >
                          <span style={{ color: "var(--green)", fontSize: "0.8rem" }}>▹</span>
                          <span
                            style={{
                              color: "var(--light-slate)",
                              fontSize: "0.82rem",
                              fontFamily: "var(--font-mono)",
                              lineHeight: "1.45",
                            }}
                          >
                            {skill}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Pengalaman Magang (Featured Full-Width) */}
        <section className="section" style={{ paddingTop: "1rem", paddingBottom: "3.5rem" }}>
          <div className="numbered-heading experience">Pengalaman Magang</div>

          <div className="internship-card fade-in-up" style={{ padding: "2rem" }}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: "1rem",
                marginBottom: "1.5rem",
                paddingBottom: "1.25rem",
                borderBottom: "1px solid rgba(100, 255, 218, 0.12)",
              }}
            >
              <div>
                <h3
                  style={{
                    color: "var(--lightest-slate)",
                    fontSize: "1.35rem",
                    marginBottom: "0.45rem",
                  }}
                >
                  {internship.position}
                </h3>
                <p style={{ color: "var(--light-slate)", fontSize: "0.96rem", lineHeight: "1.5" }}>
                  {internship.organization} —{" "}
                  <span style={{ color: "var(--green)" }}>{internship.collaboration}</span>
                </p>
              </div>

              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.8rem",
                  color: "var(--green)",
                  background: "var(--green-tint)",
                  border: "1px solid var(--green-border)",
                  padding: "0.4rem 0.9rem",
                  borderRadius: "999px",
                  whiteSpace: "nowrap",
                }}
              >
                {internship.period}
              </span>
            </div>

            <ul className="exp-list" style={{ marginBottom: "1.75rem" }}>
              {internship.highlights.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {internship.technologies.map((tech) => (
                <span key={tech} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Other Experiences Timeline */}
          <div className="glass" style={{ padding: "2rem", marginTop: "2rem" }}>
            <h3
              style={{
                color: "var(--lightest-slate)",
                marginBottom: "1.75rem",
                fontSize: "1.2rem",
              }}
            >
              Pengalaman Proyek &amp; Organisasi
            </h3>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "1.75rem",
                borderLeft: "2px solid var(--lightest-navy)",
                paddingLeft: "1.5rem",
                marginLeft: "0.35rem",
              }}
            >
              {otherExperiences.map((exp, index) => (
                <div key={index} style={{ position: "relative" }}>
                  <div
                    style={{
                      position: "absolute",
                      left: "-1.88rem",
                      top: "0.35rem",
                      width: "10px",
                      height: "10px",
                      background: "var(--green)",
                      borderRadius: "50%",
                      boxShadow: "0 0 0 4px var(--light-navy)",
                    }}
                  />

                  <p
                    style={{
                      color: "var(--green)",
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.78rem",
                      marginBottom: "0.35rem",
                    }}
                  >
                    {exp.period}
                  </p>

                  <h4
                    style={{
                      color: "var(--lightest-slate)",
                      marginBottom: "0.45rem",
                      fontSize: "1.02rem",
                    }}
                  >
                    {exp.position}{" "}
                    <span style={{ color: "var(--slate)", fontWeight: 400 }}>• {exp.company}</span>
                  </h4>

                  <p
                    style={{
                      color: "var(--light-slate)",
                      fontSize: "0.9rem",
                      lineHeight: "1.65",
                    }}
                  >
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Education, Certifications & Bidang Keahlian */}
        <section className="section" style={{ paddingTop: "1rem", paddingBottom: "2rem" }}>
          <div className="two-col-grid">
            {/* Education */}
            <div className="glass glass-hover" style={{ padding: "1.75rem" }}>
              <h3
                style={{
                  color: "var(--lightest-slate)",
                  marginBottom: "1.25rem",
                  fontSize: "1.2rem",
                }}
              >
                🎓 Education
              </h3>

              <div>
                <h4 style={{ color: "var(--green)", marginBottom: "0.4rem", fontSize: "1rem" }}>
                  D-IV Sistem Informasi Bisnis
                </h4>
                <p
                  style={{
                    color: "var(--lightest-slate)",
                    fontSize: "0.85rem",
                    fontFamily: "var(--font-mono)",
                    marginBottom: "0.65rem",
                  }}
                >
                  Politeknik Negeri Malang • 2023 – Sekarang
                </p>
                <p style={{ color: "var(--light-slate)", fontSize: "0.9rem", lineHeight: "1.65" }}>
                  Fokus pada sistem informasi bisnis, analisis sistem, pengembangan aplikasi
                  berbasis database, dan integrasi proses bisnis ke dalam solusi teknologi.
                </p>
              </div>
            </div>

            {/* Certifications */}
            <div className="glass glass-hover" style={{ padding: "1.75rem" }}>
              <h3
                style={{
                  color: "var(--lightest-slate)",
                  marginBottom: "1.25rem",
                  fontSize: "1.2rem",
                }}
              >
                📜 Certifications
              </h3>

              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {[
                  {
                    title: "Associate Data Scientist — VSGA",
                    issuer: "Digital Talent Scholarship (DTS) — Komdigi • 2025",
                  },
                ].map((cert, index) => (
                  <div
                    key={index}
                    style={{ display: "flex", alignItems: "flex-start", gap: "0.65rem" }}
                  >
                    <span style={{ color: "var(--green)", marginTop: "2px", fontWeight: "bold" }}>
                      ✓
                    </span>
                    <div>
                      <span
                        style={{
                          color: "var(--lightest-slate)",
                          fontSize: "0.95rem",
                          fontWeight: 500,
                          display: "block",
                          marginBottom: "0.2rem",
                        }}
                      >
                        {cert.title}
                      </span>
                      <span
                        style={{
                          color: "var(--slate)",
                          fontSize: "0.8rem",
                          fontFamily: "var(--font-mono)",
                        }}
                      >
                        {cert.issuer}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bidang Keahlian */}
          <div className="glass" style={{ padding: "1.75rem", marginTop: "2rem" }}>
            <h3
              style={{
                color: "var(--lightest-slate)",
                marginBottom: "1.25rem",
                fontSize: "1.2rem",
              }}
            >
              🎯 Bidang Keahlian
            </h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.7rem" }}>
              {bidangKeahlian.map((bidang, index) => (
                <span key={index} className="role-pill">
                  {bidang}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
