export const days = [
  {
    id: "day-1",
    number: 1,
    title: "Observe & Learn",
    short: "Learn the English names of everyday objects around you.",
    description:
      "Train your eyes and ears. Every object in your room, kitchen, and street has an English name. Today you build a personal vocabulary of the world around you.",
    duration: "20 min",
    icon: "Eye",
    goals: [
      "Name 30 objects around your home in English",
      "Use 'This is a…' and 'That is a…' sentences",
      "Say new words out loud five times each",
    ],
    examples: [
      { hi: "यह एक किताब है।", en: "This is a book." },
      { hi: "वह एक कुर्सी है।", en: "That is a chair." },
      { hi: "मेरे पास एक पेन है।", en: "I have a pen." },
    ],
  },
  {
    id: "day-2",
    number: 2,
    title: "Simple Sentence Formation",
    short: "Learn how to create everyday English sentences.",
    description:
      "Sentences are the building blocks of speech. Today you master Subject + Verb + Object and start speaking in complete thoughts.",
    duration: "25 min",
    icon: "PenLine",
    goals: [
      "Understand the Subject + Verb + Object pattern",
      "Make 20 simple sentences about your daily routine",
      "Ask simple yes/no questions",
    ],
    examples: [
      { hi: "मैं रोज़ सुबह दौड़ता हूँ।", en: "I run every morning." },
      { hi: "वह चाय पीती है।", en: "She drinks tea." },
      { hi: "क्या तुम अंग्रेज़ी बोलते हो?", en: "Do you speak English?" },
    ],
  },
  {
    id: "day-3",
    number: 3,
    title: "Modal Verbs",
    short: "Understand Can, Could, Should, Would, May, Might and Must.",
    description:
      "Modal verbs add meaning to your sentences — ability, permission, possibility, obligation. Speak politely and precisely.",
    duration: "30 min",
    icon: "Layers",
    goals: [
      "Use can and could for ability and requests",
      "Use should and must for advice and duty",
      "Use may and might for possibility",
    ],
    examples: [
      { hi: "मैं तैर सकता हूँ।", en: "I can swim." },
      { hi: "तुम्हें आराम करना चाहिए।", en: "You should rest." },
      { hi: "वह आ सकता है।", en: "He may come." },
    ],
  },
  {
    id: "day-4",
    number: 4,
    title: "20 Useful English Expressions",
    short: "Learn practical expressions used in daily life.",
    description:
      "Native speakers don't think word-by-word — they use fixed expressions. Today you learn 20 that will change how you speak.",
    duration: "25 min",
    icon: "MessageCircle",
    goals: [
      "Learn 20 everyday expressions",
      "Use them in real conversations",
      "Understand tone and politeness",
    ],
    examples: [
      { hi: "कोई बात नहीं।", en: "No worries." },
      { hi: "मुझे नहीं पता।", en: "I have no idea." },
      { hi: "फिर मिलते हैं।", en: "See you later." },
    ],
  },
  {
    id: "day-5",
    number: 5,
    title: "Hindi to English + Songs & Movies",
    short: "Practice translation, listening and subtitle learning.",
    description:
      "Translate what you naturally think in Hindi into English. Then learn from songs and movies with subtitles.",
    duration: "35 min",
    icon: "Music",
    goals: [
      "Translate 15 Hindi sentences into English",
      "Practice shadowing with a short movie clip",
      "Learn 10 new words from a song",
    ],
    examples: [
      { hi: "मुझे भूख लगी है।", en: "I am hungry." },
      { hi: "वह बहुत अच्छा गाती है।", en: "She sings very well." },
      { hi: "यह फिल्म कमाल की है।", en: "This movie is amazing." },
    ],
  },
  {
    id: "day-6",
    number: 6,
    title: "Speak with Your Friend",
    short: "Practice real conversations in English.",
    description:
      "Today is about real conversation. Speak with a friend, record yourself, and build confidence through action.",
    duration: "30 min",
    icon: "Users",
    goals: [
      "Have a 3-minute English conversation",
      "Record yourself and listen back",
      "Use at least 5 new expressions from Day 4",
    ],
    examples: [
      { hi: "तुम्हारा दिन कैसा रहा?", en: "How was your day?" },
      { hi: "क्या तुम कल खाली हो?", en: "Are you free tomorrow?" },
      { hi: "चलो कॉफ़ी पीने चलते हैं।", en: "Let's go for a coffee." },
    ],
  },
  {
    id: "day-7",
    number: 7,
    title: "Complete Revision",
    short: "Revise all six days and complete a speaking challenge.",
    description:
      "Bring everything together. Revise key lessons, take the final quiz, and record your one-minute speaking challenge.",
    duration: "40 min",
    icon: "Trophy",
    goals: [
      "Revise all six days",
      "Score 80%+ on the final quiz",
      "Record a one-minute self-introduction",
    ],
    examples: [
      { hi: "मैं सात दिनों में अंग्रेज़ी सीख रहा हूँ।", en: "I am learning English in seven days." },
      { hi: "मैं रोज़ प्रैक्टिस करता हूँ।", en: "I practice every day." },
      { hi: "मुझे अपनी प्रगति पर गर्व है।", en: "I am proud of my progress." },
    ],
  },
];

export const getDayById = (id) => days.find((d) => d.id === id);