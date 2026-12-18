
import { Helmet } from "react-helmet-async";
import DayCard from "../components/DayCard";
import { days } from "../data/days";
import "./SevenDayChallenge.css";

export default function SevenDayChallenge() {
  return (
    <>
      <Helmet>
        <title>7 दिन में Spoken English सीखें</title>
        <meta
          name="description"
          content="हिंदी के माध्यम से 7 दिनों में आसान Spoken English सीखें। रोज एक नया पाठ पढ़ें और अभ्यास करें।"
        />
      </Helmet>

      <main className="challenge-page">

        <section className="challenge-hero">
          <div className="container">
            <span className="challenge-label">
              7 दिन का English सीखने का अभ्यास
            </span>

            <h1>
              आइए, आसान तरीके से <span>English बोलना</span> सीखें
            </h1>

            <p>
              अगर आपको English बोलने में परेशानी होती है,
              तो चिंता न करें। हम आपको बिल्कुल शुरुआत से
              हिंदी में English सिखाएंगे।
            </p>

            <div className="challenge-info">
              <span>✓ आसान हिंदी में पढ़ाई</span>
              <span>✓ रोज एक नया पाठ</span>
              <span>✓ उदाहरण और अभ्यास</span>
            </div>
          </div>
        </section>

        <section className="challenge-lessons">
          <div className="container">

            <div className="challenge-section-heading">
              <span>आपकी सीखने की शुरुआत</span>
              <h2>7 दिनों में क्या सीखेंगे?</h2>
              <p>
                हर दिन एक नया पाठ पढ़ें और दिए गए अभ्यास को पूरा करें।
              </p>
            </div>

            <div className="days-grid">
              {days.map((day, index) => (
                <DayCard
                  key={day.id}
                  day={day}
                  index={index}
                />
              ))}
            </div>

            <div className="challenge-bottom-note">
              <strong>एक छोटी सी सलाह</strong>
              <p>
                जल्दी करने की जरूरत नहीं है। हर पाठ को समझें,
                उदाहरणों को पढ़ें और खुद से बोलने का अभ्यास करें।
              </p>
            </div>

          </div>
        </section>

      </main>
    </>
  );
}
