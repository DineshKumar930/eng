
import { Link } from "react-router-dom";
import {
  Sparkles,
  Heart,
  ArrowUpRight,
  BookOpen,
  MessageCircle,
  GraduationCap,
  Headphones,
  Info,
  ShieldCheck,
} from "lucide-react";

import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">

      {/* Animated Water Waves */}
      <div className="footer__waves" aria-hidden="true">
        <svg
          className="footer__wave footer__wave--one"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
        >
          <path d="M0,60 C180,110 360,10 540,55 C720,100 900,15 1080,50 C1260,90 1350,20 1440,45 L1440,120 L0,120 Z" />
        </svg>

        <svg
          className="footer__wave footer__wave--two"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
        >
          <path d="M0,45 C200,5 350,100 550,55 C750,10 900,95 1100,55 C1250,20 1350,70 1440,40 L1440,120 L0,120 Z" />
        </svg>

        <svg
          className="footer__wave footer__wave--three"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
        >
          <path d="M0,65 C180,20 340,85 520,55 C700,25 900,90 1080,45 C1260,5 1350,75 1440,50 L1440,120 L0,120 Z" />
        </svg>
      </div>

      <div className="footer__container">

        {/* Brand */}
        <div className="footer__brand">
          <Link to="/" className="footer__logo">
            <span className="footer__logo-icon">
              <Sparkles size={22} />
            </span>

            <span>
              Speak English
              <em>in 7 Days</em>
            </span>
          </Link>

          <p className="footer__tagline">
            Understand English. Practice Daily. Speak Confidently.
          </p>

          <p className="footer__desc">
            A free English learning platform designed for Hindi speakers.
            Learn vocabulary, understand grammar, practice daily and
            build confidence in speaking English.
          </p>

          <div className="footer__free">
            <span></span>
            100% Free Learning Platform
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer__column">
          <h3>Quick Links</h3>

          <ul>
            <li>
              <Link to="/">
                <ArrowUpRight size={15} /> Home
              </Link>
            </li>
            <li>
              <Link to="/7-day-challenge">
                <BookOpen size={15} /> 7-Day Challenge
              </Link>
            </li>
            <li>
              <Link to="/daily-sentences">
                <MessageCircle size={15} /> Daily Sentences
              </Link>
            </li>
            <li>
              <Link to="/practice">
                <GraduationCap size={15} /> Practice
              </Link>
            </li>
          </ul>
        </div>

        {/* Learning Resources */}
        <div className="footer__column">
          <h3>Learning Resources</h3>

          <ul>
            <li>
              <Link to="/english-confusions">
                <BookOpen size={15} /> English Confusions
              </Link>
            </li>
            <li>
              <Link to="/english-confusions">
                <GraduationCap size={15} /> Grammar Lessons
              </Link>
            </li>
            <li>
              <Link to="/day/3">
                <MessageCircle size={15} /> Modal Verbs
              </Link>
            </li>
            <li>
              <Link to="/day/5">
                <Headphones size={15} /> Listening Practice
              </Link>
            </li>
          </ul>
        </div>

        {/* Useful Links */}
        <div className="footer__column">
          <h3>Useful Links</h3>

          <ul>
            <li>
              <Link to="/about">
                <Info size={15} /> About Us
              </Link>
            </li>
            <li>
              <Link to="/about">
                <MessageCircle size={15} /> Contact
              </Link>
            </li>
            <li>
              <Link to="/about">
                <ShieldCheck size={15} /> Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/about">
                <BookOpen size={15} /> Terms & Conditions
              </Link>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="footer__bottom">
        <div className="footer__bottom-inner">
          <p>
            Copyright © 2026 Speak English in 7 Days.
            All rights reserved.
          </p>

          <span className="footer__made">
            Made with
            <Heart size={15} fill="#ff8a65" color="#ff8a65" />
            for English learners.
          </span>
        </div>
      </div>

    </footer>
  );
}
