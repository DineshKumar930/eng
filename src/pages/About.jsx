import { Helmet } from "react-helmet-async";
import { Mail, Shield, FileText, Info } from "lucide-react";
import "./About.css";

export default function About() {
  return (
    <>
      <Helmet>
        <title>About — Speak English in 7 Days</title>
        <meta name="description" content="About Speak English in 7 Days — a free spoken English learning platform for Hindi speakers." />
      </Helmet>
      <section className="page-hero">
        <div className="container">
          <span className="section-eyebrow">About</span>
          <h1>About Speak English in 7 Days</h1>
          <p>A free, premium-quality spoken English platform designed for Hindi speakers.</p>
        </div>
      </section>
      <section className="section">
        <div className="container about-grid">
          <article className="about-card">
            <Info size={22} />
            <h3>Our Mission</h3>
            <p>
              Help Hindi speakers speak English confidently through everyday examples,
              real-life practice and a clear 7-day learning path.
            </p>
          </article>
          <article className="about-card">
            <Mail size={22} />
            <h3>Contact</h3>
            <p>
              Questions, feedback or partnership ideas? Reach us at{" "}
              <a href="mailto:hello@speakenglishin7days.com">hello@speakenglishin7days.com</a>.
            </p>
          </article>
          <article className="about-card">
            <Shield size={22} />
            <h3>Privacy Policy</h3>
            <p>
              We store favorites locally in your browser via LocalStorage. We do not
              collect personal data on this frontend-only build. Future integrations
              will comply with privacy best practices.
            </p>
          </article>
          <article className="about-card">
            <FileText size={22} />
            <h3>Terms &amp; Conditions</h3>
            <p>
              Content is provided for educational purposes. You may use the lessons
              freely for personal learning. All rights reserved.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}