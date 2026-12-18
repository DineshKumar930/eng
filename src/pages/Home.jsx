
import { Link } from "react-router-dom";
import {
  BookOpen,
  MessageCircle,
  Languages,
  ListChecks,
  Headphones,
  RefreshCw,
  Mic,
  ArrowRight,
  GraduationCap,
  CheckCircle2,
  Sparkles,
  Star,
  Target,
  Zap,
} from "lucide-react";

import "./Home.css";

const lessons = [
  {
    day: "01",
    title: "अपने आसपास की चीजों के English नाम सीखें",
    subtitle: "Learn English Words Around You",
    description:
      "Water, Chair, Table, Book जैसे रोजमर्रा की चीजों के English नाम सीखें।",
    category: "Vocabulary",
    icon: BookOpen,
    color: "blue",
  },
  {
    day: "02",
    title: "बिना Action Verb वाले Simple Sentences सीखें",
    subtitle: "Learn Simple Sentences",
    description:
      "Is, Am और Are की मदद से पहचान, स्थिति और गुण बताने वाले वाक्य बनाएँ।",
    category: "Basic English",
    icon: MessageCircle,
    color: "purple",
  },
  {
    day: "03",
    title: "Modal Verbs का प्रयोग सीखें",
    subtitle: "Learn Modal Verbs",
    description:
      "Can, Could, May, Might, Should, Must और Would का प्रयोग समझें।",
    category: "Grammar",
    icon: Languages,
    color: "orange",
  },
  {
    day: "04",
    title: "25+ Daily English Uses सीखें",
    subtitle: "Learn Everyday English Uses",
    description:
      "Has, Have, Had, Do, Does, Did और अन्य उपयोगी Words का प्रयोग सीखें।",
    category: "Daily English",
    icon: ListChecks,
    color: "green",
  },
  {
    day: "05",
    title: "English Movies और Songs से सीखें",
    subtitle: "Learn Through Movies & Songs",
    description:
      "English सुनें, नए Words पहचानें और Dialogues दोहराकर Listening सुधारें।",
    category: "Listening Practice",
    icon: Headphones,
    color: "pink",
  },
  {
    day: "06",
    title: "पहले सीखे हुए सभी Lessons दोहराएँ",
    subtitle: "Revise & Practice",
    description:
      "Day 01 से Day 05 तक सीखी सभी चीजों को दोहराएँ और Practice करें।",
    category: "Revision",
    icon: RefreshCw,
    color: "cyan",
  },
  {
    day: "07",
    title: "English में बोलना शुरू करें",
    subtitle: "Start Speaking English",
    description:
      "अपना Introduction दें और दोस्तों व परिवार से English में बात करें।",
    category: "Speaking Practice",
    icon: Mic,
    color: "indigo",
  },
];

const learningSteps = [
  {
    icon: BookOpen,
    title: "Learn",
    description: "आसान हिंदी में Concepts समझें।",
    number: "01",
    color: "blue",
  },
  {
    icon: GraduationCap,
    title: "Understand",
    description: "Hindi और English Examples देखें।",
    number: "02",
    color: "purple",
  },
  {
    icon: CheckCircle2,
    title: "Practice",
    description: "खुद से Sentences बनाएँ और Quiz हल करें।",
    number: "03",
    color: "green",
  },
  {
    icon: Mic,
    title: "Speak",
    description: "बिना डरे English बोलने की शुरुआत करें।",
    number: "04",
    color: "orange",
  },
];

