
const confusions = [
  {
    slug: "get",
    title: "GET",
    category: "Daily Use Words",
    question: "GET का प्रयोग कहाँ-कहाँ और कैसे होता है?",
    intro: "GET रोजमर्रा की English में बहुत काम आने वाला शब्द है। इसका अर्थ situation के अनुसार बदलता है।",
    hindiMeaning: "पाना, मिलना, प्राप्त करना, लाना, समझना, हो जाना।",
    uses: [
      {
        label: "1. कुछ पाना या प्राप्त करना",
        rule: "Subject + get/gets + object",
        sentence: "I get a salary.",
        hindi: "मुझे वेतन मिलता है।",
        explanation: "जब किसी चीज के मिलने या प्राप्त होने की बात हो, तब GET का प्रयोग करते हैं।",
        moreExamples: [
          { en: "I get many messages.", hi: "मुझे बहुत सारे संदेश मिलते हैं।" },
          { en: "She gets a gift.", hi: "उसे एक उपहार मिलता है।" }
        ]
      },
      {
        label: "2. किसी जगह पहुँचना",
        rule: "Subject + get/gets + to + place",
        sentence: "I get to school at 9 AM.",
        hindi: "मैं सुबह 9 बजे स्कूल पहुँचता हूँ।",
        explanation: "किसी स्थान पर पहुँचने के लिए GET TO का प्रयोग होता है। घर के लिए आमतौर पर GET HOME कहते हैं।",
        moreExamples: [
          { en: "He gets to office early.", hi: "वह ऑफिस जल्दी पहुँचता है।" },
          { en: "When do you get home?", hi: "तुम घर कब पहुँचते हो?" }
        ]
      },
      {
        label: "3. समझ जाना",
        rule: "Subject + get/gets + it",
        sentence: "I get it.",
        hindi: "मैं समझ गया।",
        explanation: "जब किसी बात को समझने की बात हो, तब GET IT बोलते हैं।",
        moreExamples: [
          { en: "Do you get it?", hi: "क्या तुम्हें समझ आया?" },
          { en: "She doesn't get it.", hi: "उसे यह समझ नहीं आता।" }
        ]
      },
      {
        label: "4. किसी चीज को लाना",
        rule: "Get + object",
        sentence: "Please get me some water.",
        hindi: "कृपया मेरे लिए थोड़ा पानी ले आओ।",
        explanation: "किसी से कोई चीज लाने के लिए GET का प्रयोग होता है।",
        moreExamples: [
          { en: "Get your book.", hi: "अपनी किताब ले आओ।" },
          { en: "I will get some food.", hi: "मैं कुछ खाना ले आऊँगा।" }
        ]
      },
      {
        label: "5. किसी स्थिति में हो जाना",
        rule: "Get + adjective",
        sentence: "I get tired.",
        hindi: "मैं थक जाता हूँ।",
        explanation: "जब किसी बदलाव या स्थिति में पहुँचने की बात हो, तब GET के साथ adjective आता है।",
        moreExamples: [
          { en: "It is getting dark.", hi: "अंधेरा हो रहा है।" },
          { en: "Don't get angry.", hi: "गुस्सा मत हो।" }
        ]
      },
      {
        label: "6. कुछ करवाना",
        rule: "Get + person + to + V1",
        sentence: "I got him to help me.",
        hindi: "मैंने उससे अपनी मदद करवाई।",
        explanation: "जब किसी व्यक्ति को कोई काम करने के लिए तैयार या राजी किया जाए, तब यह structure उपयोग होता है।",
        moreExamples: [
          { en: "I will get him to call you.", hi: "मैं उससे तुम्हें फोन करवाऊँगा।" },
          { en: "She got me to join the team.", hi: "उसने मुझे टीम में शामिल होने के लिए मना लिया।" }
        ]
      }
    ],
    subjectRules: [
      { subject: "I / You / We / They", rule: "get", example: "I get your message.", hindi: "मुझे तुम्हारा संदेश मिलता है।" },
      { subject: "He / She / It", rule: "gets", example: "She gets your message.", hindi: "उसे तुम्हारा संदेश मिलता है।" },
      { subject: "Past – सभी Subjects", rule: "got", example: "He got a job.", hindi: "उसे नौकरी मिली।" }
    ],
    mistakes: [
      "He get a gift. ❌ → He gets a gift. ✅",
      "I getted a call. ❌ → I got a call. ✅",
      "I get to home. ❌ → I get home. ✅"
    ],
    practiceInstruction: "इन वाक्यों को English में बनाइए।",
    questions: [
      { question: "मुझे एक नौकरी मिली।", answer: "I got a job." },
      { question: "क्या तुम्हें समझ आया?", answer: "Do you get it?" },
      { question: "वह थक जाता है।", answer: "He gets tired." }
    ]
  },

  {
    slug: "do",
    title: "DO",
    category: "Daily Use Words",
    question: "DO और DOES का प्रयोग कहाँ और कैसे होता है?",
    intro: "DO का प्रयोग काम करने, सवाल पूछने और वाक्य को नकारात्मक बनाने में होता है।",
    hindiMeaning: "करना, क्या करना, काम करना।",
    uses: [
      {
        label: "1. कोई काम करना",
        rule: "Subject + do/does + work",
        sentence: "I do my work.",
        hindi: "मैं अपना काम करता हूँ।",
        explanation: "जब किसी काम को करने की बात हो, तब DO का प्रयोग होता है।",
        moreExamples: [
          { en: "I do my homework.", hi: "मैं अपना होमवर्क करता हूँ।" },
          { en: "She does her job well.", hi: "वह अपना काम अच्छी तरह करती है।" }
        ]
      },
      {
        label: "2. सवाल पूछना",
        rule: "Do/Does + subject + V1 + ...?",
        sentence: "Do you speak English?",
        hindi: "क्या तुम अंग्रेजी बोलते हो?",
        explanation: "Simple Present में सामान्य सवाल पूछने के लिए DO या DOES वाक्य की शुरुआत में आता है।",
        moreExamples: [
          { en: "Do they play cricket?", hi: "क्या वे क्रिकेट खेलते हैं?" },
          { en: "Does he work here?", hi: "क्या वह यहाँ काम करता है?" }
        ]
      },
      {
        label: "3. किसी काम को मना करना",
        rule: "Subject + do/does + not + V1",
        sentence: "I do not smoke.",
        hindi: "मैं धूम्रपान नहीं करता हूँ।",
        explanation: "जब किसी काम को न करने की बात हो, तब DO NOT या DOES NOT का प्रयोग करते हैं।",
        moreExamples: [
          { en: "I don't know.", hi: "मुझे नहीं पता।" },
          { en: "She doesn't drive.", hi: "वह गाड़ी नहीं चलाती है।" }
        ]
      },
      {
        label: "4. जोर देकर कहना",
        rule: "Subject + do/does + V1",
        sentence: "I do respect you.",
        hindi: "मैं सच में आपकी इज्जत करता हूँ।",
        explanation: "किसी बात पर जोर देने के लिए सकारात्मक वाक्य में भी DO का प्रयोग कर सकते हैं।",
        moreExamples: [
          { en: "I do understand.", hi: "मैं सच में समझता हूँ।" },
          { en: "She does love her family.", hi: "वह सच में अपने परिवार से प्यार करती है।" }
        ]
      },
      {
        label: "5. छोटे जवाब देना",
        rule: "Yes, subject + do/does. / No, subject + don't/doesn't.",
        sentence: "Yes, I do.",
        hindi: "हाँ, मैं करता हूँ।",
        explanation: "DO/DOES वाले सवालों का छोटा जवाब देने में DO या DOES दोबारा इस्तेमाल होता है।",
        moreExamples: [
          { en: "Does he study? Yes, he does.", hi: "क्या वह पढ़ता है? हाँ, पढ़ता है।" },
          { en: "Do you know him? No, I don't.", hi: "क्या तुम उसे जानते हो? नहीं।" }
        ]
      }
    ],
    subjectRules: [
      { subject: "I / You / We / They", rule: "do / don't", example: "I do my work.", hindi: "मैं अपना काम करता हूँ।" },
      { subject: "He / She / It", rule: "does / doesn't", example: "He does his work.", hindi: "वह अपना काम करता है।" },
      { subject: "सवाल में", rule: "Do/Does + subject + V1", example: "Does she sing?", hindi: "क्या वह गाती है?" },
      { subject: "Past – सभी Subjects", rule: "did / didn't + V1", example: "Did you call me?", hindi: "क्या तुमने मुझे फोन किया?" }
    ],
    mistakes: [
      "He do his work. ❌ → He does his work. ✅",
      "Does he goes? ❌ → Does he go? ✅",
      "I didn't went. ❌ → I didn't go. ✅"
    ],
    practiceInstruction: "सही English बनाइए।",
    questions: [
      { question: "क्या तुम मुझे जानते हो?", answer: "Do you know me?" },
      { question: "वह काम नहीं करता है।", answer: "He does not work." },
      { question: "क्या उसने तुम्हें फोन किया?", answer: "Did he call you?" }
    ]
  },

  {
    slug: "make",
    title: "MAKE",
    category: "Daily Use Words",
    question: "MAKE और DO में क्या अंतर है?",
    intro: "MAKE और DO दोनों का हिंदी अर्थ कई बार करना होता है, लेकिन इनका प्रयोग अलग-अलग situations में होता है।",
    hindiMeaning: "बनाना, तैयार करना, पैदा करना, किसी चीज का कारण बनना।",
    uses: [
      {
        label: "1. कुछ बनाना या तैयार करना",
        rule: "Subject + make/makes + object",
        sentence: "I make tea.",
        hindi: "मैं चाय बनाता हूँ।",
        explanation: "जब कोई चीज बनाई या तैयार की जाती है, तब MAKE का प्रयोग होता है।",
        moreExamples: [
          { en: "She makes food.", hi: "वह खाना बनाती है।" },
          { en: "I made a cake.", hi: "मैंने केक बनाया।" }
        ]
      },
      {
        label: "2. कोई योजना बनाना",
        rule: "Make + plan / decision",
        sentence: "We make a plan.",
        hindi: "हम एक योजना बनाते हैं।",
        explanation: "Plan, decision और arrangement जैसे शब्दों के साथ MAKE का प्रयोग होता है।",
        moreExamples: [
          { en: "Make a decision.", hi: "फैसला लो।" },
          { en: "I made a mistake.", hi: "मैंने गलती की।" }
        ]
      },
      {
        label: "3. किसी को कुछ महसूस करवाना",
        rule: "Make + person + adjective",
        sentence: "You make me happy.",
        hindi: "तुम मुझे खुश कर देते हो।",
        explanation: "जब कोई व्यक्ति दूसरे व्यक्ति की भावना या स्थिति का कारण बनता है, तब MAKE का प्रयोग होता है।",
        moreExamples: [
          { en: "You make me angry.", hi: "तुम मुझे गुस्सा दिलाते हो।" },
          { en: "This news makes me sad.", hi: "यह खबर मुझे दुखी कर देती है।" }
        ]
      },
      {
        label: "4. किसी से काम करवाना",
        rule: "Make + person + V1",
        sentence: "He made me laugh.",
        hindi: "उसने मुझे हँसा दिया।",
        explanation: "जब किसी के कारण दूसरा व्यक्ति कोई काम करने के लिए मजबूर हो या उससे वह काम करवाया जाए, तब यह structure आता है।",
        moreExamples: [
          { en: "My teacher makes me study.", hi: "मेरे शिक्षक मुझसे पढ़ाई करवाते हैं।" },
          { en: "Don't make me wait.", hi: "मुझे इंतजार मत करवाओ।" }
        ]
      },
      {
        label: "5. पैसा कमाना",
        rule: "Make + money",
        sentence: "I make money online.",
        hindi: "मैं ऑनलाइन पैसे कमाता हूँ।",
        explanation: "अंग्रेजी में पैसा कमाने के लिए MAKE MONEY कहा जाता है।",
        moreExamples: [
          { en: "He makes good money.", hi: "वह अच्छी कमाई करता है।" },
          { en: "She wants to make money.", hi: "वह पैसे कमाना चाहती है।" }
        ]
      }
    ],
    subjectRules: [
      { subject: "I / You / We / They", rule: "make", example: "I make tea.", hindi: "मैं चाय बनाता हूँ।" },
      { subject: "He / She / It", rule: "makes", example: "She makes tea.", hindi: "वह चाय बनाती है।" },
      { subject: "Past – सभी Subjects", rule: "made", example: "We made a plan.", hindi: "हमने योजना बनाई।" }
    ],
    mistakes: [
      "I do a cake. ❌ → I make a cake. ✅",
      "She make tea. ❌ → She makes tea. ✅",
      "He made me to laugh. ❌ → He made me laugh. ✅"
    ],
    practiceInstruction: "इन वाक्यों को English में बनाइए।",
    questions: [
      { question: "मैं चाय बनाता हूँ।", answer: "I make tea." },
      { question: "तुम मुझे खुश कर देते हो।", answer: "You make me happy." },
      { question: "उसने एक गलती की।", answer: "He made a mistake." }
    ]
  },

  {
    slug: "would",
    title: "WOULD",
    category: "Daily Use Words",
    question: "WOULD का प्रयोग कहाँ-कहाँ होता है?",
    intro: "WOULD का प्रयोग विनम्रता से कुछ कहने, इच्छा बताने, कल्पना करने और अतीत की आदत बताने में होता है।",
    hindiMeaning: "करता, करता होता, करेंगे क्या, करना चाहूँगा, होता तो।",
    uses: [
      {
        label: "1. विनम्रता से कुछ माँगना",
        rule: "Would + subject + like + object?",
        sentence: "Would you like some tea?",
        hindi: "क्या आप चाय लेना चाहेंगे?",
        explanation: "किसी को विनम्रता से कुछ offer करने के लिए WOULD LIKE का प्रयोग होता है।",
        moreExamples: [
          { en: "Would you like coffee?", hi: "क्या आप कॉफी लेना चाहेंगे?" },
          { en: "Would you like to sit?", hi: "क्या आप बैठना चाहेंगे?" }
        ]
      },
      {
        label: "2. अपनी इच्छा बताना",
        rule: "Subject + would like to + V1",
        sentence: "I would like to learn English.",
        hindi: "मैं अंग्रेजी सीखना चाहूँगा।",
        explanation: "अपनी इच्छा को विनम्र तरीके से बताने के लिए WOULD LIKE TO का प्रयोग होता है।",
        moreExamples: [
          { en: "I would like to meet you.", hi: "मैं आपसे मिलना चाहूँगा।" },
          { en: "She would like to travel.", hi: "वह घूमना चाहेगी।" }
        ]
      },
      {
        label: "3. काल्पनिक स्थिति बताना",
        rule: "If + past simple, subject + would + V1",
        sentence: "If I had money, I would buy a car.",
        hindi: "अगर मेरे पास पैसे होते, तो मैं कार खरीदता।",
        explanation: "ऐसी स्थिति बताने के लिए जो अभी वास्तविक नहीं है या केवल कल्पना है, WOULD का प्रयोग होता है।",
        moreExamples: [
          { en: "I would help you if I could.", hi: "अगर मैं कर पाता तो तुम्हारी मदद करता।" },
          { en: "If I were rich, I would travel.", hi: "अगर मैं अमीर होता, तो घूमता।" }
        ]
      },
      {
        label: "4. अतीत की आदत बताना",
        rule: "Subject + would + V1",
        sentence: "I would play here as a child.",
        hindi: "बचपन में मैं यहाँ खेला करता था।",
        explanation: "अतीत में बार-बार होने वाली पुरानी आदत या काम बताने के लिए WOULD का प्रयोग कर सकते हैं।",
        moreExamples: [
          { en: "We would visit our village every summer.", hi: "हम हर गर्मी में अपने गाँव जाया करते थे।" },
          { en: "My grandfather would tell stories.", hi: "मेरे दादाजी कहानियाँ सुनाया करते थे।" }
        ]
      },
      {
        label: "5. किसी से विनम्र अनुरोध करना",
        rule: "Would + you + V1 + ...?",
        sentence: "Would you help me?",
        hindi: "क्या आप मेरी मदद करेंगे?",
        explanation: "किसी से विनम्रता से मदद या कोई काम करने के लिए पूछने में WOULD का प्रयोग होता है।",
        moreExamples: [
          { en: "Would you wait here?", hi: "क्या आप यहाँ इंतजार करेंगे?" },
          { en: "Would you please open the door?", hi: "क्या आप कृपया दरवाजा खोलेंगे?" }
        ]
      }
    ],
    subjectRules: [
      { subject: "I / You / We / They", rule: "would + V1", example: "I would help you.", hindi: "मैं तुम्हारी मदद करता।" },
      { subject: "He / She / It", rule: "would + V1", example: "She would help you.", hindi: "वह तुम्हारी मदद करती।" },
      { subject: "Negative – सभी Subjects", rule: "would not + V1", example: "He wouldn't come.", hindi: "वह नहीं आता।" },
      { subject: "Question", rule: "Would + subject + V1?", example: "Would you come?", hindi: "क्या तुम आओगे?" }
    ],
    mistakes: [
      "He would goes. ❌ → He would go. ✅",
      "I would to help you. ❌ → I would help you. ✅",
      "She would likes tea. ❌ → She would like tea. ✅"
    ],
    practiceInstruction: "इन वाक्यों को English में बनाइए।",
    questions: [
      { question: "मैं आपकी मदद करना चाहूँगा।", answer: "I would like to help you." },
      { question: "क्या आप चाय लेना चाहेंगे?", answer: "Would you like tea?" },
      { question: "अगर मेरे पास समय होता, तो मैं आता।", answer: "If I had time, I would come." }
    ]
  },

  {
    slug: "will",
    title: "WILL",
    category: "Daily Use Words",
    question: "WILL का प्रयोग कहाँ-कहाँ और कैसे होता है?",
    intro: "WILL का प्रयोग भविष्य के काम, वादा, तुरंत लिया गया फैसला और अनुमान बताने में होता है।",
    hindiMeaning: "गा, गी, गे; करेगा, करेगी, करेंगे।",
    uses: [
      {
        label: "1. भविष्य का काम बताना",
        rule: "Subject + will + V1",
        sentence: "I will call you tomorrow.",
        hindi: "मैं तुम्हें कल फोन करूँगा।",
        explanation: "भविष्य में होने वाले काम के लिए WILL का प्रयोग होता है।",
        moreExamples: [
          { en: "She will come tomorrow.", hi: "वह कल आएगी।" },
          { en: "They will play cricket.", hi: "वे क्रिकेट खेलेंगे।" }
        ]
      },
      {
        label: "2. वादा करना",
        rule: "Subject + will + V1",
        sentence: "I will help you.",
        hindi: "मैं तुम्हारी मदद करूँगा।",
        explanation: "जब किसी को भरोसा या वादा दिलाना हो, तब WILL का प्रयोग कर सकते हैं।",
        moreExamples: [
          { en: "I will never forget you.", hi: "मैं तुम्हें कभी नहीं भूलूँगा।" },
          { en: "I will be there.", hi: "मैं वहाँ जरूर रहूँगा।" }
        ]
      },
      {
        label: "3. तुरंत फैसला लेना",
        rule: "Subject + will + V1",
        sentence: "I will take it.",
        hindi: "मैं इसे ले लूँगा।",
        explanation: "बातचीत के दौरान उसी समय कोई फैसला लेने के लिए WILL का प्रयोग होता है।",
        moreExamples: [
          { en: "I will answer the phone.", hi: "मैं फोन उठा लूँगा।" },
          { en: "Okay, I will do it.", hi: "ठीक है, मैं यह कर दूँगा।" }
        ]
      },
      {
        label: "4. अनुमान लगाना",
        rule: "Subject + will + V1",
        sentence: "It will rain today.",
        hindi: "आज बारिश होगी।",
        explanation: "भविष्य के बारे में अनुमान या संभावना बताने के लिए WILL का प्रयोग होता है।",
        moreExamples: [
          { en: "He will be late.", hi: "उसे देर होगी।" },
          { en: "This will work.", hi: "यह काम करेगा।" }
        ]
      },
      {
        label: "5. सवाल पूछना",
        rule: "Will + subject + V1?",
        sentence: "Will you come tomorrow?",
        hindi: "क्या तुम कल आओगे?",
        explanation: "भविष्य के बारे में सवाल पूछने के लिए WILL को शुरुआत में लगाते हैं।",
        moreExamples: [
          { en: "Will she call me?", hi: "क्या वह मुझे फोन करेगी?" },
          { en: "Will they join us?", hi: "क्या वे हमारे साथ जुड़ेंगे?" }
        ]
      }
    ],
    subjectRules: [
      { subject: "I / You / We / They", rule: "will + V1", example: "I will go.", hindi: "मैं जाऊँगा।" },
      { subject: "He / She / It", rule: "will + V1", example: "She will go.", hindi: "वह जाएगी।" },
      { subject: "Negative – सभी Subjects", rule: "will not + V1", example: "He will not come.", hindi: "वह नहीं आएगा।" },
      { subject: "Question", rule: "Will + subject + V1?", example: "Will you help me?", hindi: "क्या तुम मेरी मदद करोगे?" }
    ],
    mistakes: [
      "He will goes. ❌ → He will go. ✅",
      "She wills come. ❌ → She will come. ✅",
      "I will to call you. ❌ → I will call you. ✅"
    ],
    practiceInstruction: "इन वाक्यों को English में बनाइए।",
    questions: [
      { question: "मैं कल आऊँगा।", answer: "I will come tomorrow." },
      { question: "क्या वह पढ़ेगी?", answer: "Will she study?" },
      { question: "वे नहीं आएँगे।", answer: "They will not come." }
    ]
  },

  {
    slug: "like",
    title: "LIKE",
    category: "Daily Use Words",
    question: "LIKE का प्रयोग किन-किन अर्थों में होता है?",
    intro: "LIKE का प्रयोग पसंद बताने, किसी चीज जैसा बताने और किसी के जैसा व्यवहार करने की बात कहने में होता है।",
    hindiMeaning: "पसंद करना, जैसा, की तरह, समान।",
    uses: [
      {
        label: "1. किसी चीज को पसंद करना",
        rule: "Subject + like/likes + noun",
        sentence: "I like tea.",
        hindi: "मुझे चाय पसंद है।",
        explanation: "अपनी पसंद बताने के लिए LIKE का प्रयोग होता है।",
        moreExamples: [
          { en: "I like music.", hi: "मुझे संगीत पसंद है।" },
          { en: "She likes dancing.", hi: "उसे नाचना पसंद है।" }
        ]
      },
      {
        label: "2. कोई काम करना पसंद करना",
        rule: "Like + verb-ing / Like + to + V1",
        sentence: "I like reading.",
        hindi: "मुझे पढ़ना पसंद है।",
        explanation: "किसी काम को पसंद करने के लिए LIKE के बाद verb-ing या to + V1 दोनों आ सकते हैं।",
        moreExamples: [
          { en: "He likes playing cricket.", hi: "उसे क्रिकेट खेलना पसंद है।" },
          { en: "I like to travel.", hi: "मुझे घूमना पसंद है।" }
        ]
      },
      {
        label: "3. किसी के जैसा",
        rule: "Like + noun/pronoun",
        sentence: "He looks like his father.",
        hindi: "वह अपने पिता जैसा दिखता है।",
        explanation: "दो लोगों या चीजों में समानता बताने के लिए LIKE का प्रयोग होता है।",
        moreExamples: [
          { en: "She sings like a professional.", hi: "वह एक पेशेवर की तरह गाती है।" },
          { en: "You look like your brother.", hi: "तुम अपने भाई जैसे दिखते हो।" }
        ]
      },
      {
        label: "4. विनम्रता से कुछ चाहना",
        rule: "Would like + noun / to + V1",
        sentence: "I would like some water.",
        hindi: "मुझे थोड़ा पानी चाहिए।",
        explanation: "कुछ चाहने की बात विनम्रता से कहने के लिए WOULD LIKE का प्रयोग होता है।",
        moreExamples: [
          { en: "I would like to talk to you.", hi: "मैं आपसे बात करना चाहूँगा।" },
          { en: "Would you like some tea?", hi: "क्या आप चाय लेना चाहेंगे?" }
        ]
      },
      {
        label: "5. किस तरह की चीज पसंद है पूछना",
        rule: "What kind of + noun + do/does + subject + like?",
        sentence: "What kind of music do you like?",
        hindi: "तुम्हें किस तरह का संगीत पसंद है?",
        explanation: "किसी की पसंद के बारे में सवाल पूछने के लिए इस structure का प्रयोग होता है।",
        moreExamples: [
          { en: "What food do you like?", hi: "तुम्हें कौन-सा खाना पसंद है?" },
          { en: "What does she like?", hi: "उसे क्या पसंद है?" }
        ]
      }
    ],
    subjectRules: [
      { subject: "I / You / We / They", rule: "like", example: "I like coffee.", hindi: "मुझे कॉफी पसंद है।" },
      { subject: "He / She / It", rule: "likes", example: "She likes coffee.", hindi: "उसे कॉफी पसंद है।" },
      { subject: "Past – सभी Subjects", rule: "liked", example: "I liked that movie.", hindi: "मुझे वह फिल्म पसंद आई।" },
      { subject: "Negative", rule: "don't/doesn't + like", example: "He doesn't like tea.", hindi: "उसे चाय पसंद नहीं है।" }
    ],
    mistakes: [
      "He like tea. ❌ → He likes tea. ✅",
      "I am like tea. ❌ → I like tea. ✅",
      "She doesn't likes coffee. ❌ → She doesn't like coffee. ✅"
    ],
    practiceInstruction: "इन वाक्यों को English में बनाइए।",
    questions: [
      { question: "मुझे क्रिकेट पसंद है।", answer: "I like cricket." },
      { question: "उसे चाय पसंद नहीं है।", answer: "She doesn't like tea." },
      { question: "तुम्हें क्या पसंद है?", answer: "What do you like?" }
    ]
  },

  {
    slug: "just",
    title: "JUST",
    category: "Daily Use Words",
    question: "JUST का प्रयोग कहाँ-कहाँ और कैसे होता है?",
    intro: "JUST का अर्थ situation के अनुसार बदलता है। कभी इसका अर्थ अभी-अभी, कभी सिर्फ और कभी बस या जरा होता है।",
    hindiMeaning: "अभी-अभी, सिर्फ, केवल, बस और जरा।",
    uses: [
      {
        label: "1. अभी-अभी कोई काम हुआ हो",
        rule: "Subject + have/has + just + V3",
        sentence: "I have just eaten.",
        hindi: "मैंने अभी-अभी खाना खाया है।",
        explanation: "जब कोई काम कुछ ही समय पहले पूरा हुआ हो, तब JUST का प्रयोग करते हैं।",
        moreExamples: [
          { en: "He has just arrived.", hi: "वह अभी-अभी पहुँचा है।" },
          { en: "She has just called me.", hi: "उसने अभी-अभी मुझे फोन किया है।" }
        ]
      },
      {
        label: "2. सिर्फ या केवल बताने के लिए",
        rule: "Subject + just + verb / बाकी sentence",
        sentence: "I just need water.",
        hindi: "मुझे सिर्फ पानी चाहिए।",
        explanation: "जब किसी चीज को केवल या सिर्फ बताना हो, तब JUST का प्रयोग होता है।",
        moreExamples: [
          { en: "I just want to talk.", hi: "मैं सिर्फ बात करना चाहता हूँ।" },
          { en: "She is just my friend.", hi: "वह सिर्फ मेरी दोस्त है।" }
        ]
      },
      {
        label: "3. बस या जरा कहने के लिए",
        rule: "Just + V1",
        sentence: "Just listen to me.",
        hindi: "बस मेरी बात सुनो।",
        explanation: "किसी से कुछ कहने या अनुरोध करने के लिए JUST का प्रयोग कर सकते हैं।",
        moreExamples: [
          { en: "Just wait here.", hi: "बस यहाँ इंतजार करो।" },
          { en: "Just try once.", hi: "बस एक बार कोशिश करो।" }
        ]
      },
      {
        label: "4. अभी कुछ समय पहले",
        rule: "Subject + just + V2",
        sentence: "I just called you.",
        hindi: "मैंने अभी-अभी तुम्हें फोन किया।",
        explanation: "बोलचाल की English में हाल ही में हुए काम के लिए Simple Past के साथ भी JUST आता है।",
        moreExamples: [
          { en: "She just left.", hi: "वह अभी-अभी गई।" },
          { en: "I just saw him.", hi: "मैंने उसे अभी-अभी देखा।" }
        ]
      },
      {
        label: "5. बिल्कुल सही या ठीक",
        rule: "Just + right / enough",
        sentence: "This is just right.",
        hindi: "यह बिल्कुल सही है।",
        explanation: "किसी चीज के बिल्कुल सही या उचित होने पर JUST का प्रयोग होता है।",
        moreExamples: [
          { en: "That's just enough.", hi: "यह बिल्कुल पर्याप्त है।" },
          { en: "You are just right.", hi: "तुम बिल्कुल सही हो।" }
        ]
      }
    ],
    subjectRules: [
      { subject: "I / You / We / They", rule: "have + just + V3", example: "I have just arrived.", hindi: "मैं अभी-अभी पहुँचा हूँ।" },
      { subject: "He / She / It", rule: "has + just + V3", example: "She has just arrived.", hindi: "वह अभी-अभी पहुँची है।" },
      { subject: "Simple Past – सभी Subjects", rule: "just + V2", example: "He just called me.", hindi: "उसने अभी-अभी मुझे फोन किया।" }
    ],
    mistakes: [
      "He have just arrived. ❌ → He has just arrived. ✅",
      "I has just eaten. ❌ → I have just eaten. ✅",
      "I just to want water. ❌ → I just want water. ✅"
    ],
    practiceInstruction: "इन हिंदी वाक्यों को English में बनाइए।",
    questions: [
      { question: "मैं अभी-अभी आया हूँ।", answer: "I have just arrived." },
      { question: "मुझे सिर्फ पानी चाहिए।", answer: "I just need water." },
      { question: "बस मेरी बात सुनो।", answer: "Just listen to me." }
    ]
  }
];

export default confusions;

export const getConfusionBySlug = (slug) =>
  confusions.find((item) => item.slug === slug);
