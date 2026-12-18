
import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  Target,
  Headphones,
  Mic,
} from "lucide-react";
import "./DayLesson.css";

const lessons = {
  1: {
    title: "अपने आसपास की चीजों के English नाम सीखें",
    subtitle: "Learn English Words Around You",
    category: "Vocabulary",
    intro:
      "हमारे आसपास बहुत सारी चीजें होती हैं। हम उन्हें रोज देखते और इस्तेमाल करते हैं, लेकिन कई बार हमें उनके English नाम नहीं पता होते। आज हम अपने आसपास की चीजों के English नाम सीखेंगे।",
    examples: [
      ["पानी", "Water", "वॉटर"],
      ["लकड़ी", "Wood", "वुड"],
      ["मिट्टी", "Soil", "सॉइल"],
      ["कुर्सी", "Chair", "चेयर"],
      ["किताब", "Book", "बुक"],
      ["पंखा", "Fan", "फैन"],
      ["मेज", "Table", "टेबल"],
      ["दरवाजा", "Door", "डोर"],
      ["खिड़की", "Window", "विंडो"],
      ["मोबाइल", "Mobile Phone", "मोबाइल फोन"],
      ["घड़ी", "Clock", "क्लॉक"],
      ["कलम", "Pen", "पेन"],
      ["बैग", "Bag", "बैग"],
      ["जूता", "Shoe", "शू"],
      ["कप", "Cup", "कप"],
      ["तकिया", "Pillow", "पिलो"],
      ["बिस्तर", "Bed", "बेड"],
      ["चादर", "Bedsheet", "बेडशीट"],
      ["अलमारी", "Cupboard", "कपबोर्ड"],
      ["शीशा", "Mirror", "मिरर"],
      ["साबुन", "Soap", "सोप"],
      ["तौलिया", "Towel", "टॉवल"],
      ["बाल्टी", "Bucket", "बकेट"],
      ["प्लेट", "Plate", "प्लेट"],
      ["चम्मच", "Spoon", "स्पून"],
    ],
    task: [
      "अपने कमरे में मौजूद चीजों को देखिए।",
      "रसोई में इस्तेमाल होने वाली चीजों के नाम पहचानिए।",
      "कम से कम 30 चीजों के Hindi और English नाम लिखिए।",
      "हर English Word को कम से कम 3 बार बोलिए।",
    ],
    goal: "30+ English Words सीखना और पहचानना।",
  },

  2: {
    title: "बिना Action Verb वाले Simple Sentences सीखें",
    subtitle: "Learn Simple Sentences with Is, Am & Are",
    category: "Basic English",
    intro:
      "कुछ वाक्यों में कोई Action या काम नहीं होता। ऐसे वाक्यों में हम Is, Am और Are की मदद से किसी व्यक्ति या वस्तु की पहचान, स्थिति, गुण या स्थान बताते हैं।",
    examples: [
      ["मैं खुश हूँ।", "I am happy."],
      ["मैं एक विद्यार्थी हूँ।", "I am a student."],
      ["वह मेरा दोस्त है।", "He is my friend."],
      ["यह एक किताब है।", "This is a book."],
      ["तुम अच्छे हो।", "You are good."],
      ["हम तैयार हैं।", "We are ready."],
      ["वह घर पर है।", "She is at home."],
      ["वे खुश हैं।", "They are happy."],
      ["मौसम अच्छा है।", "The weather is nice."],
      ["यह मेरा कमरा है।", "This is my room."],
    ],
    task: [
      "I am, He is, She is और You are का प्रयोग समझें।",
      "अपने बारे में कम से कम 5 वाक्य बनाएँ।",
      "अपने परिवार और आसपास की चीजों पर 10 वाक्य बनाएँ।",
      "सभी वाक्यों को जोर से बोलकर अभ्यास करें।",
    ],
    goal: "Is, Am और Are से कम से कम 15 वाक्य बनाना।",
  },

  3: {
    title: "Modal Verbs का प्रयोग सीखें",
    subtitle: "Learn Modal Verbs",
    category: "Grammar",
    intro:
      "Modal Verbs Helping Verbs होती हैं। इनका प्रयोग Ability, Permission, Advice, Possibility और Necessity बताने के लिए किया जाता है।",
    examples: [
      ["Can – सकता हूँ / सकती हूँ", "I can speak English."],
      ["Could – सकता था / विनम्र अनुरोध", "Could you help me?"],
      ["May – अनुमति / संभावना", "May I come in?"],
      ["Might – शायद", "He might come today."],
      ["Should – चाहिए", "You should study."],
      ["Must – अवश्य / जरूरी", "You must follow the rules."],
      ["Will – करेगा / करूँगा", "I will come tomorrow."],
      ["Would – विनम्र अनुरोध", "Would you help me?"],
      ["Shall – करेंगे / करूँगा", "Shall we start?"],
      ["Ought to – करना चाहिए", "You ought to respect others."],
    ],
    task: [
      "सभी Modal Verbs के अर्थ समझें।",
      "हर Modal Verb से कम से कम 2 वाक्य बनाएँ।",
      "Can, Could और Should का विशेष अभ्यास करें।",
      "अपने बनाए हुए वाक्यों को बोलकर दोहराएँ।",
    ],
    goal: "10 Modal Verbs का प्रयोग करके 20 वाक्य बनाना।",
  },

  4: {
    title: "25+ Daily English Uses सीखें",
    subtitle: "Learn Everyday English Uses",
    category: "Daily English",
    intro:
      "आज हम रोजमर्रा की English में इस्तेमाल होने वाले महत्वपूर्ण Words और उनके प्रयोग सीखेंगे। इनकी मदद से आप अलग-अलग प्रकार के Sentences बना सकेंगे।",
    examples: [
      ["Has – किसी के पास है", "He has a car."],
      ["Have – मेरे/हमारे पास है", "I have a book."],
      ["Had – पास था / थी", "I had a phone."],
      ["Do – करना", "I do my work."],
      ["Does – करता है / करती है", "She does her work."],
      ["Did – किया", "I did my homework."],
      ["Is – है", "He is happy."],
      ["Am – हूँ", "I am ready."],
      ["Are – हैं / हो", "You are right."],
      ["Was – था / थी", "He was busy."],
      ["Were – थे / थीं", "They were happy."],
      ["Will – करेगा / करूँगा", "I will call you."],
      ["Would – विनम्र अनुरोध", "Would you help me?"],
      ["Can – सकता हूँ", "I can swim."],
      ["Could – सकता था", "I could run fast."],
      ["Should – चाहिए", "You should practice."],
      ["Must – जरूरी", "You must study."],
      ["May – अनुमति", "May I sit here?"],
      ["There is – एक चीज मौजूद है", "There is a book."],
      ["There are – कई चीजें मौजूद हैं", "There are two chairs."],
      ["This – यह", "This is my pen."],
      ["That – वह", "That is your bag."],
      ["These – ये", "These are my books."],
      ["Those – वे", "Those are my shoes."],
      ["Some – कुछ", "I need some water."],
      ["Any – कोई / कुछ", "Do you have any questions?"],
      ["Much – अधिक (Uncountable)", "I don't have much time."],
      ["Many – बहुत से (Countable)", "I have many friends."],
      ["Already – पहले ही", "I have already eaten."],
      ["Yet – अभी तक", "I haven't finished yet."],
    ],
    task: [
      "सभी 30 Words के अर्थ समझें।",
      "हर Word से कम से कम 2 नए Sentences बनाएँ।",
      "Has, Have और Had के अंतर को समझें।",
      "Do, Does और Did का अभ्यास करें।",
    ],
    goal: "30 Daily English Uses को समझना और उनका प्रयोग करना।",
  },

  5: {
    title: "English Movies और Songs से सीखें",
    subtitle: "Learn Through English Movies & Songs",
    category: "Listening Practice",
    intro:
      "आज हम English Movies, Videos और Songs की मदद से English सुनने और समझने का अभ्यास करेंगे। इससे आपकी Listening और Pronunciation बेहतर होगी।",
    examples: [
      ["Day 1 – Vocabulary", "पहचाने जाने वाले English Words नोट करें।"],
      ["Day 2 – Simple Sentences", "Is, Am और Are वाले वाक्य पहचानें।"],
      ["Day 3 – Modal Verbs", "Can, Could और Should वाले Dialogues खोजें।"],
      ["Day 4 – Daily Uses", "Has, Have, Had और Do, Does, Did पहचानें।"],
    ],
    task: [
      "20–30 मिनट English Movie या Video देखें।",
      "English Subtitles चालू रखें।",
      "15–20 मिनट English Song सुनें।",
      "कम से कम 10 नए Words और 5 Sentences लिखें।",
      "5 छोटे Dialogues सुनकर दोहराएँ।",
    ],
    goal: "English सुनना, समझना और बोलकर दोहराना।",
  },

  6: {
    title: "पहले सीखे हुए सभी Lessons दोहराएँ",
    subtitle: "Revise & Practice",
    category: "Revision",
    intro:
      "आज हम Day 01 से Day 05 तक सीखी हुई सभी चीजों को दोहराएँगे। Revision से आपको Concepts याद रखने और उनका सही प्रयोग करने में मदद मिलेगी।",
    examples: [
      ["Day 1", "30 English Words दोहराएँ।"],
      ["Day 2", "Is, Am और Are से Sentences बनाएँ।"],
      ["Day 3", "सभी Modal Verbs का अभ्यास करें।"],
      ["Day 4", "Has, Have, Had, Do, Does और Did दोहराएँ।"],
      ["Day 5", "English Dialogues सुनें और दोहराएँ।"],
    ],
    task: [
      "सभी पुराने Lessons दोबारा पढ़ें।",
      "कम से कम 30 नए Sentences बनाएँ।",
      "अपने वाक्यों को जोर से बोलें।",
      "किसी दोस्त या परिवार के सदस्य से English में बात करें।",
    ],
    goal: "पहले सीखे गए सभी Concepts को दोहराना और मजबूत करना।",
  },

  7: {
    title: "English में बोलना शुरू करें",
    subtitle: "Start Speaking English",
    category: "Speaking Practice",
    intro:
      "अब समय है सीखी हुई English को बातचीत में इस्तेमाल करने का। गलतियों से डरने की जरूरत नहीं है। शुरुआत छोटे वाक्यों से करें और रोज अभ्यास करें।",
    examples: [
      ["मेरा नाम ______ है।", "My name is ______."],
      ["मैं ______ में रहता हूँ।", "I live in ______."],
      ["मैं एक विद्यार्थी हूँ।", "I am a student."],
      ["मैं English सीखना चाहता हूँ।", "I want to learn English."],
      ["मैं थोड़ी English बोल सकता हूँ।", "I can speak a little English."],
      ["मैं रोज अभ्यास करूँगा।", "I will practice every day."],
      ["आप कैसे हैं?", "How are you?"],
      ["आप क्या कर रहे हैं?", "What are you doing?"],
      ["आप कहाँ जा रहे हैं?", "Where are you going?"],
      ["मैं बाद में फोन करूँगा।", "I will call you later."],
    ],
    task: [
      "अपना Introduction English में दें।",
      "अपने परिवार के बारे में 5 वाक्य बोलें।",
      "अपनी Daily Routine पर 10 वाक्य बनाएँ।",
      "किसी दोस्त से 5 मिनट English में बात करें।",
      "अपनी आवाज Record करें और गलतियाँ सुधारें।",
    ],
    goal: "बिना डरे रोजमर्रा की English बातचीत शुरू करना।",
  },
};