function Home() {
  return (
    <main className="home-page">
      <div className="home-container">

        {/* Hero Section */}

        <section className="home-hero">

          <div className="hero-content">

            <div className="hero-label">
              <span className="label-dot"></span>
              <Sparkles size={14} />
              100% FREE ENGLISH LEARNING
            </div>

            <div className="hero-mini-heading">
              YOUR ENGLISH JOURNEY STARTS HERE
            </div>

            <h1>
              English सीखें नहीं,
              <span> बोलना शुरू करें!</span>
            </h1>

            <p>
              जैसे तैरना सीखने के लिए नदी में उतरना पड़ता है,
              वैसे ही English सीखने के लिए बोलना शुरू करना पड़ेगा।
              गलतियों से मत डरिए, हर दिन Practice कीजिए और
              धीरे-धीरे अपना Confidence बढ़ाइए।
            </p>

            <div className="hero-features">
              <span>
                <BookOpen size={17} />
                7 Days Learning
              </span>

              <span>
                <GraduationCap size={18} />
                Beginner Friendly
              </span>

              <span>
                <CheckCircle2 size={17} />
                100% Free
              </span>
            </div>

            <a href="#learning-days" className="hero-button">
              आज से बोलना शुरू करें
              <ArrowRight size={19} />
            </a>

            <div className="hero-note">
              <Star size={17} fill="currentColor" />
              <span>
                <strong>याद रखिए:</strong> पहले बोलिए, फिर सुधारिए!
              </span>
            </div>

          </div>

          <div className="hero-visual">

            <div className="hero-decoration hero-decoration-one"></div>
            <div className="hero-decoration hero-decoration-two"></div>

            <div className="hero-image-box">
              <img
                src="/images/ban.png"
                alt="Taking the first step towards speaking English"
                fetchPriority="high"
              />
            </div>

            <div className="hero-floating-card">
              <div className="floating-icon">
                <Mic size={23} />
              </div>

              <div>
                <strong>Speak Without Fear</strong>
                <span>Practice makes you confident</span>
              </div>

              <CheckCircle2 className="floating-check" size={19} />
            </div>

            <div className="hero-side-badge">
              <Zap size={15} fill="currentColor" />
              START TODAY!
            </div>

          </div>

        </section>

        {/* Learning Days */}

        <section className="learning-section" id="learning-days">

          <div className="section-heading">

            <span className="section-label">
              <Sparkles size={14} />
              YOUR LEARNING JOURNEY
            </span>

            <h2>
              Your 7 Days <span>Learning Plan</span>
            </h2>

            <p>
              हर दिन एक नया Topic सीखें और अपनी English को बेहतर बनाएँ।
            </p>

            <div className="section-underline"></div>

          </div>

          <div className="lesson-grid">

            {lessons.map((lesson) => {
              const Icon = lesson.icon;

              return (
                <article
                  className={`lesson-card lesson-${lesson.color}`}
                  key={lesson.day}
                >

                  <div className="lesson-card-top">

                    <div className="day-number">
                      {lesson.day}
                    </div>

                    <div className="lesson-icon">
                      <Icon size={23} />
                    </div>

                  </div>

                  <span className="lesson-category">
                    {lesson.category}
                  </span>

                  <h3>{lesson.title}</h3>

                  <h4>{lesson.subtitle}</h4>

                  <p>{lesson.description}</p>

                  <Link
                    to={`/day/${Number(lesson.day)}`}
                    className="lesson-button"
                  >
                    Start Day {lesson.day}
                    <ArrowRight size={18} />
                  </Link>

                </article>
              );
            })}

          </div>

        </section>

        {/* Learning Method */}

        <section className="learning-method">

          <div className="section-heading">

            <span className="section-label">
              <Target size={14} />
              OUR LEARNING METHOD
            </span>

            <h2>
              How You Will <span>Learn</span>
            </h2>

            <p>
              एक आसान तरीके से English सीखें और बोलना शुरू करें।
            </p>

            <div className="section-underline"></div>

          </div>

          <div className="method-grid">

            {learningSteps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  className={`method-card method-${step.color}`}
                  key={step.title}
                >

                  <span className="method-number">
                    STEP {step.number}
                  </span>

                  <div className="method-icon">
                    <Icon size={27} />
                  </div>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>

                </div>
              );
            })}

          </div>

        </section>

        {/* Bottom CTA */}

        <section className="home-cta">

          <div className="cta-decoration cta-decoration-one"></div>
          <div className="cta-decoration cta-decoration-two"></div>

          <div className="cta-content">

            <div className="cta-icon">
              <GraduationCap size={34} />
            </div>

            <span className="cta-label">
              YOUR FUTURE STARTS WITH PRACTICE
            </span>

            <h2>Your Journey Starts Today!</h2>

            <p>
              Don't Be Afraid of Mistakes. Keep Learning,
              Keep Practicing & Keep Speaking.
            </p>

            <a href="#learning-days" className="cta-button">
              Let's Start Learning English
              <ArrowRight size={19} />
            </a>

          </div>

        </section>

      </div>
    </main>
  );
}

export default Home;
