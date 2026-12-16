import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

// Import images
import profileImage from "../assets/images/profile2.jpg";
import bebasTanggunganImage from "../assets/images/bebas_tanggungan.png";
import tracerStudyImage from "../assets/images/tracer_study.png";
import k3FamilymartImage from "../assets/images/k3_familymart.png";

const GitHubSvg = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const ExternalLinkSvg = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const Home = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const internshipHighlights = [
    "Membangun otomasi unggah dan publikasi mapset pada platform Satu Peta: membaca berkas CSV, XLSX, SHP, GDB, dan tabel PDF, membentuk/mencocokkan geometri, lalu memublikasikan layer ke GeoServer dan metadata ke GeoNetwork sesuai template XML terbaru BIG.",
    "Memublikasikan 433 tabel beserta style (SLD) ke GeoServer dan membuat otomasi integrasi data mapset Satu Peta ke Lab dengan satu klik.",
    "Merancang dan membangun sistem penilaian kualitas data (skema PostgreSQL/PostGIS, aturan SQL, skor berbobot untuk kelengkapan, konsistensi, dan kemutakhiran) yang terintegrasi dengan alur unggah dan dashboard GeoFusion.",
    "Mengembangkan chat agent analitik: intent, prompt dekomposisi rencana analisis, validasi SQL, orkestrasi dispatcher, pencarian hybrid berbasis embedding (pengujian model Gemma vs Qwen), serta penambahan knowledge level kecamatan dan desa.",
    "Memigrasikan proses AI generate metadata dari n8n ke proyek satupeta-ms dan mengembangkan fitur frontend (manajemen peta, tampilan peta hasil chat agent, dataset table panel, animasi loading).",
  ];

  const internshipTech = [
    "PostgreSQL / PostGIS",
    "GeoServer & SLD",
    "GeoNetwork (XML BIG)",
    "SQL & Data Quality",
    "AI Chat Agent",
    "Embedding (Gemma / Qwen)",
    "n8n Migration",
    "Frontend Maps UI",
  ];

  const projects = [
    {
      image: bebasTanggunganImage,
      title: "SISFOR Bebas Tanggungan",
      description:
        "Sistem informasi berbasis web untuk mengelola proses bebas tanggungan mahasiswa. Bertanggung jawab pada perancangan database (ERD & normalisasi), fitur upload & verifikasi dokumen, dan otomasi alur approval administrasi.",
      technologies: ["PHP", "SQL Server", "Bootstrap", "JavaScript"],
      github: "https://github.com/intanfirds/Empati-Bebas-Tanggungan",
      live: "https://drive.google.com/file/d/1_emwg36BbBlYU9RmNOcexjazXBM1u7l4/view?usp=sharing",
    },
    {
      image: tracerStudyImage,
      title: "SISFOR Tracer Study",
      description:
        "Sistem tracer alumni berbasis Laravel dan MySQL. Berperan sebagai Project Manager & Back-End Developer. Membangun dashboard grafik sebaran alumni (profesi, instansi, masa tunggu kerja) dan autentikasi pengguna.",
      technologies: ["Laravel", "MySQL", "Google Charts", "PHP", "EmailJS", "JavaScript"],
      github: "https://github.com/intanfirds/tracer_study",
      live: "https://vercel-deploy-tracer-landing.vercel.app/",
    },
    {
      image: k3FamilymartImage,
      title: "Web K3 Family Mart",
      description:
        "Sistem manajemen K3 untuk toko ritel yang memusatkan pelaporan dan pemantauan keselamatan kerja. Berkontribusi pada data preparation dan pengolahan data untuk kebutuhan pengembangan sistem.",
      technologies: ["Laravel", "JavaScript", "PHP"],
      github: "https://github.com/intanfirds/websiteK3",
      live: null,
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--deep-navy)",
        color: "var(--slate)",
        paddingTop: isMobile ? "72px" : "80px",
      }}
    >
      {/* Hero Section */}
      <section
        style={{
          minHeight: isMobile ? "calc(100vh - 72px)" : "calc(100vh - 80px)",
          display: "flex",
          flexDirection: isMobile ? "column-reverse" : "row",
          alignItems: "center",
          justifyContent: "space-between",
          padding: isMobile ? "2rem 1.25rem 3rem" : "2rem 2rem 3rem",
          maxWidth: "1200px",
          margin: "0 auto",
          gap: isMobile ? "2.5rem" : "4rem",
        }}
      >
        <div
          style={{
            flex: 1,
            maxWidth: "700px",
            textAlign: isMobile ? "center" : "left",
          }}
        >
          <div style={{ marginBottom: "1.25rem" }}>
            <span className="status-pill">
              <span className="status-dot" />
              Open to Work • Back-End &amp; Data
            </span>
          </div>

          <p
            style={{
              color: "var(--green)",
              fontFamily: "var(--font-mono)",
              marginBottom: "0.75rem",
              fontSize: isMobile ? "0.9rem" : "1rem",
            }}
          >
            Halo, nama saya
          </p>

          <h1
            style={{
              fontSize: isMobile ? "clamp(2.1rem, 8vw, 3rem)" : "clamp(3rem, 6vw, 4.75rem)",
              fontWeight: "700",
              color: "var(--lightest-slate)",
              marginBottom: "0.5rem",
              lineHeight: "1.08",
            }}
          >
            Intan Firdausi
          </h1>

          <h2
            style={{
              fontSize: isMobile ? "clamp(1.35rem, 5.5vw, 2rem)" : "clamp(1.75rem, 3.8vw, 2.75rem)",
              fontWeight: "600",
              color: "var(--light-slate)",
              marginBottom: "1.25rem",
              lineHeight: "1.18",
            }}
          >
            Data Engineer &amp; Back-End Developer
          </h2>

          <p
            style={{
              color: "var(--green)",
              fontFamily: "var(--font-mono)",
              fontSize: isMobile ? "0.78rem" : "0.86rem",
              marginBottom: "1.5rem",
              lineHeight: "1.6",
            }}
          >
            PostgreSQL / PostGIS • GeoServer • AI Chat Agent • Laravel • Data Analytics
          </p>

          <p
            style={{
              fontSize: isMobile ? "0.98rem" : "1.08rem",
              lineHeight: "1.75",
              maxWidth: isMobile ? "100%" : "590px",
              marginBottom: isMobile ? "2rem" : "2.5rem",
              color: "var(--slate)",
              marginLeft: isMobile ? "auto" : "0",
              marginRight: isMobile ? "auto" : "0",
            }}
          >
            Mahasiswa D-IV Sistem Informasi Bisnis di Politeknik Negeri Malang dengan pengalaman
            magang sebagai{" "}
            <span style={{ color: "var(--green)" }}>Data Engineer Intern (Back-End &amp; Data)</span>{" "}
            di Lab Applied Informatics Polinema (kolaborasi PT Link Apisindo &amp; Kementerian Komunikasi dan Digital Jawa
            Timur). Berpengalaman membangun otomasi data geospasial, sistem penilaian kualitas data,
            chat agent analitik, serta sistem informasi berbasis Laravel. Tersertifikasi{" "}
            <span style={{ color: "var(--green)" }}>Associate Data Scientist</span> DTS Komdigi
            2025.
          </p>

          <div
            style={{
              display: "flex",
              gap: "1rem",
              flexWrap: "wrap",
              justifyContent: isMobile ? "center" : "flex-start",
            }}
          >
            <Link to="/projects" className="premium-btn">
              <span>Lihat Proyek</span>
            </Link>

            <Link to="/about" className="secondary-btn">
              <span>Pengalaman &amp; Profil</span>
            </Link>

            <a
              href="https://github.com/intanfirds"
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-btn"
            >
              <GitHubSvg />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        {/* Profile Image */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: isMobile ? "220px" : "300px",
              height: isMobile ? "220px" : "300px",
              position: "relative",
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "50%",
                background: "linear-gradient(135deg, var(--green) 0%, var(--blue) 100%)",
                padding: "3px",
                boxShadow: "0 20px 45px -20px rgba(100, 255, 218, 0.25)",
              }}
            >
              <img
                src={profileImage}
                alt="Intan Firdausi"
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Internship Experience Highlight */}
      <section
        className="section"
        style={{
          background: "rgba(17, 34, 64, 0.45)",
          borderTop: "1px solid rgba(100, 255, 218, 0.08)",
          borderBottom: "1px solid rgba(100, 255, 218, 0.08)",
          padding: isMobile ? "3.5rem 1.25rem" : "5.5rem 2rem",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div className="numbered-heading experience">Pengalaman Magang</div>

          <div
            className="internship-card fade-in-up"
            style={{
              padding: isMobile ? "1.5rem" : "2.5rem",
            }}
          >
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
                <span
                  style={{
                    display: "inline-block",
                    color: "var(--green)",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.78rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    marginBottom: "0.5rem",
                  }}
                >
                  Featured Internship
                </span>
                <h3
                  style={{
                    fontSize: isMobile ? "1.25rem" : "1.55rem",
                    color: "var(--lightest-slate)",
                    marginBottom: "0.45rem",
                  }}
                >
                  Data Engineer Intern (Back-End &amp; Data)
                </h3>
                <p
                  style={{
                    color: "var(--light-slate)",
                    fontSize: isMobile ? "0.9rem" : "1rem",
                    lineHeight: "1.5",
                  }}
                >
                  Lab Applied Informatics, Politeknik Negeri Malang —{" "}
                  <span style={{ color: "var(--green)" }}>
                    kolaborasi dengan PT Link Apisindo &amp; Kementerian Komunikasi dan Digital Jawa Timur
                  </span>
                </p>
              </div>

              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.82rem",
                  color: "var(--green)",
                  background: "var(--green-tint)",
                  border: "1px solid var(--green-border)",
                  padding: "0.4rem 0.9rem",
                  borderRadius: "999px",
                  whiteSpace: "nowrap",
                }}
              >
                Juli 2026 – Desember 2026
              </span>
            </div>

            <ul className="exp-list" style={{ marginBottom: "1.75rem" }}>
              {internshipHighlights.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "1.25rem",
              }}
            >
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.55rem" }}>
                {internshipTech.map((tech) => (
                  <span key={tech} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>

              <Link
                to="/about"
                className="secondary-btn"
                style={{ padding: "0.65rem 1.25rem", fontSize: "0.82rem" }}
              >
                Lihat Semua Pengalaman →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section
        className="section"
        style={{
          background: "var(--deep-navy)",
          padding: isMobile ? "3.5rem 1.25rem" : "5.5rem 2rem",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div className="numbered-heading projects">Some Things I&apos;ve Built</div>

          <div style={{ display: "grid", gap: isMobile ? "2rem" : "3.5rem" }}>
            {projects.map((project, index) => (
              <div
                key={index}
                className="glass glass-hover fade-in-up"
                style={{
                  display: "grid",
                  gridTemplateColumns: isMobile ? "1fr" : "repeat(12, 1fr)",
                  gap: isMobile ? "1.5rem" : "2rem",
                  alignItems: "center",
                  padding: isMobile ? "1.25rem" : "2rem",
                }}
              >
                <div
                  style={{
                    gridColumn: isMobile ? "1 / -1" : index % 2 === 0 ? "7 / -1" : "1 / 7",
                    gridRow: isMobile ? "1 / 2" : "1 / -1",
                    position: "relative",
                    zIndex: 1,
                  }}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    style={{
                      width: "100%",
                      height: isMobile ? "200px" : "290px",
                      objectFit: "cover",
                      borderRadius: "10px",
                      border: "1px solid rgba(100, 255, 218, 0.1)",
                      boxShadow: "0 10px 30px -15px var(--navy-shadow)",
                      display: "block",
                    }}
                  />
                </div>

                <div
                  style={{
                    gridColumn: isMobile ? "1 / -1" : index % 2 === 0 ? "1 / 8" : "6 / -1",
                    gridRow: isMobile ? "2 / 3" : "1 / -1",
                    position: "relative",
                    zIndex: 2,
                    textAlign: isMobile ? "left" : index % 2 === 0 ? "left" : "right",
                  }}
                >
                  <p
                    style={{
                      color: "var(--green)",
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.8rem",
                      marginBottom: "0.45rem",
                    }}
                  >
                    Featured Project
                  </p>

                  <h3
                    style={{
                      fontSize: isMobile ? "1.25rem" : "1.5rem",
                      marginBottom: "1rem",
                      color: "var(--lightest-slate)",
                    }}
                  >
                    {project.title}
                  </h3>

                  <div
                    style={{
                      background: "var(--lightest-navy)",
                      padding: isMobile ? "1rem" : "1.4rem",
                      borderRadius: "8px",
                      marginBottom: "1.25rem",
                      border: "1px solid rgba(100, 255, 218, 0.08)",
                      boxShadow: "0 10px 30px -15px var(--navy-shadow)",
                    }}
                  >
                    <p
                      style={{
                        lineHeight: "1.65",
                        color: "var(--light-slate)",
                        fontSize: isMobile ? "0.9rem" : "0.96rem",
                      }}
                    >
                      {project.description}
                    </p>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "0.55rem",
                      marginBottom: "1.25rem",
                      justifyContent: isMobile
                        ? "flex-start"
                        : index % 2 === 0
                          ? "flex-start"
                          : "flex-end",
                    }}
                  >
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div
                    style={{
                      display: "flex",
                      gap: "1rem",
                      justifyContent: isMobile
                        ? "flex-start"
                        : index % 2 === 0
                          ? "flex-start"
                          : "flex-end",
                    }}
                  >
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`GitHub repository for ${project.title}`}
                        className="icon-link"
                        title="View Source Code"
                      >
                        <GitHubSvg />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Live demo for ${project.title}`}
                        className="icon-link"
                        title="Open Live Demo"
                      >
                        <ExternalLinkSvg />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: isMobile ? "2.5rem" : "3.5rem" }}>
            <Link to="/projects" className="premium-btn">
              <span>View All Projects</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
