import React, { useEffect, useState } from "react";
import { useUser } from "../context/UserContext";

const greetings = [
  "Welcome back",
  "Great to see you",
  "Hope you have a fantastic day",
  "You're awesome",
  "Let's make today productive",
  "Ready to shine?",
  "Hello superstar",
  "Keep up the great work",
];

const Confetti = () => (
  <svg className="absolute top-0 right-0 w-24 h-24 pointer-events-none animate-confetti" viewBox="0 0 100 100">
    <circle cx="20" cy="20" r="4" fill="#fff" />
    <circle cx="80" cy="30" r="3" fill="#FFD700" />
    <circle cx="50" cy="60" r="5" fill="#7B6EF6" />
    <circle cx="70" cy="80" r="2" fill="#FF69B4" />
    <circle cx="30" cy="70" r="3" fill="#00C9A7" />
  </svg>
);

const DashboardWelcomeCard: React.FC = () => {
  const { firstName } = useUser();
  const [greeting, setGreeting] = useState(greetings[0]);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    setGreeting(greetings[Math.floor(Math.random() * greetings.length)]);
    setShowConfetti(true);
    const timer = setTimeout(() => setShowConfetti(false), 2700);
    return () => clearTimeout(timer);
  }, []);

  const today = new Date();
  const dateStr = today.toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <div className="relative rounded-2xl p-6 bg-gradient-to-tr from-[#7B6EF6] to-[#5A5ED8] shadow-md overflow-hidden animate-pop">
      {showConfetti && <Confetti />}
      <div className="relative z-10">
        <div className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
          <span role="img" aria-label="wave" className="wave-emoji">👋</span>
          {greeting}, {firstName}!
        </div>
        <div className="text-white/70 text-sm">{dateStr}</div>
      </div>
    </div>
  );
};

export default DashboardWelcomeCard;
 