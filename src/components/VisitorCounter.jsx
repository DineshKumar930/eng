import { useEffect, useState } from "react";
import CountUp from "react-countup";
import { Users } from "lucide-react";
import "./VisitorCounter.css";

/**
 * NOTE: This is a local-device visit counter using LocalStorage.
 * It is clearly labelled as such and is architecturally ready to be
 * swapped for a real analytics/backend service.
 */
const KEY = "se7_local_visits";

export default function VisitorCounter() {
  const [visits, setVisits] = useState(0);

  useEffect(() => {
    const stored = Number(localStorage.getItem(KEY) || 0) + 1;
    localStorage.setItem(KEY, String(stored));
    setVisits(stored);
  }, []);

  return (
    <div className="visitor">
      <div className="visitor__icon"><Users size={22} /></div>
      <div>
        <div className="visitor__num"><CountUp end={visits || 1} duration={1.4} /></div>
        <div className="visitor__label">visits on this device</div>
      </div>
    </div>
  );
}