const quizQuestions = [
  {
    q: "कुर्सी को English में क्या कहते हैं?",
    options: ["Table", "Chair", "Bed"],
    answer: "Chair",
  },
  {
    q: "Water का हिंदी अर्थ क्या है?",
    options: ["पानी", "लकड़ी", "मिट्टी"],
    answer: "पानी",
  },
  {
    q: "खिड़की को English में क्या कहते हैं?",
    options: ["Door", "Mirror", "Window"],
    answer: "Window",
  },
  {
    q: "पंखे को English में क्या कहते हैं?",
    options: ["Fan", "Clock", "Book"],
    answer: "Fan",
  },
  {
    q: "मिट्टी को English में क्या कहते हैं?",
    options: ["Wood", "Soil", "Water"],
    answer: "Soil",
  },
];

function DayLesson() {
  const { dayNumber } = useParams();
  const day = Number(dayNumber);
  const lesson = lessons[day];

  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  if (!lesson) {
    return (
      <main className="lesson-page">
        <div className="lesson-container">
          <h2>Lesson Not Found</h2>
          <Link to="/">Go to Home</Link>
        </div>
      </main>
    );
  }

  const isDayOne = day === 1;
  const questions = isDayOne ? quizQuestions : [];
  const score = questions.filter(
    (q, i) => answers[i] === q.answer
  ).length;

  return (
    <main className="lesson-page">
      <div className="lesson-container">

        <Link to="/" className="back-home">
          <ArrowLeft size={17} /> Back to Home
        </Link>

        <section className="lesson-hero">
          <div className="lesson-hero-top">
            <span className="lesson-level">BEGINNER LEVEL</span>
            <span className="lesson-day">DAY {String(day).padStart(2, "0")} / 07</span>
          </div>

          <h1>Day {String(day).padStart(2, "0")} – {lesson.title}</h1>
          <h2>{lesson.subtitle}</h2>
          <p>{lesson.intro}</p>
          <span className="lesson-topic">{lesson.category}</span>
        </section>

        <section className="lesson-content-section">
          <div className="lesson-section-title">
            <BookOpen size={21} />
            <h2>1. आज आपको क्या सीखना है?</h2>
          </div>
          <p>{lesson.intro}</p>
        </section>

        <section className="lesson-content-section">
          <div className="lesson-section-title">
            <Lightbulb size={21} />
            <h2>2. आज का Lesson समझिए</h2>
          </div>

          <div className="lesson-table-wrap">
            <table className="lesson-table">
              <thead>
                <tr>
                  <th>Hindi / Meaning</th>
                  <th>English / Example</th>
                  {isDayOne && <th>Pronunciation</th>}
                </tr>
              </thead>
              <tbody>
                {lesson.examples.map((item, i) => (
                  <tr key={i}>
                    <td>{item[0]}</td>
                    <td>{item[1]}</td>
                    {isDayOne && <td>{item[2]}</td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="lesson-task">
          <div className="lesson-section-title">
            <Target size={21} />
            <h2>3. आज की Practice Activity</h2>
          </div>

          <span className="task-label">YOUR TASK</span>
          <h3>आज आपको ये काम करने हैं:</h3>

          <ul>
            {lesson.task.map((task, i) => (
              <li key={i}>
                <CheckCircle2 size={17} />
                <span>{task}</span>
              </li>
            ))}
          </ul>
        </section>

        {isDayOne && (
          <section className="lesson-quiz">
            <div className="lesson-section-title">
              <CheckCircle2 size={21} />
              <h2>4. खुद को Test करें</h2>
            </div>

            {questions.map((q, i) => (
              <div className="quiz-question" key={i}>
                <h3>Q{i + 1}. {q.q}</h3>

                {q.options.map((option) => (
                  <label className="quiz-option" key={option}>
                    <input
                      type="radio"
                      name={`question-${i}`}
                      value={option}
                      disabled={submitted}
                      checked={answers[i] === option}
                      onChange={() =>
                        setAnswers((prev) => ({
                          ...prev,
                          [i]: option,
                        }))
                      }
                    />
                    {option}
                  </label>
                ))}

                {submitted && (
                  <p className={answers[i] === q.answer ? "correct" : "wrong"}>
                    {answers[i] === q.answer
                      ? "✓ Correct!"
                      : `✗ Correct Answer: ${q.answer}`}
                  </p>
                )}
              </div>
            ))}

            {submitted ? (
              <div className="quiz-result">
                <h3>Your Score: {score}/5</h3>
                <button
                  onClick={() => {
                    setAnswers({});
                    setSubmitted(false);
                  }}
                >
                  Try Again
                </button>
              </div>
            ) : (
              <button
                className="quiz-submit"
                disabled={Object.keys(answers).length !== questions.length}
                onClick={() => setSubmitted(true)}
              >
                Submit Answers
              </button>
            )}
          </section>
        )}

        <section className="lesson-goal">
          <Target size={25} />
          <h2>आज का लक्ष्य</h2>
          <p>{lesson.goal}</p>
          <strong>Keep Learning. Keep Practicing. Keep Speaking!</strong>
        </section>

        <div className="lesson-navigation">
          {day > 1 ? (
            <Link to={`/day/${day - 1}`} className="nav-button previous">
              <ArrowLeft size={17} /> Previous Day
            </Link>
          ) : (
            <Link to="/" className="nav-button previous">
              <ArrowLeft size={17} /> Home
            </Link>
          )}

          {day < 7 ? (
            <Link to={`/day/${day + 1}`} className="nav-button next">
              Next Day <ArrowRight size={17} />
            </Link>
          ) : (
            <Link to="/" className="nav-button next">
              Finish Challenge <CheckCircle2 size={17} />
            </Link>
          )}
        </div>

      </div>
    </main>
  );
}

export default DayLesson;
