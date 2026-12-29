export type VocabWord = {
  word: string;
  meaning: string;
  phonetic?: string;
  audioUrl?: string;
};

export type ComprehensionQuestion = {
  question: string;
  answer: string;
  studentAnswer: string;
  explanationEn: string;
  explanationZh: string;
  tag: string;
};

export type FillBlank = {
  sentenceBefore: string;
  sentenceAfter: string;
  answer: string;
  studentAnswer: string;
  explanationEn: string;
  explanationZh: string;
};

export type Correction = {
  prompt: string;
  answer: string;
  studentAnswer: string;
  explanationEn: string;
  explanationZh: string;
  tag: string;
};

export type WordStudy = {
  word: string;
  collocations: string[];
  similar: string[];
  note: string;
};

export type Paper = {
  id: string;
  version: string;
  date: string;
  topic: string;
  title: string;
  words: VocabWord[];
  reading: string;
  readingAudioUrl?: string;
  questions: ComprehensionQuestion[];
  wordStudy: WordStudy[];
  blanks: FillBlank[];
  corrections: Correction[];
  creativePrompt: string;
  examples: { en: string; zh: string }[];
};

export const TARGET_PAPER_COUNT = 320;
export const WORDS_PER_PAPER = 10;

export const papers: Paper[] = [
  {
    id: "001",
    version: "v1",
    date: "2026-08-04",
    topic: "Travel & Daily Life",
    title: "English Vocabulary Practice: Travel & Daily Life",
    words: [
      { word: "journey", meaning: "旅程", phonetic: "/ˈdʒɜːrni/", audioUrl: "/audio/papers/001/words/journey.mp3" },
      { word: "delay", meaning: "延误", phonetic: "/dɪˈleɪ/", audioUrl: "/audio/papers/001/words/delay.mp3" },
      { word: "platform", meaning: "站台", phonetic: "/ˈplætfɔːrm/", audioUrl: "/audio/papers/001/words/platform.mp3" },
      { word: "luggage", meaning: "行李", phonetic: "/ˈlʌɡɪdʒ/", audioUrl: "/audio/papers/001/words/luggage.mp3" },
      { word: "ticket", meaning: "票", phonetic: "/ˈtɪkɪt/", audioUrl: "/audio/papers/001/words/ticket.mp3" },
      { word: "passenger", meaning: "乘客", phonetic: "/ˈpæsɪndʒər/", audioUrl: "/audio/papers/001/words/passenger.mp3" },
      { word: "comfortable", meaning: "舒适的", phonetic: "/ˈkʌmftərbəl/", audioUrl: "/audio/papers/001/words/comfortable.mp3" },
      { word: "crowded", meaning: "拥挤的", phonetic: "/ˈkraʊdɪd/", audioUrl: "/audio/papers/001/words/crowded.mp3" },
      { word: "arrive", meaning: "到达", phonetic: "/əˈraɪv/", audioUrl: "/audio/papers/001/words/arrive.mp3" },
      { word: "miss", meaning: "错过；想念", phonetic: "/mɪs/", audioUrl: "/audio/papers/001/words/miss.mp3" }
    ],
    reading:
      "Last Saturday, Anna took a train to visit her cousin. Her journey started early in the morning. When she got to the station, she checked her ticket and walked to platform 3. There were many passengers, and the train was very crowded. Anna had a small suitcase as her luggage, so it was easy to carry. The train had a short delay, but her seat was quite comfortable. In the end, she arrived at her cousin's town at 11:30. She was happy because she didn't miss lunch with her cousin.",
    readingAudioUrl: "/audio/papers/001/reading.mp3",
    questions: [
      {
        question: "Where was Anna going?",
        answer: "She was going to visit her cousin.",
        studentAnswer: "She was going to the station.",
        explanationEn: "The station was only the place where she took the train. Her real purpose was to visit her cousin.",
        explanationZh: "station 只是她坐火车的地点，不是她出行的真正目的。她真正要去看望 cousin。",
        tag: "Reading detail"
      },
      {
        question: "Why was her luggage easy to carry?",
        answer: "Because she only had a small suitcase.",
        studentAnswer: "Because she had a small suitcase.",
        explanationEn: "This answer is acceptable. It catches the reason from the story.",
        explanationZh: "这个答案可以接受，抓住了原文中的原因。",
        tag: "Good answer"
      },
      {
        question: "What problem happened before or during the trip?",
        answer: "The train had a short delay.",
        studentAnswer: "There were many passengers and the train had a short delay.",
        explanationEn: "This is partly correct, but delay is the clearer travel problem.",
        explanationZh: "这个答案部分正确，但题目问 problem，最明确的问题是 delay。",
        tag: "Focus"
      },
      {
        question: "Did Anna arrive too late for lunch?",
        answer: "No, she didn't. She arrived in time for lunch.",
        studentAnswer: "Yes, she missed lunch.",
        explanationEn: "The text says she didn't miss lunch, so the answer should be negative.",
        explanationZh: "原文说 she didn't miss lunch，说明她没有错过午餐，所以回答应该是否定。",
        tag: "Negative detail"
      },
      {
        question: "Which word in the story means \"many people in one place\"?",
        answer: "crowded",
        studentAnswer: "comfortable",
        explanationEn: "Comfortable means pleasant to sit in, wear, or use. Crowded means full of people.",
        explanationZh: "comfortable 表示“舒服的”；crowded 才表示“人很多、拥挤的”。",
        tag: "Meaning"
      }
    ],
    wordStudy: [
      {
        word: "journey",
        collocations: ["a long journey", "a train journey", "start a journey", "make a journey"],
        similar: ["trip", "travel"],
        note: "journey focuses on the process of going from one place to another; trip often means a visit or journey with a return."
      },
      {
        word: "delay",
        collocations: ["a short delay", "a long delay", "flight delay", "train delay"],
        similar: ["wait", "hold-up"],
        note: "delay is a noun or verb for something happening later than planned; late is an adjective."
      },
      {
        word: "comfortable",
        collocations: ["a comfortable seat", "comfortable clothes", "feel comfortable"],
        similar: ["relaxed", "cosy"],
        note: "comfortable means pleasant; convenient means easy or useful; confident means sure about yourself."
      }
    ],
    blanks: [
      { sentenceBefore: "The train was full of people, so it was very", sentenceAfter: ".", answer: "crowded", studentAnswer: "comfortable", explanationEn: "Full of people means crowded.", explanationZh: "“满是人、人很多”要用 crowded。" },
      { sentenceBefore: "We had a two-hour", sentenceAfter: "because of bad weather.", answer: "delay", studentAnswer: "late", explanationEn: "Use the noun delay after two-hour.", explanationZh: "two-hour 后面需要名词 delay；late 是形容词。" },
      { sentenceBefore: "This chair is very", sentenceAfter: ". I can sit here all afternoon.", answer: "comfortable", studentAnswer: "convenient", explanationEn: "A chair feels comfortable.", explanationZh: "椅子坐起来“舒服”是 comfortable。" },
      { sentenceBefore: "My school is near my home, so it is very", sentenceAfter: "for me.", answer: "convenient", studentAnswer: "comfortable", explanationEn: "Living near school is convenient.", explanationZh: "学校离家近是“方便”，不是“舒服”。" },
      { sentenceBefore: "There were about 200", sentenceAfter: "on the plane.", answer: "passengers", studentAnswer: "passengers", explanationEn: "Passengers are people travelling in a vehicle.", explanationZh: "passengers 是乘客。" },
      { sentenceBefore: "I only took one bag, so I didn't have much", sentenceAfter: ".", answer: "luggage", studentAnswer: "luggages", explanationEn: "Luggage is usually uncountable.", explanationZh: "luggage 通常不可数，不加 -s。" },
      { sentenceBefore: "Our", sentenceAfter: "from Beijing to Shanghai took five hours.", answer: "journey", studentAnswer: "trip", explanationEn: "This sentence focuses on the travelling process.", explanationZh: "这里强调路上的过程，用 journey 更自然。" },
      { sentenceBefore: "We went on a school", sentenceAfter: "to the museum.", answer: "trip", studentAnswer: "journey", explanationEn: "School trip is a common collocation.", explanationZh: "school trip 是常见固定搭配。" },
      { sentenceBefore: "I like to", sentenceAfter: "by train.", answer: "travel", studentAnswer: "journey", explanationEn: "After like to, use a verb.", explanationZh: "like to 后面要接动词 travel。" },
      { sentenceBefore: "I was", sentenceAfter: "for class because I missed the bus.", answer: "late", studentAnswer: "delay", explanationEn: "Be late for class is the natural phrase.", explanationZh: "be late for class 是自然搭配。" }
    ],
    corrections: [
      { prompt: "The seat is very convenient, so I can sleep well.", answer: "The seat is very comfortable, so I can sleep well.", studentAnswer: "The seat is very confident, so I can sleep well.", explanationEn: "Confident describes a person; comfortable describes a seat.", explanationZh: "confident 描述“人自信”；comfortable 描述座位舒服。", tag: "Word choice" },
      { prompt: "We made a travel to London last summer.", answer: "We made a trip to London last summer.", studentAnswer: "We made a journey to London last summer.", explanationEn: "Make a trip is natural. Travel is usually a verb or uncountable noun.", explanationZh: "make a trip 是自然搭配；travel 常作动词或不可数名词。", tag: "Collocation" },
      { prompt: "There was a late, so the train arrived at 9:00.", answer: "There was a delay, so the train arrived at 9:00.", studentAnswer: "There was a wait, so the train arrived at 9:00.", explanationEn: "A delay is the reason a train or flight is later than planned.", explanationZh: "delay 表示火车、飞机等比计划时间晚。", tag: "Meaning" },
      { prompt: "My luggage are very heavy.", answer: "My luggage is very heavy.", studentAnswer: "My luggage are very heavy.", explanationEn: "Luggage is uncountable, so use is.", explanationZh: "luggage 不可数，所以谓语用 is。", tag: "Grammar" },
      { prompt: "The platform was comfortable because there were too many people.", answer: "The platform was crowded because there were too many people.", studentAnswer: "The platform was convenient because there were too many people.", explanationEn: "Too many people makes a place crowded.", explanationZh: "人太多会让一个地方 crowded。", tag: "Meaning" }
    ],
    creativePrompt: "Use five words from today's list to retell Anna's trip in three sentences.",
    examples: [
      { en: "The journey was long, but the view from the train was beautiful.", zh: "这段旅程很长，但是火车上的风景很美。" },
      { en: "Our flight had a delay because of heavy rain.", zh: "因为大雨，我们的航班延误了。" },
      { en: "The bus was crowded, so I had to stand.", zh: "公交车很拥挤，所以我只好站着。" }
    ]
  },
  {
    id: "002",
    version: "v2",
    date: "2026-08-09",
    topic: "Environment & Daily Choices",
    title: "English Daily Vocabulary: Environment & Daily Choices",
    words: [
      { word: "environment", meaning: "环境", phonetic: "/ɪnˈvaɪrənmənt/", audioUrl: "/audio/papers/002/words/environment.mp3" },
      { word: "recycle", meaning: "回收利用", phonetic: "/ˌriːˈsaɪkəl/", audioUrl: "/audio/papers/002/words/recycle.mp3" },
      { word: "pollution", meaning: "污染", phonetic: "/pəˈluːʃən/", audioUrl: "/audio/papers/002/words/pollution.mp3" },
      { word: "protect", meaning: "保护", phonetic: "/prəˈtekt/", audioUrl: "/audio/papers/002/words/protect.mp3" },
      { word: "waste", meaning: "浪费；废弃物", phonetic: "/weɪst/", audioUrl: "/audio/papers/002/words/waste.mp3" },
      { word: "energy", meaning: "能源；精力", phonetic: "/ˈenərdʒi/", audioUrl: "/audio/papers/002/words/energy.mp3" },
      { word: "local", meaning: "当地的", phonetic: "/ˈloʊkəl/", audioUrl: "/audio/papers/002/words/local.mp3" },
      { word: "reduce", meaning: "减少", phonetic: "/rɪˈduːs/", audioUrl: "/audio/papers/002/words/reduce.mp3" },
      { word: "plastic", meaning: "塑料；塑料的", phonetic: "/ˈplæstɪk/", audioUrl: "/audio/papers/002/words/plastic.mp3" },
      { word: "habit", meaning: "习惯", phonetic: "/ˈhæbɪt/", audioUrl: "/audio/papers/002/words/habit.mp3" }
    ],
    reading:
      "Mia's class started a project about the environment. Their teacher asked them to protect their town by changing one daily habit. Mia decided to use less plastic and always carry a bottle from home. Her friend Leo tried to recycle paper and cans. The students also wanted to reduce food waste at lunch. A local shop helped them by putting up posters about pollution. After one month, the class saved water and energy, and they felt proud of their small changes.",
    readingAudioUrl: "/audio/papers/002/reading.mp3",
    questions: [
      { question: "What was Mia's class project about?", answer: "It was about the environment.", studentAnswer: "It was about the local shop.", explanationEn: "The local shop only helped with posters. The main project was about the environment.", explanationZh: "local shop 只是帮忙贴海报，不是项目主题。项目主题是 environment。", tag: "Reading detail" },
      { question: "What daily habit did Mia change?", answer: "She used less plastic and carried a bottle from home.", studentAnswer: "She recycled paper and cans.", explanationEn: "Leo recycled paper and cans. Mia used less plastic and carried a bottle.", explanationZh: "这里混淆了人物。Leo 回收纸和罐子；Mia 少用塑料并自带水瓶。", tag: "Who did it?" },
      { question: "What did Leo try to recycle?", answer: "He tried to recycle paper and cans.", studentAnswer: "He tried to recycle plastic bags.", explanationEn: "The story says Leo recycled paper and cans.", explanationZh: "原文说 Leo 回收 paper and cans。", tag: "Reading detail" },
      { question: "Why did the local shop put up posters?", answer: "To tell people about pollution.", studentAnswer: "Because it wanted to sell bottles.", explanationEn: "The posters were about pollution, not selling bottles.", explanationZh: "海报内容是 pollution，不是卖瓶子。", tag: "Inference" },
      { question: "Which word means \"make something smaller or less\"?", answer: "reduce", studentAnswer: "protect", explanationEn: "Protect means keep safe. Reduce means make something smaller or less.", explanationZh: "protect 是“保护”；reduce 才是“减少”。", tag: "Meaning" }
    ],
    wordStudy: [
      { word: "protect", collocations: ["protect the environment", "protect animals", "protect someone from danger"], similar: ["save", "guard"], note: "protect means keep something safe; save can mean stop something from being lost or wasted." },
      { word: "reduce", collocations: ["reduce waste", "reduce pollution", "reduce the price"], similar: ["cut", "lower", "decrease"], note: "reduce means make something less; recycle means use something again in a new way." },
      { word: "waste", collocations: ["food waste", "plastic waste", "waste time", "waste money"], similar: ["rubbish", "trash"], note: "waste can be a noun or a verb." }
    ],
    blanks: [
      { sentenceBefore: "We should turn off lights to save", sentenceAfter: ".", answer: "energy", studentAnswer: "environment", explanationEn: "Turn off lights to save energy.", explanationZh: "关灯是为了节约 energy 能源。" },
      { sentenceBefore: "The river is dirty because of", sentenceAfter: ".", answer: "pollution", studentAnswer: "waste", explanationEn: "A dirty river is often caused by pollution.", explanationZh: "河水脏通常是因为 pollution 污染。" },
      { sentenceBefore: "Please don't", sentenceAfter: "food. Take only what you can eat.", answer: "waste", studentAnswer: "reduce", explanationEn: "Do not waste food means do not use food badly.", explanationZh: "waste food 是“浪费食物”。" },
      { sentenceBefore: "My family tries to", sentenceAfter: "paper and bottles.", answer: "recycle", studentAnswer: "protect", explanationEn: "Paper and bottles can be recycled.", explanationZh: "纸和瓶子可以 recycle 回收利用。" },
      { sentenceBefore: "Walking to school can help", sentenceAfter: "air pollution.", answer: "reduce", studentAnswer: "recycle", explanationEn: "Walking can reduce air pollution.", explanationZh: "步行可以 reduce 减少空气污染。" },
      { sentenceBefore: "This bag is made of", sentenceAfter: ".", answer: "plastic", studentAnswer: "pollution", explanationEn: "A bag can be made of plastic.", explanationZh: "袋子的材质可以是 plastic 塑料。" },
      { sentenceBefore: "The students want to", sentenceAfter: "animals in the park.", answer: "protect", studentAnswer: "save", explanationEn: "Protect animals is a common phrase.", explanationZh: "protect animals 是常见搭配。" },
      { sentenceBefore: "A", sentenceAfter: "farmer sells vegetables near our home.", answer: "local", studentAnswer: "location", explanationEn: "Local is an adjective before farmer.", explanationZh: "local 是形容词，表示“当地的”。" },
      { sentenceBefore: "Brushing your teeth twice a day is a good", sentenceAfter: ".", answer: "habit", studentAnswer: "custom", explanationEn: "A habit is something one person often does.", explanationZh: "habit 是个人习惯；custom 更像群体或文化习俗。" },
      { sentenceBefore: "Everyone can do something to help the", sentenceAfter: ".", answer: "environment", studentAnswer: "energy", explanationEn: "Help the environment is the natural phrase.", explanationZh: "help the environment 是自然表达。" }
    ],
    corrections: [
      { prompt: "We should recycle the environment by using less plastic.", answer: "We should protect the environment by using less plastic.", studentAnswer: "We should recycle the environment by using less plastic.", explanationEn: "Protect the environment is natural; recycle the environment is not.", explanationZh: "自然搭配是 protect the environment，不是 recycle the environment。", tag: "Collocation" },
      { prompt: "There is too many pollution in the city.", answer: "There is too much pollution in the city.", studentAnswer: "There is too many pollution in the city.", explanationEn: "Pollution is uncountable, so use much.", explanationZh: "pollution 不可数，所以用 much，不用 many。", tag: "Grammar" },
      { prompt: "Please reduce this bottle after you drink the water.", answer: "Please recycle this bottle after you drink the water.", studentAnswer: "Please reduce this bottle after you drink the water.", explanationEn: "A bottle can be recycled. Reduce means make less.", explanationZh: "瓶子可以 recycle；reduce 是“减少”。", tag: "Meaning" },
      { prompt: "It is a good custom to turn off the lights.", answer: "It is a good habit to turn off the lights.", studentAnswer: "It is a good custom to turn off the lights.", explanationEn: "Habit is personal. Custom is cultural or social.", explanationZh: "habit 是个人习惯；custom 是习俗。", tag: "Word choice" },
      { prompt: "The local shop is near of my school.", answer: "The local shop is near my school.", studentAnswer: "The local shop is near of my school.", explanationEn: "Near is followed directly by a noun.", explanationZh: "near 后面直接接名词，不需要 of。", tag: "Preposition" }
    ],
    creativePrompt: "Use at least four words from today's list. Write two sentences about one small change you can make this week.",
    examples: [
      { en: "We should protect the environment in small ways every day.", zh: "我们应该每天用小行动保护环境。" },
      { en: "A good habit can reduce waste.", zh: "一个好习惯可以减少浪费。" },
      { en: "Plastic pollution is a serious problem.", zh: "塑料污染是一个严重问题。" }
    ]
  },
  {
    id: "003",
    version: "v3",
    date: "2026-08-10",
    topic: "Health & Doctor Visit",
    title: "English Daily Vocabulary: Health & Doctor Visit",
    words: [
      { word: "appointment", meaning: "预约", phonetic: "/əˈpɔɪntmənt/", audioUrl: "/audio/papers/003/words/appointment.mp3" },
      { word: "medicine", meaning: "药", phonetic: "/ˈmedɪsən/", audioUrl: "/audio/papers/003/words/medicine.mp3" },
      { word: "temperature", meaning: "体温；温度", phonetic: "/ˈtemprətʃər/", audioUrl: "/audio/papers/003/words/temperature.mp3" },
      { word: "headache", meaning: "头痛", phonetic: "/ˈhedeɪk/", audioUrl: "/audio/papers/003/words/headache.mp3" },
      { word: "stomachache", meaning: "胃痛", phonetic: "/ˈstʌməkˌeɪk/", audioUrl: "/audio/papers/003/words/stomachache.mp3" },
      { word: "healthy", meaning: "健康的", phonetic: "/ˈhelθi/", audioUrl: "/audio/papers/003/words/healthy.mp3" },
      { word: "exercise", meaning: "锻炼；练习", phonetic: "/ˈeksərsaɪz/", audioUrl: "/audio/papers/003/words/exercise.mp3" },
      { word: "patient", meaning: "病人；有耐心的", phonetic: "/ˈpeɪʃənt/", audioUrl: "/audio/papers/003/words/patient.mp3" },
      { word: "recover", meaning: "康复", phonetic: "/rɪˈkʌvər/", audioUrl: "/audio/papers/003/words/recover.mp3" },
      { word: "advice", meaning: "建议", phonetic: "/ədˈvaɪs/", audioUrl: "/audio/papers/003/words/advice.mp3" }
    ],
    reading:
      "Lily had a headache and a stomachache on Monday morning, so her mother made an appointment with a doctor. At the clinic, the nurse checked Lily's temperature and asked her to sit with another patient. The doctor said Lily did not need strong medicine, but she should rest and drink warm water. He also gave her advice about sleep, food, and light exercise. Lily wanted to recover quickly, so she followed the doctor's words. After three days, she felt healthy again and went back to school.",
    readingAudioUrl: "/audio/papers/003/reading.mp3",
    questions: [
      { question: "Why did Lily's mother make an appointment?", answer: "Because Lily had a headache and a stomachache.", studentAnswer: "Because Lily wanted to do exercise.", explanationEn: "The first sentence gives the reason: Lily had a headache and a stomachache.", explanationZh: "第一句说明原因：Lily 头痛并且胃痛。", tag: "Reason" },
      { question: "What did the nurse check?", answer: "The nurse checked Lily's temperature.", studentAnswer: "The nurse checked Lily's medicine.", explanationEn: "The text says the nurse checked Lily's temperature.", explanationZh: "原文说护士检查了 Lily 的 temperature 体温。", tag: "Reading detail" },
      { question: "Did Lily need strong medicine?", answer: "No, she did not need strong medicine.", studentAnswer: "Yes, she needed strong medicine.", explanationEn: "The doctor said she did not need strong medicine.", explanationZh: "医生说她不需要 strong medicine。", tag: "Negative detail" },
      { question: "What advice did the doctor give?", answer: "He gave advice about sleep, food, and light exercise.", studentAnswer: "He gave advice about school homework.", explanationEn: "The doctor's advice was about sleep, food, and light exercise.", explanationZh: "医生的 advice 是关于睡眠、饮食和轻度锻炼。", tag: "Advice" },
      { question: "Which word means \"get well again\"?", answer: "recover", studentAnswer: "patient", explanationEn: "Recover means get well again. Patient means a sick person or someone who can wait calmly.", explanationZh: "recover 表示康复；patient 可以表示病人或有耐心的。", tag: "Meaning" }
    ],
    wordStudy: [
      { word: "advice", collocations: ["give advice", "take advice", "a piece of advice"], similar: ["suggestion", "tip"], note: "advice is uncountable, so say a piece of advice, not an advice." },
      { word: "medicine", collocations: ["take medicine", "strong medicine", "cold medicine"], similar: ["pill", "drug"], note: "medicine is often uncountable when it means something you take to feel better." },
      { word: "patient", collocations: ["a hospital patient", "be patient with someone", "patient care"], similar: ["sick person", "calm"], note: "patient can be a noun meaning a sick person, or an adjective meaning able to wait calmly." }
    ],
    blanks: [
      { sentenceBefore: "I have a doctor's", sentenceAfter: "at three o'clock.", answer: "appointment", studentAnswer: "advice", explanationEn: "A doctor's appointment is a planned time to see a doctor.", explanationZh: "doctor's appointment 表示预约好的看医生时间。" },
      { sentenceBefore: "You should take this", sentenceAfter: "after dinner.", answer: "medicine", studentAnswer: "temperature", explanationEn: "Take medicine is the natural phrase.", explanationZh: "take medicine 是常见搭配，表示吃药。" },
      { sentenceBefore: "The nurse checked my", sentenceAfter: "because I felt hot.", answer: "temperature", studentAnswer: "headache", explanationEn: "When someone feels hot, a nurse may check temperature.", explanationZh: "感觉发热时，护士会检查 temperature 体温。" },
      { sentenceBefore: "My head hurts. I have a", sentenceAfter: ".", answer: "headache", studentAnswer: "stomachache", explanationEn: "If your head hurts, you have a headache.", explanationZh: "头疼就是 headache。" },
      { sentenceBefore: "My stomach hurts. I have a", sentenceAfter: ".", answer: "stomachache", studentAnswer: "headache", explanationEn: "If your stomach hurts, you have a stomachache.", explanationZh: "胃或肚子疼是 stomachache。" },
      { sentenceBefore: "Sleep and good food help children stay", sentenceAfter: ".", answer: "healthy", studentAnswer: "patient", explanationEn: "Stay healthy means keep well.", explanationZh: "stay healthy 表示保持健康。" },
      { sentenceBefore: "Walking is light", sentenceAfter: "for many people.", answer: "exercise", studentAnswer: "medicine", explanationEn: "Walking is a kind of exercise.", explanationZh: "walking 是一种 exercise 锻炼。" },
      { sentenceBefore: "The doctor spoke to each", sentenceAfter: "carefully.", answer: "patient", studentAnswer: "appointment", explanationEn: "A patient is a person who is ill and sees a doctor.", explanationZh: "patient 作名词时表示病人。" },
      { sentenceBefore: "It took Lily three days to", sentenceAfter: "from her illness.", answer: "recover", studentAnswer: "exercise", explanationEn: "Recover from an illness means get well again.", explanationZh: "recover from an illness 表示从疾病中康复。" },
      { sentenceBefore: "The doctor gave us useful", sentenceAfter: "about sleep.", answer: "advice", studentAnswer: "advices", explanationEn: "Advice is uncountable, so do not add s.", explanationZh: "advice 不可数，不能加 s。" }
    ],
    corrections: [
      { prompt: "My teacher gave me an advice.", answer: "My teacher gave me a piece of advice.", studentAnswer: "My teacher gave me an advice.", explanationEn: "Advice is uncountable, so use a piece of advice.", explanationZh: "advice 不可数，常说 a piece of advice。", tag: "Grammar" },
      { prompt: "She took her temperature to the doctor.", answer: "She took her medicine to the doctor.", studentAnswer: "She took her temperature to the doctor.", explanationEn: "You take medicine. A nurse or doctor checks your temperature.", explanationZh: "take medicine 表示吃药；check temperature 表示量体温。", tag: "Collocation" },
      { prompt: "He has a stomachache in his head.", answer: "He has a headache.", studentAnswer: "He has a stomachache in his head.", explanationEn: "A headache is pain in the head. A stomachache is pain in the stomach.", explanationZh: "headache 是头痛；stomachache 是胃痛/肚子痛。", tag: "Meaning" },
      { prompt: "The patient was very patience.", answer: "The patient was very patient.", studentAnswer: "The patient was very patience.", explanationEn: "Patient can be a noun or adjective. Patience is the noun for the quality.", explanationZh: "patient 可作病人或有耐心的；patience 是“耐心”这个名词。", tag: "Word form" },
      { prompt: "I hope you recover your cold soon.", answer: "I hope you recover from your cold soon.", studentAnswer: "I hope you recover your cold soon.", explanationEn: "Use recover from an illness.", explanationZh: "表示从疾病中康复要用 recover from。", tag: "Preposition" }
    ],
    creativePrompt: "Use five words from today's list to write a short message to a classmate who is ill.",
    examples: [
      { en: "I have a doctor's appointment this afternoon.", zh: "我今天下午有一个医生预约。" },
      { en: "The nurse checked my temperature before I saw the doctor.", zh: "看医生前，护士给我量了体温。" },
      { en: "Good advice and light exercise can help you recover.", zh: "好的建议和轻度锻炼可以帮助你康复。" }
    ]
  },
  {
    id: "004",
    version: "v4",
    date: "2026-08-26",
    topic: "School & Study",
    title: "English Daily Vocabulary: School & Study",
    words: [
      { word: "subject", meaning: "学科；主题", phonetic: "/ˈsʌbdʒekt/", audioUrl: "/audio/papers/004/words/subject.mp3" },
      { word: "improve", meaning: "提高；改善", phonetic: "/ɪmˈpruːv/", audioUrl: "/audio/papers/004/words/improve.mp3" },
      { word: "exam", meaning: "考试", phonetic: "/ɪɡˈzæm/", audioUrl: "/audio/papers/004/words/exam.mp3" },
      { word: "mark", meaning: "分数；标记", phonetic: "/mɑːrk/", audioUrl: "/audio/papers/004/words/mark.mp3" },
      { word: "explain", meaning: "解释", phonetic: "/ɪkˈspleɪn/", audioUrl: "/audio/papers/004/words/explain.mp3" },
      { word: "practise", meaning: "练习", phonetic: "/ˈpræktɪs/", audioUrl: "/audio/papers/004/words/practise.mp3" },
      { word: "mistake", meaning: "错误", phonetic: "/mɪˈsteɪk/", audioUrl: "/audio/papers/004/words/mistake.mp3" },
      { word: "course", meaning: "课程", phonetic: "/kɔːrs/", audioUrl: "/audio/papers/004/words/course.mp3" },
      { word: "result", meaning: "结果；成绩", phonetic: "/rɪˈzʌlt/", audioUrl: "/audio/papers/004/words/result.mp3" },
      { word: "homework", meaning: "家庭作业", phonetic: "/ˈhoʊmwɜːrk/", audioUrl: "/audio/papers/004/words/homework.mp3" }
    ],
    reading:
      "Nina wanted to improve her English before an important exam. Her favourite subject was science, but English felt difficult. Her teacher asked her to join a short course after school and practise reading for twenty minutes every day. Nina did her homework carefully and wrote down each mistake in a small notebook. When she did not understand a sentence, she asked the teacher to explain it again. At the end of the month, Nina's mark was higher, and her result made her feel proud.",
    readingAudioUrl: "/audio/papers/004/reading.mp3",
    questions: [
      { question: "Why did Nina want to improve her English?", answer: "Because she had an important exam.", studentAnswer: "Because science was her favourite subject.", explanationEn: "Science was her favourite subject, but the reason she improved English was the important exam.", explanationZh: "science 是她喜欢的学科，但她提高英语的原因是 important exam。", tag: "Reason" },
      { question: "What course did Nina join?", answer: "She joined a short course after school.", studentAnswer: "She joined a science course before school.", explanationEn: "The text says she joined a short course after school.", explanationZh: "原文说她参加了 after school 的 short course。", tag: "Reading detail" },
      { question: "How long did Nina practise reading every day?", answer: "She practised reading for twenty minutes every day.", studentAnswer: "She practised reading for ten minutes every day.", explanationEn: "The exact detail is twenty minutes every day.", explanationZh: "这里要抓具体信息：每天 twenty minutes。", tag: "Exact detail" },
      { question: "What did Nina write in her small notebook?", answer: "She wrote down each mistake.", studentAnswer: "She wrote down each mark.", explanationEn: "She used the notebook to record mistakes, not marks.", explanationZh: "小本子记录的是 mistake 错误，不是 mark 分数。", tag: "Who/what" },
      { question: "Which word means \"make something better\"?", answer: "improve", studentAnswer: "explain", explanationEn: "Improve means make something better. Explain means make something clear.", explanationZh: "improve 是提高、改善；explain 是解释清楚。", tag: "Meaning" }
    ],
    wordStudy: [
      { word: "improve", collocations: ["improve English", "improve a mark", "improve quickly"], similar: ["get better", "develop"], note: "improve means become better or make something better; it is not the same as practise." },
      { word: "explain", collocations: ["explain a sentence", "explain the answer", "explain something to someone"], similar: ["describe", "show"], note: "explain focuses on making ideas clear; describe focuses on saying what something is like." },
      { word: "mark", collocations: ["get a good mark", "a high mark", "full marks"], similar: ["score", "grade"], note: "mark can mean a score in school, or a sign on paper." }
    ],
    blanks: [
      { sentenceBefore: "Maths is my favourite", sentenceAfter: "at school.", answer: "subject", studentAnswer: "course", explanationEn: "A school subject is an area like maths, English, or science.", explanationZh: "maths/English/science 这类学科用 subject。" },
      { sentenceBefore: "I want to", sentenceAfter: "my reading this month.", answer: "improve", studentAnswer: "explain", explanationEn: "Improve reading means make reading better.", explanationZh: "improve reading 表示提高阅读能力。" },
      { sentenceBefore: "We have an English", sentenceAfter: "on Friday.", answer: "exam", studentAnswer: "mark", explanationEn: "Have an exam is the natural phrase.", explanationZh: "have an exam 表示有一场考试。" },
      { sentenceBefore: "Lucy got a high", sentenceAfter: "in the test.", answer: "mark", studentAnswer: "result", explanationEn: "A high mark means a good score.", explanationZh: "high mark 表示高分。" },
      { sentenceBefore: "Can you", sentenceAfter: "this word to me?", answer: "explain", studentAnswer: "subject", explanationEn: "Explain something to someone is the correct pattern.", explanationZh: "explain something to someone 表示向某人解释某事。" },
      { sentenceBefore: "You need to", sentenceAfter: "speaking every day.", answer: "practise", studentAnswer: "improve", explanationEn: "Practise speaking means do speaking again and again.", explanationZh: "practise speaking 表示反复练习口语。" },
      { sentenceBefore: "I made one spelling", sentenceAfter: "in my homework.", answer: "mistake", studentAnswer: "mark", explanationEn: "Make a mistake is a fixed phrase.", explanationZh: "make a mistake 是固定搭配，表示犯错。" },
      { sentenceBefore: "This online", sentenceAfter: "helps students learn English.", answer: "course", studentAnswer: "subject", explanationEn: "An online course is a set of lessons.", explanationZh: "online course 是在线课程。" },
      { sentenceBefore: "The test", sentenceAfter: "was better than last time.", answer: "result", studentAnswer: "exam", explanationEn: "Result means what you get after a test or action.", explanationZh: "result 表示考试或行动后的结果。" },
      { sentenceBefore: "I finished my English", sentenceAfter: "before dinner.", answer: "homework", studentAnswer: "course", explanationEn: "Finish homework is the natural phrase.", explanationZh: "finish homework 表示完成作业。" }
    ],
    corrections: [
      { prompt: "I want to explain my English this year.", answer: "I want to improve my English this year.", studentAnswer: "I want to explain my English this year.", explanationEn: "Improve English means make your English better. Explain English means tell someone about English.", explanationZh: "improve English 是提高英语；explain English 是解释英语这个内容。", tag: "Word choice" },
      { prompt: "She got a good result in one question.", answer: "She got a good mark in one question.", studentAnswer: "She got a good result in one question.", explanationEn: "For a score on a question or test, mark is more natural.", explanationZh: "具体分数更常用 mark；result 更偏整体结果。", tag: "Meaning" },
      { prompt: "Please explain me this sentence.", answer: "Please explain this sentence to me.", studentAnswer: "Please explain me this sentence.", explanationEn: "Use explain something to someone.", explanationZh: "explain 的结构是 explain something to someone。", tag: "Grammar" },
      { prompt: "I made a wrong in my homework.", answer: "I made a mistake in my homework.", studentAnswer: "I made a wrong in my homework.", explanationEn: "Mistake is the noun. Wrong is usually an adjective.", explanationZh: "mistake 是名词；wrong 通常是形容词。", tag: "Word form" },
      { prompt: "He practised to read for twenty minutes.", answer: "He practised reading for twenty minutes.", studentAnswer: "He practised to read for twenty minutes.", explanationEn: "After practise, use the -ing form: practise reading.", explanationZh: "practise 后面常接动名词：practise reading。", tag: "Verb pattern" }
    ],
    creativePrompt: "Use five words from today's list to write a two-sentence study plan for this week.",
    examples: [
      { en: "I want to improve my exam result by doing homework carefully.", zh: "我想通过认真做作业来提高考试成绩。" },
      { en: "The teacher explained my mistake after class.", zh: "老师课后解释了我的错误。" },
      { en: "This course helps me practise English every day.", zh: "这门课程帮助我每天练习英语。" }
    ]
  },
  {
    id: "005",
    version: "v5",
    date: "2026-09-05",
    topic: "Food & Shopping",
    title: "English Daily Vocabulary: Food & Shopping",
    words: [
      { word: "customer", meaning: "客户；顾客", phonetic: "/ˈkʌstəmər/", audioUrl: "/audio/papers/005/words/customer.mp3" },
      { word: "receipt", meaning: "收据", phonetic: "/rɪˈsiːt/", audioUrl: "/audio/papers/005/words/receipt.mp3" },
      { word: "price", meaning: "价格", phonetic: "/praɪs/", audioUrl: "/audio/papers/005/words/price.mp3" },
      { word: "discount", meaning: "折扣", phonetic: "/ˈdɪskaʊnt/", audioUrl: "/audio/papers/005/words/discount.mp3" },
      { word: "fresh", meaning: "新鲜的", phonetic: "/freʃ/", audioUrl: "/audio/papers/005/words/fresh.mp3" },
      { word: "order", meaning: "点餐；订购", phonetic: "/ˈɔːrdər/", audioUrl: "/audio/papers/005/words/order.mp3" },
      { word: "menu", meaning: "菜单", phonetic: "/ˈmenjuː/", audioUrl: "/audio/papers/005/words/menu.mp3" },
      { word: "choose", meaning: "选择", phonetic: "/tʃuːz/", audioUrl: "/audio/papers/005/words/choose.mp3" },
      { word: "expensive", meaning: "昂贵的", phonetic: "/ɪkˈspensɪv/", audioUrl: "/audio/papers/005/words/expensive.mp3" },
      { word: "cheap", meaning: "便宜的", phonetic: "/tʃiːp/", audioUrl: "/audio/papers/005/words/cheap.mp3" }
    ],
    reading:
      "Amy went to a small cafe with her father after school. A friendly customer was asking about the price of a sandwich. Amy looked at the menu and wanted to choose something fresh. The fruit salad was cheap, but the pasta was more expensive. Her father had a discount card, so they could save some money. Amy decided to order the fruit salad and a bottle of water. After they paid, the waiter gave them a receipt. Amy learned to check the price before buying food.",
    readingAudioUrl: "/audio/papers/005/reading.mp3",
    questions: [
      { question: "Why did Amy and her father save some money?", answer: "Because her father had a discount card.", studentAnswer: "Because the pasta was cheap.", explanationEn: "The discount card helped them pay less. Cheap describes a low price, but the pasta was expensive.", explanationZh: "discount card 让他们少付钱；cheap 是价格低，但原文说 pasta 更贵。", tag: "Reason" },
      { question: "What did Amy choose to order?", answer: "She chose the fruit salad and a bottle of water.", studentAnswer: "She chose the pasta and a sandwich.", explanationEn: "Amy wanted something fresh and ordered the fruit salad and water.", explanationZh: "Amy 想要新鲜的东西，最后点了 fruit salad 和 water。", tag: "Reading detail" },
      { question: "What did the waiter give them after they paid?", answer: "The waiter gave them a receipt.", studentAnswer: "The waiter gave them a menu.", explanationEn: "A menu is used before ordering. A receipt is given after paying.", explanationZh: "menu 是点餐前看的菜单；receipt 是付款后的收据。", tag: "Sequence" },
      { question: "Which food was more expensive?", answer: "The pasta was more expensive.", studentAnswer: "The fruit salad was more expensive.", explanationEn: "The text says the fruit salad was cheap, but the pasta was more expensive.", explanationZh: "原文对比很清楚：fruit salad 便宜，pasta 更贵。", tag: "Comparison" },
      { question: "Which word means \"a list of food and drinks in a cafe or restaurant\"?", answer: "menu", studentAnswer: "receipt", explanationEn: "Menu means a list of food and drinks. Receipt means a piece of paper showing what you paid.", explanationZh: "menu 是菜单；receipt 是收据，记录你付了多少钱。", tag: "Meaning" }
    ],
    wordStudy: [
      { word: "price", collocations: ["a high price", "a low price", "check the price"], similar: ["cost", "value"], note: "price is the amount of money for something; cost can be the money you must pay or the verb meaning require money." },
      { word: "order", collocations: ["order food", "order online", "place an order"], similar: ["buy", "ask for"], note: "order can be a verb or a noun. In a cafe, order means ask for food or drink." },
      { word: "cheap", collocations: ["cheap food", "a cheap ticket", "cheap but useful"], similar: ["inexpensive", "low-cost"], note: "cheap means not expensive, but it can sometimes sound low quality. Low price is safer when you talk about the price itself." }
    ],
    blanks: [
      { sentenceBefore: "A", sentenceAfter: "asked the waiter for water.", answer: "customer", studentAnswer: "waiter", explanationEn: "A customer buys food or drinks. A waiter serves customers.", explanationZh: "customer 是顾客；waiter 是服务员。" },
      { sentenceBefore: "Please keep the", sentenceAfter: "after you pay.", answer: "receipt", studentAnswer: "menu", explanationEn: "You get a receipt after paying.", explanationZh: "付款后拿到的是 receipt 收据。" },
      { sentenceBefore: "The", sentenceAfter: "of the cake is three pounds.", answer: "price", studentAnswer: "discount", explanationEn: "Three pounds is the price.", explanationZh: "three pounds 表示价格 price。" },
      { sentenceBefore: "We got a ten percent", sentenceAfter: "with this card.", answer: "discount", studentAnswer: "price", explanationEn: "A ten percent discount means paying ten percent less.", explanationZh: "ten percent discount 表示九折或少付 10%。" },
      { sentenceBefore: "These apples are", sentenceAfter: "and sweet.", answer: "fresh", studentAnswer: "cheap", explanationEn: "Fresh describes food that is new and good to eat.", explanationZh: "fresh 描述食物新鲜。" },
      { sentenceBefore: "I want to", sentenceAfter: "a sandwich for lunch.", answer: "order", studentAnswer: "menu", explanationEn: "Order a sandwich means ask to buy it in a cafe or restaurant.", explanationZh: "order a sandwich 表示点一个三明治。" },
      { sentenceBefore: "The", sentenceAfter: "shows drinks, snacks and meals.", answer: "menu", studentAnswer: "receipt", explanationEn: "A menu shows food and drinks.", explanationZh: "menu 显示食物和饮料。" },
      { sentenceBefore: "You can", sentenceAfter: "one drink from the list.", answer: "choose", studentAnswer: "order", explanationEn: "Choose means pick one from several options.", explanationZh: "choose 表示从几个选项中选择一个。" },
      { sentenceBefore: "That coat is too", sentenceAfter: "for me to buy.", answer: "expensive", studentAnswer: "fresh", explanationEn: "Too expensive means it costs too much money.", explanationZh: "too expensive 表示太贵了。" },
      { sentenceBefore: "This notebook is only one pound, so it is", sentenceAfter: ".", answer: "cheap", studentAnswer: "expensive", explanationEn: "Only one pound shows it has a low price.", explanationZh: "only one pound 说明价格低，所以是 cheap。" }
    ],
    corrections: [
      { prompt: "The customer gave me a receipt after I paid.", answer: "The waiter gave me a receipt after I paid.", studentAnswer: "The customer gave me a receipt after I paid.", explanationEn: "The waiter gives the receipt. The customer pays and receives it.", explanationZh: "给收据的是 waiter；customer 是付款并拿收据的人。", tag: "Role" },
      { prompt: "This menu is very expensive.", answer: "This dish is very expensive.", studentAnswer: "This menu is very expensive.", explanationEn: "A menu is the list. A dish or meal can be expensive.", explanationZh: "menu 是菜单本身；真正贵的是 dish 或 meal。", tag: "Meaning" },
      { prompt: "I want to choose a sandwich from the waiter.", answer: "I want to order a sandwich from the waiter.", studentAnswer: "I want to choose a sandwich from the waiter.", explanationEn: "You choose from a menu, but order from a waiter.", explanationZh: "从菜单里 choose；向服务员 order。", tag: "Collocation" },
      { prompt: "The price is very cheap.", answer: "The price is very low.", studentAnswer: "The price is very cheap.", explanationEn: "Use low with price. Use cheap with the thing you buy.", explanationZh: "price 要搭配 low；cheap 描述买的东西便宜。", tag: "Collocation" },
      { prompt: "Can I have a discount price?", answer: "Can I have a discount?", studentAnswer: "Can I have a discount price?", explanationEn: "Have a discount or get a discount is natural. Discount price is less natural in this question.", explanationZh: "自然表达是 have/get a discount，直接问能不能打折。", tag: "Natural English" }
    ],
    creativePrompt: "Use five words from today's list to write a short cafe dialogue between a customer and a waiter.",
    examples: [
      { en: "The customer checked the price before placing an order.", zh: "顾客下单前看了价格。" },
      { en: "This cafe has fresh food and a useful menu.", zh: "这家咖啡馆有新鲜食物和实用菜单。" },
      { en: "The bag was expensive, but I got a discount.", zh: "这个包很贵，但我拿到了折扣。" }
    ]
  },
  {
    id: "006",
    version: "v6",
    date: "2026-09-06",
    topic: "Work & Free Time",
    title: "English Daily Vocabulary: Work & Free Time",
    words: [
      { word: "interview", meaning: "面试；采访", phonetic: "/ˈɪntərvjuː/", audioUrl: "/audio/papers/006/words/interview.mp3" },
      { word: "manager", meaning: "经理", phonetic: "/ˈmænɪdʒər/", audioUrl: "/audio/papers/006/words/manager.mp3" },
      { word: "meeting", meaning: "会议", phonetic: "/ˈmiːtɪŋ/", audioUrl: "/audio/papers/006/words/meeting.mp3" },
      { word: "busy", meaning: "忙碌的", phonetic: "/ˈbɪzi/", audioUrl: "/audio/papers/006/words/busy.mp3" },
      { word: "boring", meaning: "无聊的", phonetic: "/ˈbɔːrɪŋ/", audioUrl: "/audio/papers/006/words/boring.mp3" },
      { word: "exciting", meaning: "令人兴奋的", phonetic: "/ɪkˈsaɪtɪŋ/", audioUrl: "/audio/papers/006/words/exciting.mp3" },
      { word: "hobby", meaning: "爱好", phonetic: "/ˈhɑːbi/", audioUrl: "/audio/papers/006/words/hobby.mp3" },
      { word: "activity", meaning: "活动", phonetic: "/ækˈtɪvəti/", audioUrl: "/audio/papers/006/words/activity.mp3" },
      { word: "volunteer", meaning: "志愿者；自愿做", phonetic: "/ˌvɑːlənˈtɪr/", audioUrl: "/audio/papers/006/words/volunteer.mp3" },
      { word: "job", meaning: "工作", phonetic: "/dʒɑːb/", audioUrl: "/audio/papers/006/words/job.mp3" }
    ],
    reading:
      "Tom wanted a weekend job at the town library, so he went there for an interview. The manager was friendly, but she had a busy morning and asked Tom to wait before their meeting. Tom did not feel bored because he looked at posters for a reading activity. One poster invited students to volunteer on Saturdays. Tom said reading was his hobby, and helping younger children sounded exciting. After the meeting, the manager told Tom he could start next week. Tom was happy because the job matched his free time.",
    readingAudioUrl: "/audio/papers/006/reading.mp3",
    questions: [
      { question: "Why did Tom go to the library?", answer: "He went there for an interview for a weekend job.", studentAnswer: "He went there for a boring meeting with students.", explanationEn: "The first sentence says Tom wanted a weekend job and went for an interview.", explanationZh: "第一句说明 Tom 想找 weekend job，所以去图书馆参加 interview。", tag: "Reason" },
      { question: "Why did Tom have to wait?", answer: "Because the manager had a busy morning.", studentAnswer: "Because the manager was bored.", explanationEn: "Busy means having many things to do. The manager was busy, not bored.", explanationZh: "busy 是事情很多；boring/bored 是无聊。经理是忙，不是无聊。", tag: "Word choice" },
      { question: "What was Tom's hobby?", answer: "Reading was his hobby.", studentAnswer: "Working every Saturday was his hobby.", explanationEn: "Tom directly says reading was his hobby.", explanationZh: "原文直接说 reading was his hobby。", tag: "Reading detail" },
      { question: "What activity could students do on Saturdays?", answer: "They could volunteer to help younger children.", studentAnswer: "They could interview the manager.", explanationEn: "The poster invited students to volunteer, not to interview the manager.", explanationZh: "海报邀请学生 volunteer，不是 interview manager。", tag: "Inference" },
      { question: "Which word means \"a talk where someone asks questions before giving a job\"?", answer: "interview", studentAnswer: "meeting", explanationEn: "Interview is for asking questions about a job. Meeting is a planned discussion.", explanationZh: "interview 常指求职面试；meeting 是普通会议或会面。", tag: "Meaning" }
    ],
    wordStudy: [
      { word: "interview", collocations: ["have an interview", "go for an interview", "a job interview"], similar: ["meeting", "talk"], note: "An interview usually has questions for a job, school place, or news story. A meeting is a more general planned discussion." },
      { word: "boring", collocations: ["a boring film", "feel bored", "a boring job"], similar: ["dull", "not interesting"], note: "Boring describes the thing that makes you lose interest. Bored describes how a person feels." },
      { word: "volunteer", collocations: ["work as a volunteer", "volunteer at a library", "volunteer to help"], similar: ["helper", "offer"], note: "Volunteer can be a noun for a helper or a verb meaning offer to do something." }
    ],
    blanks: [
      { sentenceBefore: "I have a job", sentenceAfter: "at ten o'clock tomorrow.", answer: "interview", studentAnswer: "meeting", explanationEn: "A job interview is for getting a job.", explanationZh: "job interview 表示求职面试。" },
      { sentenceBefore: "The shop", sentenceAfter: "asked everyone to arrive early.", answer: "manager", studentAnswer: "customer", explanationEn: "A manager is the person who organizes workers.", explanationZh: "manager 是管理人员或经理。" },
      { sentenceBefore: "Our team has a short", sentenceAfter: "after lunch.", answer: "meeting", studentAnswer: "interview", explanationEn: "A meeting is a planned discussion for a group.", explanationZh: "meeting 是会议或会面。" },
      { sentenceBefore: "Mum is very", sentenceAfter: "today because she has many things to do.", answer: "busy", studentAnswer: "boring", explanationEn: "Having many things to do means busy.", explanationZh: "事情很多就是 busy。" },
      { sentenceBefore: "The film was", sentenceAfter: ", so I nearly fell asleep.", answer: "boring", studentAnswer: "bored", explanationEn: "The film is boring. A person feels bored.", explanationZh: "film 用 boring；人感到无聊用 bored。" },
      { sentenceBefore: "The football match was", sentenceAfter: "because both teams played well.", answer: "exciting", studentAnswer: "excited", explanationEn: "The match is exciting. People feel excited.", explanationZh: "match 用 exciting；人感到兴奋用 excited。" },
      { sentenceBefore: "Drawing is my favourite", sentenceAfter: "after school.", answer: "hobby", studentAnswer: "job", explanationEn: "A hobby is something you enjoy in free time.", explanationZh: "hobby 是业余爱好。" },
      { sentenceBefore: "The school reading", sentenceAfter: "starts at three.", answer: "activity", studentAnswer: "meeting", explanationEn: "An activity is something people do, often for fun or learning.", explanationZh: "activity 是活动，可以是学习或娱乐活动。" },
      { sentenceBefore: "I want to", sentenceAfter: "at the animal centre this summer.", answer: "volunteer", studentAnswer: "manager", explanationEn: "Volunteer can be a verb meaning offer to help.", explanationZh: "volunteer 作动词时表示自愿帮忙。" },
      { sentenceBefore: "My brother has a part-time", sentenceAfter: "in a cafe.", answer: "job", studentAnswer: "hobby", explanationEn: "A part-time job is work for part of the day or week.", explanationZh: "part-time job 是兼职工作。" }
    ],
    corrections: [
      { prompt: "I have a job meeting tomorrow, and the manager will ask me many questions.", answer: "I have a job interview tomorrow, and the manager will ask me many questions.", studentAnswer: "I have a job meeting tomorrow, and the manager will ask me many questions.", explanationEn: "When a manager asks questions before giving a job, it is a job interview.", explanationZh: "求职前经理提问叫 job interview，不是 job meeting。", tag: "Meaning" },
      { prompt: "The students were boring during the long meeting.", answer: "The students were bored during the long meeting.", studentAnswer: "The students were boring during the long meeting.", explanationEn: "People feel bored. Boring describes the thing that causes the feeling.", explanationZh: "人感到无聊用 bored；让人无聊的事物用 boring。", tag: "Adjective pair" },
      { prompt: "The activity was excited for younger children.", answer: "The activity was exciting for younger children.", studentAnswer: "The activity was excited for younger children.", explanationEn: "The activity is exciting. The children are excited.", explanationZh: "活动令人兴奋用 exciting；孩子感到兴奋用 excited。", tag: "Adjective pair" },
      { prompt: "She volunteered a manager at the library.", answer: "She volunteered at the library.", studentAnswer: "She volunteered a manager at the library.", explanationEn: "Volunteer at a place is natural. Manager is a job role, not something you volunteer.", explanationZh: "volunteer at a place 表示在某地做志愿服务；manager 是职位。", tag: "Collocation" },
      { prompt: "My hobby is a weekend job.", answer: "My hobby is reading on weekends.", studentAnswer: "My hobby is a weekend job.", explanationEn: "A hobby is something you do for enjoyment. A job is work, often for money.", explanationZh: "hobby 是兴趣爱好；job 是工作，通常和报酬有关。", tag: "Meaning" }
    ],
    creativePrompt: "Use five words from today's list to write a short message about how you spend free time and help others.",
    examples: [
      { en: "I have an interview for a weekend job at the library.", zh: "我有一个图书馆周末工作的面试。" },
      { en: "The meeting was not boring because we planned an exciting activity.", zh: "这次会议不无聊，因为我们计划了一个令人兴奋的活动。" },
      { en: "My hobby is reading, so I want to volunteer with younger children.", zh: "我的爱好是阅读，所以我想做志愿者帮助年纪小的孩子。" }
    ]
  },
  {
    id: "007",
    version: "v7",
    date: "2026-09-07",
    topic: "Home & Technology",
    title: "English Daily Vocabulary: Home & Technology",
    words: [
      { word: "repair", meaning: "修理", phonetic: "/rɪˈper/", audioUrl: "/audio/papers/007/words/repair.mp3" },
      { word: "screen", meaning: "屏幕", phonetic: "/skriːn/", audioUrl: "/audio/papers/007/words/screen.mp3" },
      { word: "device", meaning: "设备", phonetic: "/dɪˈvaɪs/", audioUrl: "/audio/papers/007/words/device.mp3" },
      { word: "online", meaning: "在线的；在线地", phonetic: "/ˌɑːnˈlaɪn/", audioUrl: "/audio/papers/007/words/online.mp3" },
      { word: "message", meaning: "信息；消息", phonetic: "/ˈmesɪdʒ/", audioUrl: "/audio/papers/007/words/message.mp3" },
      { word: "battery", meaning: "电池", phonetic: "/ˈbætəri/", audioUrl: "/audio/papers/007/words/battery.mp3" },
      { word: "charge", meaning: "充电；收费", phonetic: "/tʃɑːrdʒ/", audioUrl: "/audio/papers/007/words/charge.mp3" },
      { word: "useful", meaning: "有用的", phonetic: "/ˈjuːsfəl/", audioUrl: "/audio/papers/007/words/useful.mp3" },
      { word: "simple", meaning: "简单的", phonetic: "/ˈsɪmpəl/", audioUrl: "/audio/papers/007/words/simple.mp3" },
      { word: "problem", meaning: "问题", phonetic: "/ˈprɑːbləm/", audioUrl: "/audio/papers/007/words/problem.mp3" }
    ],
    reading:
      "Grace used her tablet for homework every evening. One day, the screen went dark, and she could not read an online message from her teacher. Grace thought the device had a serious problem, but her brother checked it calmly. He said the battery was empty and helped her charge it. After ten minutes, the tablet worked again. Grace was happy because the repair was simple and did not cost money. She learned that a useful device still needs care, and she promised to charge it before studying.",
    readingAudioUrl: "/audio/papers/007/reading.mp3",
    questions: [
      { question: "Why could Grace not read the teacher's message?", answer: "Because the screen went dark.", studentAnswer: "Because the teacher sent no message.", explanationEn: "The message existed, but Grace could not read it because the screen went dark.", explanationZh: "message 已经有了；Grace 读不了是因为 screen 变黑。", tag: "Reason" },
      { question: "What was the real problem with the tablet?", answer: "The battery was empty.", studentAnswer: "The screen was broken.", explanationEn: "Grace first thought the problem was serious, but her brother found the battery was empty.", explanationZh: "Grace 以为问题严重，但真正原因是 battery 没电。", tag: "Reading detail" },
      { question: "How did her brother help?", answer: "He helped her charge the tablet.", studentAnswer: "He bought a new device.", explanationEn: "He charged the tablet. He did not buy a new device.", explanationZh: "哥哥帮她 charge 充电，没有买新 device。", tag: "Action" },
      { question: "Why was Grace happy about the repair?", answer: "Because it was simple and did not cost money.", studentAnswer: "Because it was online and expensive.", explanationEn: "The repair was simple and free, so Grace was happy.", explanationZh: "repair 简单，而且没有花钱，所以 Grace 很高兴。", tag: "Reason" },
      { question: "Which word means \"a machine or tool such as a phone or tablet\"?", answer: "device", studentAnswer: "battery", explanationEn: "Device means a machine or tool. Battery is the part that stores power.", explanationZh: "device 是设备；battery 是供电的电池。", tag: "Meaning" }
    ],
    wordStudy: [
      { word: "charge", collocations: ["charge a phone", "charge a battery", "charge money"], similar: ["power", "ask for money"], note: "Charge can mean put power into a device, or ask someone to pay money." },
      { word: "repair", collocations: ["repair a phone", "repair a bike", "need repair"], similar: ["fix", "mend"], note: "Repair and fix both mean make something work again. Repair is a little more formal." },
      { word: "message", collocations: ["send a message", "receive a message", "read a message"], similar: ["note", "text"], note: "A message is information sent to someone. Text is often a phone message." }
    ],
    blanks: [
      { sentenceBefore: "Can you", sentenceAfter: "my old bike this weekend?", answer: "repair", studentAnswer: "charge", explanationEn: "Repair means make something work again.", explanationZh: "repair 表示修理，让东西重新能用。" },
      { sentenceBefore: "The phone", sentenceAfter: "is too small for me to read.", answer: "screen", studentAnswer: "battery", explanationEn: "You read words on a screen.", explanationZh: "文字显示在 screen 屏幕上。" },
      { sentenceBefore: "A tablet is a useful", sentenceAfter: "for studying.", answer: "device", studentAnswer: "message", explanationEn: "A tablet is a device.", explanationZh: "tablet 是一种 device 设备。" },
      { sentenceBefore: "We can buy tickets", sentenceAfter: "before we go to the cinema.", answer: "online", studentAnswer: "simple", explanationEn: "Buy tickets online means buy them on the internet.", explanationZh: "online 表示在网上。" },
      { sentenceBefore: "I sent my teacher a short", sentenceAfter: "about the homework.", answer: "message", studentAnswer: "screen", explanationEn: "Send a message is the natural phrase.", explanationZh: "send a message 是发送消息。" },
      { sentenceBefore: "The", sentenceAfter: "is empty, so the camera cannot work.", answer: "battery", studentAnswer: "device", explanationEn: "An empty battery has no power.", explanationZh: "battery 没电，设备就不能工作。" },
      { sentenceBefore: "Please", sentenceAfter: "your phone before the trip.", answer: "charge", studentAnswer: "repair", explanationEn: "Charge a phone means put power into it.", explanationZh: "charge a phone 表示给手机充电。" },
      { sentenceBefore: "This map is very", sentenceAfter: "when we travel.", answer: "useful", studentAnswer: "online", explanationEn: "Useful means helpful.", explanationZh: "useful 表示有帮助、有用。" },
      { sentenceBefore: "The question is", sentenceAfter: ", so most students can answer it.", answer: "simple", studentAnswer: "serious", explanationEn: "Simple means easy to understand or do.", explanationZh: "simple 表示简单、容易理解。" },
      { sentenceBefore: "There is a", sentenceAfter: "with my computer.", answer: "problem", studentAnswer: "message", explanationEn: "A problem is something wrong or difficult.", explanationZh: "problem 是问题或故障。" }
    ],
    corrections: [
      { prompt: "I need to charge my broken bike.", answer: "I need to repair my broken bike.", studentAnswer: "I need to charge my broken bike.", explanationEn: "You repair a broken bike. You charge a phone or battery.", explanationZh: "坏自行车要 repair；手机或电池才 charge。", tag: "Meaning" },
      { prompt: "The battery is dark, so I cannot see the words.", answer: "The screen is dark, so I cannot see the words.", studentAnswer: "The battery is dark, so I cannot see the words.", explanationEn: "A screen can be dark. A battery can be empty or low.", explanationZh: "screen 会变黑；battery 是 empty 或 low。", tag: "Collocation" },
      { prompt: "This online is useful for homework.", answer: "This device is useful for homework.", studentAnswer: "This online is useful for homework.", explanationEn: "Online is an adjective or adverb, not a thing. Device is the thing you use.", explanationZh: "online 不是一个具体东西；device 才是设备。", tag: "Word form" },
      { prompt: "I received a useful from my teacher.", answer: "I received a message from my teacher.", studentAnswer: "I received a useful from my teacher.", explanationEn: "Useful is an adjective. Message is the noun for information sent to you.", explanationZh: "useful 是形容词；收到的信息是 message。", tag: "Word form" },
      { prompt: "The repair was simply and quick.", answer: "The repair was simple and quick.", studentAnswer: "The repair was simply and quick.", explanationEn: "After was, use the adjective simple. Simply is an adverb.", explanationZh: "was 后面用形容词 simple；simply 是副词。", tag: "Grammar" }
    ],
    creativePrompt: "Use five words from today's list to write three tips for taking care of a phone or tablet.",
    examples: [
      { en: "Please charge the battery before your online class.", zh: "上网课前请给电池充电。" },
      { en: "The screen had a problem, so we took the device for repair.", zh: "屏幕出了问题，所以我们把设备拿去修理。" },
      { en: "A simple message can be useful when you need help.", zh: "需要帮助时，一条简单的信息可能很有用。" }
    ]
  },
  {
    id: "008",
    version: "v8",
    date: "2026-09-12",
    topic: "Sports & Weekend Activities",
    title: "English Daily Vocabulary: Sports & Weekend Activities",
    words: [
      { word: "match", meaning: "比赛", phonetic: "/mætʃ/", audioUrl: "/audio/papers/008/words/match.mp3" },
      { word: "team", meaning: "队；团队", phonetic: "/tiːm/", audioUrl: "/audio/papers/008/words/team.mp3" },
      { word: "coach", meaning: "教练", phonetic: "/koʊtʃ/", audioUrl: "/audio/papers/008/words/coach.mp3" },
      { word: "player", meaning: "运动员；选手", phonetic: "/ˈpleɪər/", audioUrl: "/audio/papers/008/words/player.mp3" },
      { word: "competition", meaning: "竞赛；比赛", phonetic: "/ˌkɑːmpəˈtɪʃən/", audioUrl: "/audio/papers/008/words/competition.mp3" },
      { word: "stadium", meaning: "体育场", phonetic: "/ˈsteɪdiəm/", audioUrl: "/audio/papers/008/words/stadium.mp3" },
      { word: "train", meaning: "训练；培训", phonetic: "/treɪn/", audioUrl: "/audio/papers/008/words/train.mp3" },
      { word: "win", meaning: "赢；获胜", phonetic: "/wɪn/", audioUrl: "/audio/papers/008/words/win.mp3" },
      { word: "lose", meaning: "输；丢失", phonetic: "/luːz/", audioUrl: "/audio/papers/008/words/lose.mp3" },
      { word: "prize", meaning: "奖品；奖项", phonetic: "/praɪz/", audioUrl: "/audio/papers/008/words/prize.mp3" }
    ],
    reading:
      "On Saturday, Ben's football team went to a small stadium for an important match. Their coach told every player to warm up carefully and listen to each other. The match was part of a school competition, so many families came to watch. Ben's team did not start well and nearly lost the first half. During the break, the coach asked them to stay calm and train their minds, not only their bodies. In the second half, Ben scored the last goal, and his team won the game. They did not win a big prize, but they felt proud because they worked together.",
    readingAudioUrl: "/audio/papers/008/reading.mp3",
    questions: [
      { question: "Where did Ben's team play the match?", answer: "They played at a small stadium.", studentAnswer: "They played in a classroom.", explanationEn: "The text says the team went to a small stadium for the match.", explanationZh: "原文说他们去 small stadium 比赛，不是在 classroom。", tag: "Place" },
      { question: "What did the coach ask every player to do before the match?", answer: "He asked them to warm up carefully and listen to each other.", studentAnswer: "He asked them to win a big prize.", explanationEn: "Before the match, the coach focused on warming up and teamwork.", explanationZh: "比赛前 coach 强调热身和互相配合，不是先要求 prize。", tag: "Reading detail" },
      { question: "Why did many families come to watch?", answer: "Because the match was part of a school competition.", studentAnswer: "Because Ben was the only player.", explanationEn: "The school competition made the match important for families.", explanationZh: "很多家庭来看，是因为这是 school competition 的一部分。", tag: "Reason" },
      { question: "Did Ben's team lose the game?", answer: "No, they won the game.", studentAnswer: "Yes, they lost the game.", explanationEn: "They nearly lost the first half, but they won the game in the end.", explanationZh: "他们上半场差点输，但最后 won the game。", tag: "Negative detail" },
      { question: "Which word means \"a person who teaches sports\"?", answer: "coach", studentAnswer: "player", explanationEn: "A coach teaches or trains a team. A player takes part in the game.", explanationZh: "coach 是教练；player 是参加比赛的队员。", tag: "Meaning" }
    ],
    wordStudy: [
      { word: "match", collocations: ["a football match", "watch a match", "win a match"], similar: ["game", "competition"], note: "Match and game can both mean a sports event. Competition often means a larger contest with winners." },
      { word: "win", collocations: ["win a match", "win a prize", "win the game"], similar: ["beat", "succeed"], note: "Win focuses on the result. Beat needs an object, such as beat another team." },
      { word: "train", collocations: ["train hard", "train a team", "train for a match"], similar: ["practise", "prepare"], note: "Train means prepare through regular practice; it can also mean teach someone a skill." }
    ],
    blanks: [
      { sentenceBefore: "Our football", sentenceAfter: "starts at three o'clock.", answer: "match", studentAnswer: "team", explanationEn: "A match is the sports event.", explanationZh: "match 是比赛本身。" },
      { sentenceBefore: "Each", sentenceAfter: "has eleven players on the field.", answer: "team", studentAnswer: "stadium", explanationEn: "A team is a group of players.", explanationZh: "team 是一组队员。" },
      { sentenceBefore: "The", sentenceAfter: "taught us how to pass the ball.", answer: "coach", studentAnswer: "player", explanationEn: "A coach teaches players.", explanationZh: "coach 是教练，负责指导队员。" },
      { sentenceBefore: "She is the best tennis", sentenceAfter: "in our school.", answer: "player", studentAnswer: "coach", explanationEn: "A player takes part in a sport.", explanationZh: "player 是参加运动或比赛的人。" },
      { sentenceBefore: "The singing", sentenceAfter: "has three rounds.", answer: "competition", studentAnswer: "match", explanationEn: "A competition can have rounds and many people trying to win.", explanationZh: "competition 是竞赛，可以有多个轮次。" },
      { sentenceBefore: "Thousands of people watched the game in the", sentenceAfter: ".", answer: "stadium", studentAnswer: "team", explanationEn: "A stadium is a large place for sports events.", explanationZh: "stadium 是体育场。" },
      { sentenceBefore: "We need to", sentenceAfter: "three times a week before the final.", answer: "train", studentAnswer: "win", explanationEn: "Train means practise regularly before an event.", explanationZh: "train 表示为比赛进行训练。" },
      { sentenceBefore: "I hope we can", sentenceAfter: "the match tomorrow.", answer: "win", studentAnswer: "prize", explanationEn: "Win the match is the natural phrase.", explanationZh: "win the match 表示赢得比赛。" },
      { sentenceBefore: "If we don't listen to each other, we may", sentenceAfter: "the game.", answer: "lose", studentAnswer: "miss", explanationEn: "Lose the game means not win it.", explanationZh: "lose the game 表示输掉比赛。" },
      { sentenceBefore: "The first prize was a new football.", sentenceAfter: "", answer: "prize", studentAnswer: "price", explanationEn: "Prize is something you win. Price is the money something costs.", explanationZh: "prize 是奖品；price 是价格。注意拼写只差一个字母。"}
    ],
    corrections: [
      { prompt: "Our team won a price in the competition.", answer: "Our team won a prize in the competition.", studentAnswer: "Our team won a price in the competition.", explanationEn: "Prize means an award. Price means cost.", explanationZh: "prize 是奖品；price 是价格。", tag: "Spelling meaning" },
      { prompt: "The coach played every goal for us.", answer: "The player scored every goal for us.", studentAnswer: "The coach played every goal for us.", explanationEn: "A player scores goals. A coach trains and guides the team.", explanationZh: "player 进球；coach 负责训练和指导。", tag: "Role" },
      { prompt: "We trained the match by two goals.", answer: "We won the match by two goals.", studentAnswer: "We trained the match by two goals.", explanationEn: "Win by two goals describes the result. Train means practise.", explanationZh: "win by two goals 表示赢了两个球；train 是训练。", tag: "Word choice" },
      { prompt: "There were many teams in the football stadium competition.", answer: "There were many teams in the football competition.", studentAnswer: "There were many teams in the football stadium competition.", explanationEn: "Competition is the event. Stadium is the place.", explanationZh: "competition 是赛事；stadium 是地点。", tag: "Meaning" },
      { prompt: "I don't want to lose my team tomorrow.", answer: "I don't want my team to lose tomorrow.", studentAnswer: "I don't want to lose my team tomorrow.", explanationEn: "Lose my team sounds like you cannot find the team. For a bad result, say my team lose.", explanationZh: "lose my team 像是“找不到队伍”；比赛输了要说 my team lose。", tag: "Sentence pattern" }
    ],
    creativePrompt: "Use five words from today's list to write a short pep talk from a coach before a match.",
    examples: [
      { en: "The coach helped every player train for the match.", zh: "教练帮助每位队员为比赛训练。" },
      { en: "Our team did not win a prize, but we enjoyed the competition.", zh: "我们队没有赢得奖品，但我们享受了这场竞赛。" },
      { en: "The stadium was full when the final match started.", zh: "决赛开始时，体育场坐满了人。" }
    ]
  },
  {
    id: "009",
    version: "v9",
    date: "2026-09-13",
    topic: "Weather & Plans",
    title: "English Daily Vocabulary: Weather & Plans",
    words: [
      { word: "weather", meaning: "天气", phonetic: "/ˈweðər/", audioUrl: "/audio/papers/009/words/weather.mp3" },
      { word: "forecast", meaning: "天气预报；预测", phonetic: "/ˈfɔːrkæst/", audioUrl: "/audio/papers/009/words/forecast.mp3" },
      { word: "umbrella", meaning: "雨伞", phonetic: "/ʌmˈbrelə/", audioUrl: "/audio/papers/009/words/umbrella.mp3" },
      { word: "raincoat", meaning: "雨衣", phonetic: "/ˈreɪnkoʊt/", audioUrl: "/audio/papers/009/words/raincoat.mp3" },
      { word: "cloudy", meaning: "多云的", phonetic: "/ˈklaʊdi/", audioUrl: "/audio/papers/009/words/cloudy.mp3" },
      { word: "sunny", meaning: "晴朗的", phonetic: "/ˈsʌni/", audioUrl: "/audio/papers/009/words/sunny.mp3" },
      { word: "windy", meaning: "有风的", phonetic: "/ˈwɪndi/", audioUrl: "/audio/papers/009/words/windy.mp3" },
      { word: "storm", meaning: "暴风雨", phonetic: "/stɔːrm/", audioUrl: "/audio/papers/009/words/storm.mp3" },
      { word: "picnic", meaning: "野餐", phonetic: "/ˈpɪknɪk/", audioUrl: "/audio/papers/009/words/picnic.mp3" },
      { word: "cancel", meaning: "取消", phonetic: "/ˈkænsəl/", audioUrl: "/audio/papers/009/words/cancel.mp3" }
    ],
    reading:
      "Emma and her friends planned a picnic in the park on Sunday. On Saturday evening, Emma checked the weather forecast because the sky looked cloudy. The forecast said Sunday morning would be windy, but the afternoon might be sunny. Emma packed an umbrella and a raincoat just in case. On Sunday, a short storm came before lunch, so the friends waited at home. They did not cancel the picnic because the sun came out later. In the afternoon, the weather was warm and bright, and everyone enjoyed their food under the trees.",
    readingAudioUrl: "/audio/papers/009/reading.mp3",
    questions: [
      { question: "Why did Emma check the forecast?", answer: "Because the sky looked cloudy and they planned a picnic.", studentAnswer: "Because she wanted to cancel school.", explanationEn: "Emma checked the weather forecast for the picnic plan, not for school.", explanationZh: "Emma 查 forecast 是为了 picnic 计划，不是为了取消上学。", tag: "Reason" },
      { question: "What did Emma pack just in case?", answer: "She packed an umbrella and a raincoat.", studentAnswer: "She packed a storm and a cloud.", explanationEn: "An umbrella and a raincoat are things you can take with you. Storm and cloud are weather conditions.", explanationZh: "umbrella 和 raincoat 是能带走的物品；storm 和 cloud 是天气现象。", tag: "Object" },
      { question: "What happened before lunch on Sunday?", answer: "A short storm came.", studentAnswer: "It was sunny all morning.", explanationEn: "The story says a short storm came before lunch.", explanationZh: "原文说午饭前来了 a short storm。", tag: "Reading detail" },
      { question: "Did the friends cancel the picnic?", answer: "No, they did not cancel it.", studentAnswer: "Yes, they cancelled it.", explanationEn: "They waited at home first, but they did not cancel the picnic.", explanationZh: "他们先在家等，但没有 cancel picnic。", tag: "Negative detail" },
      { question: "Which word means \"stop a plan from happening\"?", answer: "cancel", studentAnswer: "forecast", explanationEn: "Cancel means stop a plan. Forecast means say what may happen later, especially about weather.", explanationZh: "cancel 是取消计划；forecast 是预测，尤其是天气预报。", tag: "Meaning" }
    ],
    wordStudy: [
      { word: "forecast", collocations: ["weather forecast", "check the forecast", "the forecast says"], similar: ["prediction", "report"], note: "Forecast often means information about future weather. It can be a noun or a verb." },
      { word: "cancel", collocations: ["cancel a plan", "cancel a trip", "cancel a class"], similar: ["stop", "call off"], note: "Cancel means decide that something planned will not happen." },
      { word: "weather", collocations: ["bad weather", "warm weather", "check the weather"], similar: ["climate", "conditions"], note: "Weather is about a short time, such as today. Climate is about a place over many years." }
    ],
    blanks: [
      { sentenceBefore: "The", sentenceAfter: "is warm today, so we can play outside.", answer: "weather", studentAnswer: "forecast", explanationEn: "Weather describes what the day is like.", explanationZh: "weather 表示当天的天气情况。" },
      { sentenceBefore: "The weather", sentenceAfter: "says it may rain tomorrow.", answer: "forecast", studentAnswer: "storm", explanationEn: "A forecast tells us what the weather may be like later.", explanationZh: "forecast 是天气预报，预测之后的天气。" },
      { sentenceBefore: "Take an", sentenceAfter: "because it may rain.", answer: "umbrella", studentAnswer: "raincoat", explanationEn: "An umbrella keeps rain off your head. A raincoat is clothing.", explanationZh: "umbrella 是雨伞；raincoat 是雨衣。" },
      { sentenceBefore: "He wore a yellow", sentenceAfter: "on the rainy walk.", answer: "raincoat", studentAnswer: "umbrella", explanationEn: "Wear a raincoat is natural. Carry an umbrella is natural.", explanationZh: "雨衣是穿的 raincoat；雨伞是拿的 umbrella。"},
      { sentenceBefore: "It is", sentenceAfter: ", so we cannot see the sun clearly.", answer: "cloudy", studentAnswer: "sunny", explanationEn: "Cloudy means there are many clouds.", explanationZh: "cloudy 表示云很多，看不清太阳。" },
      { sentenceBefore: "It was", sentenceAfter: "in the afternoon, so the park was bright.", answer: "sunny", studentAnswer: "windy", explanationEn: "Sunny means bright with sun.", explanationZh: "sunny 表示晴朗、有阳光。" },
      { sentenceBefore: "It is too", sentenceAfter: "to fly a paper plane outside.", answer: "windy", studentAnswer: "cloudy", explanationEn: "Windy means there is a lot of wind.", explanationZh: "windy 表示风很大。" },
      { sentenceBefore: "A strong", sentenceAfter: "broke some tree branches last night.", answer: "storm", studentAnswer: "picnic", explanationEn: "A storm has strong wind and often rain.", explanationZh: "storm 是暴风雨，可能带来强风和雨。" },
      { sentenceBefore: "We had a", sentenceAfter: "by the lake and ate sandwiches.", answer: "picnic", studentAnswer: "forecast", explanationEn: "A picnic is a meal eaten outside.", explanationZh: "picnic 是户外野餐。" },
      { sentenceBefore: "If it rains heavily, we will", sentenceAfter: "the trip.", answer: "cancel", studentAnswer: "forecast", explanationEn: "Cancel the trip means stop the planned trip.", explanationZh: "cancel the trip 表示取消旅行计划。" }
    ],
    corrections: [
      { prompt: "The weather says it will rain tomorrow.", answer: "The forecast says it will rain tomorrow.", studentAnswer: "The weather says it will rain tomorrow.", explanationEn: "A forecast can say what will happen. Weather itself does not speak.", explanationZh: "forecast 可以“说”明天天气；weather 本身不会说话。", tag: "Collocation" },
      { prompt: "Please wear an umbrella when it rains.", answer: "Please carry an umbrella when it rains.", studentAnswer: "Please wear an umbrella when it rains.", explanationEn: "We carry or use an umbrella. We wear a raincoat.", explanationZh: "umbrella 要 carry/use；raincoat 才是 wear。", tag: "Verb choice" },
      { prompt: "The sky is sunny, so I cannot see the sun.", answer: "The sky is cloudy, so I cannot see the sun.", studentAnswer: "The sky is sunny, so I cannot see the sun.", explanationEn: "If you cannot see the sun, cloudy is more logical than sunny.", explanationZh: "看不见太阳通常是 cloudy，不是 sunny。", tag: "Meaning" },
      { prompt: "We cancelled at home until the storm stopped.", answer: "We waited at home until the storm stopped.", studentAnswer: "We cancelled at home until the storm stopped.", explanationEn: "Cancel needs an object such as a picnic or trip. Wait at home describes the action here.", explanationZh: "cancel 后面要接 plan/trip/picnic；这里动作是 wait at home。", tag: "Verb pattern" },
      { prompt: "The picnic was windy, so we ate food in the park.", answer: "The weather was windy, so we ate food in the park carefully.", studentAnswer: "The picnic was windy, so we ate food in the park.", explanationEn: "Windy describes weather, not the picnic itself.", explanationZh: "windy 描述 weather，不直接描述 picnic。", tag: "Collocation" }
    ],
    creativePrompt: "Use five words from today's list to write a short note about whether to keep or cancel a weekend plan.",
    examples: [
      { en: "The forecast says the morning will be cloudy and windy.", zh: "天气预报说明天早上多云并且有风。" },
      { en: "Take an umbrella and a raincoat if the weather looks bad.", zh: "如果天气看起来不好，就带上雨伞和雨衣。" },
      { en: "We did not cancel the picnic because it became sunny later.", zh: "我们没有取消野餐，因为后来天气变晴了。" }
    ]
  },
  {
    id: "010",
    version: "v10",
    date: "2026-09-20",
    topic: "City & Directions",
    title: "English Daily Vocabulary: City & Directions",
    words: [
      { word: "direction", meaning: "方向；路线指引", phonetic: "/dəˈrekʃən/", audioUrl: "/audio/papers/010/words/direction.mp3" },
      { word: "entrance", meaning: "入口", phonetic: "/ˈentrəns/", audioUrl: "/audio/papers/010/words/entrance.mp3" },
      { word: "exit", meaning: "出口", phonetic: "/ˈeksɪt/", audioUrl: "/audio/papers/010/words/exit.mp3" },
      { word: "bridge", meaning: "桥", phonetic: "/brɪdʒ/", audioUrl: "/audio/papers/010/words/bridge.mp3" },
      { word: "traffic", meaning: "交通；车流", phonetic: "/ˈtræfɪk/", audioUrl: "/audio/papers/010/words/traffic.mp3" },
      { word: "pavement", meaning: "人行道", phonetic: "/ˈpeɪvmənt/", audioUrl: "/audio/papers/010/words/pavement.mp3" },
      { word: "nearby", meaning: "附近的；在附近", phonetic: "/ˌnɪrˈbaɪ/", audioUrl: "/audio/papers/010/words/nearby.mp3" },
      { word: "corner", meaning: "街角；拐角", phonetic: "/ˈkɔːrnər/", audioUrl: "/audio/papers/010/words/corner.mp3" },
      { word: "crossing", meaning: "人行横道；十字路口", phonetic: "/ˈkrɔːsɪŋ/", audioUrl: "/audio/papers/010/words/crossing.mp3" },
      { word: "opposite", meaning: "在……对面；相反的", phonetic: "/ˈɑːpəzɪt/", audioUrl: "/audio/papers/010/words/opposite.mp3" }
    ],
    reading:
      "Leo was visiting a new city and did not know which direction to take to the science museum. A woman at a nearby cafe told him to walk along the pavement until he reached the corner. The traffic was busy, so Leo used the crossing carefully. He then walked over a small bridge and saw the museum opposite a library. At first, he went to the wrong entrance, where a guard showed him the correct one. After his visit, Leo left through the exit beside the gift shop. He was pleased because he could now find his way around the area.",
    readingAudioUrl: "/audio/papers/010/reading.mp3",
    questions: [
      { question: "Why did Leo ask for directions?", answer: "Because he needed to find the science museum.", studentAnswer: "Because he wanted to buy a cafe.", explanationEn: "Leo was new to the city and needed help finding the museum.", explanationZh: "Leo 初到这座城市，需要 directions 来找到科学博物馆。", tag: "Reason" },
      { question: "Where did the woman work or sit?", answer: "She was at a nearby cafe.", studentAnswer: "She was on the bridge.", explanationEn: "The story says that the woman was at a nearby cafe.", explanationZh: "原文说这位女士在 nearby cafe，不是在桥上。", tag: "Reading detail" },
      { question: "Why did Leo use the crossing carefully?", answer: "Because the traffic was busy.", studentAnswer: "Because the pavement was closed.", explanationEn: "Busy traffic means many vehicles are moving, so the crossing must be used carefully.", explanationZh: "traffic 很繁忙，车辆很多，因此过 crossing 时要小心。", tag: "Cause and effect" },
      { question: "What was opposite the museum?", answer: "A library was opposite the museum.", studentAnswer: "A gift shop was opposite the museum.", explanationEn: "The library was across from the museum. The gift shop was beside the exit.", explanationZh: "library 在 museum 对面；gift shop 在 exit 旁边。", tag: "Place" },
      { question: "Which word means \"a way out of a building\"?", answer: "exit", studentAnswer: "entrance", explanationEn: "Exit is the way out. Entrance is the way in.", explanationZh: "exit 是出口；entrance 是入口。", tag: "Meaning" }
    ],
    wordStudy: [
      { word: "direction", collocations: ["ask for directions", "follow the directions", "in the right direction"], similar: ["route", "way"], note: "Use directions in the plural when you mean instructions for finding a place." },
      { word: "opposite", collocations: ["opposite the bank", "the opposite side", "quite the opposite"], similar: ["across from", "different"], note: "For places, opposite means facing something on the other side." },
      { word: "traffic", collocations: ["heavy traffic", "traffic lights", "traffic jam"], similar: ["vehicles", "transport"], note: "Traffic is uncountable: say heavy traffic, not many traffics." }
    ],
    blanks: [
      { sentenceBefore: "Which", sentenceAfter: "should we walk in to reach the library?", answer: "direction", studentAnswer: "traffic", explanationEn: "Direction tells us which way to go.", explanationZh: "direction 表示应该往哪个方向走。" },
      { sentenceBefore: "We entered the museum through the main", sentenceAfter: ".", answer: "entrance", studentAnswer: "exit", explanationEn: "An entrance is the way into a place.", explanationZh: "entrance 是进入建筑物的入口。" },
      { sentenceBefore: "Follow the green sign to the emergency", sentenceAfter: ".", answer: "exit", studentAnswer: "entrance", explanationEn: "An emergency exit is a way out during danger.", explanationZh: "emergency exit 是紧急出口。" },
      { sentenceBefore: "The river is wide, so we must cross the", sentenceAfter: ".", answer: "bridge", studentAnswer: "pavement", explanationEn: "A bridge carries people or vehicles over a river.", explanationZh: "bridge 让人或车辆从河上通过。" },
      { sentenceBefore: "There is heavy", sentenceAfter: "in the city centre this morning.", answer: "traffic", studentAnswer: "crossing", explanationEn: "Heavy traffic means many vehicles are on the road.", explanationZh: "heavy traffic 表示道路上车流量很大。" },
      { sentenceBefore: "Please walk on the", sentenceAfter: ", not in the road.", answer: "pavement", studentAnswer: "bridge", explanationEn: "The pavement is the part beside the road for people walking.", explanationZh: "pavement 是道路旁供行人行走的人行道。" },
      { sentenceBefore: "There is a", sentenceAfter: "shop where we can buy water.", answer: "nearby", studentAnswer: "opposite", explanationEn: "Nearby means not far away.", explanationZh: "nearby 表示距离不远、就在附近。" },
      { sentenceBefore: "Turn at the next", sentenceAfter: "and you will see the hotel.", answer: "corner", studentAnswer: "crossing", explanationEn: "A corner is where one street bends or meets another.", explanationZh: "corner 是街道转弯或相交的街角。" },
      { sentenceBefore: "Wait for the green light before using the", sentenceAfter: ".", answer: "crossing", studentAnswer: "entrance", explanationEn: "A crossing is a safe marked place for crossing a road.", explanationZh: "crossing 是供行人安全过马路的标记区域。" },
      { sentenceBefore: "The post office is", sentenceAfter: "the supermarket.", answer: "opposite", studentAnswer: "nearby", explanationEn: "Opposite means on the other side and facing it.", explanationZh: "opposite 表示在另一边、正对着。" }
    ],
    corrections: [
      { prompt: "Can you give me a traffic to the station?", answer: "Can you give me directions to the station?", studentAnswer: "Can you give me a traffic to the station?", explanationEn: "Ask for directions when you need help finding a place. Traffic means vehicles on roads.", explanationZh: "问路要用 ask for directions；traffic 指道路上的车流。", tag: "Word choice" },
      { prompt: "We left the building through the entrance.", answer: "We left the building through the exit.", studentAnswer: "We left the building through the entrance.", explanationEn: "You normally enter through an entrance and leave through an exit.", explanationZh: "从 entrance 进入，从 exit 离开。", tag: "Opposites" },
      { prompt: "There were many traffics near the school.", answer: "There was heavy traffic near the school.", studentAnswer: "There were many traffics near the school.", explanationEn: "Traffic is uncountable, so use heavy traffic and a singular verb.", explanationZh: "traffic 是不可数名词，要说 heavy traffic，并使用单数谓语。", tag: "Uncountable noun" },
      { prompt: "The cafe is opposite from the bank.", answer: "The cafe is opposite the bank.", studentAnswer: "The cafe is opposite from the bank.", explanationEn: "In British English, say opposite the bank without from.", explanationZh: "英式英语中通常直接说 opposite the bank，不加 from。", tag: "Preposition" },
      { prompt: "Please drive on the pavement to avoid traffic.", answer: "Please walk on the pavement and keep away from traffic.", studentAnswer: "Please drive on the pavement to avoid traffic.", explanationEn: "The pavement is for people walking, not for cars.", explanationZh: "pavement 是给行人走的，不是给汽车行驶的。", tag: "Meaning" }
    ],
    creativePrompt: "Use five words from today's list to write clear directions from your school gate to a nearby place.",
    examples: [
      { en: "Ask for directions if you cannot find the museum entrance.", zh: "如果找不到博物馆入口，就问路。" },
      { en: "Use the crossing because the traffic near the corner is busy.", zh: "街角附近车流繁忙，请走人行横道。" },
      { en: "The cafe is opposite the library, just over the bridge.", zh: "咖啡馆在图书馆对面，就在桥的另一边。" }
    ]
  },
  {
    id: "011",
    version: "v11",
    date: "2026-10-06",
    topic: "Family & Feelings",
    title: "English Daily Vocabulary: Family & Feelings",
    words: [
      { word: "relative", meaning: "亲戚；亲属", phonetic: "/ˈrelətɪv/", audioUrl: "/audio/papers/011/words/relative.mp3" },
      { word: "aunt", meaning: "姑母；姨母；伯母；婶母", phonetic: "/ænt/", audioUrl: "/audio/papers/011/words/aunt.mp3" },
      { word: "uncle", meaning: "叔父；伯父；舅父；姑父；姨父", phonetic: "/ˈʌŋkəl/", audioUrl: "/audio/papers/011/words/uncle.mp3" },
      { word: "cheerful", meaning: "快乐的；乐观的", phonetic: "/ˈtʃɪrfəl/", audioUrl: "/audio/papers/011/words/cheerful.mp3" },
      { word: "nervous", meaning: "紧张的；担忧的", phonetic: "/ˈnɜːrvəs/", audioUrl: "/audio/papers/011/words/nervous.mp3" },
      { word: "upset", meaning: "难过的；心烦的", phonetic: "/ʌpˈset/", audioUrl: "/audio/papers/011/words/upset.mp3" },
      { word: "grateful", meaning: "感激的", phonetic: "/ˈɡreɪtfəl/", audioUrl: "/audio/papers/011/words/grateful.mp3" },
      { word: "argue", meaning: "争吵；争论", phonetic: "/ˈɑːrɡjuː/", audioUrl: "/audio/papers/011/words/argue.mp3" },
      { word: "support", meaning: "支持；帮助", phonetic: "/səˈpɔːrt/", audioUrl: "/audio/papers/011/words/support.mp3" },
      { word: "trust", meaning: "信任；相信", phonetic: "/trʌst/", audioUrl: "/audio/papers/011/words/trust.mp3" }
    ],
    reading:
      "Sophie was nervous about singing at the school show. Her aunt and uncle came early to support her, and another relative brought her a small card. Before the show, Sophie became upset because she forgot one line of the song. Her uncle told her not to argue with herself and reminded her to trust her preparation. Her aunt stayed cheerful and practised the difficult line with her. Sophie sang well and felt grateful for her family's help. After the show, everyone celebrated together, and Sophie understood that kind support can make a difficult moment easier.",
    readingAudioUrl: "/audio/papers/011/reading.mp3",
    questions: [
      { question: "Why was Sophie nervous?", answer: "Because she was going to sing at the school show.", studentAnswer: "Because she had to visit her uncle.", explanationEn: "The school show made Sophie nervous because she had to sing in front of people.", explanationZh: "Sophie 要在学校演出中唱歌，所以感到 nervous。", tag: "Reason" },
      { question: "Who came early to support Sophie?", answer: "Her aunt and uncle came early.", studentAnswer: "Only another relative came early.", explanationEn: "The text directly says that her aunt and uncle came early to support her.", explanationZh: "原文明确说 aunt 和 uncle 提前来 support 她。", tag: "Reading detail" },
      { question: "Why did Sophie become upset?", answer: "Because she forgot one line of the song.", studentAnswer: "Because her family argued with her.", explanationEn: "Sophie felt upset after forgetting a line, not because of a family argument.", explanationZh: "Sophie 因忘记一句歌词而 upset，不是因为家人争吵。", tag: "Cause and effect" },
      { question: "How did Sophie's aunt help her?", answer: "She stayed cheerful and practised the difficult line with Sophie.", studentAnswer: "She wrote a different song for Sophie.", explanationEn: "Her aunt gave calm, cheerful support and helped her practise.", explanationZh: "aunt 保持 cheerful，并陪 Sophie 练习困难的歌词。", tag: "Action" },
      { question: "Which word means \"believe that someone or something is reliable\"?", answer: "trust", studentAnswer: "argue", explanationEn: "Trust means believe in someone or something. Argue means disagree in an angry or serious way.", explanationZh: "trust 是信任；argue 是争论或争吵。", tag: "Meaning" }
    ],
    wordStudy: [
      { word: "support", collocations: ["support a friend", "family support", "give support"], similar: ["help", "encourage"], note: "Support can be a verb or a noun. It means helping someone emotionally or practically." },
      { word: "upset", collocations: ["feel upset", "be upset about something", "upset someone"], similar: ["sad", "unhappy"], note: "Upset can describe a feeling or mean make someone unhappy." },
      { word: "trust", collocations: ["trust a friend", "trust yourself", "build trust"], similar: ["believe", "depend on"], note: "Trust focuses on believing that someone is honest, reliable, or able to do something." }
    ],
    blanks: [
      { sentenceBefore: "Every", sentenceAfter: "was invited to the family dinner.", answer: "relative", studentAnswer: "support", explanationEn: "A relative is a person in your family.", explanationZh: "relative 指家庭中的亲戚或亲属。" },
      { sentenceBefore: "My", sentenceAfter: "is my mother's sister.", answer: "aunt", studentAnswer: "uncle", explanationEn: "Your mother's sister is your aunt.", explanationZh: "妈妈的姐妹是 aunt。" },
      { sentenceBefore: "My", sentenceAfter: "is my father's brother.", answer: "uncle", studentAnswer: "aunt", explanationEn: "Your father's brother is your uncle.", explanationZh: "爸爸的兄弟是 uncle。" },
      { sentenceBefore: "Lena stayed", sentenceAfter: "and smiled even on a rainy day.", answer: "cheerful", studentAnswer: "upset", explanationEn: "Cheerful means happy and positive.", explanationZh: "cheerful 表示快乐、积极乐观。" },
      { sentenceBefore: "I felt", sentenceAfter: "before speaking to the whole class.", answer: "nervous", studentAnswer: "grateful", explanationEn: "People often feel nervous before speaking in public.", explanationZh: "在全班面前讲话前，人们常会感到 nervous。" },
      { sentenceBefore: "Sam was", sentenceAfter: "because he lost his favourite book.", answer: "upset", studentAnswer: "cheerful", explanationEn: "Losing something important can make a person upset.", explanationZh: "丢失重要物品会让人感到 upset。" },
      { sentenceBefore: "I am", sentenceAfter: "for all the help you gave me.", answer: "grateful", studentAnswer: "nervous", explanationEn: "Grateful means thankful for help or kindness.", explanationZh: "grateful 表示对帮助或善意心怀感激。" },
      { sentenceBefore: "Please do not", sentenceAfter: "about such a small problem.", answer: "argue", studentAnswer: "trust", explanationEn: "Argue means disagree, often with strong feelings.", explanationZh: "argue 表示意见不合并发生争论。" },
      { sentenceBefore: "Good friends", sentenceAfter: "each other during difficult times.", answer: "support", studentAnswer: "argue", explanationEn: "Support means give help or encouragement.", explanationZh: "support 表示给予帮助或鼓励。" },
      { sentenceBefore: "You can", sentenceAfter: "Mia because she always tells the truth.", answer: "trust", studentAnswer: "support", explanationEn: "We trust someone who is honest and reliable.", explanationZh: "诚实可靠的人值得 trust。" }
    ],
    corrections: [
      { prompt: "My uncle is my mother's sister.", answer: "My aunt is my mother's sister.", studentAnswer: "My uncle is my mother's sister.", explanationEn: "Aunt is used for a parent's sister. Uncle is used for a parent's brother.", explanationZh: "父母的姐妹是 aunt；父母的兄弟是 uncle。", tag: "Family word" },
      { prompt: "I was very cheerful when my best friend moved away.", answer: "I was very upset when my best friend moved away.", studentAnswer: "I was very cheerful when my best friend moved away.", explanationEn: "Moving away usually causes sadness, so upset fits the situation better than cheerful.", explanationZh: "好朋友搬走通常让人难过，因此用 upset，不用 cheerful。", tag: "Meaning" },
      { prompt: "She felt nervous to her parents' help.", answer: "She felt grateful for her parents' help.", studentAnswer: "She felt nervous to her parents' help.", explanationEn: "The natural phrase is grateful for someone's help.", explanationZh: "正确搭配是 be grateful for someone's help。", tag: "Collocation" },
      { prompt: "The two brothers argued each other about the game.", answer: "The two brothers argued with each other about the game.", studentAnswer: "The two brothers argued each other about the game.", explanationEn: "Use argue with someone about something.", explanationZh: "固定搭配是 argue with someone about something。", tag: "Preposition" },
      { prompt: "I support my sister because I do not believe her.", answer: "I trust my sister because I believe her.", studentAnswer: "I support my sister because I do not believe her.", explanationEn: "Trust matches believe someone. Support means help or encourage someone.", explanationZh: "相信某人要用 trust；support 表示帮助或鼓励。", tag: "Word choice" }
    ],
    creativePrompt: "Use five words from today's list to write a short message that comforts and supports a nervous family member.",
    examples: [
      { en: "My aunt stayed cheerful and helped me feel less nervous.", zh: "我的姨妈保持乐观，让我不再那么紧张。" },
      { en: "I am grateful for every relative who came to support me.", zh: "我感谢每一位前来支持我的亲人。" },
      { en: "Family members may argue, but they can still trust each other.", zh: "家人可能会争吵，但仍然可以互相信任。" }
    ]
  },
  {
    id: "012",
    version: "v12",
    date: "2026-10-09",
    topic: "Clothes & Appearance",
    title: "English Daily Vocabulary: Clothes & Appearance",
    words: [
      { word: "jacket", meaning: "夹克；短外套", phonetic: "/ˈdʒækɪt/", audioUrl: "/audio/papers/012/words/jacket.mp3" },
      { word: "sweater", meaning: "毛衣", phonetic: "/ˈswetər/", audioUrl: "/audio/papers/012/words/sweater.mp3" },
      { word: "trousers", meaning: "裤子", phonetic: "/ˈtraʊzərz/", audioUrl: "/audio/papers/012/words/trousers.mp3" },
      { word: "skirt", meaning: "裙子", phonetic: "/skɜːrt/", audioUrl: "/audio/papers/012/words/skirt.mp3" },
      { word: "gloves", meaning: "手套", phonetic: "/ɡlʌvz/", audioUrl: "/audio/papers/012/words/gloves.mp3" },
      { word: "pocket", meaning: "衣袋；口袋", phonetic: "/ˈpɑːkɪt/", audioUrl: "/audio/papers/012/words/pocket.mp3" },
      { word: "size", meaning: "尺码；大小", phonetic: "/saɪz/", audioUrl: "/audio/papers/012/words/size.mp3" },
      { word: "fit", meaning: "合身；适合", phonetic: "/fɪt/", audioUrl: "/audio/papers/012/words/fit.mp3" },
      { word: "smart", meaning: "整洁漂亮的；时髦的", phonetic: "/smɑːrt/", audioUrl: "/audio/papers/012/words/smart.mp3" },
      { word: "casual", meaning: "休闲的；随意的", phonetic: "/ˈkæʒuəl/", audioUrl: "/audio/papers/012/words/casual.mp3" }
    ],
    reading:
      "Ella needed smart clothes for a family celebration. At a shop, she first tried a blue sweater with a black skirt, but the sweater was the wrong size. Next, she put on a short jacket and a pair of trousers. They fit her well and looked smart without being too formal. The jacket also had a useful pocket for her phone. Ella usually preferred casual clothes, so she was pleased that the outfit felt comfortable. Before leaving, she bought warm gloves for the cold evening. She chose the jacket and trousers because they looked good and were easy to wear.",
    readingAudioUrl: "/audio/papers/012/reading.mp3",
    questions: [
      { question: "Why did Ella go shopping?", answer: "She needed smart clothes for a family celebration.", studentAnswer: "She needed sports clothes for a match.", explanationEn: "Ella was preparing for a family celebration, not a sports match.", explanationZh: "Ella 为家庭庆祝活动挑选 smart clothes，不是去买运动服。", tag: "Reason" },
      { question: "Why did Ella not choose the blue sweater?", answer: "Because it was the wrong size.", studentAnswer: "Because it had no pocket.", explanationEn: "The text says the sweater was the wrong size. The pocket belonged to the jacket.", explanationZh: "原文说 sweater 的 size 不合适；pocket 是 jacket 上的。", tag: "Reading detail" },
      { question: "What did Ella wear with the short jacket?", answer: "She wore a pair of trousers.", studentAnswer: "She wore gloves and a skirt.", explanationEn: "Ella tried the short jacket with trousers.", explanationZh: "Ella 把短 jacket 和 trousers 搭配在一起。", tag: "Object" },
      { question: "Why was the jacket's pocket useful?", answer: "She could put her phone in it.", studentAnswer: "It changed the jacket's size.", explanationEn: "The pocket was useful because it could hold her phone.", explanationZh: "pocket 可以装手机，所以很实用。", tag: "Purpose" },
      { question: "Which word means \"relaxed and suitable for everyday wear\"?", answer: "casual", studentAnswer: "smart", explanationEn: "Casual describes relaxed everyday clothes. Smart clothes look neat and suitable for a special event or work.", explanationZh: "casual 指日常休闲服装；smart 指整洁漂亮、适合较正式场合的服装。", tag: "Meaning" }
    ],
    wordStudy: [
      { word: "fit", collocations: ["fit well", "fit perfectly", "fit someone"], similar: ["suit", "match"], note: "Fit is mainly about the correct size and shape. Suit means look good on someone." },
      { word: "size", collocations: ["the right size", "what size", "a larger size"], similar: ["measurement", "fit"], note: "Use size for how large clothes are. Ask What size are you? when shopping." },
      { word: "smart", collocations: ["look smart", "smart clothes", "smart jacket"], similar: ["neat", "stylish"], note: "For clothes, smart means neat and well dressed. It does not mean intelligent in this context." }
    ],
    blanks: [
      { sentenceBefore: "Take a light", sentenceAfter: "because it may be cool this evening.", answer: "jacket", studentAnswer: "skirt", explanationEn: "A jacket is an outer layer worn on the upper body.", explanationZh: "jacket 是穿在上身外层的短外套。" },
      { sentenceBefore: "This wool", sentenceAfter: "keeps me warm in winter.", answer: "sweater", studentAnswer: "pocket", explanationEn: "A sweater is a warm knitted item of clothing.", explanationZh: "sweater 是保暖的针织毛衣。" },
      { sentenceBefore: "These", sentenceAfter: "are too long for me.", answer: "trousers", studentAnswer: "jacket", explanationEn: "Trousers is plural, so it matches these and are.", explanationZh: "trousers 是复数形式，要与 these 和 are 搭配。" },
      { sentenceBefore: "She wore a blue", sentenceAfter: "with a white shirt.", answer: "skirt", studentAnswer: "trousers", explanationEn: "A skirt is one item, so a blue skirt is correct.", explanationZh: "skirt 是单数服装，因此用 a blue skirt。" },
      { sentenceBefore: "Wear your", sentenceAfter: "to keep your hands warm.", answer: "gloves", studentAnswer: "pocket", explanationEn: "Gloves cover and warm your hands.", explanationZh: "gloves 戴在手上，可以保暖。" },
      { sentenceBefore: "I keep my bus card in this", sentenceAfter: ".", answer: "pocket", studentAnswer: "size", explanationEn: "A pocket is a small part of clothing used to hold things.", explanationZh: "pocket 是衣服上用来装小物品的口袋。" },
      { sentenceBefore: "Do you have this shirt in a larger", sentenceAfter: "?", answer: "size", studentAnswer: "fit", explanationEn: "A larger size means a bigger version of the same clothing item.", explanationZh: "larger size 指同款衣服更大的尺码。" },
      { sentenceBefore: "These shoes", sentenceAfter: "me perfectly.", answer: "fit", studentAnswer: "size", explanationEn: "Fit means be the correct size and shape for someone.", explanationZh: "fit 表示尺寸和形状适合某人。" },
      { sentenceBefore: "You look very", sentenceAfter: "in that dark suit.", answer: "smart", studentAnswer: "casual", explanationEn: "A dark suit usually looks neat and smart.", explanationZh: "深色西装通常显得整洁漂亮，因此用 smart。" },
      { sentenceBefore: "Jeans and a T-shirt are fine for a", sentenceAfter: "weekend lunch.", answer: "casual", studentAnswer: "smart", explanationEn: "Casual describes a relaxed, informal occasion.", explanationZh: "casual 用于轻松、不正式的场合。" }
    ],
    corrections: [
      { prompt: "I need a new trousers for school.", answer: "I need a new pair of trousers for school.", studentAnswer: "I need a new trousers for school.", explanationEn: "Trousers is plural. Say a pair of trousers when counting one item.", explanationZh: "trousers 是复数名词，一条裤子要说 a pair of trousers。", tag: "Plural noun" },
      { prompt: "These gloves keeps my hands warm.", answer: "These gloves keep my hands warm.", studentAnswer: "These gloves keeps my hands warm.", explanationEn: "Gloves is plural, so use keep, not keeps.", explanationZh: "gloves 是复数，谓语用 keep，不用 keeps。", tag: "Subject-verb agreement" },
      { prompt: "This jacket fits me because it is too small.", answer: "This jacket does not fit me because it is too small.", studentAnswer: "This jacket fits me because it is too small.", explanationEn: "If clothing is too small, it does not fit correctly.", explanationZh: "衣服太小就不合身，因此要说 does not fit。", tag: "Logic" },
      { prompt: "My phone is in the jacket's glove.", answer: "My phone is in the jacket's pocket.", studentAnswer: "My phone is in the jacket's glove.", explanationEn: "A pocket holds small things. A glove covers a hand.", explanationZh: "pocket 用来装小物品；glove 戴在手上。", tag: "Meaning" },
      { prompt: "He wore casual clothes to the formal dinner, so he looked very smart for the event.", answer: "He wore smart clothes to the formal dinner, so he looked right for the event.", studentAnswer: "He wore casual clothes to the formal dinner, so he looked very smart for the event.", explanationEn: "A formal dinner normally calls for smart rather than casual clothes.", explanationZh: "正式晚宴通常应穿 smart clothes，而不是 casual clothes。", tag: "Register" }
    ],
    creativePrompt: "Use five words from today's list to describe what you would wear to a casual outing and to a smart celebration.",
    examples: [
      { en: "This jacket is the right size and fits me well.", zh: "这件夹克尺码合适，而且很合身。" },
      { en: "She put her gloves in the pocket of her sweater.", zh: "她把手套放进毛衣的口袋里。" },
      { en: "The trousers look smart, but the T-shirt is more casual.", zh: "这条裤子看起来很整洁时髦，而这件 T 恤更休闲。" }
    ]
  },
  {
    id: "013",
    version: "v13",
    date: "2026-10-12",
    topic: "Housework & Home",
    title: "English Daily Vocabulary: Housework & Home",
    words: [
      { word: "chore", meaning: "日常杂务；家务", phonetic: "/tʃɔːr/", audioUrl: "/audio/papers/013/words/chore.mp3" },
      { word: "tidy", meaning: "整理；整洁的", phonetic: "/ˈtaɪdi/", audioUrl: "/audio/papers/013/words/tidy.mp3" },
      { word: "sweep", meaning: "扫；清扫", phonetic: "/swiːp/", audioUrl: "/audio/papers/013/words/sweep.mp3" },
      { word: "dust", meaning: "灰尘；擦去灰尘", phonetic: "/dʌst/", audioUrl: "/audio/papers/013/words/dust.mp3" },
      { word: "laundry", meaning: "待洗或洗好的衣物；洗衣服", phonetic: "/ˈlɔːndri/", audioUrl: "/audio/papers/013/words/laundry.mp3" },
      { word: "dishwasher", meaning: "洗碗机", phonetic: "/ˈdɪʃwɑːʃər/", audioUrl: "/audio/papers/013/words/dishwasher.mp3" },
      { word: "vacuum", meaning: "吸尘器；用吸尘器清洁", phonetic: "/ˈvækjuːm/", audioUrl: "/audio/papers/013/words/vacuum.mp3" },
      { word: "shelf", meaning: "架子；搁板", phonetic: "/ʃelf/", audioUrl: "/audio/papers/013/words/shelf.mp3" },
      { word: "cupboard", meaning: "橱柜；壁橱", phonetic: "/ˈkʌbərd/", audioUrl: "/audio/papers/013/words/cupboard.mp3" },
      { word: "borrow", meaning: "借入；借用", phonetic: "/ˈbɑːroʊ/", audioUrl: "/audio/papers/013/words/borrow.mp3" }
    ],
    reading:
      "Noah's Saturday chore was to help clean the flat before his grandparents arrived. He began by putting books back on the shelf and clothes in the cupboard to make his room tidy. Then he used a cloth to dust the desk and sweep the kitchen floor. His sister loaded the dishwasher while their father started the laundry. Noah wanted to vacuum the living room, but the machine was broken. He went next door to borrow one from a neighbour. Working together made every chore quicker, and the family finished before lunch. Noah felt pleased when the flat looked clean and welcoming.",
    readingAudioUrl: "/audio/papers/013/reading.mp3",
    questions: [
      { question: "Why did Noah's family clean the flat?", answer: "Because his grandparents were coming.", studentAnswer: "Because they wanted to sell the dishwasher.", explanationEn: "The family cleaned before Noah's grandparents arrived.", explanationZh: "Noah 一家打扫房子，是因为祖父母要来。", tag: "Reason" },
      { question: "How did Noah make his room tidy?", answer: "He put books on the shelf and clothes in the cupboard.", studentAnswer: "He put all the books in the dishwasher.", explanationEn: "Books belonged on the shelf, and clothes went in the cupboard.", explanationZh: "books 放回 shelf，clothes 放进 cupboard，房间因此变整洁。", tag: "Reading detail" },
      { question: "What did Noah use to dust the desk?", answer: "He used a cloth.", studentAnswer: "He used the laundry.", explanationEn: "A cloth can remove dust from a desk. Laundry means clothes that need washing or have been washed.", explanationZh: "擦桌上灰尘用 cloth；laundry 指待洗或洗好的衣物。", tag: "Object" },
      { question: "Why did Noah borrow a vacuum?", answer: "Because his family's vacuum was broken.", studentAnswer: "Because he wanted to clean the dishes.", explanationEn: "Noah needed a working vacuum for the living room because the one at home was broken.", explanationZh: "家里的 vacuum 坏了，所以 Noah 向邻居借了一台。", tag: "Cause and effect" },
      { question: "Which word means \"take and use something that belongs to another person, then return it\"?", answer: "borrow", studentAnswer: "sweep", explanationEn: "Borrow means receive something for a short time and return it later.", explanationZh: "borrow 表示暂时借用别人的东西，之后归还。", tag: "Meaning" }
    ],
    wordStudy: [
      { word: "borrow", collocations: ["borrow a book", "borrow something from someone", "borrow for a week"], similar: ["use", "take"], note: "Borrow means take temporarily. Lend means give something temporarily: borrow from, but lend to." },
      { word: "tidy", collocations: ["tidy a room", "keep tidy", "clean and tidy"], similar: ["neat", "organised"], note: "Tidy can be an adjective or a verb: a tidy room; tidy your room." },
      { word: "laundry", collocations: ["do the laundry", "a laundry basket", "dirty laundry"], similar: ["washing", "clothes"], note: "Laundry is uncountable. Say some laundry, not a laundry, when you mean clothes." }
    ],
    blanks: [
      { sentenceBefore: "Washing the dishes is my least favourite", sentenceAfter: ".", answer: "chore", studentAnswer: "shelf", explanationEn: "A chore is a regular task, especially at home.", explanationZh: "chore 是需要经常完成的日常杂务或家务。" },
      { sentenceBefore: "Please", sentenceAfter: "your bedroom before your friends arrive.", answer: "tidy", studentAnswer: "borrow", explanationEn: "Tidy a room means put things in the correct places.", explanationZh: "tidy a room 表示把物品整理归位。" },
      { sentenceBefore: "Use this broom to", sentenceAfter: "the leaves from the floor.", answer: "sweep", studentAnswer: "dust", explanationEn: "We sweep a floor with a broom.", explanationZh: "用 broom 扫地要搭配 sweep。" },
      { sentenceBefore: "There is a lot of", sentenceAfter: "on the top of the bookcase.", answer: "dust", studentAnswer: "laundry", explanationEn: "Dust is the fine dirt that collects on surfaces.", explanationZh: "dust 是积在物体表面的细小灰尘。" },
      { sentenceBefore: "I usually do the", sentenceAfter: "on Sunday afternoon.", answer: "laundry", studentAnswer: "dishwasher", explanationEn: "Do the laundry means wash clothes.", explanationZh: "do the laundry 表示洗衣服。" },
      { sentenceBefore: "Put the dirty plates in the", sentenceAfter: ".", answer: "dishwasher", studentAnswer: "cupboard", explanationEn: "A dishwasher is a machine that cleans plates and other dishes.", explanationZh: "dishwasher 是清洗盘碗的机器。" },
      { sentenceBefore: "We use the", sentenceAfter: "to clean dust from the carpet.", answer: "vacuum", studentAnswer: "sweep", explanationEn: "A vacuum removes dirt and dust from carpets.", explanationZh: "vacuum 可以吸走地毯上的灰尘和污物。" },
      { sentenceBefore: "The dictionaries are on the top", sentenceAfter: ".", answer: "shelf", studentAnswer: "cupboard", explanationEn: "A shelf is a flat surface used for storing or displaying things.", explanationZh: "shelf 是放置或展示物品的平板架。" },
      { sentenceBefore: "The cups are inside the kitchen", sentenceAfter: ".", answer: "cupboard", studentAnswer: "shelf", explanationEn: "A cupboard is a storage space with doors.", explanationZh: "cupboard 是带门的储物柜。" },
      { sentenceBefore: "May I", sentenceAfter: "your ruler for a minute?", answer: "borrow", studentAnswer: "tidy", explanationEn: "Borrow means use someone else's item for a short time.", explanationZh: "borrow 表示短时间借用别人的物品。" }
    ],
    corrections: [
      { prompt: "I borrow my sister my umbrella.", answer: "I lend my sister my umbrella.", studentAnswer: "I borrow my sister my umbrella.", explanationEn: "Lend means give temporarily. Borrow means receive temporarily.", explanationZh: "lend 是借出；borrow 是借入。这里是把伞借给姐姐，所以用 lend。", tag: "Confusing verbs" },
      { prompt: "There are many dust on the shelf.", answer: "There is a lot of dust on the shelf.", studentAnswer: "There are many dust on the shelf.", explanationEn: "Dust is uncountable, so use a lot of and a singular verb.", explanationZh: "dust 是不可数名词，应使用 a lot of 和单数谓语 is。", tag: "Uncountable noun" },
      { prompt: "Please sweep the desk with a cloth.", answer: "Please dust the desk with a cloth.", studentAnswer: "Please sweep the desk with a cloth.", explanationEn: "We dust a desk with a cloth and sweep a floor with a broom.", explanationZh: "用布擦桌子说 dust the desk；用扫帚扫地说 sweep the floor。", tag: "Collocation" },
      { prompt: "Put the clean plates in the dishwasher for storage.", answer: "Put the clean plates in the cupboard for storage.", studentAnswer: "Put the clean plates in the dishwasher for storage.", explanationEn: "A dishwasher cleans dishes. A cupboard stores clean dishes.", explanationZh: "dishwasher 用来洗碗；cupboard 用来存放干净的盘碗。", tag: "Meaning" },
      { prompt: "My room is tidy because all my clothes are on the floor.", answer: "My room is untidy because all my clothes are on the floor.", studentAnswer: "My room is tidy because all my clothes are on the floor.", explanationEn: "Clothes on the floor make a room untidy, not tidy.", explanationZh: "衣服散落在地上会让房间 untidy，而不是 tidy。", tag: "Logic" }
    ],
    creativePrompt: "Use five words from today's list to write a fair weekend housework plan for your family.",
    examples: [
      { en: "I tidy the shelves while my brother sweeps the floor.", zh: "我整理架子，而弟弟负责扫地。" },
      { en: "We do the laundry and load the dishwasher after breakfast.", zh: "早餐后我们洗衣服并把餐具放进洗碗机。" },
      { en: "Can I borrow your vacuum to finish this chore?", zh: "我能借用你的吸尘器完成这项家务吗？" }
    ]
  },
  {
    id: "014",
    version: "v14",
    date: "2026-10-14",
    topic: "Music & Performance",
    title: "English Daily Vocabulary: Music & Performance",
    words: [
      { word: "concert", meaning: "音乐会", phonetic: "/ˈkɑːnsərt/", audioUrl: "/audio/papers/014/words/concert.mp3" },
      { word: "stage", meaning: "舞台", phonetic: "/steɪdʒ/", audioUrl: "/audio/papers/014/words/stage.mp3" },
      { word: "audience", meaning: "观众", phonetic: "/ˈɔːdiəns/", audioUrl: "/audio/papers/014/words/audience.mp3" },
      { word: "instrument", meaning: "乐器", phonetic: "/ˈɪnstrəmənt/", audioUrl: "/audio/papers/014/words/instrument.mp3" },
      { word: "guitar", meaning: "吉他", phonetic: "/ɡɪˈtɑːr/", audioUrl: "/audio/papers/014/words/guitar.mp3" },
      { word: "musician", meaning: "音乐家；乐手", phonetic: "/mjuˈzɪʃən/", audioUrl: "/audio/papers/014/words/musician.mp3" },
      { word: "perform", meaning: "表演；演奏", phonetic: "/pərˈfɔːrm/", audioUrl: "/audio/papers/014/words/perform.mp3" },
      { word: "clap", meaning: "鼓掌", phonetic: "/klæp/", audioUrl: "/audio/papers/014/words/clap.mp3" },
      { word: "rhythm", meaning: "节奏", phonetic: "/ˈrɪðəm/", audioUrl: "/audio/papers/014/words/rhythm.mp3" },
      { word: "melody", meaning: "旋律", phonetic: "/ˈmelədi/", audioUrl: "/audio/papers/014/words/melody.mp3" }
    ],
    reading:
      "Liam's school held a concert on Friday evening. He walked onto the stage with his guitar and felt nervous when he saw the large audience. His music teacher, a professional musician, reminded him to listen to the rhythm and enjoy the melody. The guitar was Liam's favourite instrument, and he had practised for weeks. When it was time to perform, he took a slow breath and began to play. At the end of the song, everyone started to clap. Liam smiled because the concert had gone well, and he was proud that he had stayed calm on stage.",
    readingAudioUrl: "/audio/papers/014/reading.mp3",
    questions: [
      { question: "Why did Liam feel nervous when he walked onto the stage?", answer: "Because he saw the large audience.", studentAnswer: "Because he had forgotten his guitar.", explanationEn: "Liam had his guitar, but seeing many people in the audience made him nervous.", explanationZh: "Liam 带着 guitar；让他紧张的是看到台下有很多 audience。", tag: "Reason" },
      { question: "Who reminded Liam to listen to the rhythm?", answer: "His music teacher, a professional musician, reminded him.", studentAnswer: "A member of the audience reminded him.", explanationEn: "The music teacher gave Liam advice before he performed.", explanationZh: "在 Liam 表演前，给他提醒的是 music teacher，也是一位 professional musician。", tag: "Reading detail" },
      { question: "What was Liam's favourite instrument?", answer: "The guitar was his favourite instrument.", studentAnswer: "The piano was his favourite instrument.", explanationEn: "The passage directly says that the guitar was Liam's favourite instrument.", explanationZh: "原文明确说明 Liam 最喜欢的 instrument 是 guitar。", tag: "Object" },
      { question: "What did the audience do at the end of the song?", answer: "They started to clap.", studentAnswer: "They walked onto the stage.", explanationEn: "The audience clapped to show that they enjoyed the performance.", explanationZh: "歌曲结束后，audience 用 clap 表达对表演的喜爱。", tag: "Action" },
      { question: "Which word means \"play music or act in front of people\"?", answer: "perform", studentAnswer: "practise", explanationEn: "Perform means present music or acting to an audience. Practise means prepare by repeating an activity.", explanationZh: "perform 是面向观众表演；practise 是在正式表演前反复练习。", tag: "Meaning" }
    ],
    wordStudy: [
      { word: "perform", collocations: ["perform on stage", "perform a song", "perform well"], similar: ["play", "act"], note: "Perform is a verb. Performance is the related noun: give a performance." },
      { word: "audience", collocations: ["a large audience", "audience members", "in front of an audience"], similar: ["crowd", "spectators"], note: "An audience watches or listens to a show. Spectators usually watch a sport or event." },
      { word: "rhythm", collocations: ["keep the rhythm", "a strong rhythm", "a sense of rhythm"], similar: ["beat", "pattern"], note: "Rhythm is the regular beat of music. Melody is the tune that you can sing or remember." }
    ],
    blanks: [
      { sentenceBefore: "We bought tickets for the school", sentenceAfter: "on Friday evening.", answer: "concert", studentAnswer: "stage", explanationEn: "A concert is an event where music is performed.", explanationZh: "concert 是现场演奏或演唱音乐的活动。" },
      { sentenceBefore: "The singer walked onto the", sentenceAfter: "and picked up the microphone.", answer: "stage", studentAnswer: "audience", explanationEn: "The stage is the raised area where performers appear.", explanationZh: "stage 是表演者进行演出的舞台。" },
      { sentenceBefore: "The", sentenceAfter: "became quiet when the music began.", answer: "audience", studentAnswer: "musician", explanationEn: "The audience is the group of people watching or listening.", explanationZh: "audience 指观看或聆听演出的观众群体。" },
      { sentenceBefore: "Which musical", sentenceAfter: "would you like to learn?", answer: "instrument", studentAnswer: "melody", explanationEn: "A guitar, piano, or violin is a musical instrument.", explanationZh: "guitar、piano 和 violin 都属于 musical instrument。" },
      { sentenceBefore: "Maya plays the", sentenceAfter: "in the school band.", answer: "guitar", studentAnswer: "rhythm", explanationEn: "A guitar is a stringed musical instrument.", explanationZh: "guitar 是一种有弦的乐器。" },
      { sentenceBefore: "The young", sentenceAfter: "writes and plays her own songs.", answer: "musician", studentAnswer: "audience", explanationEn: "A musician is someone who plays or creates music.", explanationZh: "musician 是演奏或创作音乐的人。" },
      { sentenceBefore: "Our band will", sentenceAfter: "three songs at the festival.", answer: "perform", studentAnswer: "clap", explanationEn: "Perform means play or present something for an audience.", explanationZh: "perform 表示为观众演奏或表演。" },
      { sentenceBefore: "Please", sentenceAfter: "at the end to thank the performers.", answer: "clap", studentAnswer: "perform", explanationEn: "Clap means hit your hands together to show approval.", explanationZh: "clap 表示拍手鼓掌，通常用来表示赞赏。" },
      { sentenceBefore: "Tap your foot to keep the", sentenceAfter: "of the music.", answer: "rhythm", studentAnswer: "melody", explanationEn: "Rhythm is the regular beat or timing in music.", explanationZh: "rhythm 是音乐中有规律的节拍和速度。" },
      { sentenceBefore: "I remembered the song because its", sentenceAfter: "was simple and beautiful.", answer: "melody", studentAnswer: "instrument", explanationEn: "A melody is the tune or sequence of musical notes.", explanationZh: "melody 指由音符组成、可以哼唱或记住的旋律。" }
    ],
    corrections: [
      { prompt: "We watched the concert on the audience.", answer: "We watched the concert from the audience.", studentAnswer: "We watched the concert on the audience.", explanationEn: "You sit or stand in the audience, and you can watch a concert from the audience.", explanationZh: "观众身处 audience 中，从观众席观看演出要用 from the audience。", tag: "Preposition" },
      { prompt: "She played a beautiful guitar on the instrument.", answer: "She played a beautiful melody on the guitar.", studentAnswer: "She played a beautiful guitar on the instrument.", explanationEn: "You play a melody on an instrument such as a guitar.", explanationZh: "在 guitar 等 instrument 上演奏的是 melody。", tag: "Word choice" },
      { prompt: "The musician performed very good.", answer: "The musician performed very well.", studentAnswer: "The musician performed very good.", explanationEn: "Use the adverb well to describe how someone performed.", explanationZh: "修饰动词 performed 要用副词 well，不能用形容词 good。", tag: "Adverb" },
      { prompt: "Everyone clapped the singer after the song.", answer: "Everyone clapped for the singer after the song.", studentAnswer: "Everyone clapped the singer after the song.", explanationEn: "Use clap for someone when showing approval of that person.", explanationZh: "为某人鼓掌要使用固定搭配 clap for someone。", tag: "Collocation" },
      { prompt: "The melody tells us how fast the music moves.", answer: "The rhythm tells us how fast the music moves.", studentAnswer: "The melody tells us how fast the music moves.", explanationEn: "Rhythm controls the beat and timing. Melody is the tune made by a sequence of notes.", explanationZh: "rhythm 表示节拍和速度；melody 是由音符组成的旋律。", tag: "Confusing words" }
    ],
    creativePrompt: "Use five words from today's list to write a short review of a school concert or performance.",
    examples: [
      { en: "The musician walked onto the stage with her guitar.", zh: "那位乐手拿着吉他走上舞台。" },
      { en: "The audience clapped after the band performed the final song.", zh: "乐队演奏完最后一首歌后，观众鼓起了掌。" },
      { en: "This instrument gives the melody a strong rhythm.", zh: "这种乐器让这段旋律有了强烈的节奏。" }
    ]
  },
  {
    id: "015",
    version: "v15",
    date: "2026-10-15",
    topic: "Air Travel & Holidays",
    title: "English Daily Vocabulary: Air Travel & Holidays",
    words: [
      { word: "airline", meaning: "航空公司", phonetic: "/ˈerlaɪn/", audioUrl: "/audio/papers/015/words/airline.mp3" },
      { word: "airport", meaning: "机场", phonetic: "/ˈerpɔːrt/", audioUrl: "/audio/papers/015/words/airport.mp3" },
      { word: "passport", meaning: "护照", phonetic: "/ˈpæspɔːrt/", audioUrl: "/audio/papers/015/words/passport.mp3" },
      { word: "boarding", meaning: "登机；上船", phonetic: "/ˈbɔːrdɪŋ/", audioUrl: "/audio/papers/015/words/boarding.mp3" },
      { word: "departure", meaning: "离开；出发", phonetic: "/dɪˈpɑːrtʃər/", audioUrl: "/audio/papers/015/words/departure.mp3" },
      { word: "destination", meaning: "目的地", phonetic: "/ˌdestɪˈneɪʃən/", audioUrl: "/audio/papers/015/words/destination.mp3" },
      { word: "abroad", meaning: "在国外；到国外", phonetic: "/əˈbrɔːd/", audioUrl: "/audio/papers/015/words/abroad.mp3" },
      { word: "reserve", meaning: "预订；保留", phonetic: "/rɪˈzɜːrv/", audioUrl: "/audio/papers/015/words/reserve.mp3" },
      { word: "accommodation", meaning: "住处；住宿", phonetic: "/əˌkɑːməˈdeɪʃən/", audioUrl: "/audio/papers/015/words/accommodation.mp3" },
      { word: "tourist", meaning: "游客", phonetic: "/ˈtʊrɪst/", audioUrl: "/audio/papers/015/words/tourist.mp3" }
    ],
    reading:
      "Emma's family were travelling abroad for the first time. They used an airline website to reserve their seats and accommodation near the beach. On the morning of their departure, they arrived at the airport early. Emma checked that her passport was safely in her bag. After receiving her boarding pass, she looked at the departure screen to find the correct gate. Their destination was Lisbon, a city Emma had always wanted to visit. When they arrived, a friendly tourist helped the family read a map. Emma felt excited because the holiday had begun smoothly.",
    readingAudioUrl: "/audio/papers/015/reading.mp3",
    questions: [
      { question: "Why was this journey special for Emma's family?", answer: "It was their first time travelling abroad.", studentAnswer: "It was their first visit to an airport restaurant.", explanationEn: "The passage says that the family had never travelled abroad before.", explanationZh: "原文说明这是全家第一次 travel abroad，也就是第一次出国旅行。", tag: "Reason" },
      { question: "What did the family reserve online?", answer: "They reserved their seats and accommodation.", studentAnswer: "They reserved passports and maps.", explanationEn: "The airline website was used to book seats and accommodation, not travel documents.", explanationZh: "他们通过 airline 网站预订 seats 和 accommodation，不是预订护照或地图。", tag: "Reading detail" },
      { question: "Where did Emma keep her passport?", answer: "She kept it safely in her bag.", studentAnswer: "She left it on the departure screen.", explanationEn: "Emma checked that the passport was in her bag before boarding.", explanationZh: "boarding 前，Emma 确认 passport 安全地放在包里。", tag: "Place" },
      { question: "How did Emma find the correct gate?", answer: "She looked at the departure screen.", studentAnswer: "She asked the tourist at the destination.", explanationEn: "At the airport, the departure screen showed Emma which gate to use.", explanationZh: "在 airport 内，Emma 通过 departure screen 找到正确登机口。", tag: "Action" },
      { question: "Which word means \"the place someone is travelling to\"?", answer: "destination", studentAnswer: "departure", explanationEn: "Destination is the place you are going to. Departure is the act or time of leaving.", explanationZh: "destination 是要去的目的地；departure 是离开或出发。", tag: "Meaning" }
    ],
    wordStudy: [
      { word: "reserve", collocations: ["reserve a seat", "reserve a room", "reserve in advance"], similar: ["book", "keep"], note: "Reserve and book both mean arrange something for later use. Reserve can also mean keep something for a special purpose." },
      { word: "departure", collocations: ["departure time", "departure gate", "before departure"], similar: ["leaving", "take-off"], note: "Departure means leaving. Its opposite is arrival. A plane takes off after departure procedures." },
      { word: "accommodation", collocations: ["book accommodation", "holiday accommodation", "comfortable accommodation"], similar: ["lodging", "place to stay"], note: "Accommodation is uncountable in British English: say some accommodation, not an accommodation." }
    ],
    blanks: [
      { sentenceBefore: "Which", sentenceAfter: "are you flying with?", answer: "airline", studentAnswer: "airport", explanationEn: "An airline is a company that carries passengers by plane.", explanationZh: "airline 是经营飞机客运服务的航空公司。" },
      { sentenceBefore: "We should arrive at the", sentenceAfter: "two hours before the plane leaves.", answer: "airport", studentAnswer: "destination", explanationEn: "An airport is the place where planes arrive and leave.", explanationZh: "airport 是飞机起飞和降落的机场。" },
      { sentenceBefore: "You need a valid", sentenceAfter: "to travel to many countries.", answer: "passport", studentAnswer: "tourist", explanationEn: "A passport is an official document used for international travel.", explanationZh: "passport 是国际旅行时使用的官方身份证件。" },
      { sentenceBefore: "Please have your pass ready when", sentenceAfter: "begins.", answer: "boarding", studentAnswer: "departure", explanationEn: "Boarding is the process of getting onto a plane, ship, or train.", explanationZh: "boarding 指登上飞机、轮船或火车的过程。" },
      { sentenceBefore: "Our", sentenceAfter: "time has changed from 8:00 to 8:30.", answer: "departure", studentAnswer: "destination", explanationEn: "Departure time is the time when a journey begins.", explanationZh: "departure time 指旅程开始、交通工具出发的时间。" },
      { sentenceBefore: "Paris is our final", sentenceAfter: "after changing planes in Rome.", answer: "destination", studentAnswer: "airport", explanationEn: "A destination is the final place a traveller wants to reach.", explanationZh: "destination 是旅行者最终要到达的目的地。" },
      { sentenceBefore: "My cousin lives", sentenceAfter: "and returns home every summer.", answer: "abroad", studentAnswer: "tourist", explanationEn: "Abroad means in or to another country.", explanationZh: "abroad 表示在国外或到国外。" },
      { sentenceBefore: "We need to", sentenceAfter: "a table because the restaurant is popular.", answer: "reserve", studentAnswer: "boarding", explanationEn: "Reserve means arrange for a place or item to be kept for you.", explanationZh: "reserve 表示提前预订，让位置或物品为你保留。" },
      { sentenceBefore: "The price includes transport and three nights of", sentenceAfter: ".", answer: "accommodation", studentAnswer: "airline", explanationEn: "Accommodation means a place to stay during a journey.", explanationZh: "accommodation 指旅行期间居住的地方或住宿服务。" },
      { sentenceBefore: "The", sentenceAfter: "asked a local person to take a photo.", answer: "tourist", studentAnswer: "passport", explanationEn: "A tourist is a person visiting a place for pleasure.", explanationZh: "tourist 是为了游览而到访某地的游客。" }
    ],
    corrections: [
      { prompt: "We arrived to the airport at six o'clock.", answer: "We arrived at the airport at six o'clock.", studentAnswer: "We arrived to the airport at six o'clock.", explanationEn: "Use arrive at for a specific place such as an airport or station.", explanationZh: "到达机场或车站等具体地点要用 arrive at。", tag: "Preposition" },
      { prompt: "I need to reserve a passport before travelling.", answer: "I need to apply for a passport before travelling.", studentAnswer: "I need to reserve a passport before travelling.", explanationEn: "You apply for an official passport. You reserve a seat, room, or table.", explanationZh: "办理护照用 apply for a passport；预订座位、房间或桌位才用 reserve。", tag: "Collocation" },
      { prompt: "We found a comfortable accommodation near the beach.", answer: "We found comfortable accommodation near the beach.", studentAnswer: "We found a comfortable accommodation near the beach.", explanationEn: "Accommodation is normally uncountable, so do not use a or an before it.", explanationZh: "accommodation 通常是不可数名词，前面不能直接使用 a 或 an。", tag: "Uncountable noun" },
      { prompt: "Our departure is Madrid, and we will arrive there tonight.", answer: "Our destination is Madrid, and we will arrive there tonight.", studentAnswer: "Our departure is Madrid, and we will arrive there tonight.", explanationEn: "Madrid is the place being travelled to, so it is the destination.", explanationZh: "Madrid 是要到达的地方，因此应使用 destination，而不是 departure。", tag: "Confusing words" },
      { prompt: "She went to abroad during the school holiday.", answer: "She went abroad during the school holiday.", studentAnswer: "She went to abroad during the school holiday.", explanationEn: "Abroad is an adverb, so say go abroad without the preposition to.", explanationZh: "abroad 是副词，固定表达是 go abroad，前面不加 to。", tag: "Grammar" }
    ],
    creativePrompt: "Use five words from today's list to write a short checklist for a first trip abroad.",
    examples: [
      { en: "Check your passport before leaving for the airport.", zh: "出发去机场前检查好护照。" },
      { en: "The airline shows the departure gate on your boarding pass.", zh: "航空公司会在登机牌上显示出发登机口。" },
      { en: "We reserved accommodation close to our holiday destination.", zh: "我们在度假目的地附近预订了住宿。" }
    ]
  },
  {
    id: "016",
    version: "v16",
    date: "2026-10-16",
    topic: "Nature & Countryside",
    title: "English Daily Vocabulary: Nature & Countryside",
    words: [
      { word: "countryside", meaning: "乡村；乡下", phonetic: "/ˈkʌntrisaɪd/", audioUrl: "/audio/papers/016/words/countryside.mp3" },
      { word: "forest", meaning: "森林", phonetic: "/ˈfɔːrɪst/", audioUrl: "/audio/papers/016/words/forest.mp3" },
      { word: "mountain", meaning: "山；高山", phonetic: "/ˈmaʊntən/", audioUrl: "/audio/papers/016/words/mountain.mp3" },
      { word: "valley", meaning: "山谷；谷地", phonetic: "/ˈvæli/", audioUrl: "/audio/papers/016/words/valley.mp3" },
      { word: "path", meaning: "小路；小径", phonetic: "/pæθ/", audioUrl: "/audio/papers/016/words/path.mp3" },
      { word: "hill", meaning: "小山；山丘", phonetic: "/hɪl/", audioUrl: "/audio/papers/016/words/hill.mp3" },
      { word: "wildlife", meaning: "野生动物；野生生物", phonetic: "/ˈwaɪldlaɪf/", audioUrl: "/audio/papers/016/words/wildlife.mp3" },
      { word: "scenery", meaning: "风景；景色", phonetic: "/ˈsiːnəri/", audioUrl: "/audio/papers/016/words/scenery.mp3" },
      { word: "peaceful", meaning: "宁静的；平和的", phonetic: "/ˈpiːsfəl/", audioUrl: "/audio/papers/016/words/peaceful.mp3" },
      { word: "explore", meaning: "探索；探险", phonetic: "/ɪkˈsplɔːr/", audioUrl: "/audio/papers/016/words/explore.mp3" }
    ],
    reading:
      "Oliver spent the weekend with his aunt in the countryside. On Saturday morning, they followed a narrow path into a quiet forest. They climbed a small hill and saw a high mountain beyond the green valley. Oliver stopped several times to photograph the beautiful scenery. His aunt showed him signs of local wildlife, including a fox's footprints near a stream. The area felt peaceful because there were no cars or crowds. After lunch, they decided to explore another path beside the trees. Oliver returned home tired but happy and wanted to visit the countryside again.",
    readingAudioUrl: "/audio/papers/016/reading.mp3",
    questions: [
      { question: "Who did Oliver visit in the countryside?", answer: "He visited his aunt.", studentAnswer: "He visited a wildlife photographer.", explanationEn: "The first sentence says that Oliver stayed with his aunt for the weekend.", explanationZh: "第一句说明 Oliver 周末去 countryside 看望 aunt。", tag: "Reading detail" },
      { question: "Where did the narrow path lead?", answer: "It led into a quiet forest.", studentAnswer: "It led directly to a busy city.", explanationEn: "Oliver and his aunt followed the path into the forest.", explanationZh: "Oliver 和姨妈沿着 path 走进了 forest。", tag: "Place" },
      { question: "What did Oliver photograph?", answer: "He photographed the beautiful scenery.", studentAnswer: "He photographed cars in the valley.", explanationEn: "Oliver stopped during the walk to take pictures of the scenery.", explanationZh: "Oliver 在途中停下来拍摄美丽的 scenery。", tag: "Object" },
      { question: "Why did the area feel peaceful?", answer: "Because there were no cars or crowds.", studentAnswer: "Because the wildlife was very noisy.", explanationEn: "Without traffic and crowds, the countryside felt calm and peaceful.", explanationZh: "那里没有车辆和人群，所以 countryside 显得安静、peaceful。", tag: "Cause and effect" },
      { question: "Which word means \"travel around a place to learn about it\"?", answer: "explore", studentAnswer: "follow", explanationEn: "Explore means travel through or examine a place to discover more about it.", explanationZh: "explore 表示走访或查看某个地方，从而发现和了解更多。", tag: "Meaning" }
    ],
    wordStudy: [
      { word: "countryside", collocations: ["in the countryside", "open countryside", "visit the countryside"], similar: ["rural area", "country"], note: "Countryside means land outside towns and cities. Country can also mean a nation, so context matters." },
      { word: "scenery", collocations: ["beautiful scenery", "mountain scenery", "enjoy the scenery"], similar: ["landscape", "surroundings"], note: "Scenery is uncountable. Say beautiful scenery, not beautiful sceneries." },
      { word: "explore", collocations: ["explore a forest", "explore the area", "explore safely"], similar: ["discover", "investigate"], note: "Explore usually takes a place directly: explore the valley, without in after the verb." }
    ],
    blanks: [
      { sentenceBefore: "My grandparents live in the", sentenceAfter: ", far from the city.", answer: "countryside", studentAnswer: "forest", explanationEn: "The countryside is the land outside towns and cities.", explanationZh: "countryside 指城市和城镇以外的乡村地区。" },
      { sentenceBefore: "Tall trees covered most of the", sentenceAfter: ".", answer: "forest", studentAnswer: "valley", explanationEn: "A forest is a large area of land covered with trees.", explanationZh: "forest 是长有大量树木的大片土地。" },
      { sentenceBefore: "Snow remained on top of the", sentenceAfter: "even in spring.", answer: "mountain", studentAnswer: "hill", explanationEn: "A mountain is much higher and steeper than a typical hill.", explanationZh: "mountain 通常比 hill 更高、更陡。" },
      { sentenceBefore: "A river flowed through the", sentenceAfter: "between two mountains.", answer: "valley", studentAnswer: "path", explanationEn: "A valley is low land between hills or mountains.", explanationZh: "valley 是位于山丘或高山之间的低地。" },
      { sentenceBefore: "Stay on the marked", sentenceAfter: "so that you do not get lost.", answer: "path", studentAnswer: "scenery", explanationEn: "A path is a narrow route for people walking.", explanationZh: "path 是供人行走的狭窄小路。" },
      { sentenceBefore: "We walked up the grassy", sentenceAfter: "to watch the sunset.", answer: "hill", studentAnswer: "mountain", explanationEn: "A hill is a raised area of land that is lower than a mountain.", explanationZh: "hill 是比 mountain 低缓的山丘。" },
      { sentenceBefore: "Visitors should never feed the local", sentenceAfter: ".", answer: "wildlife", studentAnswer: "countryside", explanationEn: "Wildlife means animals and plants living naturally in an area.", explanationZh: "wildlife 指在某地区自然生活的野生动植物。" },
      { sentenceBefore: "The train journey offers beautiful", sentenceAfter: "along the coast.", answer: "scenery", studentAnswer: "wildlife", explanationEn: "Scenery means the natural features and appearance of a place.", explanationZh: "scenery 指一个地方的自然景色和整体风光。" },
      { sentenceBefore: "The garden was quiet and", sentenceAfter: "early in the morning.", answer: "peaceful", studentAnswer: "explore", explanationEn: "Peaceful describes a calm place without noise or trouble.", explanationZh: "peaceful 形容没有噪声或打扰、令人平静的地方。" },
      { sentenceBefore: "We had enough time to", sentenceAfter: "the village on foot.", answer: "explore", studentAnswer: "path", explanationEn: "Explore means travel around a place and learn about it.", explanationZh: "explore 表示在一个地方走访并了解它。" }
    ],
    corrections: [
      { prompt: "We saw many beautiful sceneries from the hill.", answer: "We saw beautiful scenery from the hill.", studentAnswer: "We saw many beautiful sceneries from the hill.", explanationEn: "Scenery is uncountable, so do not use many or a plural form.", explanationZh: "scenery 是不可数名词，不能使用 many，也没有复数 sceneries。", tag: "Uncountable noun" },
      { prompt: "The children explored in the forest after lunch.", answer: "The children explored the forest after lunch.", studentAnswer: "The children explored in the forest after lunch.", explanationEn: "Explore can take a place directly: explore the forest.", explanationZh: "explore 后可直接接地点，应说 explore the forest，不加 in。", tag: "Verb pattern" },
      { prompt: "A valley is always higher than a mountain.", answer: "A valley is lower than the mountains around it.", studentAnswer: "A valley is always higher than a mountain.", explanationEn: "A valley is low land between hills or mountains.", explanationZh: "valley 是山丘或高山之间的低地，并不比 mountain 高。", tag: "Meaning" },
      { prompt: "There are many wildlife in this forest.", answer: "There is a lot of wildlife in this forest.", studentAnswer: "There are many wildlife in this forest.", explanationEn: "Wildlife is uncountable, so use a lot of and a singular verb.", explanationZh: "wildlife 是不可数名词，应使用 a lot of 和单数谓语 is。", tag: "Uncountable noun" },
      { prompt: "The city centre was peaceful because thousands of cars were making noise.", answer: "The city centre was noisy because thousands of cars were making noise.", studentAnswer: "The city centre was peaceful because thousands of cars were making noise.", explanationEn: "Heavy traffic and noise make a place noisy, not peaceful.", explanationZh: "大量车辆制造噪声时，地点应是 noisy，而不是 peaceful。", tag: "Logic" }
    ],
    creativePrompt: "Use five words from today's list to describe a peaceful countryside walk that you would like to take.",
    examples: [
      { en: "A narrow path led us through the forest and up a hill.", zh: "一条狭窄的小路带我们穿过森林，走上山丘。" },
      { en: "We enjoyed the mountain scenery across the green valley.", zh: "我们欣赏了绿色山谷另一边的高山风景。" },
      { en: "Explore the countryside quietly so you do not disturb the wildlife.", zh: "安静地探索乡村，以免打扰野生动物。" }
    ]
  },
  {
    id: "017",
    version: "v17",
    date: "2026-10-18",
    topic: "Reading & Library",
    title: "English Daily Vocabulary: Reading & Library",
    words: [
      { word: "novel", meaning: "长篇小说", phonetic: "/ˈnɑːvəl/", audioUrl: "/audio/papers/017/words/novel.mp3" },
      { word: "author", meaning: "作者", phonetic: "/ˈɔːθər/", audioUrl: "/audio/papers/017/words/author.mp3" },
      { word: "chapter", meaning: "（书的）章节", phonetic: "/ˈtʃæptər/", audioUrl: "/audio/papers/017/words/chapter.mp3" },
      { word: "recommend", meaning: "推荐；建议", phonetic: "/ˌrekəˈmend/", audioUrl: "/audio/papers/017/words/recommend.mp3" },
      { word: "fiction", meaning: "虚构作品；小说", phonetic: "/ˈfɪkʃən/", audioUrl: "/audio/papers/017/words/fiction.mp3" },
      { word: "magazine", meaning: "杂志", phonetic: "/ˌmæɡəˈziːn/", audioUrl: "/audio/papers/017/words/magazine.mp3" },
      { word: "article", meaning: "文章", phonetic: "/ˈɑːrtɪkəl/", audioUrl: "/audio/papers/017/words/article.mp3" },
      { word: "librarian", meaning: "图书管理员", phonetic: "/laɪˈbreriən/", audioUrl: "/audio/papers/017/words/librarian.mp3" },
      { word: "reference", meaning: "参考资料；参考", phonetic: "/ˈrefərəns/", audioUrl: "/audio/papers/017/words/reference.mp3" },
      { word: "publish", meaning: "出版；发表", phonetic: "/ˈpʌblɪʃ/", audioUrl: "/audio/papers/017/words/publish.mp3" }
    ],
    reading:
      "On Tuesday, Mei visited the town library to find a book for her reading club. A librarian recommended a novel by a local author. Mei read the first chapter and liked the story, although she usually chose science books instead of fiction. She also picked up a magazine and found an article about how books are made. For her school project, she checked a reference book for facts about printing. The librarian explained that the local author hoped to publish another novel next year. Mei took the novel home and planned to recommend it to her friends after she had finished it.",
    readingAudioUrl: "/audio/papers/017/reading.mp3",
    questions: [
      { question: "Why did Mei visit the library?", answer: "She wanted a book for her reading club.", studentAnswer: "She wanted to publish a magazine.", explanationEn: "Mei went to find a book for her reading club, not to publish one.", explanationZh: "Mei 去图书馆是为阅读小组找书，而不是去出版 magazine。", tag: "Purpose" },
      { question: "Who recommended the novel?", answer: "A librarian recommended it.", studentAnswer: "The local author recommended it.", explanationEn: "The librarian suggested the novel by a local author.", explanationZh: "推荐 novel 的人是 librarian；local author 是这本书的作者。", tag: "Reading detail" },
      { question: "What did Mei usually read instead of fiction?", answer: "She usually read science books.", studentAnswer: "She usually read magazines about printing.", explanationEn: "The passage contrasts Mei's usual science books with fiction.", explanationZh: "原文将 Mei 平时读的 science books 与 fiction 对比。", tag: "Contrast" },
      { question: "What did Mei use for facts about printing?", answer: "She used a reference book.", studentAnswer: "She used the novel's first chapter.", explanationEn: "Mei checked a reference book for facts needed in her school project.", explanationZh: "Mei 为学校项目查事实时使用的是 reference book。", tag: "Source" },
      { question: "When did the author hope to publish another novel?", answer: "Next year.", studentAnswer: "On Tuesday.", explanationEn: "Tuesday was Mei's visit; the author hoped to publish next year.", explanationZh: "Tuesday 是 Mei 去图书馆的时间；作者希望 next year 出版新书。", tag: "Time" }
    ],
    wordStudy: [
      { word: "recommend", collocations: ["recommend a book", "recommend something to a friend", "highly recommend"], similar: ["suggest", "advise"], note: "Recommend something to someone, or recommend doing something. Do not say recommend someone a book." },
      { word: "fiction", collocations: ["read fiction", "science fiction", "a work of fiction"], similar: ["stories", "novels"], note: "Fiction is usually uncountable. A novel is one long work of fiction; not all fiction is a novel." },
      { word: "publish", collocations: ["publish a book", "publish an article", "publish online"], similar: ["release", "print"], note: "Publish means make writing available to readers. Print only means produce a physical copy." }
    ],
    blanks: [
      { sentenceBefore: "I finished a long", sentenceAfter: "about two friends on an adventure.", answer: "novel", studentAnswer: "article", explanationEn: "A novel is a long fictional story in book form.", explanationZh: "novel 是篇幅较长、以书本形式呈现的虚构故事。" },
      { sentenceBefore: "The", sentenceAfter: "signed copies of her new book.", answer: "author", studentAnswer: "librarian", explanationEn: "An author is the person who writes a book.", explanationZh: "author 是创作这本书的作者。" },
      { sentenceBefore: "The mystery is solved in the final", sentenceAfter: "of the book.", answer: "chapter", studentAnswer: "magazine", explanationEn: "A chapter is one section of a book.", explanationZh: "chapter 指一本书中的一个章节。" },
      { sentenceBefore: "Can you", sentenceAfter: "a good story for my holiday?", answer: "recommend", studentAnswer: "publish", explanationEn: "Recommend means suggest something that someone might like.", explanationZh: "recommend 表示向别人推荐可能喜欢的作品。" },
      { sentenceBefore: "This story is", sentenceAfter: "; the characters are not real people.", answer: "fiction", studentAnswer: "reference", explanationEn: "Fiction tells an imagined story rather than reporting facts.", explanationZh: "fiction 讲述虚构故事，而不是陈述事实。" },
      { sentenceBefore: "The monthly", sentenceAfter: "has photos and short stories about sport.", answer: "magazine", studentAnswer: "chapter", explanationEn: "A magazine is a publication issued regularly, often with varied content.", explanationZh: "magazine 是定期发行、内容多样的杂志。" },
      { sentenceBefore: "I read a short", sentenceAfter: "about bees in the school newspaper.", answer: "article", studentAnswer: "novel", explanationEn: "An article is a piece of writing in a newspaper, magazine, or website.", explanationZh: "article 是报纸、杂志或网站上的一篇文章。" },
      { sentenceBefore: "Ask the", sentenceAfter: "where to find the history books.", answer: "librarian", studentAnswer: "author", explanationEn: "A librarian helps people use a library and find books.", explanationZh: "librarian 是帮助读者使用图书馆、寻找图书的人。" },
      { sentenceBefore: "Use this dictionary as a", sentenceAfter: "when checking a word's meaning.", answer: "reference", studentAnswer: "fiction", explanationEn: "A reference is a source used to check information.", explanationZh: "reference 可以指查证信息时使用的参考资料。" },
      { sentenceBefore: "The school will", sentenceAfter: "the winning stories on its website.", answer: "publish", studentAnswer: "recommend", explanationEn: "Publish means make writing available for people to read.", explanationZh: "publish 表示将作品发表出来供大家阅读。" }
    ],
    corrections: [
      { prompt: "I recommend you this novel.", answer: "I recommend this novel to you.", studentAnswer: "I recommend you this novel.", explanationEn: "Use recommend something to someone, not recommend someone something.", explanationZh: "正确搭配是 recommend something to someone。", tag: "Verb pattern" },
      { prompt: "She reads many fictions in her free time.", answer: "She reads a lot of fiction in her free time.", studentAnswer: "She reads many fictions in her free time.", explanationEn: "Fiction is normally uncountable; use a lot of fiction.", explanationZh: "fiction 通常不可数，要说 a lot of fiction。", tag: "Uncountable noun" },
      { prompt: "The librarian wrote this novel last year.", answer: "The author wrote this novel last year.", studentAnswer: "The librarian wrote this novel last year.", explanationEn: "Author names the writer; librarian names a person who works in a library.", explanationZh: "写小说的是 author；librarian 是图书管理员。", tag: "Word choice" },
      { prompt: "The book's first magazine introduces the main character.", answer: "The book's first chapter introduces the main character.", studentAnswer: "The book's first magazine introduces the main character.", explanationEn: "A chapter is a section within a book; a magazine is a separate publication.", explanationZh: "书的一部分是 chapter；magazine 是单独出版的杂志。", tag: "Meaning" },
      { prompt: "The newspaper will print the article online tomorrow.", answer: "The newspaper will publish the article online tomorrow.", studentAnswer: "The newspaper will print the article online tomorrow.", explanationEn: "Publish works for online writing; print means produce a physical copy.", explanationZh: "网上发表文章要用 publish；print 指印出纸质副本。", tag: "Confusing verbs" }
    ],
    creativePrompt: "Use five words from today's list to recommend a book or magazine article to a friend.",
    examples: [
      { en: "The librarian recommended a novel by my favourite author.", zh: "图书管理员推荐了一本我最喜欢的作家写的长篇小说。" },
      { en: "The first chapter made me want to read more fiction.", zh: "第一章让我想读更多虚构作品。" },
      { en: "The magazine will publish my article next month.", zh: "这本杂志下个月将发表我的文章。" }
    ]
  },
  {
    id: "018",
    version: "v18",
    date: "2026-10-20",
    topic: "Art & Gallery",
    title: "English Daily Vocabulary: Art & Gallery",
    words: [
      { word: "exhibit", meaning: "展品；展出", phonetic: "/ɪɡˈzɪbɪt/", audioUrl: "/audio/papers/018/words/exhibit.mp3" },
      { word: "painting", meaning: "绘画作品；油画", phonetic: "/ˈpeɪntɪŋ/", audioUrl: "/audio/papers/018/words/painting.mp3" },
      { word: "sculpture", meaning: "雕塑", phonetic: "/ˈskʌlptʃər/", audioUrl: "/audio/papers/018/words/sculpture.mp3" },
      { word: "artist", meaning: "艺术家", phonetic: "/ˈɑːrtɪst/", audioUrl: "/audio/papers/018/words/artist.mp3" },
      { word: "gallery", meaning: "画廊；美术馆", phonetic: "/ˈɡæləri/", audioUrl: "/audio/papers/018/words/gallery.mp3" },
      { word: "portrait", meaning: "肖像画；人物照片", phonetic: "/ˈpɔːrtrɪt/", audioUrl: "/audio/papers/018/words/portrait.mp3" },
      { word: "sketch", meaning: "素描；速写", phonetic: "/sketʃ/", audioUrl: "/audio/papers/018/words/sketch.mp3" },
      { word: "design", meaning: "设计；图案", phonetic: "/dɪˈzaɪn/", audioUrl: "/audio/papers/018/words/design.mp3" },
      { word: "display", meaning: "展示；陈列", phonetic: "/dɪˈspleɪ/", audioUrl: "/audio/papers/018/words/display.mp3" },
      { word: "collection", meaning: "收藏品；一组作品", phonetic: "/kəˈlekʃən/", audioUrl: "/audio/papers/018/words/collection.mp3" }
    ],
    reading:
      "Rosa's class visited a small gallery to see a collection of work by young artists. Her favourite exhibit was a colourful painting of the sea. Near it stood a sculpture made from old metal objects. A student artist explained how she had made the sculpture. Rosa also noticed a portrait of the artist's grandfather and a quick pencil sketch beside it. The sketch showed the first idea for the portrait. At the end of the visit, the class helped design a poster to display their own work at school. Rosa wanted to return to the gallery with her family.",
    readingAudioUrl: "/audio/papers/018/reading.mp3",
    questions: [
      { question: "Why did Rosa's class visit the gallery?", answer: "To see a collection of work by young artists.", studentAnswer: "To buy old metal objects.", explanationEn: "The class went to see young artists' work, not to shop for materials.", explanationZh: "全班去 gallery 是欣赏年轻艺术家的 collection，而不是购买材料。", tag: "Purpose" },
      { question: "What was Rosa's favourite exhibit?", answer: "A colourful painting of the sea.", studentAnswer: "A portrait of the artist's grandfather.", explanationEn: "The sea painting is named as Rosa's favourite exhibit.", explanationZh: "原文明确说 Rosa 最喜欢的 exhibit 是一幅海景 painting。", tag: "Reading detail" },
      { question: "What was the sculpture made from?", answer: "Old metal objects.", studentAnswer: "Pencil and paper.", explanationEn: "The sculpture used old metal objects; the pencil was used for the sketch.", explanationZh: "sculpture 使用旧金属物件制作；铅笔用于 sketch。", tag: "Material" },
      { question: "What did the sketch show?", answer: "The first idea for the portrait.", studentAnswer: "The final design for the school poster.", explanationEn: "The quick pencil sketch showed the artist's early idea for the portrait.", explanationZh: "素描呈现的是 portrait 最初的构思，不是学校海报的最终设计。", tag: "Sequence" },
      { question: "What would the class display at school?", answer: "Their own work.", studentAnswer: "The gallery's metal sculpture.", explanationEn: "The class designed a poster for showing their own work at school.", explanationZh: "全班设计海报，是为了在学校 display 自己的作品。", tag: "Object" }
    ],
    wordStudy: [
      { word: "exhibit", collocations: ["a favourite exhibit", "exhibit a painting", "museum exhibit"], similar: ["display", "show"], note: "Exhibit can be a noun for an object on show or a verb meaning to show an object publicly." },
      { word: "portrait", collocations: ["paint a portrait", "a family portrait", "portrait of someone"], similar: ["picture", "photograph"], note: "A portrait mainly shows a person; a landscape shows a place or outdoor scene." },
      { word: "display", collocations: ["display artwork", "on display", "a window display"], similar: ["show", "exhibit"], note: "Display means put something where people can see it. Use on display for an item already being shown." }
    ],
    blanks: [
      { sentenceBefore: "This dinosaur model is my favourite", sentenceAfter: "at the museum.", answer: "exhibit", studentAnswer: "artist", explanationEn: "An exhibit is an object shown to the public.", explanationZh: "exhibit 可指向公众展示的展品。" },
      { sentenceBefore: "The", sentenceAfter: "of the mountains hangs above our sofa.", answer: "painting", studentAnswer: "sculpture", explanationEn: "A painting is a picture made with paint.", explanationZh: "painting 指用颜料绘制的画作。" },
      { sentenceBefore: "The stone", sentenceAfter: "stands in the centre of the garden.", answer: "sculpture", studentAnswer: "sketch", explanationEn: "A sculpture is a three-dimensional artwork made from stone, metal, or another material.", explanationZh: "sculpture 是用石头、金属等材料制作的立体艺术品。" },
      { sentenceBefore: "The", sentenceAfter: "painted scenes from her home town.", answer: "artist", studentAnswer: "portrait", explanationEn: "An artist is a person who creates art.", explanationZh: "artist 是创作艺术作品的人。" },
      { sentenceBefore: "We visited an art", sentenceAfter: "to see the new paintings.", answer: "gallery", studentAnswer: "collection", explanationEn: "A gallery is a place where artworks are shown.", explanationZh: "gallery 是展出艺术作品的场所。" },
      { sentenceBefore: "The", sentenceAfter: "shows my grandmother when she was young.", answer: "portrait", studentAnswer: "design", explanationEn: "A portrait is a picture or photograph of a person.", explanationZh: "portrait 是描绘某个人的画像或照片。" },
      { sentenceBefore: "Before painting the wall, I made a quick", sentenceAfter: "of my idea.", answer: "sketch", studentAnswer: "collection", explanationEn: "A sketch is a quick, simple drawing used to record an idea.", explanationZh: "sketch 是记录想法的快速简笔画或素描。" },
      { sentenceBefore: "Our group will", sentenceAfter: "a poster for the school show.", answer: "design", studentAnswer: "display", explanationEn: "Design means plan the appearance of something before it is made.", explanationZh: "design 表示在制作前规划作品的样式。" },
      { sentenceBefore: "The school will", sentenceAfter: "the winning drawings in the hall.", answer: "display", studentAnswer: "design", explanationEn: "Display means put items where others can see them.", explanationZh: "display 表示把作品陈列出来供人观看。" },
      { sentenceBefore: "The gallery has a", sentenceAfter: "of fifty small paintings.", answer: "collection", studentAnswer: "painting", explanationEn: "A collection is a group of items gathered together.", explanationZh: "collection 指汇集在一起的一组物品或作品。" }
    ],
    corrections: [
      { prompt: "The portrait shows only a mountain and a river.", answer: "The landscape painting shows a mountain and a river.", studentAnswer: "The portrait shows only a mountain and a river.", explanationEn: "A portrait shows a person; a landscape painting shows outdoor scenery.", explanationZh: "portrait 主要描绘人物；描绘山川应说 landscape painting。", tag: "Meaning" },
      { prompt: "The artist is a beautiful picture on the wall.", answer: "The painting is a beautiful picture on the wall.", studentAnswer: "The artist is a beautiful picture on the wall.", explanationEn: "An artist makes the picture; the painting is the picture itself.", explanationZh: "artist 是创作者；painting 才是画作本身。", tag: "Word choice" },
      { prompt: "We will display the poster before we decide how it should look.", answer: "We will design the poster before we decide where to display it.", studentAnswer: "We will display the poster before we decide how it should look.", explanationEn: "Design the poster first, then display the finished result.", explanationZh: "先 design 海报，再 display 完成的作品。", tag: "Sequence" },
      { prompt: "My drawing is in display at the gallery.", answer: "My drawing is on display at the gallery.", studentAnswer: "My drawing is in display at the gallery.", explanationEn: "The fixed phrase for an item being shown is on display.", explanationZh: "作品正在展出应使用固定搭配 on display。", tag: "Collocation" },
      { prompt: "A collection means only one object.", answer: "A collection means a group of objects.", studentAnswer: "A collection means only one object.", explanationEn: "A collection contains several items gathered together.", explanationZh: "collection 包含汇集在一起的多个物品，不是单独一件。", tag: "Meaning" }
    ],
    creativePrompt: "Use five words from today's list to describe an artwork you would make for a school gallery.",
    examples: [
      { en: "The artist made a sketch before starting the painting.", zh: "艺术家在动笔画画前先画了一幅草图。" },
      { en: "A portrait and a small sculpture were on display at the gallery.", zh: "一幅肖像画和一件小雕塑在美术馆展出。" },
      { en: "Our collection included every student's favourite exhibit.", zh: "我们的作品集收录了每位学生最喜爱的展品。" }
    ]
  },
  {
    id: "019",
    version: "v19",
    date: "2026-10-21",
    topic: "Celebrations & Traditions",
    title: "English Daily Vocabulary: Celebrations & Traditions",
    words: [
      { word: "invitation", meaning: "邀请函；邀请", phonetic: "/ˌɪnvɪˈteɪʃən/", audioUrl: "/audio/papers/019/words/invitation.mp3" },
      { word: "ceremony", meaning: "典礼；仪式", phonetic: "/ˈserəmoʊni/", audioUrl: "/audio/papers/019/words/ceremony.mp3" },
      { word: "decorate", meaning: "装饰；布置", phonetic: "/ˈdekəreɪt/", audioUrl: "/audio/papers/019/words/decorate.mp3" },
      { word: "guest", meaning: "客人；宾客", phonetic: "/ɡest/", audioUrl: "/audio/papers/019/words/guest.mp3" },
      { word: "celebrate", meaning: "庆祝", phonetic: "/ˈseləbreɪt/", audioUrl: "/audio/papers/019/words/celebrate.mp3" },
      { word: "tradition", meaning: "传统；惯例", phonetic: "/trəˈdɪʃən/", audioUrl: "/audio/papers/019/words/tradition.mp3" },
      { word: "festival", meaning: "节日；节庆活动", phonetic: "/ˈfestɪvəl/", audioUrl: "/audio/papers/019/words/festival.mp3" },
      { word: "gift", meaning: "礼物", phonetic: "/ɡɪft/", audioUrl: "/audio/papers/019/words/gift.mp3" },
      { word: "surprise", meaning: "惊喜；使惊讶", phonetic: "/sərˈpraɪz/", audioUrl: "/audio/papers/019/words/surprise.mp3" },
      { word: "prepare", meaning: "准备", phonetic: "/prɪˈper/", audioUrl: "/audio/papers/019/words/prepare.mp3" }
    ],
    reading:
      "Every autumn, Lina's town holds a small food festival. This year, her class received an invitation to help at the opening ceremony. They had a week to prepare. On Friday, Lina and her friends decorated the hall with paper flowers and welcomed each guest at the door. Lina's family has a tradition of making apple cakes for the festival, so she brought some to share. After the ceremony, everyone celebrated with music and food. Lina gave her teacher a small gift: a card signed by the whole class. The teacher smiled, but the biggest surprise came when the visitors voted Lina's class cake table their favourite. Lina felt proud of the work they had done together.",
    readingAudioUrl: "/audio/papers/019/reading.mp3",
    questions: [
      { question: "What did Lina's class receive?", answer: "An invitation to help at the opening ceremony.", studentAnswer: "A gift from every guest.", explanationEn: "The class was invited to help at the opening ceremony; guests did not send gifts.", explanationZh: "全班收到的是参加开幕 ceremony 的 invitation，不是客人的礼物。", tag: "Reading detail" },
      { question: "How long did the class have to prepare?", answer: "One week.", studentAnswer: "Only one day.", explanationEn: "The passage says they had a week to prepare.", explanationZh: "原文明确说他们有一周时间 prepare，不是一天。", tag: "Time" },
      { question: "What was Lina's family tradition?", answer: "Making apple cakes for the festival.", studentAnswer: "Decorating the hall with paper flowers.", explanationEn: "Making apple cakes is the family tradition; decorating was the class's task this year.", explanationZh: "家族 tradition 是为 festival 做苹果蛋糕；布置大厅是这次班级的任务。", tag: "Distinguishing details" },
      { question: "What gift did Lina give her teacher?", answer: "A card signed by the whole class.", studentAnswer: "A box of apple cakes.", explanationEn: "The signed card was Lina's gift to the teacher; the cakes were for sharing.", explanationZh: "送给老师的 gift 是全班签名的卡片；蛋糕是拿来分享的。", tag: "Object" },
      { question: "What surprised Lina at the end?", answer: "Visitors chose her class cake table as their favourite.", studentAnswer: "The festival was cancelled.", explanationEn: "The visitors' vote for the cake table was the surprise; the festival took place.", explanationZh: "最后的 surprise 是游客投票选她们班的蛋糕摊为最喜欢的摊位；活动没有取消。", tag: "Outcome" }
    ],
    wordStudy: [
      { word: "invitation", collocations: ["receive an invitation", "send an invitation", "invitation to a party"], similar: ["invite", "request"], note: "Invitation is a noun; invite is a verb. Say an invitation to an event or invite someone to an event." },
      { word: "celebrate", collocations: ["celebrate a birthday", "celebrate a festival", "celebrate with friends"], similar: ["enjoy", "mark"], note: "Celebrate takes the occasion directly: celebrate a birthday, not celebrate for a birthday." },
      { word: "prepare", collocations: ["prepare for a ceremony", "prepare food", "prepare to leave"], similar: ["get ready", "plan"], note: "Prepare for an event, but prepare a thing. Prepare to do something describes the next action." }
    ],
    blanks: [
      { sentenceBefore: "We received an", sentenceAfter: "to the school concert.", answer: "invitation", studentAnswer: "guest", explanationEn: "An invitation is a message asking someone to attend an event.", explanationZh: "invitation 是邀请别人参加活动的通知或邀请函。" },
      { sentenceBefore: "The head teacher spoke at the opening", sentenceAfter: ".", answer: "ceremony", studentAnswer: "festival", explanationEn: "An opening ceremony formally begins an event.", explanationZh: "opening ceremony 指活动正式开始时举行的开幕仪式。" },
      { sentenceBefore: "We will", sentenceAfter: "the classroom with colourful paper stars.", answer: "decorate", studentAnswer: "prepare", explanationEn: "Decorate means make a place look attractive by adding things.", explanationZh: "decorate 是用装饰物把教室布置得更美观。" },
      { sentenceBefore: "Every", sentenceAfter: "signed the book before leaving the party.", answer: "guest", studentAnswer: "gift", explanationEn: "A guest is a person invited to an event.", explanationZh: "guest 是受邀参加活动的人。" },
      { sentenceBefore: "Our family will", sentenceAfter: "Grandpa's birthday on Sunday.", answer: "celebrate", studentAnswer: "decorate", explanationEn: "Celebrate means do something special for a happy occasion.", explanationZh: "celebrate 表示为生日等喜事举行庆祝活动。" },
      { sentenceBefore: "Eating together on this day is a family", sentenceAfter: ".", answer: "tradition", studentAnswer: "surprise", explanationEn: "A tradition is a custom repeated over many years.", explanationZh: "tradition 是多年沿袭的习俗或惯例。" },
      { sentenceBefore: "The town holds a music", sentenceAfter: "every summer.", answer: "festival", studentAnswer: "ceremony", explanationEn: "A festival is an event or series of events held to celebrate something.", explanationZh: "festival 是围绕音乐等主题举办的节庆活动。" },
      { sentenceBefore: "I wrapped the", sentenceAfter: "in blue paper before giving it to Mum.", answer: "gift", studentAnswer: "guest", explanationEn: "A gift is something given to another person.", explanationZh: "gift 是送给别人的礼物；guest 是客人。" },
      { sentenceBefore: "The party was a", sentenceAfter: "; nobody had told Ben about it.", answer: "surprise", studentAnswer: "tradition", explanationEn: "A surprise is something unexpected.", explanationZh: "surprise 指事先没料到的事情，这里是惊喜聚会。" },
      { sentenceBefore: "Please", sentenceAfter: "the food before our guests arrive.", answer: "prepare", studentAnswer: "celebrate", explanationEn: "Prepare food means get it ready for use or eating.", explanationZh: "prepare food 是把食物准备好；不是庆祝食物。" }
    ],
    corrections: [
      { prompt: "The school invitation us to the ceremony.", answer: "The school invited us to the ceremony.", studentAnswer: "The school invitation us to the ceremony.", explanationEn: "Invitation is a noun; the sentence needs the past-tense verb invited.", explanationZh: "invitation 是名词；句子这里需要动词 invite 的过去式 invited。", tag: "Word form" },
      { prompt: "They celebrated for their grandmother's birthday.", answer: "They celebrated their grandmother's birthday.", studentAnswer: "They celebrated for their grandmother's birthday.", explanationEn: "Celebrate takes the event directly, without for.", explanationZh: "celebrate 后直接接庆祝的事情，不加 for。", tag: "Verb pattern" },
      { prompt: "We prepared the festival by buying tickets.", answer: "We prepared for the festival by buying tickets.", studentAnswer: "We prepared the festival by buying tickets.", explanationEn: "Prepare for an event means get ready to attend it; prepare an event means arrange or organise it.", explanationZh: "买票是在为参加 festival 做准备，应说 prepare for；prepare the festival 更像筹办节庆本身。", tag: "Preposition" },
      { prompt: "The gift thanked us for coming to the party.", answer: "The guest thanked us for coming to the party.", studentAnswer: "The gift thanked us for coming to the party.", explanationEn: "A guest is a person who can thank someone; a gift is an object.", explanationZh: "能向别人道谢的是 guest（客人）；gift 是物品。", tag: "Meaning" },
      { prompt: "A tradition is something a family does for the first time today.", answer: "A tradition is something a family has done for many years.", studentAnswer: "A tradition is something a family does for the first time today.", explanationEn: "A tradition is a practice repeated over time, not a first-time activity.", explanationZh: "tradition 强调长期沿袭，不是今天第一次做的事情。", tag: "Meaning" }
    ],
    creativePrompt: "Use five words from today's list to describe a celebration your class could organise.",
    examples: [
      { en: "We sent each guest an invitation to the opening ceremony.", zh: "我们给每位客人寄了开幕式邀请函。" },
      { en: "Our family tradition is to decorate the room before the festival.", zh: "我们家的传统是在节日前装饰房间。" },
      { en: "I prepared a small gift to surprise my friend on her birthday.", zh: "我准备了一份小礼物，想在朋友生日时给她一个惊喜。" }
    ]
  },
  {
    id: "020",
    version: "v20",
    date: "2026-10-23",
    topic: "Science & Experiments",
    title: "English Daily Vocabulary: Science & Experiments",
    words: [
      { word: "scientist", meaning: "科学家", phonetic: "/ˈsaɪəntɪst/", audioUrl: "/audio/papers/020/words/scientist.mp3" },
      { word: "experiment", meaning: "实验", phonetic: "/ɪkˈsperɪmənt/", audioUrl: "/audio/papers/020/words/experiment.mp3" },
      { word: "laboratory", meaning: "实验室", phonetic: "/ˈlæbrətɔːri/", audioUrl: "/audio/papers/020/words/laboratory.mp3" },
      { word: "discover", meaning: "发现", phonetic: "/dɪˈskʌvər/", audioUrl: "/audio/papers/020/words/discover.mp3" },
      { word: "observe", meaning: "观察", phonetic: "/əbˈzɜːrv/", audioUrl: "/audio/papers/020/words/observe.mp3" },
      { word: "measure", meaning: "测量", phonetic: "/ˈmeʒər/", audioUrl: "/audio/papers/020/words/measure.mp3" },
      { word: "mixture", meaning: "混合物", phonetic: "/ˈmɪkstʃər/", audioUrl: "/audio/papers/020/words/mixture.mp3" },
      { word: "evidence", meaning: "证据；依据", phonetic: "/ˈevɪdəns/", audioUrl: "/audio/papers/020/words/evidence.mp3" },
      { word: "research", meaning: "研究；调查", phonetic: "/rɪˈsɜːrtʃ/", audioUrl: "/audio/papers/020/words/research.mp3" },
      { word: "equipment", meaning: "设备；器材", phonetic: "/ɪˈkwɪpmənt/", audioUrl: "/audio/papers/020/words/equipment.mp3" }
    ],
    reading:
      "On Wednesday, Maya's class visited a school laboratory. A scientist helped them do an experiment with water and salt. First, the children used simple equipment to measure two cups of water. Then they added salt to one cup and watched the mixture carefully. They wanted to observe what happened when both cups were placed in a warm room. By Friday, the water in each cup had disappeared, but salt remained in one. The class did not discover a new kind of salt. Instead, they found evidence that the salt had not disappeared with the water. Maya wrote down the result and decided to do more research about how water changes into gas.",
    readingAudioUrl: "/audio/papers/020/reading.mp3",
    questions: [
      { question: "Where did Maya's class do the experiment?", answer: "In a school laboratory.", studentAnswer: "In a warm garden.", explanationEn: "They visited a school laboratory; the cups were later placed in a warm room.", explanationZh: "实验地点是学校 laboratory；后来杯子被放在温暖的房间。", tag: "Place" },
      { question: "What did they add to one cup?", answer: "Salt.", studentAnswer: "More water.", explanationEn: "They added salt to one of the two cups of water.", explanationZh: "他们往其中一个杯子里加入 salt，而不是更多的水。", tag: "Reading detail" },
      { question: "What remained in one cup by Friday?", answer: "Salt remained.", studentAnswer: "Water remained.", explanationEn: "The water had disappeared, but the salt remained in one cup.", explanationZh: "到周五水已经不见，留下来的是 salt。", tag: "Result" },
      { question: "Did the class discover a new kind of salt?", answer: "No, they did not.", studentAnswer: "Yes, they discovered a new kind.", explanationEn: "The passage explicitly says they did not discover a new kind of salt.", explanationZh: "原文明确说他们没有 discover 新种类的盐。", tag: "Negation" },
      { question: "What did Maya want to research next?", answer: "How water changes into gas.", studentAnswer: "How to build new laboratory equipment.", explanationEn: "Her next research topic was the change from water to gas.", explanationZh: "Maya 想继续 research 水如何变成气体，而不是研究如何制造设备。", tag: "Next step" }
    ],
    wordStudy: [
      { word: "experiment", collocations: ["do an experiment", "science experiment", "experiment with water"], similar: ["test", "trial"], note: "Do or carry out an experiment; research is a broader investigation that may include several experiments." },
      { word: "discover", collocations: ["discover a fact", "discover something new", "make a discovery"], similar: ["find", "invent"], note: "Discover means find something that already exists; invent means create something new." },
      { word: "evidence", collocations: ["find evidence", "strong evidence", "evidence that something happened"], similar: ["proof", "clue"], note: "Evidence is uncountable in this sense: say some evidence, not an evidence." }
    ],
    blanks: [
      { sentenceBefore: "The", sentenceAfter: "studied how plants grow.", answer: "scientist", studentAnswer: "laboratory", explanationEn: "A scientist is a person who studies the natural world.", explanationZh: "scientist 是研究自然世界的人。"},
      { sentenceBefore: "We did an", sentenceAfter: "to see whether seeds need light.", answer: "experiment", studentAnswer: "evidence", explanationEn: "An experiment is a test used to learn what happens.", explanationZh: "experiment 是为了了解结果而进行的实验。"},
      { sentenceBefore: "The class wore safety glasses in the", sentenceAfter: ".", answer: "laboratory", studentAnswer: "equipment", explanationEn: "A laboratory is a room used for scientific work.", explanationZh: "laboratory 指进行科学实验的房间。"},
      { sentenceBefore: "We hope to", sentenceAfter: "why the leaves changed colour.", answer: "discover", studentAnswer: "measure", explanationEn: "Discover means find out something previously unknown.", explanationZh: "discover 表示弄清之前不知道的事情。"},
      { sentenceBefore: "Sit quietly and", sentenceAfter: "the bird's behaviour.", answer: "observe", studentAnswer: "discover", explanationEn: "Observe means watch carefully over time.", explanationZh: "observe 表示仔细观察。"},
      { sentenceBefore: "Use a ruler to", sentenceAfter: "the length of the table.", answer: "measure", studentAnswer: "observe", explanationEn: "Measure means find the size or amount of something.", explanationZh: "measure 表示测出长度或数量。"},
      { sentenceBefore: "The bowl held a", sentenceAfter: "of flour and water.", answer: "mixture", studentAnswer: "equipment", explanationEn: "A mixture contains two or more substances combined.", explanationZh: "mixture 是由两种或更多物质混在一起形成的东西。"},
      { sentenceBefore: "The wet ground was", sentenceAfter: "that it had rained.", answer: "evidence", studentAnswer: "research", explanationEn: "Evidence is information or a sign supporting a conclusion.", explanationZh: "湿地面是下过雨的 evidence（依据）。"},
      { sentenceBefore: "Her", sentenceAfter: "into sea animals took several months.", answer: "research", studentAnswer: "experiment", explanationEn: "Research is a careful study of a subject over time.", explanationZh: "research 指对某个主题持续、系统地研究。"},
      { sentenceBefore: "Please put the science", sentenceAfter: "away after class.", answer: "equipment", studentAnswer: "mixture", explanationEn: "Equipment means tools needed for an activity.", explanationZh: "equipment 指活动所需的器材，通常不可数。"}
    ],
    corrections: [
      { prompt: "The scientist is a room where we test ideas.", answer: "The laboratory is a room where we test ideas.", studentAnswer: "The scientist is a room where we test ideas.", explanationEn: "A scientist is a person; a laboratory is a room.", explanationZh: "scientist 是人；laboratory 才是实验室。", tag: "Meaning" },
      { prompt: "We made an experiment with salt and water.", answer: "We did an experiment with salt and water.", studentAnswer: "We made an experiment with salt and water.", explanationEn: "The usual collocation is do an experiment.", explanationZh: "常用搭配是 do an experiment。", tag: "Collocation" },
      { prompt: "She invented a bird that was already living on the island.", answer: "She discovered a bird that was already living on the island.", studentAnswer: "She invented a bird that was already living on the island.", explanationEn: "Discover means find an existing thing; invent means create a new thing.", explanationZh: "找到已经存在的鸟是 discover；invent 是发明新东西。", tag: "Confusing verbs" },
      { prompt: "The teacher found an evidence that the water had changed.", answer: "The teacher found evidence that the water had changed.", studentAnswer: "The teacher found an evidence that the water had changed.", explanationEn: "Evidence is uncountable here, so do not use an.", explanationZh: "这里 evidence 不可数，前面不能加 an。", tag: "Uncountable noun" },
      { prompt: "We bought three new equipments for the laboratory.", answer: "We bought three new pieces of equipment for the laboratory.", studentAnswer: "We bought three new equipments for the laboratory.", explanationEn: "Equipment is uncountable; count pieces of equipment instead.", explanationZh: "equipment 不可数；计数时说 pieces of equipment。", tag: "Uncountable noun" }
    ],
    creativePrompt: "Use five words from today's list to describe a safe classroom experiment and what you learned.",
    examples: [
      { en: "The scientist used equipment to measure the water.", zh: "科学家用器材测量水量。" },
      { en: "We observed the mixture during the experiment.", zh: "实验过程中，我们观察了混合物。" },
      { en: "Our research gave us evidence that the salt remained.", zh: "我们的研究为盐仍然存在提供了证据。" }
    ]
  },
  {
    id: "021",
    version: "v21",
    date: "2026-10-24",
    topic: "Cooking & Recipes",
    title: "English Daily Vocabulary: Cooking & Recipes",
    words: [
      { word: "recipe", meaning: "食谱；做法", phonetic: "/ˈresəpi/", audioUrl: "/audio/papers/021/words/recipe.mp3" },
      { word: "ingredient", meaning: "（食物的）原料；配料", phonetic: "/ɪnˈɡriːdiənt/", audioUrl: "/audio/papers/021/words/ingredient.mp3" },
      { word: "oven", meaning: "烤箱", phonetic: "/ˈʌvən/", audioUrl: "/audio/papers/021/words/oven.mp3" },
      { word: "bake", meaning: "烘烤", phonetic: "/beɪk/", audioUrl: "/audio/papers/021/words/bake.mp3" },
      { word: "slice", meaning: "薄片；把……切成片", phonetic: "/slaɪs/", audioUrl: "/audio/papers/021/words/slice.mp3" },
      { word: "stir", meaning: "搅拌", phonetic: "/stɜːr/", audioUrl: "/audio/papers/021/words/stir.mp3" },
      { word: "flavour", meaning: "味道；风味", phonetic: "/ˈfleɪvər/", audioUrl: "/audio/papers/021/words/flavour.mp3" },
      { word: "taste", meaning: "品尝；味道", phonetic: "/teɪst/", audioUrl: "/audio/papers/021/words/taste.mp3" },
      { word: "portion", meaning: "一份（食物）", phonetic: "/ˈpɔːrʃən/", audioUrl: "/audio/papers/021/words/portion.mp3" },
      { word: "serve", meaning: "端上（食物）；招待", phonetic: "/sɜːrv/", audioUrl: "/audio/papers/021/words/serve.mp3" }
    ],
    reading:
      "On Saturday, Ben followed his aunt's recipe for an apple cake. He checked every ingredient before starting: apples, flour, eggs and a little sugar. His aunt warmed the oven while Ben washed the fruit. He cut the apples into thin slices and put each slice in a bowl. Next, he stirred the eggs into the flour and added the apples. The cake needed to bake for thirty minutes. The warm apple flavour filled the kitchen, but Ben waited until the cake had cooled before taking a taste. He cut one portion for his aunt and another for himself. That evening, they served the rest of the cake to their neighbours. Everyone asked Ben to write down the recipe.",
    readingAudioUrl: "/audio/papers/021/reading.mp3",
    questions: [
      { question: "Whose recipe did Ben follow?", answer: "His aunt's recipe.", studentAnswer: "A neighbour's recipe.", explanationEn: "The first sentence says the recipe belonged to Ben's aunt.", explanationZh: "第一句说明 recipe 来自 Ben 的阿姨，不是邻居。", tag: "Reading detail" },
      { question: "What did Ben do to the apples after washing them?", answer: "He cut them into thin slices.", studentAnswer: "He put whole apples in the oven.", explanationEn: "Ben cut each apple into a thin slice before adding the pieces to a bowl.", explanationZh: "Ben 把苹果切成薄 slice，没有把整只苹果放进 oven。", tag: "Sequence" },
      { question: "How long did the cake bake?", answer: "Thirty minutes.", studentAnswer: "One hour.", explanationEn: "The recipe in the passage required thirty minutes of baking.", explanationZh: "文中明确说蛋糕需要 bake 三十分钟。", tag: "Time" },
      { question: "When did Ben taste the cake?", answer: "After it had cooled.", studentAnswer: "As soon as it came out of the oven.", explanationEn: "He waited for the cake to cool before tasting it.", explanationZh: "Ben 等蛋糕冷却后才 taste，不是出炉后立刻吃。", tag: "Sequence" },
      { question: "Who ate the rest of the cake that evening?", answer: "Their neighbours.", studentAnswer: "Only Ben's aunt.", explanationEn: "Ben and his aunt served the remaining cake to their neighbours.", explanationZh: "晚上剩下的蛋糕是 serve 给邻居们的。", tag: "People" }
    ],
    wordStudy: [
      { word: "recipe", collocations: ["follow a recipe", "cake recipe", "write down a recipe"], similar: ["instructions", "method"], note: "A recipe lists ingredients and steps for making food; a menu lists food available to order." },
      { word: "bake", collocations: ["bake a cake", "bake in the oven", "freshly baked bread"], similar: ["cook", "roast"], note: "Bake uses dry heat, usually in an oven. Cook is broader and can include boiling or frying." },
      { word: "serve", collocations: ["serve dinner", "serve food to guests", "serve with vegetables"], similar: ["offer", "bring"], note: "Serve food to someone; serve a dish with something means put the foods together." }
    ],
    blanks: [
      { sentenceBefore: "I followed the", sentenceAfter: "to make a simple cake.", answer: "recipe", studentAnswer: "ingredient", explanationEn: "A recipe gives the steps and ingredients for making food.", explanationZh: "recipe 包含制作食物的步骤和配料。"},
      { sentenceBefore: "Flour is one", sentenceAfter: "in this bread.", answer: "ingredient", studentAnswer: "portion", explanationEn: "An ingredient is one of the foods used to make a dish.", explanationZh: "ingredient 指做这道菜所用的一种原料。"},
      { sentenceBefore: "Put the cake in the", sentenceAfter: "for twenty minutes.", answer: "oven", studentAnswer: "bake", explanationEn: "An oven is the appliance used for baking.", explanationZh: "oven 是用来烘烤的设备。"},
      { sentenceBefore: "We will", sentenceAfter: "the bread until it is golden.", answer: "bake", studentAnswer: "stir", explanationEn: "Bake means cook using dry heat in an oven.", explanationZh: "bake 是在烤箱中用热气烘烤。"},
      { sentenceBefore: "Please cut a thin", sentenceAfter: "of cheese for my sandwich.", answer: "slice", studentAnswer: "portion", explanationEn: "A slice is a thin, flat piece cut from food.", explanationZh: "slice 指从食物上切下的薄片。"},
      { sentenceBefore: "Use a spoon to", sentenceAfter: "the soup gently.", answer: "stir", studentAnswer: "serve", explanationEn: "Stir means move a spoon around in a liquid or mixture.", explanationZh: "stir 是用勺子在汤或混合物中搅拌。"},
      { sentenceBefore: "The lemon gave the cake a fresh", sentenceAfter: ".", answer: "flavour", studentAnswer: "portion", explanationEn: "Flavour describes a food's particular taste.", explanationZh: "flavour 指食物的特定风味。"},
      { sentenceBefore: "Let the soup cool before you", sentenceAfter: "it.", answer: "taste", studentAnswer: "bake", explanationEn: "Taste means try a small amount to find out its flavour.", explanationZh: "taste 是品尝一点，了解味道。"},
      { sentenceBefore: "Each child received one", sentenceAfter: "of rice.", answer: "portion", studentAnswer: "slice", explanationEn: "A portion is an amount of food for one person.", explanationZh: "portion 指分给一个人的一份食物。"},
      { sentenceBefore: "We will", sentenceAfter: "dinner at seven o'clock.", answer: "serve", studentAnswer: "stir", explanationEn: "Serve dinner means give or bring the meal to people.", explanationZh: "serve dinner 是给人端上晚餐。"}
    ],
    corrections: [
      { prompt: "The recipe is one food used in the cake.", answer: "The ingredient is one food used in the cake.", studentAnswer: "The recipe is one food used in the cake.", explanationEn: "An ingredient is a food used to make a dish; a recipe is the set of instructions.", explanationZh: "ingredient 是原料；recipe 是说明用料和步骤的食谱。", tag: "Meaning" },
      { prompt: "We baked the soup by stirring it on the stove.", answer: "We cooked the soup by stirring it on the stove.", studentAnswer: "We baked the soup by stirring it on the stove.", explanationEn: "Bake normally means cook with dry heat in an oven; soup on a stove is cooked.", explanationZh: "bake 通常是在烤箱中烘烤；炉灶上的汤应说 cook。", tag: "Word choice" },
      { prompt: "She stirred the bread into three thin pieces.", answer: "She sliced the bread into three thin pieces.", studentAnswer: "She stirred the bread into three thin pieces.", explanationEn: "Slice means cut into thin pieces; stir means mix by moving a spoon around.", explanationZh: "切薄片用 slice；用勺子搅拌才用 stir。", tag: "Confusing verbs" },
      { prompt: "The waiter served the food for the guests.", answer: "The waiter served the food to the guests.", studentAnswer: "The waiter served the food for the guests.", explanationEn: "Use serve food to someone when giving them a meal.", explanationZh: "给某人端上食物应说 serve food to someone。", tag: "Preposition" },
      { prompt: "Each person ate a flavour of cake.", answer: "Each person ate a portion of cake.", studentAnswer: "Each person ate a flavour of cake.", explanationEn: "A portion is an amount of food; flavour means its taste.", explanationZh: "portion 是一份食物；flavour 是味道。", tag: "Meaning" }
    ],
    creativePrompt: "Use five words from today's list to explain how you would make and share a simple dish.",
    examples: [
      { en: "Check the ingredients before you follow the recipe.", zh: "照着食谱做之前，先核对原料。" },
      { en: "Stir the mixture, then bake it in the oven.", zh: "搅拌混合物，然后放进烤箱烘烤。" },
      { en: "Serve each guest a small portion and ask how it tastes.", zh: "给每位客人端上一小份，并问问味道如何。" }
    ]
  },
  {
    id: "022",
    version: "v22",
    date: "2026-10-25",
    topic: "Seaside & Ocean",
    title: "English Daily Vocabulary: Seaside & Ocean",
    words: [
      { word: "coast", meaning: "海岸；沿海地区", phonetic: "/koʊst/", audioUrl: "/audio/papers/022/words/coast.mp3" },
      { word: "wave", meaning: "波浪；挥手", phonetic: "/weɪv/", audioUrl: "/audio/papers/022/words/wave.mp3" },
      { word: "tide", meaning: "潮汐；潮水", phonetic: "/taɪd/", audioUrl: "/audio/papers/022/words/tide.mp3" },
      { word: "shell", meaning: "贝壳；外壳", phonetic: "/ʃel/", audioUrl: "/audio/papers/022/words/shell.mp3" },
      { word: "sand", meaning: "沙；沙子", phonetic: "/sænd/", audioUrl: "/audio/papers/022/words/sand.mp3" },
      { word: "shore", meaning: "岸边；海滨", phonetic: "/ʃɔːr/", audioUrl: "/audio/papers/022/words/shore.mp3" },
      { word: "lifeguard", meaning: "救生员", phonetic: "/ˈlaɪfɡɑːrd/", audioUrl: "/audio/papers/022/words/lifeguard.mp3" },
      { word: "sunscreen", meaning: "防晒霜", phonetic: "/ˈsʌnskriːn/", audioUrl: "/audio/papers/022/words/sunscreen.mp3" },
      { word: "island", meaning: "岛；岛屿", phonetic: "/ˈaɪlənd/", audioUrl: "/audio/papers/022/words/island.mp3" },
      { word: "harbour", meaning: "港口；海港", phonetic: "/ˈhɑːrbər/", audioUrl: "/audio/papers/022/words/harbour.mp3" }
    ],
    reading:
      "Last Sunday, Eva and her father travelled to a small town on the coast. They walked from the harbour to a sandy beach and watched a boat leave for an island. Eva found a pink shell near the shore, but her father asked her to leave it there for other visitors to see. At noon, the tide began to rise and each wave reached farther up the sand. A lifeguard told everyone to move their bags away from the water. Eva had put on sunscreen before leaving home, but her father reminded her to put on more after lunch. They stayed behind the safety flags and spent the afternoon drawing the boats instead of swimming.",
    readingAudioUrl: "/audio/papers/022/reading.mp3",
    questions: [
      { question: "Where did Eva and her father walk from?", answer: "From the harbour.", studentAnswer: "From the island.", explanationEn: "They walked from the harbour to the beach; they only saw a boat going to the island.", explanationZh: "他们从 harbour 走向海滩；island 是船去的地方，不是他们走来的地方。", tag: "Place" },
      { question: "What did Eva find near the shore?", answer: "A pink shell.", studentAnswer: "A small boat.", explanationEn: "Eva found a pink shell near the shore.", explanationZh: "Eva 在 shore 附近发现了一枚粉色 shell。", tag: "Reading detail" },
      { question: "Why did people move their bags?", answer: "Because the rising tide and waves were reaching farther up the sand.", studentAnswer: "Because a boat was coming into the harbour.", explanationEn: "The lifeguard warned them as the rising tide brought waves closer to their bags.", explanationZh: "tide 上涨、wave 越来越靠近沙滩上的包，所以救生员提醒大家挪开。", tag: "Cause" },
      { question: "When did Eva first put on sunscreen?", answer: "Before leaving home.", studentAnswer: "After swimming.", explanationEn: "She applied sunscreen before leaving home; her father reminded her to put on more after lunch.", explanationZh: "Eva 出门前先涂了 sunscreen；午饭后爸爸提醒她补涂。", tag: "Time" },
      { question: "What did they do in the afternoon?", answer: "They drew the boats instead of swimming.", studentAnswer: "They swam to the island.", explanationEn: "They stayed behind the safety flags and drew boats.", explanationZh: "下午他们留在安全旗后面画船，并没有游到岛上。", tag: "Activity" }
    ],
    wordStudy: [
      { word: "coast", collocations: ["on the coast", "along the coast", "a coastal town"], similar: ["shore", "beach"], note: "Coast is the land along the sea over a wider area; shore is the edge where land meets water." },
      { word: "tide", collocations: ["high tide", "low tide", "the tide rises"], similar: ["wave", "current"], note: "Tide is the regular rise and fall of sea level; a wave is a moving shape on the water's surface." },
      { word: "sunscreen", collocations: ["put on sunscreen", "wear sunscreen", "reapply sunscreen"], similar: ["sun cream", "sunblock"], note: "Sunscreen is normally uncountable. Say some sunscreen, not a sunscreen." }
    ],
    blanks: [
      { sentenceBefore: "Many fishing towns lie along the", sentenceAfter: ".", answer: "coast", studentAnswer: "shell", explanationEn: "The coast is the land beside the sea.", explanationZh: "coast 指沿海地区或海岸线。" },
      { sentenceBefore: "A large", sentenceAfter: "hit the side of the boat.", answer: "wave", studentAnswer: "tide", explanationEn: "A wave is a moving ridge of water.", explanationZh: "wave 是水面上向前移动的波浪。" },
      { sentenceBefore: "The", sentenceAfter: "was low, so more beach was visible.", answer: "tide", studentAnswer: "wave", explanationEn: "Low tide means the sea level has fallen.", explanationZh: "low tide 指潮位低，露出更多海滩。" },
      { sentenceBefore: "I found a small", sentenceAfter: "on the beach.", answer: "shell", studentAnswer: "sand", explanationEn: "A shell is the hard outer part of some sea animals.", explanationZh: "shell 是某些海洋动物的硬壳。" },
      { sentenceBefore: "The children built a castle from wet", sentenceAfter: ".", answer: "sand", studentAnswer: "shore", explanationEn: "Sand is the small grains found on many beaches.", explanationZh: "sand 指海滩上的细小沙粒。" },
      { sentenceBefore: "We stood on the", sentenceAfter: "and watched the boat leave.", answer: "shore", studentAnswer: "island", explanationEn: "The shore is the edge of land next to the water.", explanationZh: "shore 是靠近水的岸边。" },
      { sentenceBefore: "The", sentenceAfter: "watched the swimmers from a tall chair.", answer: "lifeguard", studentAnswer: "harbour", explanationEn: "A lifeguard is a person trained to help swimmers in danger.", explanationZh: "lifeguard 是负责水域安全并救助游泳者的人。" },
      { sentenceBefore: "Put on", sentenceAfter: "before you spend the afternoon in the sun.", answer: "sunscreen", studentAnswer: "sand", explanationEn: "Sunscreen helps protect your skin from sunlight.", explanationZh: "sunscreen 是帮助保护皮肤免受日晒的防晒霜。" },
      { sentenceBefore: "A boat took us to the small", sentenceAfter: "across the water.", answer: "island", studentAnswer: "coast", explanationEn: "An island is land surrounded by water.", explanationZh: "island 是被水环绕的陆地。" },
      { sentenceBefore: "The fishing boats returned to the", sentenceAfter: "before dark.", answer: "harbour", studentAnswer: "lifeguard", explanationEn: "A harbour is a sheltered place where boats can stop.", explanationZh: "harbour 是船只停泊的港口。" }
    ],
    corrections: [
      { prompt: "The tide was a single moving ridge of water.", answer: "The wave was a single moving ridge of water.", studentAnswer: "The tide was a single moving ridge of water.", explanationEn: "A wave moves across the surface; the tide is the regular change in sea level.", explanationZh: "wave 是一个波浪；tide 是海面周期性的涨落。", tag: "Confusing nouns" },
      { prompt: "We put a sunscreen on before going outside.", answer: "We put on some sunscreen before going outside.", studentAnswer: "We put a sunscreen on before going outside.", explanationEn: "Sunscreen is uncountable in this use, and the usual phrase is put on sunscreen.", explanationZh: "这里 sunscreen 不可数，常说 put on some sunscreen。", tag: "Uncountable noun" },
      { prompt: "The lifeguard is a building where boats stop.", answer: "The harbour is a place where boats stop.", studentAnswer: "The lifeguard is a building where boats stop.", explanationEn: "A lifeguard is a person; a harbour is a place for boats.", explanationZh: "lifeguard 是救生员；harbour 才是船停泊的港口。", tag: "Meaning" },
      { prompt: "The island is connected to the mainland on every side.", answer: "The island is surrounded by water.", studentAnswer: "The island is connected to the mainland on every side.", explanationEn: "An island has water around it rather than land on every side.", explanationZh: "island 四周环水，不是四周与大陆相连。", tag: "Meaning" },
      { prompt: "Eva stood at the sand and watched the boat from the shore.", answer: "Eva stood on the sand and watched the boat from the shore.", studentAnswer: "Eva stood at the sand and watched the boat from the shore.", explanationEn: "For standing on a beach surface, use on the sand.", explanationZh: "表示站在沙滩表面，通常用 on the sand。", tag: "Preposition" }
    ],
    creativePrompt: "Use five words from today's list to describe a safe day by the sea.",
    examples: [
      { en: "The lifeguard watched the shore as the tide rose.", zh: "涨潮时，救生员留意着岸边。" },
      { en: "We put on sunscreen before walking along the coast.", zh: "沿海岸散步前，我们涂了防晒霜。" },
      { en: "A wave carried a shell across the sand near the harbour.", zh: "一阵海浪把贝壳冲过港口附近的沙滩。" }
    ]
  },
  {
    id: "023",
    version: "v23",
    date: "2026-10-26",
    topic: "Camping & Outdoors",
    title: "English Daily Vocabulary: Camping & Outdoors",
    words: [
      { word: "campsite", meaning: "露营地", phonetic: "/ˈkæmpsaɪt/", audioUrl: "/audio/papers/023/words/campsite.mp3" },
      { word: "tent", meaning: "帐篷", phonetic: "/tent/", audioUrl: "/audio/papers/023/words/tent.mp3" },
      { word: "campfire", meaning: "营火；篝火", phonetic: "/ˈkæmpfaɪər/", audioUrl: "/audio/papers/023/words/campfire.mp3" },
      { word: "torch", meaning: "手电筒", phonetic: "/tɔːrtʃ/", audioUrl: "/audio/papers/023/words/torch.mp3" },
      { word: "backpack", meaning: "背包", phonetic: "/ˈbækpæk/", audioUrl: "/audio/papers/023/words/backpack.mp3" },
      { word: "trail", meaning: "小路；步道", phonetic: "/treɪl/", audioUrl: "/audio/papers/023/words/trail.mp3" },
      { word: "hike", meaning: "远足；徒步旅行", phonetic: "/haɪk/", audioUrl: "/audio/papers/023/words/hike.mp3" },
      { word: "compass", meaning: "指南针", phonetic: "/ˈkʌmpəs/", audioUrl: "/audio/papers/023/words/compass.mp3" },
      { word: "shelter", meaning: "遮蔽处；庇护所", phonetic: "/ˈʃeltər/", audioUrl: "/audio/papers/023/words/shelter.mp3" },
      { word: "firewood", meaning: "柴火；薪柴", phonetic: "/ˈfaɪərwʊd/", audioUrl: "/audio/papers/023/words/firewood.mp3" }
    ],
    reading:
      "On Saturday, Leo joined his family at a campsite beside a lake. He carried a backpack and helped put up a tent. Before their hike, his sister used a compass to check the trail on a map. Leo packed a torch because they might return after sunset. They collected dry firewood, but the park guide explained that a campfire was not allowed near the trees. Instead, they ate sandwiches under a wooden shelter. Rain began during the walk, so they followed the marked trail back to the campsite. Leo was glad they had checked the rules and carried the right things.",
    readingAudioUrl: "/audio/papers/023/reading.mp3",
    questions: [
      { question: "Where was the campsite?", answer: "Beside a lake.", studentAnswer: "At the top of a mountain.", explanationEn: "The opening sentence places the campsite beside a lake.", explanationZh: "开头明确说 campsite 在湖边，而不是山顶。", tag: "Place" },
      { question: "What did Leo help put up?", answer: "A tent.", studentAnswer: "A wooden shelter.", explanationEn: "Leo helped put up the tent; the wooden shelter was already there.", explanationZh: "Leo 帮忙搭起的是 tent；木质 shelter 原本就在那儿。", tag: "Reading detail" },
      { question: "Why did Leo pack a torch?", answer: "They might return after sunset.", studentAnswer: "They planned to light a campfire.", explanationEn: "The torch was for light if they returned after sunset.", explanationZh: "带 torch 是因为可能日落后回来，需要照明。", tag: "Purpose" },
      { question: "Why did the family not make a campfire?", answer: "The park rules did not allow one near the trees.", studentAnswer: "They had not collected any firewood.", explanationEn: "They had firewood, but the park guide said a campfire was not allowed near the trees.", explanationZh: "他们已有 firewood；没点 campfire 是因为园区规定不允许在树旁生火。", tag: "Cause" },
      { question: "What did they do when it rained?", answer: "They followed the marked trail back to the campsite.", studentAnswer: "They stayed on the island.", explanationEn: "After rain began, they used the marked trail to return.", explanationZh: "下雨后，他们沿有标记的 trail 返回 campsite。", tag: "Sequence" }
    ],
    wordStudy: [
      { word: "hike", collocations: ["go on a hike", "hike through the hills", "a long hike"], similar: ["walk", "trek"], note: "A hike is usually a long walk outdoors, often on a trail; an ordinary walk can be short and in town." },
      { word: "shelter", collocations: ["find shelter", "take shelter from the rain", "a wooden shelter"], similar: ["cover", "tent"], note: "Shelter can mean protection from weather or a place that provides it. A tent is one kind of portable shelter." },
      { word: "firewood", collocations: ["collect firewood", "dry firewood", "a pile of firewood"], similar: ["wood", "fuel"], note: "Firewood is wood used as fuel. It is uncountable, so say some firewood or pieces of firewood." }
    ],
    blanks: [
      { sentenceBefore: "We found a", sentenceAfter: "with drinking water and toilets.", answer: "campsite", studentAnswer: "trail", explanationEn: "A campsite is a place where people can stay in tents.", explanationZh: "campsite 是可以搭帐篷住宿的营地。" },
      { sentenceBefore: "Our", sentenceAfter: "kept the rain off our sleeping bags.", answer: "tent", studentAnswer: "compass", explanationEn: "A tent is a portable cloth shelter for camping.", explanationZh: "tent 是露营用的便携帐篷。" },
      { sentenceBefore: "The guide checked the rules before lighting a", sentenceAfter: ".", answer: "campfire", studentAnswer: "torch", explanationEn: "A campfire is an outdoor fire used at a camp.", explanationZh: "campfire 是在营地生的户外火堆。" },
      { sentenceBefore: "Use a", sentenceAfter: "to see the path after dark.", answer: "torch", studentAnswer: "firewood", explanationEn: "A torch is a portable electric light.", explanationZh: "torch 是便携式手电筒。" },
      { sentenceBefore: "I carried my lunch and water in a", sentenceAfter: ".", answer: "backpack", studentAnswer: "tent", explanationEn: "A backpack is a bag carried on your back.", explanationZh: "backpack 是背在背上的包。" },
      { sentenceBefore: "Stay on the marked", sentenceAfter: "through the forest.", answer: "trail", studentAnswer: "campsite", explanationEn: "A trail is a path through a natural area.", explanationZh: "trail 是林间等自然区域的小路。" },
      { sentenceBefore: "We went on a three-hour", sentenceAfter: "up the hill.", answer: "hike", studentAnswer: "shelter", explanationEn: "A hike is a long outdoor walk.", explanationZh: "hike 指较长时间的户外徒步。" },
      { sentenceBefore: "The", sentenceAfter: "showed us which way was north.", answer: "compass", studentAnswer: "torch", explanationEn: "A compass shows directions.", explanationZh: "compass 可以指示方向。" },
      { sentenceBefore: "We waited under a wooden", sentenceAfter: "until the rain stopped.", answer: "shelter", studentAnswer: "campfire", explanationEn: "A shelter provides protection from the weather.", explanationZh: "shelter 是能遮风避雨的地方。" },
      { sentenceBefore: "The group collected dry", sentenceAfter: "for the permitted fire.", answer: "firewood", studentAnswer: "backpack", explanationEn: "Firewood is wood kept for burning.", explanationZh: "firewood 是供燃烧使用的柴火。" }
    ],
    corrections: [
      { prompt: "We slept inside our backpack at the campsite.", answer: "We slept inside our tent at the campsite.", studentAnswer: "We slept inside our backpack at the campsite.", explanationEn: "A tent is a place to sleep; a backpack carries belongings.", explanationZh: "睡觉用 tent；backpack 用来装随身物品。", tag: "Meaning" },
      { prompt: "A compass gives light when the trail is dark.", answer: "A torch gives light when the trail is dark.", studentAnswer: "A compass gives light when the trail is dark.", explanationEn: "A torch produces light; a compass shows direction.", explanationZh: "torch 照明；compass 指方向。", tag: "Confusing nouns" },
      { prompt: "We went to a hike through the forest.", answer: "We went on a hike through the forest.", studentAnswer: "We went to a hike through the forest.", explanationEn: "The usual collocation is go on a hike.", explanationZh: "固定搭配是 go on a hike。", tag: "Collocation" },
      { prompt: "They collected three firewoods for the campfire.", answer: "They collected three pieces of firewood for the campfire.", studentAnswer: "They collected three firewoods for the campfire.", explanationEn: "Firewood is uncountable; count pieces of firewood.", explanationZh: "firewood 不可数；计数要说 pieces of firewood。", tag: "Uncountable noun" },
      { prompt: "The campsite is a narrow path through the woods.", answer: "The trail is a narrow path through the woods.", studentAnswer: "The campsite is a narrow path through the woods.", explanationEn: "A trail is a path; a campsite is a place to stay.", explanationZh: "trail 是小路；campsite 是露营地。", tag: "Meaning" }
    ],
    creativePrompt: "Use five words from today's list to plan a safe family camping trip.",
    examples: [
      { en: "We put up our tent at the campsite before going on a hike.", zh: "远足前，我们在营地搭好了帐篷。" },
      { en: "Take a compass and a torch when you follow the trail.", zh: "沿步道行走时，带上指南针和手电筒。" },
      { en: "The guide said we could not use our firewood for a campfire here.", zh: "向导说这里不能用柴火生营火。" }
    ]
  },
  {
    id: "024",
    version: "v24",
    date: "2026-10-27",
    topic: "Photography & Memories",
    title: "English Daily Vocabulary: Photography & Memories",
    words: [
      { word: "camera", meaning: "照相机；摄像机", phonetic: "/ˈkæmərə/", audioUrl: "/audio/papers/024/words/camera.mp3" },
      { word: "photograph", meaning: "照片；拍照", phonetic: "/ˈfoʊtəɡræf/", audioUrl: "/audio/papers/024/words/photograph.mp3" },
      { word: "lens", meaning: "镜头；透镜", phonetic: "/lenz/", audioUrl: "/audio/papers/024/words/lens.mp3" },
      { word: "focus", meaning: "对焦；集中注意力", phonetic: "/ˈfoʊkəs/", audioUrl: "/audio/papers/024/words/focus.mp3" },
      { word: "capture", meaning: "拍摄；捕捉", phonetic: "/ˈkæptʃər/", audioUrl: "/audio/papers/024/words/capture.mp3" },
      { word: "album", meaning: "相册；专辑", phonetic: "/ˈælbəm/", audioUrl: "/audio/papers/024/words/album.mp3" },
      { word: "memory", meaning: "记忆；回忆", phonetic: "/ˈmeməri/", audioUrl: "/audio/papers/024/words/memory.mp3" },
      { word: "moment", meaning: "片刻；时刻", phonetic: "/ˈmoʊmənt/", audioUrl: "/audio/papers/024/words/moment.mp3" },
      { word: "flash", meaning: "闪光灯；闪光", phonetic: "/flæʃ/", audioUrl: "/audio/papers/024/words/flash.mp3" },
      { word: "image", meaning: "图像；影像", phonetic: "/ˈɪmɪdʒ/", audioUrl: "/audio/papers/024/words/image.mp3" }
    ],
    reading:
      "At her grandmother's birthday party, Nia brought a camera to take pictures. Her uncle showed her how to clean the lens and focus on a person's face. Nia wanted to capture the moment when Grandma blew out the candles. Her first image was dark because the room was dim and she had not used the flash. She tried again when Grandma opened a gift near the window. This time, the light was better, and Nia took a clear photograph of her grandmother smiling. Later, they printed the picture and placed it in a family album. For Nia, the photograph was more than an image: it was a happy memory of a day spent together.",
    readingAudioUrl: "/audio/papers/024/reading.mp3",
    questions: [
      { question: "Why did Nia bring a camera?", answer: "To take pictures at her grandmother's birthday party.", studentAnswer: "To record a school lesson.", explanationEn: "She brought it to take pictures at the birthday party.", explanationZh: "Nia 带 camera 是为了拍祖母生日聚会，不是录学校课程。", tag: "Purpose" },
      { question: "What did her uncle teach her?", answer: "How to clean the lens and focus on a face.", studentAnswer: "How to print an album.", explanationEn: "He showed Nia how to clean the lens and focus on a person's face.", explanationZh: "叔叔教她清洁 lens，并把焦点对准人脸。", tag: "Reading detail" },
      { question: "Why was the first image dark?", answer: "The room was dim and Nia had not used the flash.", studentAnswer: "The camera's lens was missing.", explanationEn: "The passage gives both the dim room and unused flash as the reason.", explanationZh: "第一张 image 发暗，是因为房间光线暗且没用 flash。", tag: "Cause" },
      { question: "When did Nia take the clear photograph?", answer: "When Grandma opened a gift near the window.", studentAnswer: "When Grandma blew out the candles.", explanationEn: "The clear photograph came on her second try near the window.", explanationZh: "清晰的 photograph 是祖母在窗边拆礼物时拍的第二张。", tag: "Sequence" },
      { question: "Where did they put the printed picture?", answer: "In a family album.", studentAnswer: "In the camera's lens.", explanationEn: "They printed the picture and placed it in the family album.", explanationZh: "照片打印后被放进家庭 album。", tag: "Place" }
    ],
    wordStudy: [
      { word: "photograph", collocations: ["take a photograph", "a family photograph", "photograph a person"], similar: ["photo", "picture"], note: "Photograph can be a noun or a verb. A photograph is an image made with a camera; a picture may also be a drawing." },
      { word: "focus", collocations: ["focus on a face", "focus the camera", "in focus"], similar: ["concentrate", "aim"], note: "Use focus on a subject when directing attention or a camera toward it. In focus means visually sharp." },
      { word: "memory", collocations: ["a happy memory", "share a memory", "remember a moment"], similar: ["recollection", "reminder"], note: "A memory is something you remember. A photograph may help you remember it, but the photograph is not the memory itself." }
    ],
    blanks: [
      { sentenceBefore: "She used a", sentenceAfter: "to take pictures at the party.", answer: "camera", studentAnswer: "album", explanationEn: "A camera is the device used to take pictures.", explanationZh: "camera 是拍照用的设备。" },
      { sentenceBefore: "The family", sentenceAfter: "shows everyone standing together.", answer: "photograph", studentAnswer: "flash", explanationEn: "A photograph is a picture made with a camera.", explanationZh: "photograph 是用相机拍出的照片。" },
      { sentenceBefore: "Wipe the", sentenceAfter: "gently so the photo is clear.", answer: "lens", studentAnswer: "album", explanationEn: "The lens is the glass part of a camera that lets light in.", explanationZh: "lens 是让光进入相机的镜头。" },
      { sentenceBefore: "Please", sentenceAfter: "on Grandma's face before taking the picture.", answer: "focus", studentAnswer: "capture", explanationEn: "Focus on a face means make it the clear subject of the picture.", explanationZh: "focus on 人脸是让人脸成为清晰的拍摄主体。" },
      { sentenceBefore: "I want to", sentenceAfter: "the moment everyone starts laughing.", answer: "capture", studentAnswer: "flash", explanationEn: "Capture a moment means record it in a photo or video.", explanationZh: "capture a moment 是把某个瞬间记录下来。" },
      { sentenceBefore: "We kept our old photos in a blue", sentenceAfter: ".", answer: "album", studentAnswer: "camera", explanationEn: "An album is a book or collection for photographs.", explanationZh: "album 是存放照片的相册。" },
      { sentenceBefore: "Our picnic is a happy", sentenceAfter: "I still think about.", answer: "memory", studentAnswer: "lens", explanationEn: "A memory is something remembered from the past.", explanationZh: "memory 是对过去事情的回忆。" },
      { sentenceBefore: "Wait a", sentenceAfter: "while I get my camera.", answer: "moment", studentAnswer: "image", explanationEn: "A moment is a short period of time.", explanationZh: "moment 指很短的一段时间。" },
      { sentenceBefore: "The room was dark, so the photographer used a", sentenceAfter: ".", answer: "flash", studentAnswer: "memory", explanationEn: "A flash adds a short burst of light for a picture.", explanationZh: "flash 是拍照时提供瞬间光线的闪光灯。" },
      { sentenceBefore: "The screen showed an", sentenceAfter: "of the mountains.", answer: "image", studentAnswer: "moment", explanationEn: "An image is a visual representation shown or recorded.", explanationZh: "image 是显示或记录下来的图像。" }
    ],
    corrections: [
      { prompt: "The camera's album was dirty, so every photo looked unclear.", answer: "The camera's lens was dirty, so every photo looked unclear.", studentAnswer: "The camera's album was dirty, so every photo looked unclear.", explanationEn: "A dirty lens can make photos unclear; an album stores photos.", explanationZh: "脏 lens 会使照片模糊；album 用来存放照片。", tag: "Meaning" },
      { prompt: "Focus at Grandma's face before taking the picture.", answer: "Focus on Grandma's face before taking the picture.", studentAnswer: "Focus at Grandma's face before taking the picture.", explanationEn: "The usual pattern is focus on a subject.", explanationZh: "固定搭配是 focus on 某个拍摄对象。", tag: "Preposition" },
      { prompt: "A moment is a book for keeping photographs.", answer: "An album is a book for keeping photographs.", studentAnswer: "A moment is a book for keeping photographs.", explanationEn: "An album holds photos; a moment is a short period of time.", explanationZh: "album 是相册；moment 是片刻。", tag: "Meaning" },
      { prompt: "The flash is the picture shown on the screen.", answer: "The image is the picture shown on the screen.", studentAnswer: "The flash is the picture shown on the screen.", explanationEn: "An image is a picture; a flash is a brief burst of light.", explanationZh: "image 是图像；flash 是瞬间闪光。", tag: "Confusing nouns" },
      { prompt: "I have a happy camera of our trip.", answer: "I have a happy memory of our trip.", studentAnswer: "I have a happy camera of our trip.", explanationEn: "A memory is a remembered experience; a camera is the device used to take photos.", explanationZh: "memory 是回忆；camera 是拍照设备。", tag: "Word choice" }
    ],
    creativePrompt: "Use five words from today's list to describe a photograph that reminds you of a happy day.",
    examples: [
      { en: "I used my camera to capture a special moment.", zh: "我用相机记录了一个特别的瞬间。" },
      { en: "The lens was clean, so the photograph was in focus.", zh: "镜头很干净，所以照片很清晰。" },
      { en: "We placed the image in an album to keep the memory.", zh: "我们把照片放进相册，保存这份回忆。" }
    ]
  },
  {
    id: "025",
    version: "v25",
    date: "2026-10-28",
    topic: "Gardening & Plants",
    title: "English Daily Vocabulary: Gardening & Plants",
    words: [
      { word: "seed", meaning: "种子", phonetic: "/siːd/", audioUrl: "/audio/papers/025/words/seed.mp3" },
      { word: "soil", meaning: "土壤", phonetic: "/sɔɪl/", audioUrl: "/audio/papers/025/words/soil.mp3" },
      { word: "root", meaning: "根；根部", phonetic: "/ruːt/", audioUrl: "/audio/papers/025/words/root.mp3" },
      { word: "stem", meaning: "茎；柄", phonetic: "/stem/", audioUrl: "/audio/papers/025/words/stem.mp3" },
      { word: "leaf", meaning: "叶子", phonetic: "/liːf/", audioUrl: "/audio/papers/025/words/leaf.mp3" },
      { word: "flower", meaning: "花；开花", phonetic: "/ˈflaʊər/", audioUrl: "/audio/papers/025/words/flower.mp3" },
      { word: "grow", meaning: "生长；种植", phonetic: "/ɡroʊ/", audioUrl: "/audio/papers/025/words/grow.mp3" },
      { word: "harvest", meaning: "收获；收成", phonetic: "/ˈhɑːrvɪst/", audioUrl: "/audio/papers/025/words/harvest.mp3" },
      { word: "pot", meaning: "花盆；锅", phonetic: "/pɑːt/", audioUrl: "/audio/papers/025/words/pot.mp3" },
      { word: "weed", meaning: "杂草；除草", phonetic: "/wiːd/", audioUrl: "/audio/papers/025/words/weed.mp3" }
    ],
    reading:
      "On Monday, Aisha's class started a small garden behind school. Each pupil put one seed into a pot filled with soil. They learned that a root grows downward and a stem grows upward. A green leaf appeared first; later the plant produced a yellow flower. Aisha wanted to grow beans too, but the teacher asked her to wait until the next lesson. They pulled out a weed that was taking space from the young plants. Every Friday they checked the soil and watered it. At the end of term, they planned to harvest the beans and share them with the school kitchen.",
    readingAudioUrl: "/audio/papers/025/reading.mp3",
    questions: [
      { question: "Where did the class start its garden?", answer: "Behind the school.", studentAnswer: "In the school kitchen.", explanationEn: "The garden was behind school; the kitchen would receive the beans later.", explanationZh: "花园在学校后面；厨房是之后分享豆子的地方。", tag: "Place" },
      { question: "What did each pupil put in a pot?", answer: "One seed.", studentAnswer: "A yellow flower.", explanationEn: "Each pupil planted a seed; the flower appeared later.", explanationZh: "每人往 pot 里放一颗 seed；flower 是后来长出的。", tag: "Sequence" },
      { question: "Which part of the plant grows downward?", answer: "The root.", studentAnswer: "The stem.", explanationEn: "Roots grow down into the soil; stems grow upward.", explanationZh: "root 向下生长进入土壤；stem 向上生长。", tag: "Contrast" },
      { question: "Why did they pull out the weed?", answer: "It was taking space from the young plants.", studentAnswer: "It was the bean they wanted to harvest.", explanationEn: "The weed was unwanted and occupied space needed by the young plants.", explanationZh: "weed 占了幼苗的生长空间，不是要收获的豆子。", tag: "Cause" },
      { question: "What did they plan to do at the end of term?", answer: "Harvest the beans and share them with the school kitchen.", studentAnswer: "Plant the first seed.", explanationEn: "The final plan was to harvest and share the beans.", explanationZh: "学期末计划 harvest 豆子并与学校厨房分享，不是那时才播下第一颗种子。", tag: "Future plan" }
    ],
    wordStudy: [
      { word: "grow", collocations: ["grow beans", "grow quickly", "grow from a seed"], similar: ["plant", "raise"], note: "Grow can mean become bigger or help plants develop. Plant means put a seed or young plant into soil." },
      { word: "harvest", collocations: ["harvest beans", "harvest crops", "a good harvest"], similar: ["pick", "gather"], note: "Harvest means collect crops when they are ready; plant happens at the beginning of growing." },
      { word: "leaf", collocations: ["a green leaf", "fallen leaves", "leaf of a plant"], similar: ["petal", "stem"], note: "Leaf has the irregular plural leaves. A petal is part of a flower, not the same as a leaf." }
    ],
    blanks: [
      { sentenceBefore: "Put one", sentenceAfter: "in each hole in the soil.", answer: "seed", studentAnswer: "weed", explanationEn: "A seed can develop into a new plant.", explanationZh: "seed 可以生长成为一株新植物。" },
      { sentenceBefore: "The dark", sentenceAfter: "was wet after the rain.", answer: "soil", studentAnswer: "pot", explanationEn: "Soil is the earth in which plants grow.", explanationZh: "soil 是植物生长所依赖的土壤。" },
      { sentenceBefore: "The plant's", sentenceAfter: "takes in water from the ground.", answer: "root", studentAnswer: "leaf", explanationEn: "A root is the part below the ground that takes in water.", explanationZh: "root 是地下吸收水分的根。" },
      { sentenceBefore: "The", sentenceAfter: "holds the flower above the leaves.", answer: "stem", studentAnswer: "root", explanationEn: "A stem supports a flower or leaves above the ground.", explanationZh: "stem 是支撑花和叶的茎。" },
      { sentenceBefore: "One green", sentenceAfter: "fell from the tree.", answer: "leaf", studentAnswer: "seed", explanationEn: "Leaf is singular; its plural is leaves.", explanationZh: "leaf 是一片叶子，复数形式是 leaves。" },
      { sentenceBefore: "A yellow", sentenceAfter: "opened in the morning sun.", answer: "flower", studentAnswer: "pot", explanationEn: "A flower is the colourful part of many plants.", explanationZh: "flower 是许多植物开出的花。" },
      { sentenceBefore: "These beans will", sentenceAfter: "well if they get enough light.", answer: "grow", studentAnswer: "harvest", explanationEn: "Grow means develop and become bigger.", explanationZh: "grow 表示植物生长、长大。" },
      { sentenceBefore: "Farmers will", sentenceAfter: "the ripe apples in autumn.", answer: "harvest", studentAnswer: "grow", explanationEn: "Harvest means collect crops when they are ready.", explanationZh: "harvest 指农作物成熟后收获。" },
      { sentenceBefore: "We planted the little tree in a large", sentenceAfter: ".", answer: "pot", studentAnswer: "stem", explanationEn: "A pot is a container used for growing a plant.", explanationZh: "pot 是种植物用的花盆。" },
      { sentenceBefore: "Remove the", sentenceAfter: "before it spreads through the garden.", answer: "weed", studentAnswer: "flower", explanationEn: "A weed is an unwanted plant growing among other plants.", explanationZh: "weed 是长在花园里、不需要的杂草。" }
    ],
    corrections: [
      { prompt: "The root grows upward and holds the leaves above the ground.", answer: "The stem grows upward and holds the leaves above the ground.", studentAnswer: "The root grows upward and holds the leaves above the ground.", explanationEn: "The stem supports leaves above ground; roots usually grow down into the soil.", explanationZh: "stem 在地上支撑叶子；root 通常向下长进土壤。", tag: "Meaning" },
      { prompt: "Aisha saw two green leafs on the plant.", answer: "Aisha saw two green leaves on the plant.", studentAnswer: "Aisha saw two green leafs on the plant.", explanationEn: "The plural of leaf is leaves, not leafs.", explanationZh: "leaf 的复数是 leaves，不是 leafs。", tag: "Irregular plural" },
      { prompt: "We harvested the seeds into the soil before they grew.", answer: "We planted the seeds in the soil before they grew.", studentAnswer: "We harvested the seeds into the soil before they grew.", explanationEn: "Plant seeds at the beginning; harvest crops after they grow.", explanationZh: "开始时 plant 种子；成熟后才 harvest 作物。", tag: "Confusing verbs" },
      { prompt: "A pot is the earth that covers a seed.", answer: "Soil is the earth that covers a seed.", studentAnswer: "A pot is the earth that covers a seed.", explanationEn: "Soil is earth; a pot is the container holding it.", explanationZh: "soil 是土壤；pot 是装土的容器。", tag: "Meaning" },
      { prompt: "The weed was the flower the children wanted to keep.", answer: "The flower was the plant part the children wanted to keep.", studentAnswer: "The weed was the flower the children wanted to keep.", explanationEn: "A weed is an unwanted plant; the children wanted to keep the flower.", explanationZh: "weed 是不想要的杂草；孩子们想保留的是 flower。", tag: "Meaning" }
    ],
    creativePrompt: "Use five words from today's list to describe how you would start a small garden.",
    examples: [
      { en: "Put the seed into soil in a pot and give it water.", zh: "把种子放进花盆里的土壤，再浇水。" },
      { en: "A root grows down while the stem grows up.", zh: "根向下长，茎向上长。" },
      { en: "Remove each weed before you harvest the beans.", zh: "收获豆子前先拔掉杂草。" }
    ]
  },
  {
    id: "026",
    version: "v26",
    date: "2026-10-29",
    topic: "Castles & History",
    title: "English Daily Vocabulary: Castles & History",
    words: [
      { word: "castle", meaning: "城堡", phonetic: "/ˈkæsəl/", audioUrl: "/audio/papers/026/words/castle.mp3" },
      { word: "tower", meaning: "塔；塔楼", phonetic: "/ˈtaʊər/", audioUrl: "/audio/papers/026/words/tower.mp3" },
      { word: "gate", meaning: "大门；门口", phonetic: "/ɡeɪt/", audioUrl: "/audio/papers/026/words/gate.mp3" },
      { word: "wall", meaning: "墙；城墙", phonetic: "/wɔːl/", audioUrl: "/audio/papers/026/words/wall.mp3" },
      { word: "king", meaning: "国王", phonetic: "/kɪŋ/", audioUrl: "/audio/papers/026/words/king.mp3" },
      { word: "queen", meaning: "王后；女王", phonetic: "/kwiːn/", audioUrl: "/audio/papers/026/words/queen.mp3" },
      { word: "knight", meaning: "骑士", phonetic: "/naɪt/", audioUrl: "/audio/papers/026/words/knight.mp3" },
      { word: "history", meaning: "历史", phonetic: "/ˈhɪstəri/", audioUrl: "/audio/papers/026/words/history.mp3" },
      { word: "ancient", meaning: "古代的；古老的", phonetic: "/ˈeɪnʃənt/", audioUrl: "/audio/papers/026/words/ancient.mp3" },
      { word: "guide", meaning: "导游；向导；引导", phonetic: "/ɡaɪd/", audioUrl: "/audio/papers/026/words/guide.mp3" }
    ],
    reading:
      "On Friday, Maya's class visited an ancient castle. A guide met them at the main gate and showed them a thick stone wall. The castle's tall tower gave guards a clear view of the road. The guide explained that a king and a queen had lived there centuries ago. A knight once protected the entrance, but the suit of armour they saw was only a copy. Maya liked history, so she asked how people had carried water to the tower. The guide said workers had used buckets from a nearby well. Before leaving, the class drew the castle and wrote one fact they had learned.",
    readingAudioUrl: "/audio/papers/026/reading.mp3",
    questions: [
      { question: "Where did the guide meet the class?", answer: "At the main gate.", studentAnswer: "At the top of the tower.", explanationEn: "The guide met them at the main gate, before showing them the wall.", explanationZh: "guide 在主 gate 迎接全班，不是在 tower 顶部。", tag: "Place" },
      { question: "Why was the tall tower useful to guards?", answer: "It gave them a clear view of the road.", studentAnswer: "It made the castle's wall disappear.", explanationEn: "From the tower, guards could see the road clearly.", explanationZh: "站在 tower 上，守卫能清楚看到道路。", tag: "Purpose" },
      { question: "Who had lived in the castle centuries ago?", answer: "A king and a queen.", studentAnswer: "Maya and her teacher.", explanationEn: "The guide said a king and a queen had lived there long ago.", explanationZh: "导游说很久以前住在 castle 里的是 king 和 queen。", tag: "People" },
      { question: "Was the suit of armour they saw the original one?", answer: "No, it was a copy.", studentAnswer: "Yes, it belonged to the knight they met.", explanationEn: "The passage says the suit of armour was only a copy.", explanationZh: "原文说他们看到的盔甲只是复制品。", tag: "Negation" },
      { question: "How had workers carried water to the tower?", answer: "In buckets from a nearby well.", studentAnswer: "Through the stone wall.", explanationEn: "Workers used buckets to bring water from a nearby well.", explanationZh: "工人用桶从附近的井把水运到塔楼。", tag: "Method" }
    ],
    wordStudy: [
      { word: "ancient", collocations: ["an ancient castle", "ancient history", "ancient buildings"], similar: ["old", "historic"], note: "Ancient describes something from a very distant past; old can refer to a much shorter time." },
      { word: "guide", collocations: ["a tour guide", "guide visitors around", "a guide to the castle"], similar: ["leader", "show"], note: "Guide can be a person who shows visitors around or a verb meaning to lead someone." },
      { word: "history", collocations: ["study history", "local history", "learn about history"], similar: ["the past", "story"], note: "History concerns real past events; a story may be true or imagined." }
    ],
    blanks: [
      { sentenceBefore: "The old", sentenceAfter: "stood on a hill above the town.", answer: "castle", studentAnswer: "king", explanationEn: "A castle is a large fortified building from the past.", explanationZh: "castle 是过去建造的、具有防御功能的大建筑。"},
      { sentenceBefore: "We climbed the", sentenceAfter: "to see the countryside.", answer: "tower", studentAnswer: "gate", explanationEn: "A tower is a tall structure that offers a view from above.", explanationZh: "tower 是可以从高处眺望的塔楼。"},
      { sentenceBefore: "The visitors entered through the main", sentenceAfter: ".", answer: "gate", studentAnswer: "wall", explanationEn: "A gate is an opening or door used to enter a place.", explanationZh: "gate 是进入某处的大门。"},
      { sentenceBefore: "The thick stone", sentenceAfter: "surrounded the old building.", answer: "wall", studentAnswer: "tower", explanationEn: "A wall is a solid structure that can surround a building.", explanationZh: "wall 是可以围住建筑物的墙。"},
      { sentenceBefore: "The", sentenceAfter: "ruled the country for many years.", answer: "king", studentAnswer: "knight", explanationEn: "A king is a male ruler of a country.", explanationZh: "king 是男性君主；knight 是骑士。"},
      { sentenceBefore: "The", sentenceAfter: "was the country's female ruler.", answer: "queen", studentAnswer: "guide", explanationEn: "A queen can be a female ruler.", explanationZh: "queen 可以指女性君主。"},
      { sentenceBefore: "The", sentenceAfter: "wore armour and rode a horse.", answer: "knight", studentAnswer: "king", explanationEn: "A knight was a trained mounted soldier in the past.", explanationZh: "knight 是过去穿盔甲、骑马作战的骑士。"},
      { sentenceBefore: "I enjoy learning", sentenceAfter: "because I want to understand the past.", answer: "history", studentAnswer: "guide", explanationEn: "History is the study of past events.", explanationZh: "history 是对过去事件的研究。"},
      { sentenceBefore: "People built this", sentenceAfter: "temple many centuries ago.", answer: "ancient", studentAnswer: "history", explanationEn: "Ancient describes something from a very long time ago.", explanationZh: "ancient 形容非常久远的年代留下的事物。"},
      { sentenceBefore: "Our", sentenceAfter: "explained each room as we walked through the castle.", answer: "guide", studentAnswer: "queen", explanationEn: "A guide shows visitors around and explains places.", explanationZh: "guide 带领游客参观并讲解。"}
    ],
    corrections: [
      { prompt: "We entered the castle through the stone wall.", answer: "We entered the castle through the gate.", studentAnswer: "We entered the castle through the stone wall.", explanationEn: "A gate is an entrance; a wall is a solid barrier.", explanationZh: "gate 是入口；wall 是实体的墙。", tag: "Meaning" },
      { prompt: "A king is a soldier who wears armour and rides a horse.", answer: "A knight is a soldier who wears armour and rides a horse.", studentAnswer: "A king is a soldier who wears armour and rides a horse.", explanationEn: "A knight is a trained soldier; a king is a ruler.", explanationZh: "knight 是骑士；king 是君主。", tag: "Confusing nouns" },
      { prompt: "The ancient castle was built last week.", answer: "The new castle was built last week.", studentAnswer: "The ancient castle was built last week.", explanationEn: "Ancient means from a very distant past, not built last week.", explanationZh: "ancient 表示非常古老，不可能是上周才建成。", tag: "Meaning" },
      { prompt: "The guide is the tall building that guards climbed.", answer: "The tower is the tall building that guards climbed.", studentAnswer: "The guide is the tall building that guards climbed.", explanationEn: "A tower is a tall structure; a guide is a person or a set of directions.", explanationZh: "tower 是高塔；guide 是向导或指南。", tag: "Meaning" },
      { prompt: "Maya studied the history of an imaginary dragon in a made-up tale.", answer: "Maya read the story of an imaginary dragon in a made-up tale.", studentAnswer: "Maya studied the history of an imaginary dragon in a made-up tale.", explanationEn: "History deals with real past events; an imaginary dragon belongs in a story.", explanationZh: "history 讲真实的过去；虚构的龙属于 story。", tag: "Word choice" }
    ],
    creativePrompt: "Use five words from today's list to describe a visit to an old castle.",
    examples: [
      { en: "The guide met us at the gate of the ancient castle.", zh: "向导在古城堡的大门迎接我们。" },
      { en: "A knight watched from the tower above the stone wall.", zh: "一名骑士从石墙上的塔楼放哨。" },
      { en: "We learned that a king and a queen lived there long ago.", zh: "我们了解到很久以前一位国王和一位王后住在那里。" }
    ]
  },
  {
    id: "027",
    version: "v27",
    date: "2026-11-05",
    topic: "Theatre & Cinema",
    title: "English Daily Vocabulary: Theatre & Cinema",
    words: [
      { word: "theatre", meaning: "剧院；戏剧", phonetic: "/ˈθiːətər/", audioUrl: "/audio/papers/027/words/theatre.mp3" },
      { word: "cinema", meaning: "电影院", phonetic: "/ˈsɪnəmə/", audioUrl: "/audio/papers/027/words/cinema.mp3" },
      { word: "film", meaning: "电影", phonetic: "/fɪlm/", audioUrl: "/audio/papers/027/words/film.mp3" },
      { word: "actor", meaning: "演员", phonetic: "/ˈæktər/", audioUrl: "/audio/papers/027/words/actor.mp3" },
      { word: "character", meaning: "角色；人物", phonetic: "/ˈkærəktər/", audioUrl: "/audio/papers/027/words/character.mp3" },
      { word: "comedy", meaning: "喜剧", phonetic: "/ˈkɑːmədi/", audioUrl: "/audio/papers/027/words/comedy.mp3" },
      { word: "scene", meaning: "场景；一场戏", phonetic: "/siːn/", audioUrl: "/audio/papers/027/words/scene.mp3" },
      { word: "script", meaning: "剧本", phonetic: "/skrɪpt/", audioUrl: "/audio/papers/027/words/script.mp3" },
      { word: "director", meaning: "导演", phonetic: "/dəˈrektər/", audioUrl: "/audio/papers/027/words/director.mp3" },
      { word: "costume", meaning: "戏服；服装", phonetic: "/ˈkɑːstuːm/", audioUrl: "/audio/papers/027/words/costume.mp3" }
    ],
    reading:
      "On Saturday, Ben's class visited a small theatre. A director showed them a script for a new comedy about a lost dog. Each actor practised a different character. Ben watched one funny scene and noticed how a bright costume helped him recognise the dog owner. After the visit, the class went to a cinema to see a short film made from the same story. The film had different actors, but the ending was the same. Ben preferred the play because he could see the actors right in front of him. On Monday, he wrote a review for the school newspaper.",
    readingAudioUrl: "/audio/papers/027/reading.mp3",
    questions: [
      { question: "Where did Ben's class go first?", answer: "To a small theatre.", studentAnswer: "To a cinema.", explanationEn: "They visited the theatre before going to the cinema.", explanationZh: "全班先去了 theatre，之后才去 cinema。", tag: "Sequence" },
      { question: "What was the new comedy about?", answer: "A lost dog.", studentAnswer: "A lost actor.", explanationEn: "The script was for a comedy about a lost dog.", explanationZh: "script 写的是一只走失的狗，不是演员走失。", tag: "Detail" },
      { question: "What helped Ben recognise the dog owner?", answer: "A bright costume.", studentAnswer: "The film's ending.", explanationEn: "Ben noticed the costume during the scene at the theatre.", explanationZh: "在剧院的 scene 中，醒目的 costume 帮 Ben 认出狗的主人。", tag: "Evidence" },
      { question: "How were the film and the play different?", answer: "They had different actors.", studentAnswer: "They had different endings.", explanationEn: "The actors were different, but the ending was the same.", explanationZh: "两者的 actor 不同，但结局相同。注意转折词 but。", tag: "Contrast" },
      { question: "Why did Ben prefer the play?", answer: "He could see the actors right in front of him.", studentAnswer: "He could watch it on a large cinema screen.", explanationEn: "Ben liked seeing the actors perform in front of him at the theatre.", explanationZh: "Ben 更喜欢现场戏剧，因为演员就在他面前。", tag: "Reason" }
    ],
    wordStudy: [
      { word: "theatre", collocations: ["go to the theatre", "a theatre ticket", "a small theatre"], similar: ["cinema", "stage"], note: "A theatre is usually where people watch a live play; a cinema is where people watch films on a screen." },
      { word: "character", collocations: ["play a character", "a main character", "a favourite character"], similar: ["actor", "person"], note: "A character is a person in a story; an actor is the real person who plays that character." },
      { word: "script", collocations: ["read a script", "write a script", "follow the script"], similar: ["story", "review"], note: "A script contains the words and actions for a play or film; a review gives an opinion after watching it." }
    ],
    blanks: [
      { sentenceBefore: "We watched a live play at the", sentenceAfter: ".", answer: "theatre", studentAnswer: "cinema", explanationEn: "People normally watch live plays at a theatre.", explanationZh: "现场戏剧通常在 theatre 观看；cinema 是电影院。" },
      { sentenceBefore: "The new", sentenceAfter: "has a large screen for films.", answer: "cinema", studentAnswer: "theatre", explanationEn: "A cinema shows films on a screen.", explanationZh: "cinema 用银幕放映电影。" },
      { sentenceBefore: "We saw a short", sentenceAfter: "about a lost dog.", answer: "film", studentAnswer: "script", explanationEn: "A film is a movie you can watch.", explanationZh: "film 是可以观看的电影；script 是剧本。" },
      { sentenceBefore: "The", sentenceAfter: "played the dog owner in the play.", answer: "actor", studentAnswer: "character", explanationEn: "An actor is the real person performing a role.", explanationZh: "actor 是扮演角色的真人；character 是故事中的人物。" },
      { sentenceBefore: "The main", sentenceAfter: "in the story was a dog owner.", answer: "character", studentAnswer: "actor", explanationEn: "A character is a person within a story.", explanationZh: "character 指故事里的人物，不是扮演他的演员。" },
      { sentenceBefore: "The audience laughed because the play was a", sentenceAfter: ".", answer: "comedy", studentAnswer: "costume", explanationEn: "A comedy is a play or film intended to make people laugh.", explanationZh: "comedy 是让人发笑的喜剧。" },
      { sentenceBefore: "In the final", sentenceAfter: ", the dog found its home.", answer: "scene", studentAnswer: "cinema", explanationEn: "A scene is one part of a play or film.", explanationZh: "scene 是戏剧或电影中的一个场景。" },
      { sentenceBefore: "The actors read the", sentenceAfter: "before they began to practise.", answer: "script", studentAnswer: "film", explanationEn: "A script gives actors their words and actions.", explanationZh: "script 写着演员的台词和动作。" },
      { sentenceBefore: "The", sentenceAfter: "decided where the actors should stand.", answer: "director", studentAnswer: "costume", explanationEn: "A director leads the making of a play or film.", explanationZh: "director 指导戏剧或电影的制作。" },
      { sentenceBefore: "The actor wore a bright", sentenceAfter: "for the play.", answer: "costume", studentAnswer: "scene", explanationEn: "A costume is special clothing worn for a performance.", explanationZh: "costume 是演出时穿的戏服。" }
    ],
    corrections: [
      { prompt: "We watched the live play at the cinema, not on a screen.", answer: "We watched the live play at the theatre, not on a screen.", studentAnswer: "We watched the live play at the cinema, not on a screen.", explanationEn: "A live play is performed in a theatre; films are shown at a cinema.", explanationZh: "现场戏剧在 theatre 演出，电影在 cinema 放映。", tag: "Confusing places" },
      { prompt: "The character was the real person who acted in the play.", answer: "The actor was the real person who acted in the play.", studentAnswer: "The character was the real person who acted in the play.", explanationEn: "The actor is a real performer; the character belongs to the story.", explanationZh: "actor 是真人演员；character 是故事中的角色。", tag: "Confusing nouns" },
      { prompt: "The actors read the costume to learn their lines.", answer: "The actors read the script to learn their lines.", studentAnswer: "The actors read the costume to learn their lines.", explanationEn: "Lines are written in a script; a costume is clothing.", explanationZh: "台词写在 script 里；costume 是服装。", tag: "Meaning" },
      { prompt: "The audience laughed because the film was a director.", answer: "The audience laughed because the film was a comedy.", studentAnswer: "The audience laughed because the film was a director.", explanationEn: "A comedy is a funny type of film; a director is a person.", explanationZh: "comedy 是喜剧类型；director 是导演。", tag: "Word choice" },
      { prompt: "The final cinema showed the dog finding its home.", answer: "The final scene showed the dog finding its home.", studentAnswer: "The final cinema showed the dog finding its home.", explanationEn: "A scene is a part of the story; a cinema is a place to watch films.", explanationZh: "scene 是故事中的一幕；cinema 是看电影的地点。", tag: "Confusing nouns" }
    ],
    creativePrompt: "Use five words from today's list to describe a play or film you would like to make.",
    examples: [
      { en: "The actor played my favourite character at the theatre.", zh: "演员在剧院扮演了我最喜欢的角色。" },
      { en: "The director read the script before filming the final scene.", zh: "导演在拍摄最后一场戏前读了剧本。" },
      { en: "We saw a funny comedy at the cinema, and I liked the costumes.", zh: "我们在电影院看了一部有趣的喜剧，我喜欢里面的服装。" }
    ]
  },
  {
    id: "028",
    version: "v28",
    date: "2026-11-06",
    topic: "Road Safety",
    title: "English Daily Vocabulary: Road Safety",
    words: [
      { word: "helmet", meaning: "头盔", phonetic: "/ˈhelmɪt/", audioUrl: "/audio/papers/028/words/helmet.mp3" },
      { word: "bicycle", meaning: "自行车", phonetic: "/ˈbaɪsɪkəl/", audioUrl: "/audio/papers/028/words/bicycle.mp3" },
      { word: "signal", meaning: "信号；示意", phonetic: "/ˈsɪɡnəl/", audioUrl: "/audio/papers/028/words/signal.mp3" },
      { word: "accident", meaning: "事故；意外", phonetic: "/ˈæksɪdənt/", audioUrl: "/audio/papers/028/words/accident.mp3" },
      { word: "careful", meaning: "小心的；仔细的", phonetic: "/ˈkerfəl/", audioUrl: "/audio/papers/028/words/careful.mp3" },
      { word: "driver", meaning: "司机", phonetic: "/ˈdraɪvər/", audioUrl: "/audio/papers/028/words/driver.mp3" },
      { word: "pedestrian", meaning: "行人", phonetic: "/pəˈdestriən/", audioUrl: "/audio/papers/028/words/pedestrian.mp3" },
      { word: "seatbelt", meaning: "安全带", phonetic: "/ˈsiːt belt/", audioUrl: "/audio/papers/028/words/seatbelt.mp3" },
      { word: "speed", meaning: "速度；加速", phonetic: "/spiːd/", audioUrl: "/audio/papers/028/words/speed.mp3" },
      { word: "danger", meaning: "危险", phonetic: "/ˈdeɪndʒər/", audioUrl: "/audio/papers/028/words/danger.mp3" }
    ],
    reading:
      "On Monday, Leo rode his bicycle to school. He wore a helmet and stopped when the red signal appeared. A pedestrian was waiting to cross the road, so Leo let her go first. Nearby, a driver slowed down because the street was busy. His little brother was in the car with a seatbelt on. The driver said that high speed can be a danger near a school. Leo was careful, and everyone reached the school safely. Later, the class discussed how a small mistake could cause an accident. They made posters to remind other children to look both ways before crossing.",
    readingAudioUrl: "/audio/papers/028/reading.mp3",
    questions: [
      { question: "How did Leo travel to school?", answer: "By bicycle.", studentAnswer: "By car.", explanationEn: "Leo rode his bicycle, while the driver and his brother were in the car.", explanationZh: "Leo 骑 bicycle；坐汽车的是司机和弟弟。", tag: "People" },
      { question: "What did Leo do when the red signal appeared?", answer: "He stopped.", studentAnswer: "He rode faster.", explanationEn: "The passage says he stopped at the red signal.", explanationZh: "红色 signal 出现时，Leo 停了下来。", tag: "Action" },
      { question: "Who did Leo let cross first?", answer: "A pedestrian.", studentAnswer: "The driver.", explanationEn: "The pedestrian was waiting to cross, and Leo let her go first.", explanationZh: "等待过马路的是 pedestrian，Leo 让她先走。", tag: "Detail" },
      { question: "Why did the driver slow down?", answer: "Because the street was busy.", studentAnswer: "Because the car had no seatbelt.", explanationEn: "The driver slowed down because the street was busy; the brother did have a seatbelt on.", explanationZh: "司机因道路繁忙而减速；弟弟已经系了 seatbelt。", tag: "Reason" },
      { question: "What did the class make later?", answer: "Posters about road safety.", studentAnswer: "New bicycle helmets.", explanationEn: "They made posters to remind children to look both ways.", explanationZh: "全班做了提醒大家过马路看两边的海报。", tag: "Sequence" }
    ],
    wordStudy: [
      { word: "careful", collocations: ["be careful", "a careful driver", "careful with traffic"], similar: ["cautious", "safe"], note: "Careful describes how someone acts; safe describes a situation without much danger." },
      { word: "speed", collocations: ["high speed", "reduce your speed", "at a safe speed"], similar: ["pace", "rate"], note: "Speed is how fast something moves; a driver should slow down near a school." },
      { word: "pedestrian", collocations: ["a pedestrian crossing", "watch for pedestrians", "pedestrian safety"], similar: ["walker", "passer-by"], note: "A pedestrian travels on foot, unlike a cyclist or a driver." }
    ],
    blanks: [
      { sentenceBefore: "Wear a", sentenceAfter: "when you cycle.", answer: "helmet", studentAnswer: "seatbelt", explanationEn: "A helmet protects your head when cycling.", explanationZh: "骑车时戴 helmet 保护头部。" },
      { sentenceBefore: "Leo rode his", sentenceAfter: "to school.", answer: "bicycle", studentAnswer: "seatbelt", explanationEn: "A bicycle is a two-wheeled vehicle you ride.", explanationZh: "bicycle 是可以骑的两轮车。" },
      { sentenceBefore: "Stop when the red", sentenceAfter: "appears.", answer: "signal", studentAnswer: "speed", explanationEn: "A red signal tells road users to stop.", explanationZh: "红色 signal 提示道路使用者停下。" },
      { sentenceBefore: "The icy road caused an", sentenceAfter: ".", answer: "accident", studentAnswer: "helmet", explanationEn: "An accident is an unexpected harmful event.", explanationZh: "accident 指意外事故。" },
      { sentenceBefore: "Be", sentenceAfter: "when you cross the road.", answer: "careful", studentAnswer: "danger", explanationEn: "Careful is an adjective after be.", explanationZh: "be 后要用形容词 careful。" },
      { sentenceBefore: "The", sentenceAfter: "slowed the car near the school.", answer: "driver", studentAnswer: "pedestrian", explanationEn: "A driver controls a car.", explanationZh: "driver 是开车的人；pedestrian 是行人。" },
      { sentenceBefore: "The", sentenceAfter: "walked across the street.", answer: "pedestrian", studentAnswer: "driver", explanationEn: "A pedestrian is someone walking, not driving.", explanationZh: "pedestrian 指步行的人。" },
      { sentenceBefore: "Fasten your", sentenceAfter: "before the car moves.", answer: "seatbelt", studentAnswer: "helmet", explanationEn: "A seatbelt keeps you secure in a car seat.", explanationZh: "坐汽车时系 seatbelt。" },
      { sentenceBefore: "The car's", sentenceAfter: "was low near the school.", answer: "speed", studentAnswer: "danger", explanationEn: "Speed tells us how fast the car is moving.", explanationZh: "speed 指车辆行驶的速度。" },
      { sentenceBefore: "Running across a busy road is a", sentenceAfter: "to children.", answer: "danger", studentAnswer: "careful", explanationEn: "Danger is a noun for a possible source of harm.", explanationZh: "danger 是名词，表示危险。" }
    ],
    corrections: [
      { prompt: "Leo put on a seatbelt before riding his bicycle.", answer: "Leo put on a helmet before riding his bicycle.", studentAnswer: "Leo put on a seatbelt before riding his bicycle.", explanationEn: "Cyclists wear helmets; people in cars wear seatbelts.", explanationZh: "骑车戴 helmet；坐车系 seatbelt。", tag: "Confusing equipment" },
      { prompt: "The driver walked across the road while the car waited.", answer: "The pedestrian walked across the road while the car waited.", studentAnswer: "The driver walked across the road while the car waited.", explanationEn: "A pedestrian crosses on foot; the driver stays with the car in this context.", explanationZh: "这里步行过马路的是 pedestrian，driver 在车里等候。", tag: "People" },
      { prompt: "Be danger when you cross the road.", answer: "Be careful when you cross the road.", studentAnswer: "Be danger when you cross the road.", explanationEn: "After be, use the adjective careful; danger is a noun.", explanationZh: "be 后用形容词 careful；danger 是名词。", tag: "Word form" },
      { prompt: "The red speed told Leo to stop.", answer: "The red signal told Leo to stop.", studentAnswer: "The red speed told Leo to stop.", explanationEn: "A signal gives an instruction; speed describes how fast something moves.", explanationZh: "signal 发出指示；speed 表示速度。", tag: "Meaning" },
      { prompt: "An accident is a plan to travel safely.", answer: "An accident is an unexpected event that can cause harm.", studentAnswer: "An accident is a plan to travel safely.", explanationEn: "An accident happens unexpectedly; it is not a safety plan.", explanationZh: "accident 是意外发生的事故，不是安全出行计划。", tag: "Meaning" }
    ],
    creativePrompt: "Use five words from today's list to write three road-safety rules for a friend.",
    examples: [
      { en: "Wear a helmet when you ride a bicycle.", zh: "骑自行车时要戴头盔。" },
      { en: "A careful driver slows down near pedestrians.", zh: "小心的司机在行人附近会减速。" },
      { en: "Fasten your seatbelt to reduce danger in a car.", zh: "坐汽车时系好安全带以降低危险。" }
    ]
  },
  {
    id: "029",
    version: "v29",
    date: "2026-11-07",
    topic: "Life on a Farm",
    title: "English Daily Vocabulary: Life on a Farm",
    words: [
      { word: "farm", meaning: "农场", phonetic: "/fɑːrm/", audioUrl: "/audio/papers/029/words/farm.mp3" },
      { word: "farmer", meaning: "农民；农场主", phonetic: "/ˈfɑːrmər/", audioUrl: "/audio/papers/029/words/farmer.mp3" },
      { word: "barn", meaning: "谷仓；牲口棚", phonetic: "/bɑːrn/", audioUrl: "/audio/papers/029/words/barn.mp3" },
      { word: "tractor", meaning: "拖拉机", phonetic: "/ˈtræktər/", audioUrl: "/audio/papers/029/words/tractor.mp3" },
      { word: "field", meaning: "田地；牧场", phonetic: "/fiːld/", audioUrl: "/audio/papers/029/words/field.mp3" },
      { word: "cow", meaning: "奶牛；母牛", phonetic: "/kaʊ/", audioUrl: "/audio/papers/029/words/cow.mp3" },
      { word: "sheep", meaning: "羊；绵羊", phonetic: "/ʃiːp/", audioUrl: "/audio/papers/029/words/sheep.mp3" },
      { word: "chicken", meaning: "鸡", phonetic: "/ˈtʃɪkɪn/", audioUrl: "/audio/papers/029/words/chicken.mp3" },
      { word: "wool", meaning: "羊毛", phonetic: "/wʊl/", audioUrl: "/audio/papers/029/words/wool.mp3" },
      { word: "milk", meaning: "牛奶；挤奶", phonetic: "/mɪlk/", audioUrl: "/audio/papers/029/words/milk.mp3" }
    ],
    reading:
      "On Sunday, Emma visited her aunt's farm. Her aunt is a farmer who grows vegetables and looks after animals. In the morning, Emma saw a tractor moving slowly across a field. A cow stood near the barn, and her aunt explained how to milk it safely. Several sheep were eating grass nearby. Emma learned that their wool can be used to make warm clothes. A chicken walked past her boots as she carried water to the barn. Before lunch, Emma helped collect vegetables from the field. She enjoyed the fresh air but realised that a farmer's work begins early and takes a lot of care.",
    readingAudioUrl: "/audio/papers/029/reading.mp3",
    questions: [
      { question: "Who owns the farm Emma visited?", answer: "Her aunt.", studentAnswer: "Her teacher.", explanationEn: "Emma visited her aunt's farm, and her aunt works there as a farmer.", explanationZh: "Emma 去的是姑姑的 farm；姑姑是 farmer。", tag: "People" },
      { question: "What was moving across the field?", answer: "A tractor.", studentAnswer: "A chicken.", explanationEn: "The tractor moved slowly across the field; the chicken walked past Emma's boots.", explanationZh: "穿过 field 的是 tractor；chicken 从 Emma 的靴子旁走过。", tag: "Detail" },
      { question: "Where was the cow standing?", answer: "Near the barn.", studentAnswer: "Inside Emma's house.", explanationEn: "The passage places the cow near the barn.", explanationZh: "原文说 cow 站在 barn 附近。", tag: "Place" },
      { question: "What can sheep's wool be used for?", answer: "Making warm clothes.", studentAnswer: "Driving a tractor.", explanationEn: "Emma learned that wool can be used to make warm clothes.", explanationZh: "sheep 的 wool 可以用来制作保暖衣物。", tag: "Purpose" },
      { question: "What did Emma do before lunch?", answer: "She helped collect vegetables from the field.", studentAnswer: "She built a new barn.", explanationEn: "Before lunch, Emma helped collect vegetables; she did not build a barn.", explanationZh: "午饭前 Emma 帮忙从田里收蔬菜。", tag: "Sequence" }
    ],
    wordStudy: [
      { word: "farm", collocations: ["work on a farm", "visit a farm", "a small farm"], similar: ["field", "garden"], note: "A farm is the whole place where crops or animals are raised; a field is one area of land within it." },
      { word: "milk", collocations: ["drink milk", "milk a cow", "fresh milk"], similar: ["dairy", "water"], note: "Milk can be an uncountable noun for the drink or a verb meaning take milk from an animal." },
      { word: "sheep", collocations: ["a flock of sheep", "sheep's wool", "feed the sheep"], similar: ["goat", "lamb"], note: "The plural of sheep is also sheep; do not add -s. A lamb is a young sheep." }
    ],
    blanks: [
      { sentenceBefore: "Emma visited her aunt's", sentenceAfter: "on Sunday.", answer: "farm", studentAnswer: "field", explanationEn: "The farm is the whole place she visited.", explanationZh: "farm 指她参观的整个农场；field 只是其中的田地。" },
      { sentenceBefore: "The", sentenceAfter: "looked after the animals every morning.", answer: "farmer", studentAnswer: "tractor", explanationEn: "A farmer is the person who works on a farm.", explanationZh: "farmer 是在农场工作的人。" },
      { sentenceBefore: "The cow stood beside the", sentenceAfter: ".", answer: "barn", studentAnswer: "wool", explanationEn: "A barn is a farm building.", explanationZh: "barn 是农场里的建筑。" },
      { sentenceBefore: "The", sentenceAfter: "pulled a heavy cart across the field.", answer: "tractor", studentAnswer: "chicken", explanationEn: "A tractor is a powerful farm vehicle.", explanationZh: "tractor 是能拉重物的农用车辆。" },
      { sentenceBefore: "The farmer planted vegetables in the", sentenceAfter: ".", answer: "field", studentAnswer: "barn", explanationEn: "A field is an area of land where crops can grow.", explanationZh: "field 是可以种植作物的田地。" },
      { sentenceBefore: "The", sentenceAfter: "gave fresh milk in the morning.", answer: "cow", studentAnswer: "sheep", explanationEn: "The cow in this farm story provided milk.", explanationZh: "这篇农场故事中，提供牛奶的是 cow。" },
      { sentenceBefore: "Three", sentenceAfter: "were eating grass near the fence.", answer: "sheep", studentAnswer: "sheeps", explanationEn: "Sheep has the same form in singular and plural.", explanationZh: "sheep 的单复数同形，不能写 sheeps。" },
      { sentenceBefore: "A", sentenceAfter: "walked past Emma's boots.", answer: "chicken", studentAnswer: "tractor", explanationEn: "A chicken is a bird kept on farms.", explanationZh: "chicken 是农场里饲养的鸡。" },
      { sentenceBefore: "Warm jumpers can be made from sheep's", sentenceAfter: ".", answer: "wool", studentAnswer: "milk", explanationEn: "Wool is the material from a sheep's coat.", explanationZh: "wool 是从羊身上获得的羊毛。" },
      { sentenceBefore: "Emma watched her aunt", sentenceAfter: "the cow.", answer: "milk", studentAnswer: "wool", explanationEn: "Here milk is a verb meaning to take milk from a cow.", explanationZh: "这里 milk 是动词，表示给奶牛挤奶。" }
    ],
    corrections: [
      { prompt: "Three sheeps ate grass beside the fence.", answer: "Three sheep ate grass beside the fence.", studentAnswer: "Three sheeps ate grass beside the fence.", explanationEn: "The plural of sheep is sheep, without -s.", explanationZh: "sheep 单复数同形，不加 -s。", tag: "Plural" },
      { prompt: "The farmer drove a barn across the field.", answer: "The farmer drove a tractor across the field.", studentAnswer: "The farmer drove a barn across the field.", explanationEn: "A tractor is a vehicle; a barn is a building.", explanationZh: "tractor 是车辆；barn 是建筑。", tag: "Confusing nouns" },
      { prompt: "Emma drank a glass of wool at breakfast.", answer: "Emma drank a glass of milk at breakfast.", studentAnswer: "Emma drank a glass of wool at breakfast.", explanationEn: "Milk is a drink; wool is a material for clothing.", explanationZh: "milk 可以喝；wool 是做衣服的材料。", tag: "Meaning" },
      { prompt: "The field is the person who looks after the animals.", answer: "The farmer is the person who looks after the animals.", studentAnswer: "The field is the person who looks after the animals.", explanationEn: "A farmer is a person; a field is land.", explanationZh: "farmer 是人；field 是田地。", tag: "Word choice" },
      { prompt: "The chicken gave the cow fresh milk.", answer: "The cow gave the farmer fresh milk.", studentAnswer: "The chicken gave the cow fresh milk.", explanationEn: "In this story, the cow provides milk to the farmer; the chicken does not.", explanationZh: "故事中是 cow 提供牛奶，chicken 不产牛奶。", tag: "Meaning" }
    ],
    creativePrompt: "Use five words from today's list to describe one morning on a farm.",
    examples: [
      { en: "The farmer drove a tractor across the field.", zh: "农民开着拖拉机穿过田地。" },
      { en: "A cow stood near the barn while three sheep ate grass.", zh: "一头奶牛站在谷仓旁，三只羊在吃草。" },
      { en: "We can make warm clothes from wool and drink fresh milk.", zh: "我们可以用羊毛做保暖衣服，也可以喝新鲜牛奶。" }
    ]
  },
  {
    id: "030",
    version: "v30",
    date: "2026-11-08",
    topic: "Post Office & Parcels",
    title: "English Daily Vocabulary: Post Office & Parcels",
    words: [
      { word: "parcel", meaning: "包裹", phonetic: "/ˈpɑːrsəl/", audioUrl: "/audio/papers/030/words/parcel.mp3" },
      { word: "envelope", meaning: "信封", phonetic: "/ˈenvəloʊp/", audioUrl: "/audio/papers/030/words/envelope.mp3" },
      { word: "stamp", meaning: "邮票；盖章", phonetic: "/stæmp/", audioUrl: "/audio/papers/030/words/stamp.mp3" },
      { word: "address", meaning: "地址", phonetic: "/ˈædres/", audioUrl: "/audio/papers/030/words/address.mp3" },
      { word: "delivery", meaning: "递送；送货", phonetic: "/dɪˈlɪvəri/", audioUrl: "/audio/papers/030/words/delivery.mp3" },
      { word: "post", meaning: "邮寄；邮政", phonetic: "/poʊst/", audioUrl: "/audio/papers/030/words/post.mp3" },
      { word: "package", meaning: "包裹；包装", phonetic: "/ˈpækɪdʒ/", audioUrl: "/audio/papers/030/words/package.mp3" },
      { word: "sender", meaning: "寄件人", phonetic: "/ˈsendər/", audioUrl: "/audio/papers/030/words/sender.mp3" },
      { word: "receive", meaning: "收到；接收", phonetic: "/rɪˈsiːv/", audioUrl: "/audio/papers/030/words/receive.mp3" },
      { word: "mailbox", meaning: "信箱；邮筒", phonetic: "/ˈmeɪlbɑːks/", audioUrl: "/audio/papers/030/words/mailbox.mp3" }
    ],
    reading:
      "On Tuesday, Amy went to the post office with her father. She wanted to post a birthday card to her cousin. She put the card in an envelope, wrote her cousin's address clearly on it, and added a stamp. Her father had a parcel for his friend. The package was too large for the mailbox outside, so he handed it to a worker at the counter. The worker asked for the sender's name and explained that delivery would take three days. Amy's cousin called on Friday to say she had received the card. Amy was glad it had arrived before the birthday party.",
    readingAudioUrl: "/audio/papers/030/reading.mp3",
    questions: [
      { question: "What did Amy want to post?", answer: "A birthday card.", studentAnswer: "A large parcel.", explanationEn: "Amy posted the card; her father sent the parcel.", explanationZh: "Amy 寄的是生日卡；parcel 是爸爸寄的。", tag: "People" },
      { question: "Where did Amy write her cousin's address?", answer: "On the envelope.", studentAnswer: "On the stamp.", explanationEn: "She put the card in an envelope and wrote the address on it.", explanationZh: "address 写在 envelope 上，不是写在 stamp 上。", tag: "Place" },
      { question: "Why did her father not use the mailbox?", answer: "The package was too large.", studentAnswer: "He did not know the sender's name.", explanationEn: "The package was too large for the mailbox, so he used the counter.", explanationZh: "package 太大，放不进 mailbox。", tag: "Reason" },
      { question: "How long did the worker say delivery would take?", answer: "Three days.", studentAnswer: "One week.", explanationEn: "The worker said delivery would take three days.", explanationZh: "工作人员说 delivery 需要三天。", tag: "Detail" },
      { question: "When did Amy's cousin say she had received the card?", answer: "On Friday.", studentAnswer: "On Tuesday.", explanationEn: "They posted it on Tuesday, and her cousin called on Friday.", explanationZh: "周二邮寄，表姐周五打电话说已 receive 卡片。", tag: "Sequence" }
    ],
    wordStudy: [
      { word: "parcel", collocations: ["send a parcel", "a small parcel", "collect a parcel"], similar: ["package", "letter"], note: "Parcel and package can both mean a wrapped item sent to someone. A letter is usually flat and goes in an envelope." },
      { word: "post", collocations: ["post a letter", "post a card", "go to the post office"], similar: ["send", "deliver"], note: "Post means send by mail; deliver describes bringing it to the receiver." },
      { word: "receive", collocations: ["receive a card", "receive a parcel", "receive a message"], similar: ["get", "send"], note: "The sender sends an item; the receiver receives it. These describe opposite sides of one exchange." }
    ],
    blanks: [
      { sentenceBefore: "Dad sent a heavy", sentenceAfter: "to his friend.", answer: "parcel", studentAnswer: "stamp", explanationEn: "A parcel is an item packed for posting.", explanationZh: "parcel 是准备邮寄的包裹。" },
      { sentenceBefore: "Put the birthday card inside an", sentenceAfter: ".", answer: "envelope", studentAnswer: "mailbox", explanationEn: "An envelope holds a card or letter.", explanationZh: "envelope 用来装卡片或信。" },
      { sentenceBefore: "Amy placed a", sentenceAfter: "on the envelope.", answer: "stamp", studentAnswer: "sender", explanationEn: "A stamp shows that postage has been paid.", explanationZh: "stamp 是贴在信封上的邮票。" },
      { sentenceBefore: "Write the street", sentenceAfter: "clearly so the card reaches the right house.", answer: "address", studentAnswer: "delivery", explanationEn: "An address tells the post office where to take the card.", explanationZh: "address 告诉邮局卡片要送到哪里。" },
      { sentenceBefore: "The worker said", sentenceAfter: "would take three days.", answer: "delivery", studentAnswer: "sender", explanationEn: "Delivery is the process of taking the item to its destination.", explanationZh: "delivery 指把物品送到目的地的过程。" },
      { sentenceBefore: "We will", sentenceAfter: "the letter tomorrow morning.", answer: "post", studentAnswer: "receive", explanationEn: "Post means send something by mail.", explanationZh: "post 在这里是动词，意为邮寄。" },
      { sentenceBefore: "The", sentenceAfter: "was too big to fit in the mailbox.", answer: "package", studentAnswer: "envelope", explanationEn: "A package can be a large wrapped item.", explanationZh: "package 可以指包装好的较大包裹。" },
      { sentenceBefore: "The", sentenceAfter: "wrote his own name on the form.", answer: "sender", studentAnswer: "receiver", explanationEn: "The sender is the person who sends the item.", explanationZh: "sender 是寄出物品的人。" },
      { sentenceBefore: "I hope to", sentenceAfter: "your card before Friday.", answer: "receive", studentAnswer: "post", explanationEn: "Receive means get something that someone sent.", explanationZh: "receive 指收到别人寄来的东西。" },
      { sentenceBefore: "Amy dropped the small letter into the", sentenceAfter: ".", answer: "mailbox", studentAnswer: "parcel", explanationEn: "A mailbox can hold letters waiting to be collected.", explanationZh: "mailbox 可以是投递信件的邮筒。" }
    ],
    corrections: [
      { prompt: "Amy put the card inside a stamp.", answer: "Amy put the card inside an envelope.", studentAnswer: "Amy put the card inside a stamp.", explanationEn: "A card goes inside an envelope; a stamp goes on the outside.", explanationZh: "卡片放进 envelope；stamp 贴在外面。", tag: "Confusing nouns" },
      { prompt: "The address is the person who sent the parcel.", answer: "The sender is the person who sent the parcel.", studentAnswer: "The address is the person who sent the parcel.", explanationEn: "Sender is a person; address is a location.", explanationZh: "sender 是寄件人；address 是地址。", tag: "Meaning" },
      { prompt: "Amy received the card to her cousin on Tuesday.", answer: "Amy posted the card to her cousin on Tuesday.", studentAnswer: "Amy received the card to her cousin on Tuesday.", explanationEn: "Amy sent the card, so use posted; her cousin received it later.", explanationZh: "Amy 是寄件人，用 posted；表姐之后才 received。", tag: "Direction" },
      { prompt: "The big package fit easily inside the small mailbox.", answer: "The big package was too large for the small mailbox.", studentAnswer: "The big package fit easily inside the small mailbox.", explanationEn: "The reading says the package was too large for the mailbox.", explanationZh: "原文说 package 太大，放不进 mailbox。", tag: "Reading evidence" },
      { prompt: "The worker said the delivery would take three weeks.", answer: "The worker said the delivery would take three days.", studentAnswer: "The worker said the delivery would take three weeks.", explanationEn: "The stated delivery time is three days, not three weeks.", explanationZh: "工作人员说 delivery 需要三天，不是三周。", tag: "Reading evidence" }
    ],
    creativePrompt: "Use five words from today's list to explain how you would send a birthday card.",
    examples: [
      { en: "Write the address on the envelope and add a stamp.", zh: "在信封上写好地址，再贴上邮票。" },
      { en: "The sender took the parcel to the post office.", zh: "寄件人把包裹带到邮局。" },
      { en: "The delivery took three days, and my cousin received the card.", zh: "投递花了三天，表姐收到了卡片。" }
    ]
  },
  {
    id: "031",
    version: "v31",
    date: "2026-11-10",
    topic: "Staying at a Hotel",
    title: "English Daily Vocabulary: Staying at a Hotel",
    words: [
      { word: "hotel", meaning: "酒店；旅馆", phonetic: "/hoʊˈtel/", audioUrl: "/audio/papers/031/words/hotel.mp3" },
      { word: "reservation", meaning: "预订；预约", phonetic: "/ˌrezərˈveɪʃən/", audioUrl: "/audio/papers/031/words/reservation.mp3" },
      { word: "reception", meaning: "接待处；前台", phonetic: "/rɪˈsepʃən/", audioUrl: "/audio/papers/031/words/reception.mp3" },
      { word: "lobby", meaning: "大厅；门厅", phonetic: "/ˈlɑːbi/", audioUrl: "/audio/papers/031/words/lobby.mp3" },
      { word: "key", meaning: "钥匙；关键", phonetic: "/kiː/", audioUrl: "/audio/papers/031/words/key.mp3" },
      { word: "lift", meaning: "电梯；抬起", phonetic: "/lɪft/", audioUrl: "/audio/papers/031/words/lift.mp3" },
      { word: "floor", meaning: "楼层；地板", phonetic: "/flɔːr/", audioUrl: "/audio/papers/031/words/floor.mp3" },
      { word: "breakfast", meaning: "早餐", phonetic: "/ˈbrekfəst/", audioUrl: "/audio/papers/031/words/breakfast.mp3" },
      { word: "staff", meaning: "员工；全体职员", phonetic: "/stæf/", audioUrl: "/audio/papers/031/words/staff.mp3" },
      { word: "service", meaning: "服务", phonetic: "/ˈsɜːrvɪs/", audioUrl: "/audio/papers/031/words/service.mp3" }
    ],
    reading:
      "On Friday evening, Nina and her mother arrived at a small hotel near the sea. Nina's mother had made a reservation online. At reception, a member of staff checked their names and gave them a key. They waited in the lobby while another family checked in. Their room was on the third floor, so they took the lift. In the morning, breakfast was served downstairs from seven to ten. Nina liked the fresh fruit and warm bread. When she left her scarf in the dining room, a staff member brought it back to her. Nina thanked him for the friendly service before they went to the beach.",
    readingAudioUrl: "/audio/papers/031/reading.mp3",
    questions: [
      { question: "Who made the reservation?", answer: "Nina's mother.", studentAnswer: "The staff member.", explanationEn: "Nina's mother made the reservation online before they arrived.", explanationZh: "到达 hotel 前，是 Nina 的妈妈在线做了 reservation。", tag: "People" },
      { question: "What did the staff member give them at reception?", answer: "A key.", studentAnswer: "A scarf.", explanationEn: "At reception, the staff member checked their names and gave them a key.", explanationZh: "reception 的员工核对姓名后给了她们 key。", tag: "Detail" },
      { question: "Why did they take the lift?", answer: "Their room was on the third floor.", studentAnswer: "Breakfast was on the roof.", explanationEn: "They used the lift because their room was on the third floor.", explanationZh: "房间在三楼，所以她们乘 lift。", tag: "Reason" },
      { question: "When was breakfast served?", answer: "From seven to ten in the morning.", studentAnswer: "From ten to twelve at night.", explanationEn: "The passage gives the breakfast time as seven to ten in the morning.", explanationZh: "breakfast 的供应时间是早上七点到十点。", tag: "Time" },
      { question: "What did Nina leave in the dining room?", answer: "Her scarf.", studentAnswer: "Her room key.", explanationEn: "A staff member returned the scarf she had left behind.", explanationZh: "Nina 落下的是围巾，不是房间 key。", tag: "Detail" }
    ],
    wordStudy: [
      { word: "reservation", collocations: ["make a reservation", "confirm a reservation", "a hotel reservation"], similar: ["booking", "appointment"], note: "A reservation holds a room or table in advance; an appointment is usually a planned meeting with a person." },
      { word: "reception", collocations: ["ask at reception", "the hotel reception", "work at reception"], similar: ["front desk", "lobby"], note: "Reception is the desk where guests check in; the lobby is the larger entrance area around it." },
      { word: "service", collocations: ["friendly service", "good service", "room service"], similar: ["help", "staff"], note: "Service is the help provided; staff are the people who provide it." }
    ],
    blanks: [
      { sentenceBefore: "We stayed at a small", sentenceAfter: "near the beach.", answer: "hotel", studentAnswer: "lobby", explanationEn: "A hotel provides rooms for travellers to stay in.", explanationZh: "hotel 为旅客提供住宿；lobby 只是大厅。" },
      { sentenceBefore: "Mum made a room", sentenceAfter: "before the trip.", answer: "reservation", studentAnswer: "service", explanationEn: "A reservation books a room in advance.", explanationZh: "reservation 指提前预订房间。" },
      { sentenceBefore: "We collected our room key at", sentenceAfter: ".", answer: "reception", studentAnswer: "breakfast", explanationEn: "Reception is where hotel guests check in.", explanationZh: "reception 是酒店办理入住的前台。" },
      { sentenceBefore: "The family waited in the", sentenceAfter: "near the entrance.", answer: "lobby", studentAnswer: "floor", explanationEn: "A lobby is the entrance area inside a hotel.", explanationZh: "lobby 是酒店入口处的大厅。" },
      { sentenceBefore: "The staff member gave Nina the room", sentenceAfter: ".", answer: "key", studentAnswer: "lift", explanationEn: "A key opens a room door.", explanationZh: "key 用来打开房门。" },
      { sentenceBefore: "We took the", sentenceAfter: "up to the third floor.", answer: "lift", studentAnswer: "lobby", explanationEn: "A lift carries people between floors.", explanationZh: "lift 在不同楼层间运送人。" },
      { sentenceBefore: "Their room was on the third", sentenceAfter: ".", answer: "floor", studentAnswer: "hotel", explanationEn: "Floor can mean a level of a building.", explanationZh: "floor 在这里表示楼层。" },
      { sentenceBefore: "We ate fruit and bread for", sentenceAfter: ".", answer: "breakfast", studentAnswer: "reception", explanationEn: "Breakfast is the morning meal.", explanationZh: "breakfast 是早餐。" },
      { sentenceBefore: "A member of", sentenceAfter: "returned Nina's scarf.", answer: "staff", studentAnswer: "service", explanationEn: "A member of staff is one employee.", explanationZh: "a member of staff 指一位员工。" },
      { sentenceBefore: "Nina thanked the hotel for its friendly", sentenceAfter: ".", answer: "service", studentAnswer: "staff", explanationEn: "Service is the help the hotel provides.", explanationZh: "service 是酒店提供的服务。" }
    ],
    corrections: [
      { prompt: "Mum made a reception online to keep a room.", answer: "Mum made a reservation online to keep a room.", studentAnswer: "Mum made a reception online to keep a room.", explanationEn: "You make a reservation in advance; reception is a place in the hotel.", explanationZh: "提前订房用 make a reservation；reception 是前台。", tag: "Confusing nouns" },
      { prompt: "Nina collected the room lobby from the front desk.", answer: "Nina collected the room key from the front desk.", studentAnswer: "Nina collected the room lobby from the front desk.", explanationEn: "A key opens the room; a lobby is a large entrance area.", explanationZh: "key 能开房门；lobby 是大厅。", tag: "Meaning" },
      { prompt: "They took the floor up to the third lift.", answer: "They took the lift up to the third floor.", studentAnswer: "They took the floor up to the third lift.", explanationEn: "A lift moves between floors, not the other way around.", explanationZh: "lift 是电梯，通往第三 floor。", tag: "Word order" },
      { prompt: "A member of service brought Nina's scarf back.", answer: "A member of staff brought Nina's scarf back.", studentAnswer: "A member of service brought Nina's scarf back.", explanationEn: "Say a member of staff for an employee; service is the help provided.", explanationZh: "一位员工说 a member of staff；service 是提供的服务。", tag: "Collocation" },
      { prompt: "Breakfast was served from seven to ten in the evening.", answer: "Breakfast was served from seven to ten in the morning.", studentAnswer: "Breakfast was served from seven to ten in the evening.", explanationEn: "The reading says breakfast was served in the morning.", explanationZh: "阅读材料明确说 breakfast 在早上供应。", tag: "Reading evidence" }
    ],
    creativePrompt: "Use five words from today's list to describe checking in at a hotel.",
    examples: [
      { en: "We made a reservation before arriving at the hotel.", zh: "到达酒店前我们预订了房间。" },
      { en: "The staff member at reception gave us a key.", zh: "前台员工给了我们一把钥匙。" },
      { en: "We took the lift to the third floor after breakfast.", zh: "吃过早餐后，我们乘电梯去了三楼。" }
    ]
  },
  {
    id: "032",
    version: "v32",
    date: "2026-11-11",
    topic: "A Visit to the Aquarium",
    title: "English Daily Vocabulary: A Visit to the Aquarium",
    words: [
      { word: "aquarium", meaning: "水族馆；水族箱", phonetic: "/əˈkweriəm/", audioUrl: "/audio/papers/032/words/aquarium.mp3" },
      { word: "tank", meaning: "水箱；水槽", phonetic: "/tæŋk/", audioUrl: "/audio/papers/032/words/tank.mp3" },
      { word: "shark", meaning: "鲨鱼", phonetic: "/ʃɑːrk/", audioUrl: "/audio/papers/032/words/shark.mp3" },
      { word: "dolphin", meaning: "海豚", phonetic: "/ˈdɑːlfɪn/", audioUrl: "/audio/papers/032/words/dolphin.mp3" },
      { word: "jellyfish", meaning: "水母", phonetic: "/ˈdʒeliˌfɪʃ/", audioUrl: "/audio/papers/032/words/jellyfish.mp3" },
      { word: "coral", meaning: "珊瑚", phonetic: "/ˈkɔːrəl/", audioUrl: "/audio/papers/032/words/coral.mp3" },
      { word: "seaweed", meaning: "海藻", phonetic: "/ˈsiːwiːd/", audioUrl: "/audio/papers/032/words/seaweed.mp3" },
      { word: "fin", meaning: "鱼鳍", phonetic: "/fɪn/", audioUrl: "/audio/papers/032/words/fin.mp3" },
      { word: "feed", meaning: "喂养；饲料", phonetic: "/fiːd/", audioUrl: "/audio/papers/032/words/feed.mp3" },
      { word: "visitor", meaning: "参观者；访客", phonetic: "/ˈvɪzɪtər/", audioUrl: "/audio/papers/032/words/visitor.mp3" }
    ],
    reading:
      "On Saturday, Tom's class visited an aquarium. A visitor beside Tom pointed to a large tank where a shark swam past a rock. Tom could see its tall fin above its back. In another tank, small fish moved through green seaweed and around a piece of coral. Then the class watched a jellyfish floating slowly in the water. At noon, a worker explained how the team would feed the animals. The worker asked everyone to wait quietly and never throw food into the tanks. Tom had hoped to see a dolphin, but that part of the aquarium was closed for cleaning. He took notes so he could tell his sister about the animals later.",
    readingAudioUrl: "/audio/papers/032/reading.mp3",
    questions: [
      { question: "Where did Tom's class go on Saturday?", answer: "To an aquarium.", studentAnswer: "To a farm.", explanationEn: "The first sentence says the class visited an aquarium.", explanationZh: "开头明确说全班去参观 aquarium。", tag: "Place" },
      { question: "What animal swam in the large tank?", answer: "A shark.", studentAnswer: "A dolphin.", explanationEn: "A shark swam in the large tank; Tom did not get to see a dolphin.", explanationZh: "大 tank 里游过的是 shark；Tom 没看到 dolphin。", tag: "Detail" },
      { question: "What did the small fish swim through?", answer: "Green seaweed.", studentAnswer: "The visitor's notes.", explanationEn: "The small fish moved through green seaweed and around coral.", explanationZh: "小鱼游过绿色的 seaweed，并绕过 coral。", tag: "Detail" },
      { question: "What did the worker tell visitors not to do?", answer: "Throw food into the tanks.", studentAnswer: "Wait quietly.", explanationEn: "The worker asked people to wait quietly and not throw food into the tanks.", explanationZh: "工作人员要求安静等候，不能把食物扔进水箱。", tag: "Negation" },
      { question: "Why could Tom not see a dolphin?", answer: "That part of the aquarium was closed for cleaning.", studentAnswer: "The dolphin was in the shark tank.", explanationEn: "The dolphin area was closed for cleaning.", explanationZh: "dolphin 区域因清洁而关闭。", tag: "Reason" }
    ],
    wordStudy: [
      { word: "aquarium", collocations: ["visit an aquarium", "an aquarium tank", "a large aquarium"], similar: ["zoo", "tank"], note: "An aquarium is a place or container for aquatic animals; a tank is one container inside it." },
      { word: "feed", collocations: ["feed the fish", "feed the animals", "fish feed"], similar: ["give food to", "eat"], note: "Feed means give food to an animal; eat describes what the animal does with the food." },
      { word: "fin", collocations: ["a shark's fin", "a tall fin", "use its fins to swim"], similar: ["tail", "wing"], note: "A fin helps many water animals move or balance; it is not the same as a tail or a bird's wing." }
    ],
    blanks: [
      { sentenceBefore: "Our class visited an", sentenceAfter: "to learn about sea animals.", answer: "aquarium", studentAnswer: "tank", explanationEn: "An aquarium is the place the class visited.", explanationZh: "aquarium 是全班参观的水族馆；tank 是其中的水箱。" },
      { sentenceBefore: "The shark swam inside a large", sentenceAfter: ".", answer: "tank", studentAnswer: "fin", explanationEn: "A tank is a container that holds water and animals.", explanationZh: "tank 是装水和动物的水箱。" },
      { sentenceBefore: "The", sentenceAfter: "swam past a rock in the big tank.", answer: "shark", studentAnswer: "visitor", explanationEn: "A shark is a sea animal that can swim in a tank.", explanationZh: "shark 是在水箱中游动的海洋动物。" },
      { sentenceBefore: "Tom hoped to see a", sentenceAfter: ", but its area was closed.", answer: "dolphin", studentAnswer: "coral", explanationEn: "The dolphin area was closed for cleaning.", explanationZh: "关闭的是 dolphin 区域。" },
      { sentenceBefore: "The", sentenceAfter: "floated slowly through the water.", answer: "jellyfish", studentAnswer: "seaweed", explanationEn: "A jellyfish is an animal that can float in water.", explanationZh: "jellyfish 是能在水中漂浮的水母。" },
      { sentenceBefore: "Small fish swam around a piece of", sentenceAfter: ".", answer: "coral", studentAnswer: "visitor", explanationEn: "Coral can form structures that fish swim around.", explanationZh: "coral 可以形成供鱼环绕游动的结构。" },
      { sentenceBefore: "Green", sentenceAfter: "grew in the water beside the fish.", answer: "seaweed", studentAnswer: "fin", explanationEn: "Seaweed is a plant-like organism in water.", explanationZh: "seaweed 是水中的海藻。" },
      { sentenceBefore: "Tom saw the shark's tall", sentenceAfter: "above its back.", answer: "fin", studentAnswer: "tank", explanationEn: "A fin is a body part that helps a shark swim.", explanationZh: "fin 是鲨鱼身体的一部分，帮助游泳。" },
      { sentenceBefore: "The worker will", sentenceAfter: "the fish at noon.", answer: "feed", studentAnswer: "eat", explanationEn: "The worker gives food to the fish, so use feed.", explanationZh: "工作人员给鱼喂食，用 feed；鱼自己吃才用 eat。" },
      { sentenceBefore: "A", sentenceAfter: "pointed to the large tank.", answer: "visitor", studentAnswer: "shark", explanationEn: "A visitor is a person looking around the aquarium.", explanationZh: "visitor 是参观水族馆的人。" }
    ],
    corrections: [
      { prompt: "The class visited a tank with many separate rooms and exhibits.", answer: "The class visited an aquarium with many separate rooms and exhibits.", studentAnswer: "The class visited a tank with many separate rooms and exhibits.", explanationEn: "An aquarium can have rooms and exhibits; a tank is one container.", explanationZh: "aquarium 是包含多个展区的场所；tank 是单个水箱。", tag: "Confusing nouns" },
      { prompt: "The shark used a visitor on its back to help it swim.", answer: "The shark used a fin on its back to help it swim.", studentAnswer: "The shark used a visitor on its back to help it swim.", explanationEn: "A fin belongs to the shark; a visitor is a person.", explanationZh: "fin 是鲨鱼身上的鳍；visitor 是参观者。", tag: "Meaning" },
      { prompt: "The worker will eat the fish at noon.", answer: "The worker will feed the fish at noon.", studentAnswer: "The worker will eat the fish at noon.", explanationEn: "Feed the fish means give them food; eat the fish means consume them.", explanationZh: "feed the fish 是喂鱼；eat the fish 是把鱼吃掉。", tag: "Confusing verbs" },
      { prompt: "Tom saw the dolphin even though its area was closed.", answer: "Tom did not see the dolphin because its area was closed.", studentAnswer: "Tom saw the dolphin even though its area was closed.", explanationEn: "Tom hoped to see it, but its area was closed for cleaning.", explanationZh: "Tom 希望看到 dolphin，但该区域因清洁关闭。", tag: "Reading evidence" },
      { prompt: "The jellyfish grew like green seaweed beside the rocks.", answer: "The seaweed grew in the water beside the rocks.", studentAnswer: "The jellyfish grew like green seaweed beside the rocks.", explanationEn: "Seaweed is plant-like; a jellyfish is an animal.", explanationZh: "seaweed 是海藻；jellyfish 是动物。", tag: "Word choice" }
    ],
    creativePrompt: "Use five words from today's list to describe a visit to an aquarium.",
    examples: [
      { en: "A visitor watched a shark swim around the tank.", zh: "一位参观者看着鲨鱼在水箱里游动。" },
      { en: "Small fish moved past coral and green seaweed.", zh: "小鱼游过珊瑚和绿色海藻。" },
      { en: "The worker fed the animals while we watched quietly.", zh: "我们安静观看时，工作人员给动物喂食。" }
    ]
  },
  {
    id: "033",
    version: "v33",
    date: "2026-11-13",
    topic: "A Day at the Zoo",
    title: "English Daily Vocabulary: A Day at the Zoo",
    words: [
      { word: "zoo", meaning: "动物园", phonetic: "/zuː/", audioUrl: "/audio/papers/033/words/zoo.mp3" },
      { word: "enclosure", meaning: "围栏；圈养区", phonetic: "/ɪnˈkloʊʒər/", audioUrl: "/audio/papers/033/words/enclosure.mp3" },
      { word: "keeper", meaning: "饲养员；看护人", phonetic: "/ˈkiːpər/", audioUrl: "/audio/papers/033/words/keeper.mp3" },
      { word: "giraffe", meaning: "长颈鹿", phonetic: "/dʒəˈræf/", audioUrl: "/audio/papers/033/words/giraffe.mp3" },
      { word: "elephant", meaning: "大象", phonetic: "/ˈelɪfənt/", audioUrl: "/audio/papers/033/words/elephant.mp3" },
      { word: "monkey", meaning: "猴子", phonetic: "/ˈmʌŋki/", audioUrl: "/audio/papers/033/words/monkey.mp3" },
      { word: "penguin", meaning: "企鹅", phonetic: "/ˈpeŋɡwɪn/", audioUrl: "/audio/papers/033/words/penguin.mp3" },
      { word: "lion", meaning: "狮子", phonetic: "/ˈlaɪən/", audioUrl: "/audio/papers/033/words/lion.mp3" },
      { word: "zebra", meaning: "斑马", phonetic: "/ˈziːbrə/", audioUrl: "/audio/papers/033/words/zebra.mp3" },
      { word: "habitat", meaning: "栖息地", phonetic: "/ˈhæbɪtæt/", audioUrl: "/audio/papers/033/words/habitat.mp3" }
    ],
    reading:
      "On Sunday, Maya visited the zoo with her brother. A keeper showed them a map and explained that each enclosure had space for its animals. First, they saw a giraffe reaching up for leaves and a zebra standing nearby. An elephant splashed water onto its back. Later, a monkey climbed a rope while a lion rested in the shade. Maya's brother liked the penguin area best because he could watch the birds swim. A sign explained how the zoo tried to make each habitat suitable for the animals. Before leaving, Maya thanked the keeper and drew a picture of the giraffe in her notebook.",
    readingAudioUrl: "/audio/papers/033/reading.mp3",
    questions: [
      { question: "Who showed Maya and her brother a map?", answer: "A keeper.", studentAnswer: "A lion.", explanationEn: "The keeper showed them the map at the start of the visit.", explanationZh: "参观开始时，给他们看地图的是 keeper。", tag: "People" },
      { question: "What was the giraffe reaching for?", answer: "Leaves.", studentAnswer: "Water.", explanationEn: "The giraffe reached up for leaves; the elephant splashed water.", explanationZh: "giraffe 伸长脖子够树叶；elephant 往身上喷水。", tag: "Detail" },
      { question: "Which animal climbed a rope?", answer: "A monkey.", studentAnswer: "A zebra.", explanationEn: "The monkey climbed a rope while the lion rested.", explanationZh: "爬绳子的是 monkey，不是 zebra。", tag: "Detail" },
      { question: "Why did Maya's brother like the penguin area?", answer: "He could watch the birds swim.", studentAnswer: "He could feed the lions.", explanationEn: "He liked watching the penguins swim.", explanationZh: "弟弟喜欢看 penguin 游泳。", tag: "Reason" },
      { question: "What did Maya draw before leaving?", answer: "A giraffe.", studentAnswer: "An elephant.", explanationEn: "Maya drew the giraffe in her notebook.", explanationZh: "离开前 Maya 在本子里画了 giraffe。", tag: "Sequence" }
    ],
    wordStudy: [
      { word: "habitat", collocations: ["natural habitat", "animal habitat", "protect a habitat"], similar: ["home", "enclosure"], note: "A habitat is the kind of place an animal lives naturally; an enclosure is a bounded space made by people." },
      { word: "keeper", collocations: ["zoo keeper", "animal keeper", "ask the keeper"], similar: ["carer", "visitor"], note: "A keeper cares for animals; a visitor comes to look at them." },
      { word: "penguin", collocations: ["watch a penguin swim", "a group of penguins", "penguin area"], similar: ["bird", "fish"], note: "A penguin is a bird that swims but does not fly; it is not a fish." }
    ],
    blanks: [
      { sentenceBefore: "Our class went to the", sentenceAfter: "to see animals.", answer: "zoo", studentAnswer: "enclosure", explanationEn: "A zoo is the whole place visitors enter.", explanationZh: "zoo 是整个动物园；enclosure 只是其中的圈养区。" },
      { sentenceBefore: "The lion rested inside its", sentenceAfter: ".", answer: "enclosure", studentAnswer: "habitat", explanationEn: "An enclosure is a bounded area made for animals at a zoo.", explanationZh: "enclosure 是动物园中有边界的圈养区。" },
      { sentenceBefore: "The", sentenceAfter: "looked after the animals each day.", answer: "keeper", studentAnswer: "visitor", explanationEn: "A keeper cares for animals; a visitor comes to see them.", explanationZh: "keeper 负责照料动物；visitor 是参观者。" },
      { sentenceBefore: "The tall", sentenceAfter: "reached up for leaves.", answer: "giraffe", studentAnswer: "penguin", explanationEn: "A giraffe has a long neck and can reach high leaves.", explanationZh: "giraffe 脖子很长，能够到高处的树叶。" },
      { sentenceBefore: "The", sentenceAfter: "splashed water onto its back.", answer: "elephant", studentAnswer: "zebra", explanationEn: "The reading describes the elephant splashing water.", explanationZh: "阅读材料里往身上喷水的是 elephant。" },
      { sentenceBefore: "A", sentenceAfter: "climbed a rope in its enclosure.", answer: "monkey", studentAnswer: "lion", explanationEn: "The monkey climbed a rope; the lion rested.", explanationZh: "monkey 爬绳子，lion 在休息。" },
      { sentenceBefore: "The", sentenceAfter: "swam through the cold water.", answer: "penguin", studentAnswer: "giraffe", explanationEn: "A penguin is a swimming bird.", explanationZh: "penguin 是会游泳的鸟。" },
      { sentenceBefore: "A", sentenceAfter: "rested in the shade.", answer: "lion", studentAnswer: "monkey", explanationEn: "The lion rested in the shade in the story.", explanationZh: "故事中在阴凉处休息的是 lion。" },
      { sentenceBefore: "The", sentenceAfter: "has black-and-white stripes.", answer: "zebra", studentAnswer: "elephant", explanationEn: "A zebra is known for its black-and-white stripes.", explanationZh: "zebra 有黑白相间的条纹。" },
      { sentenceBefore: "A forest can be a natural", sentenceAfter: "for many animals.", answer: "habitat", studentAnswer: "enclosure", explanationEn: "A habitat is a natural place where animals live.", explanationZh: "habitat 指动物生活的自然环境。" }
    ],
    corrections: [
      { prompt: "The zoo is one small space inside an enclosure.", answer: "An enclosure is one space inside a zoo.", studentAnswer: "The zoo is one small space inside an enclosure.", explanationEn: "A zoo contains enclosures, not the other way around.", explanationZh: "zoo 包含多个 enclosure，不是反过来。", tag: "Part and whole" },
      { prompt: "The visitor cares for the zoo animals every day as a job.", answer: "The keeper cares for the zoo animals every day as a job.", studentAnswer: "The visitor cares for the zoo animals every day as a job.", explanationEn: "A keeper works with the animals; a visitor comes to see them.", explanationZh: "keeper 负责照料动物；visitor 来参观。", tag: "People" },
      { prompt: "A penguin is a fish that cannot fly.", answer: "A penguin is a bird that cannot fly.", studentAnswer: "A penguin is a fish that cannot fly.", explanationEn: "A penguin swims, but it is a bird rather than a fish.", explanationZh: "penguin 虽会游泳，但它是鸟，不是鱼。", tag: "Meaning" },
      { prompt: "The monkey rested in the shade while the lion climbed a rope.", answer: "The lion rested in the shade while the monkey climbed a rope.", studentAnswer: "The monkey rested in the shade while the lion climbed a rope.", explanationEn: "The reading assigns the resting to the lion and the climbing to the monkey.", explanationZh: "阅读材料中 lion 休息，monkey 爬绳子。", tag: "Reading evidence" },
      { prompt: "A natural habitat is always a fenced zoo enclosure.", answer: "A natural habitat is a place where an animal lives in nature.", studentAnswer: "A natural habitat is always a fenced zoo enclosure.", explanationEn: "A habitat may be a forest or river; an enclosure is a bounded space made by people.", explanationZh: "habitat 可以是森林或河流；enclosure 是人工圈养区。", tag: "Confusing nouns" }
    ],
    creativePrompt: "Use five words from today's list to describe a respectful visit to a zoo.",
    examples: [
      { en: "The keeper showed us the giraffe's enclosure.", zh: "饲养员带我们看长颈鹿的圈养区。" },
      { en: "We watched a penguin swim and a lion rest.", zh: "我们看见企鹅游泳、狮子休息。" },
      { en: "A good habitat gives animals room to move.", zh: "良好的栖息环境给动物留出活动空间。" }
    ]
  },
  {
    id: "034",
    version: "v34",
    date: "2026-11-18",
    topic: "Playground Rules",
    title: "English Daily Vocabulary: Playground Rules",
    words: [
      { word: "playground", meaning: "游乐场；操场", phonetic: "/ˈpleɪɡraʊnd/", audioUrl: "/audio/papers/034/words/playground.mp3" },
      { word: "slide", meaning: "滑梯；滑动", phonetic: "/slaɪd/", audioUrl: "/audio/papers/034/words/slide.mp3" },
      { word: "swing", meaning: "秋千；摆动", phonetic: "/swɪŋ/", audioUrl: "/audio/papers/034/words/swing.mp3" },
      { word: "seesaw", meaning: "跷跷板", phonetic: "/ˈsiːsɔː/", audioUrl: "/audio/papers/034/words/seesaw.mp3" },
      { word: "sandpit", meaning: "沙坑；沙池", phonetic: "/ˈsændpɪt/", audioUrl: "/audio/papers/034/words/sandpit.mp3" },
      { word: "climb", meaning: "攀爬", phonetic: "/klaɪm/", audioUrl: "/audio/papers/034/words/climb.mp3" },
      { word: "balance", meaning: "平衡；保持平衡", phonetic: "/ˈbæləns/", audioUrl: "/audio/papers/034/words/balance.mp3" },
      { word: "turn", meaning: "轮次；轮到；转动", phonetic: "/tɜːrn/", audioUrl: "/audio/papers/034/words/turn.mp3" },
      { word: "queue", meaning: "队伍；排队", phonetic: "/kjuː/", audioUrl: "/audio/papers/034/words/queue.mp3" },
      { word: "rule", meaning: "规则", phonetic: "/ruːl/", audioUrl: "/audio/papers/034/words/rule.mp3" }
    ],
    reading:
      "After school, Mia and Ben went to the playground. A long queue had formed beside the slide, so they waited for their turn. Mia wanted to climb the wooden ladder, but she checked that the child ahead of her had moved away first. Ben tried to balance on a low beam. Then they took turns on the swing and played together on the seesaw. Their little sister made a castle in the sandpit. A sign listed one important rule: do not push other children. When a younger child asked for a turn, Mia stepped aside and smiled. Everyone had more fun because they shared the space and played carefully.",
    readingAudioUrl: "/audio/papers/034/reading.mp3",
    questions: [
      { question: "Why did Mia and Ben wait beside the slide?", answer: "There was a long queue.", studentAnswer: "The slide was broken.", explanationEn: "The passage says a long queue had formed beside the slide.", explanationZh: "slide 旁有长 queue，所以他们等待。", tag: "Reason" },
      { question: "What did Mia check before climbing?", answer: "That the child ahead had moved away.", studentAnswer: "That the sandpit was empty.", explanationEn: "Mia waited until the child ahead of her had moved away.", explanationZh: "Mia 在 climb 前确认前面的孩子已经离开。", tag: "Sequence" },
      { question: "Where did Ben try to balance?", answer: "On a low beam.", studentAnswer: "On the seesaw.", explanationEn: "Ben tried to balance on a low beam before playing on the seesaw.", explanationZh: "Ben 先在低矮横梁上练 balance，之后才玩跷跷板。", tag: "Place" },
      { question: "What did their little sister make?", answer: "A castle in the sandpit.", studentAnswer: "A queue by the swing.", explanationEn: "Their little sister made a sand castle in the sandpit.", explanationZh: "妹妹在 sandpit 里堆了一座城堡。", tag: "Detail" },
      { question: "What did the sign tell children not to do?", answer: "Push other children.", studentAnswer: "Wait for a turn.", explanationEn: "The sign's rule was not to push other children.", explanationZh: "标牌上的 rule 是不要推其他孩子。", tag: "Negation" }
    ],
    wordStudy: [
      { word: "turn", collocations: ["wait for your turn", "take turns", "whose turn is it"], similar: ["chance", "rotation"], note: "A turn is one person's chance to do something; take turns means share chances in order." },
      { word: "queue", collocations: ["join a queue", "wait in a queue", "a long queue"], similar: ["line", "crowd"], note: "A queue is an ordered line of people waiting; a crowd is not necessarily ordered." },
      { word: "balance", collocations: ["keep your balance", "balance on a beam", "lose your balance"], similar: ["steady", "stability"], note: "Balance is the ability to stay steady; climb means move upward using hands or feet." }
    ],
    blanks: [
      { sentenceBefore: "The children went to the", sentenceAfter: "after school.", answer: "playground", studentAnswer: "sandpit", explanationEn: "The playground is the whole area where they played.", explanationZh: "playground 是整片游乐区域；sandpit 只是沙池。" },
      { sentenceBefore: "They waited beside the", sentenceAfter: "before going down it.", answer: "slide", studentAnswer: "swing", explanationEn: "Children go down a slide.", explanationZh: "slide 是可以滑下来的滑梯。" },
      { sentenceBefore: "Ben sat on the", sentenceAfter: "and moved back and forth.", answer: "swing", studentAnswer: "slide", explanationEn: "A swing moves back and forth.", explanationZh: "swing 是前后摆动的秋千。" },
      { sentenceBefore: "Two children sat at opposite ends of the", sentenceAfter: ".", answer: "seesaw", studentAnswer: "sandpit", explanationEn: "A seesaw has seats at opposite ends.", explanationZh: "seesaw 两端都可以坐人。" },
      { sentenceBefore: "Their sister made a sand castle in the", sentenceAfter: ".", answer: "sandpit", studentAnswer: "queue", explanationEn: "A sandpit is a place filled with sand for play.", explanationZh: "sandpit 是供孩子玩沙子的沙池。" },
      { sentenceBefore: "Mia used the ladder to", sentenceAfter: "up to the platform.", answer: "climb", studentAnswer: "balance", explanationEn: "Climb means move upward, often using a ladder.", explanationZh: "climb 指向上攀爬；balance 指保持平衡。" },
      { sentenceBefore: "Ben tried to keep his", sentenceAfter: "on the narrow beam.", answer: "balance", studentAnswer: "turn", explanationEn: "Keep your balance means stay steady.", explanationZh: "keep your balance 表示保持身体稳定。" },
      { sentenceBefore: "Please wait for your", sentenceAfter: "before using the slide.", answer: "turn", studentAnswer: "rule", explanationEn: "Your turn is your chance to use it next.", explanationZh: "your turn 指轮到你的机会。" },
      { sentenceBefore: "The children formed a", sentenceAfter: "beside the slide.", answer: "queue", studentAnswer: "seesaw", explanationEn: "A queue is a line of people waiting.", explanationZh: "queue 是等待时排成的队伍。" },
      { sentenceBefore: "One playground", sentenceAfter: "said not to push others.", answer: "rule", studentAnswer: "turn", explanationEn: "A rule tells people what behaviour is expected.", explanationZh: "rule 说明应遵守的行为要求。" }
    ],
    corrections: [
      { prompt: "The children went down the swing from the top platform.", answer: "The children went down the slide from the top platform.", studentAnswer: "The children went down the swing from the top platform.", explanationEn: "You go down a slide; a swing moves back and forth.", explanationZh: "从高处滑下来用 slide；swing 前后摆动。", tag: "Confusing equipment" },
      { prompt: "Mia and Ben pushed past the queue to take a turn.", answer: "Mia and Ben waited in the queue for their turn.", studentAnswer: "Mia and Ben pushed past the queue to take a turn.", explanationEn: "They waited in the queue instead of pushing ahead.", explanationZh: "他们在 queue 中等待轮到自己，没有插队。", tag: "Reading evidence" },
      { prompt: "Ben tried to climb on the low beam without moving upward.", answer: "Ben tried to balance on the low beam without moving upward.", studentAnswer: "Ben tried to climb on the low beam without moving upward.", explanationEn: "Balance means stay steady; climb means move up.", explanationZh: "balance 是保持平衡；climb 是向上攀爬。", tag: "Confusing verbs" },
      { prompt: "The sandpit was a sign telling children not to push.", answer: "The sign showed a rule telling children not to push.", studentAnswer: "The sandpit was a sign telling children not to push.", explanationEn: "A rule gives an instruction; a sandpit is a play area.", explanationZh: "rule 提出行为要求；sandpit 是玩沙的地方。", tag: "Meaning" },
      { prompt: "The sister made a castle on the seesaw with sand.", answer: "The sister made a castle in the sandpit with sand.", studentAnswer: "The sister made a castle on the seesaw with sand.", explanationEn: "She used the sandpit, not the seesaw, to make a castle.", explanationZh: "妹妹在 sandpit 堆城堡，不是在 seesaw 上。", tag: "Reading evidence" }
    ],
    creativePrompt: "Use five words from today's list to explain how to share playground equipment fairly.",
    examples: [
      { en: "Join the queue and wait for your turn on the slide.", zh: "排好队，等待轮到你玩滑梯。" },
      { en: "Keep your balance when you climb the ladder.", zh: "爬梯子时保持平衡。" },
      { en: "The playground rule is to share the swing and seesaw.", zh: "游乐场的规则是分享秋千和跷跷板。" }
    ]
  },
  {
    id: "035",
    version: "v35",
    date: "2026-11-19",
    topic: "The School Newspaper",
    title: "English Daily Vocabulary: The School Newspaper",
    words: [
      { word: "newspaper", meaning: "报纸", phonetic: "/ˈnuːzˌpeɪpər/", audioUrl: "/audio/papers/035/words/newspaper.mp3" },
      { word: "headline", meaning: "标题；大字标题", phonetic: "/ˈhedlaɪn/", audioUrl: "/audio/papers/035/words/headline.mp3" },
      { word: "editor", meaning: "编辑", phonetic: "/ˈedɪtər/", audioUrl: "/audio/papers/035/words/editor.mp3" },
      { word: "reporter", meaning: "记者；报道者", phonetic: "/rɪˈpɔːrtər/", audioUrl: "/audio/papers/035/words/reporter.mp3" },
      { word: "deadline", meaning: "截止日期", phonetic: "/ˈdedlaɪn/", audioUrl: "/audio/papers/035/words/deadline.mp3" },
      { word: "fact", meaning: "事实", phonetic: "/fækt/", audioUrl: "/audio/papers/035/words/fact.mp3" },
      { word: "source", meaning: "来源；信息源", phonetic: "/sɔːrs/", audioUrl: "/audio/papers/035/words/source.mp3" },
      { word: "opinion", meaning: "观点；意见", phonetic: "/əˈpɪnjən/", audioUrl: "/audio/papers/035/words/opinion.mp3" },
      { word: "draft", meaning: "草稿；起草", phonetic: "/dræft/", audioUrl: "/audio/papers/035/words/draft.mp3" },
      { word: "journalist", meaning: "新闻记者", phonetic: "/ˈdʒɜːrnəlɪst/", audioUrl: "/audio/papers/035/words/journalist.mp3" }
    ],
    reading:
      "Lily joined the school newspaper team on Monday. The editor asked her to write about a new reading corner. Lily acted as a reporter and spoke to three students about it. She checked each fact with a teacher, who was another useful source. In her first draft, Lily wrote that the corner was the best place in school, but the editor said that was an opinion, not a fact. Together they chose a clear headline: New Reading Corner Opens. The deadline was Thursday, so Lily finished the story on Wednesday evening. A visiting journalist later read the newspaper and praised the team for checking their information carefully.",
    readingAudioUrl: "/audio/papers/035/reading.mp3",
    questions: [
      { question: "What was Lily asked to write about?", answer: "A new reading corner.", studentAnswer: "A school concert.", explanationEn: "The editor gave Lily the new reading corner as her topic.", explanationZh: "editor 让 Lily 写的是新阅读角。", tag: "Topic" },
      { question: "How many students did Lily speak to?", answer: "Three.", studentAnswer: "One.", explanationEn: "As a reporter, she spoke to three students.", explanationZh: "Lily 作为 reporter 采访了三名学生。", tag: "Number" },
      { question: "Who helped Lily check the facts?", answer: "A teacher.", studentAnswer: "The visiting journalist.", explanationEn: "She checked each fact with a teacher before the journalist visited.", explanationZh: "帮 Lily 核对 fact 的是老师；journalist 后来才来。", tag: "People" },
      { question: "Why did the editor change Lily's sentence about the best place?", answer: "It was an opinion, not a fact.", studentAnswer: "It missed the deadline.", explanationEn: "Calling a place the best is a personal opinion.", explanationZh: "说某处“最好”是个人 opinion，不是可核实的 fact。", tag: "Fact versus opinion" },
      { question: "When did Lily finish the story?", answer: "On Wednesday evening.", studentAnswer: "On Thursday evening.", explanationEn: "She finished Wednesday evening, before the Thursday deadline.", explanationZh: "她周三晚上完成，早于周四的 deadline。", tag: "Time" }
    ],
    wordStudy: [
      { word: "fact", collocations: ["check a fact", "a clear fact", "fact or opinion"], similar: ["truth", "information"], note: "A fact can be checked with evidence; an opinion says what someone thinks or feels." },
      { word: "source", collocations: ["a reliable source", "check a source", "source of information"], similar: ["origin", "reference"], note: "A source is where information comes from, such as a person or document." },
      { word: "reporter", collocations: ["a school reporter", "reporter for a newspaper", "ask a reporter"], similar: ["journalist", "editor"], note: "Reporter and journalist are close in meaning; an editor reviews and improves their writing." }
    ],
    blanks: [
      { sentenceBefore: "Lily wrote for the school", sentenceAfter: ".", answer: "newspaper", studentAnswer: "headline", explanationEn: "A newspaper contains written news stories.", explanationZh: "newspaper 是刊登新闻的报纸。" },
      { sentenceBefore: "The large title above the story is the", sentenceAfter: ".", answer: "headline", studentAnswer: "draft", explanationEn: "A headline is the title that introduces a news story.", explanationZh: "headline 是新闻上方醒目的标题。" },
      { sentenceBefore: "The", sentenceAfter: "checked Lily's writing before it was printed.", answer: "editor", studentAnswer: "source", explanationEn: "An editor checks and improves writing.", explanationZh: "editor 负责审核和修改稿件。" },
      { sentenceBefore: "As a school", sentenceAfter: ", Lily asked students questions.", answer: "reporter", studentAnswer: "editor", explanationEn: "A reporter gathers information for a story.", explanationZh: "reporter 为报道收集信息。" },
      { sentenceBefore: "The Thursday", sentenceAfter: "meant Lily had to finish by then.", answer: "deadline", studentAnswer: "headline", explanationEn: "A deadline is the last time work should be completed.", explanationZh: "deadline 是完成任务的最后期限。" },
      { sentenceBefore: "The opening date was a", sentenceAfter: "the teacher could check.", answer: "fact", studentAnswer: "opinion", explanationEn: "A fact is information that can be checked.", explanationZh: "fact 是可以核实的信息。" },
      { sentenceBefore: "The teacher was a useful", sentenceAfter: "of information.", answer: "source", studentAnswer: "draft", explanationEn: "A source provides information.", explanationZh: "source 是信息的来源。" },
      { sentenceBefore: "The claim that this is the best corner is an", sentenceAfter: ".", answer: "opinion", studentAnswer: "fact", explanationEn: "Best expresses a personal judgement.", explanationZh: "“最好”表达个人判断，属于 opinion。" },
      { sentenceBefore: "Lily changed her first", sentenceAfter: "after speaking to the editor.", answer: "draft", studentAnswer: "deadline", explanationEn: "A draft is an early version of writing.", explanationZh: "draft 是文章的初稿。" },
      { sentenceBefore: "A visiting", sentenceAfter: "praised the school news team.", answer: "journalist", studentAnswer: "headline", explanationEn: "A journalist is a person who works with news.", explanationZh: "journalist 是从事新闻工作的记者。" }
    ],
    corrections: [
      { prompt: "The deadline was the large title above the story.", answer: "The headline was the large title above the story.", studentAnswer: "The deadline was the large title above the story.", explanationEn: "A headline is a title; a deadline is the last time to finish work.", explanationZh: "headline 是标题；deadline 是截止时间。", tag: "Confusing nouns" },
      { prompt: "The editor was the early version of Lily's story.", answer: "The draft was the early version of Lily's story.", studentAnswer: "The editor was the early version of Lily's story.", explanationEn: "A draft is writing; an editor is a person.", explanationZh: "draft 是草稿；editor 是人。", tag: "Meaning" },
      { prompt: "The best place in school is a fact everyone can check.", answer: "The best place in school is an opinion people may disagree about.", studentAnswer: "The best place in school is a fact everyone can check.", explanationEn: "Best expresses judgement, so it is an opinion rather than a checkable fact.", explanationZh: "“最好”是主观判断，属于 opinion，而非可核实的 fact。", tag: "Fact versus opinion" },
      { prompt: "Lily finished the story after Thursday's deadline.", answer: "Lily finished the story before Thursday's deadline.", studentAnswer: "Lily finished the story after Thursday's deadline.", explanationEn: "She finished on Wednesday evening, before the deadline.", explanationZh: "她周三完成，早于周四的 deadline。", tag: "Reading evidence" },
      { prompt: "The source improved Lily's sentences, while the editor was where facts came from.", answer: "The editor improved Lily's sentences, while the source was where facts came from.", studentAnswer: "The source improved Lily's sentences, while the editor was where facts came from.", explanationEn: "An editor reviews writing; a source supplies information.", explanationZh: "editor 修改文章；source 提供信息。", tag: "Roles" }
    ],
    creativePrompt: "Use five words from today's list to plan a short school news story.",
    examples: [
      { en: "The reporter checked each fact with a reliable source.", zh: "记者向可靠的信息来源核实每个事实。" },
      { en: "The editor changed the headline in my first draft.", zh: "编辑修改了我初稿中的标题。" },
      { en: "We finished the newspaper before the deadline.", zh: "我们在截止日期前完成了校报。" }
    ]
  },
  {
    id: "036",
    version: "v36",
    date: "2026-11-21",
    topic: "At the Bakery",
    title: "English Daily Vocabulary: At the Bakery",
    words: [
      { word: "bakery", meaning: "面包店", phonetic: "/ˈbeɪkəri/", audioUrl: "/audio/papers/036/words/bakery.mp3" },
      { word: "bread", meaning: "面包", phonetic: "/bred/", audioUrl: "/audio/papers/036/words/bread.mp3" },
      { word: "flour", meaning: "面粉", phonetic: "/ˈflaʊər/", audioUrl: "/audio/papers/036/words/flour.mp3" },
      { word: "dough", meaning: "面团", phonetic: "/doʊ/", audioUrl: "/audio/papers/036/words/dough.mp3" },
      { word: "baker", meaning: "面包师", phonetic: "/ˈbeɪkər/", audioUrl: "/audio/papers/036/words/baker.mp3" },
      { word: "loaf", meaning: "一条面包", phonetic: "/loʊf/", audioUrl: "/audio/papers/036/words/loaf.mp3" },
      { word: "pastry", meaning: "酥皮点心；油酥面团", phonetic: "/ˈpeɪstri/", audioUrl: "/audio/papers/036/words/pastry.mp3" },
      { word: "yeast", meaning: "酵母", phonetic: "/jiːst/", audioUrl: "/audio/papers/036/words/yeast.mp3" },
      { word: "crust", meaning: "面包皮；外壳", phonetic: "/krʌst/", audioUrl: "/audio/papers/036/words/crust.mp3" },
      { word: "roll", meaning: "小圆面包；卷", phonetic: "/roʊl/", audioUrl: "/audio/papers/036/words/roll.mp3" }
    ],
    reading:
      "On Saturday morning, Sam visited a bakery with his grandmother. The baker showed them how to make bread. First, she mixed flour, water and yeast to make dough. She let the dough rest before shaping one large loaf and several small rolls. While the bread cooked, Sam chose a fruit pastry for his grandmother. When the loaf was ready, it had a golden crust. The baker said the rolls would be ready ten minutes later. Sam wanted to take the hot bread home at once, but his grandmother suggested waiting until it was cool enough to carry. They thanked the baker and left with a loaf, two rolls and the pastry.",
    readingAudioUrl: "/audio/papers/036/reading.mp3",
    questions: [
      { question: "Who went to the bakery with Sam?", answer: "His grandmother.", studentAnswer: "His teacher.", explanationEn: "Sam visited the bakery with his grandmother.", explanationZh: "陪 Sam 去 bakery 的是奶奶。", tag: "People" },
      { question: "What three things did the baker mix first?", answer: "Flour, water and yeast.", studentAnswer: "Fruit, bread and pastry.", explanationEn: "She mixed flour, water and yeast to make dough.", explanationZh: "baker 把 flour、水和 yeast 混成 dough。", tag: "Detail" },
      { question: "What did Sam choose for his grandmother?", answer: "A fruit pastry.", studentAnswer: "A loaf of bread.", explanationEn: "Sam chose a fruit pastry for his grandmother while the bread cooked.", explanationZh: "Sam 给奶奶选的是水果 pastry。", tag: "Detail" },
      { question: "What colour was the loaf's crust?", answer: "Golden.", studentAnswer: "Green.", explanationEn: "The loaf had a golden crust when it was ready.", explanationZh: "面包烤好时 crust 呈金黄色。", tag: "Description" },
      { question: "Why did Sam's grandmother suggest waiting?", answer: "The bread was too hot to carry yet.", studentAnswer: "The bakery was closed.", explanationEn: "She wanted the bread to cool enough for them to carry it.", explanationZh: "面包太烫，奶奶建议等到能拿时再带走。", tag: "Reason" }
    ],
    wordStudy: [
      { word: "dough", collocations: ["make dough", "let the dough rest", "shape the dough"], similar: ["mixture", "bread"], note: "Dough is the uncooked mixture; bread is the food after cooking. Dough is usually uncountable." },
      { word: "loaf", collocations: ["a loaf of bread", "two loaves", "a fresh loaf"], similar: ["roll", "slice"], note: "A loaf is one large shaped piece of bread; a roll is a small individual piece. The plural is loaves." },
      { word: "flour", collocations: ["mix flour with water", "a bag of flour", "wheat flour"], similar: ["flower", "powder"], note: "Flour is a baking ingredient; flower is a plant. They sound the same but have different spellings." }
    ],
    blanks: [
      { sentenceBefore: "We bought fresh bread at the", sentenceAfter: ".", answer: "bakery", studentAnswer: "baker", explanationEn: "A bakery is a shop; a baker is a person.", explanationZh: "bakery 是面包店；baker 是面包师。" },
      { sentenceBefore: "The warm", sentenceAfter: "smelled wonderful.", answer: "bread", studentAnswer: "flour", explanationEn: "Bread is the finished food, not the raw flour.", explanationZh: "bread 是做好的面包；flour 是生面粉。" },
      { sentenceBefore: "The baker poured", sentenceAfter: "into a large bowl.", answer: "flour", studentAnswer: "flower", explanationEn: "Flour is used to make dough; flower is a plant.", explanationZh: "flour 是面粉；flower 是花。" },
      { sentenceBefore: "She let the", sentenceAfter: "rest before shaping it.", answer: "dough", studentAnswer: "crust", explanationEn: "Dough is the uncooked mixture that can be shaped.", explanationZh: "dough 是可以塑形的生面团。" },
      { sentenceBefore: "The", sentenceAfter: "showed us how to make bread.", answer: "baker", studentAnswer: "bakery", explanationEn: "A baker is a person who makes bread.", explanationZh: "baker 是做面包的人。" },
      { sentenceBefore: "We bought one large", sentenceAfter: "of bread.", answer: "loaf", studentAnswer: "roll", explanationEn: "A loaf is a large shaped piece of bread.", explanationZh: "loaf 指一整条面包。" },
      { sentenceBefore: "Sam chose a fruit", sentenceAfter: "for his grandmother.", answer: "pastry", studentAnswer: "yeast", explanationEn: "A pastry is a sweet or savoury baked item.", explanationZh: "pastry 是烘焙点心。" },
      { sentenceBefore: "The baker added", sentenceAfter: "to help the dough rise.", answer: "yeast", studentAnswer: "crust", explanationEn: "Yeast helps dough rise.", explanationZh: "yeast 能帮助面团发酵膨胀。" },
      { sentenceBefore: "The loaf had a crisp golden", sentenceAfter: ".", answer: "crust", studentAnswer: "dough", explanationEn: "The crust is the outside of baked bread.", explanationZh: "crust 是烤好面包的外皮。" },
      { sentenceBefore: "Each child received a small bread", sentenceAfter: ".", answer: "roll", studentAnswer: "loaf", explanationEn: "A roll is a small individual piece of bread.", explanationZh: "roll 是一只小面包；loaf 通常更大。" }
    ],
    corrections: [
      { prompt: "The bakery mixed flour and water to make dough.", answer: "The baker mixed flour and water to make dough.", studentAnswer: "The bakery mixed flour and water to make dough.", explanationEn: "The baker is the person doing the mixing; the bakery is the shop.", explanationZh: "动手混合的是 baker；bakery 是店铺。", tag: "Confusing nouns" },
      { prompt: "Sam used flowers to make bread.", answer: "Sam used flour to make bread.", studentAnswer: "Sam used flowers to make bread.", explanationEn: "Flour is the baking ingredient; flowers are plants.", explanationZh: "做面包用 flour 面粉，不是 flowers 花。", tag: "Homophones" },
      { prompt: "The crust was the uncooked mixture resting in the bowl.", answer: "The dough was the uncooked mixture resting in the bowl.", studentAnswer: "The crust was the uncooked mixture resting in the bowl.", explanationEn: "Dough is uncooked; crust forms on the outside after baking.", explanationZh: "dough 是生面团；crust 是烤后形成的外皮。", tag: "Meaning" },
      { prompt: "The baker made one large roll and several small loaves.", answer: "The baker made one large loaf and several small rolls.", studentAnswer: "The baker made one large roll and several small loaves.", explanationEn: "The passage says one large loaf and several small rolls.", explanationZh: "原文说一条大 loaf 和几只小 rolls。", tag: "Reading evidence" },
      { prompt: "Sam chose a fruit yeast for his grandmother.", answer: "Sam chose a fruit pastry for his grandmother.", studentAnswer: "Sam chose a fruit yeast for his grandmother.", explanationEn: "Pastry is a baked food; yeast is an ingredient used to raise dough.", explanationZh: "pastry 是烘焙点心；yeast 是让面团发酵的原料。", tag: "Word choice" }
    ],
    creativePrompt: "Use five words from today's list to describe a visit to a bakery.",
    examples: [
      { en: "The baker mixed flour and yeast into dough.", zh: "面包师把面粉和酵母混成面团。" },
      { en: "A fresh loaf had a golden crust.", zh: "一条新鲜面包有金黄的外皮。" },
      { en: "We bought two rolls and a fruit pastry.", zh: "我们买了两只小圆面包和一块水果酥皮点心。" }
    ]
  },
  {
    id: "037",
    version: "v37",
    date: "2026-11-26",
    topic: "Space & Planets",
    title: "English Daily Vocabulary: Space & Planets",
    words: [
      { word: "planet", meaning: "行星", phonetic: "/ˈplænɪt/", audioUrl: "/audio/papers/037/words/planet.mp3" },
      { word: "star", meaning: "恒星；星星", phonetic: "/stɑːr/", audioUrl: "/audio/papers/037/words/star.mp3" },
      { word: "moon", meaning: "月亮；卫星", phonetic: "/muːn/", audioUrl: "/audio/papers/037/words/moon.mp3" },
      { word: "telescope", meaning: "望远镜", phonetic: "/ˈtelɪskoʊp/", audioUrl: "/audio/papers/037/words/telescope.mp3" },
      { word: "space", meaning: "太空；空间", phonetic: "/speɪs/", audioUrl: "/audio/papers/037/words/space.mp3" },
      { word: "astronaut", meaning: "宇航员", phonetic: "/ˈæstrənɔːt/", audioUrl: "/audio/papers/037/words/astronaut.mp3" },
      { word: "rocket", meaning: "火箭", phonetic: "/ˈrɑːkɪt/", audioUrl: "/audio/papers/037/words/rocket.mp3" },
      { word: "orbit", meaning: "轨道；绕轨道运行", phonetic: "/ˈɔːrbɪt/", audioUrl: "/audio/papers/037/words/orbit.mp3" },
      { word: "earth", meaning: "地球", phonetic: "/ɜːrθ/", audioUrl: "/audio/papers/037/words/earth.mp3" },
      { word: "sky", meaning: "天空", phonetic: "/skaɪ/", audioUrl: "/audio/papers/037/words/sky.mp3" }
    ],
    reading:
      "On Friday evening, Ella's science club met at school to look at the night sky. Their teacher brought a telescope and showed them the moon. She explained that the moon travels around the Earth, while the Earth is a planet that travels around the sun. The sun is a star, not a planet. Inside the classroom, the children watched a short video about an astronaut travelling into space in a rocket. A diagram showed the moon's orbit around the Earth. Ella drew the diagram in her notebook and wrote down one question: why does the moon look different on some nights? The teacher promised to discuss it at their next meeting.",
    readingAudioUrl: "/audio/papers/037/reading.mp3",
    questions: [
      { question: "When did the science club meet?", answer: "On Friday evening.", studentAnswer: "On Saturday morning.", explanationEn: "The first sentence gives the time as Friday evening.", explanationZh: "开头写的是周五晚上，不是周六早晨。", tag: "Time" },
      { question: "What did the teacher use to show the moon?", answer: "A telescope.", studentAnswer: "A rocket.", explanationEn: "The teacher brought a telescope to look at the moon.", explanationZh: "老师用 telescope 观察 moon；rocket 只出现在视频中。", tag: "Detail" },
      { question: "Is the sun a planet?", answer: "No, it is a star.", studentAnswer: "Yes, it is a planet.", explanationEn: "The reading says the sun is a star, not a planet.", explanationZh: "原文说太阳是 star，不是 planet。", tag: "Contrast" },
      { question: "What did the video show?", answer: "An astronaut travelling into space in a rocket.", studentAnswer: "Ella travelling to the moon.", explanationEn: "The video was about an astronaut in a rocket, not Ella.", explanationZh: "视频讲的是 astronaut 坐 rocket 进入 space。", tag: "Detail" },
      { question: "What question did Ella write down?", answer: "Why the moon looks different on some nights.", studentAnswer: "Why the Earth is a star.", explanationEn: "Ella asked about changes in the moon's appearance.", explanationZh: "Ella 问的是 moon 为何有些夜晚看起来不同。", tag: "Reading evidence" }
    ],
    wordStudy: [
      { word: "planet", collocations: ["a distant planet", "planet Earth", "travel around a star"], similar: ["world", "star"], note: "A planet travels around a star; a star gives off its own light." },
      { word: "orbit", collocations: ["the moon's orbit", "orbit the Earth", "stay in orbit"], similar: ["path", "circle"], note: "Orbit can be a noun for a path or a verb meaning travel around another object in space." },
      { word: "sky", collocations: ["night sky", "look at the sky", "clear sky"], similar: ["space", "air"], note: "The sky is what we see above us from Earth; space extends far beyond the air around Earth." }
    ],
    blanks: [
      { sentenceBefore: "The Earth is a", sentenceAfter: "that travels around the sun.", answer: "planet", studentAnswer: "star", explanationEn: "The Earth is a planet; the sun is a star.", explanationZh: "Earth 是 planet；太阳是 star。" },
      { sentenceBefore: "The sun is a", sentenceAfter: "that gives us light.", answer: "star", studentAnswer: "planet", explanationEn: "The sun is a star, not a planet.", explanationZh: "太阳是 star，不是 planet。" },
      { sentenceBefore: "We looked at the", sentenceAfter: "through a telescope.", answer: "moon", studentAnswer: "sky", explanationEn: "The teacher showed them the moon through the telescope.", explanationZh: "老师通过望远镜让他们观察 moon。" },
      { sentenceBefore: "The teacher brought a", sentenceAfter: "to see faraway objects.", answer: "telescope", studentAnswer: "rocket", explanationEn: "A telescope helps people view faraway objects.", explanationZh: "telescope 用来观察远处的物体。" },
      { sentenceBefore: "The astronaut travelled into", sentenceAfter: "in a rocket.", answer: "space", studentAnswer: "sky", explanationEn: "Space is the region beyond Earth's atmosphere.", explanationZh: "space 指地球大气层外的太空。" },
      { sentenceBefore: "The", sentenceAfter: "worked on a spacecraft.", answer: "astronaut", studentAnswer: "planet", explanationEn: "An astronaut is a person trained to travel in space.", explanationZh: "astronaut 是接受训练进入太空的人。" },
      { sentenceBefore: "The", sentenceAfter: "lifted off from the ground.", answer: "rocket", studentAnswer: "telescope", explanationEn: "A rocket can launch a spacecraft.", explanationZh: "rocket 可以把航天器送上天。" },
      { sentenceBefore: "The moon's", sentenceAfter: "takes it around the Earth.", answer: "orbit", studentAnswer: "sky", explanationEn: "An orbit is the path around another object.", explanationZh: "orbit 是围绕另一个天体运动的轨道。" },
      { sentenceBefore: "We live on the", sentenceAfter: ".", answer: "earth", studentAnswer: "moon", explanationEn: "The Earth is our home planet.", explanationZh: "Earth 是我们居住的地球。" },
      { sentenceBefore: "Stars were visible in the clear night", sentenceAfter: ".", answer: "sky", studentAnswer: "rocket", explanationEn: "The sky is what we look up at from Earth.", explanationZh: "sky 是我们从地面抬头看到的天空。" }
    ],
    corrections: [
      { prompt: "The sun is a planet that gives us light.", answer: "The sun is a star that gives us light.", studentAnswer: "The sun is a planet that gives us light.", explanationEn: "The sun is a star; the Earth is a planet.", explanationZh: "太阳是 star；地球是 planet。", tag: "Confusing nouns" },
      { prompt: "The teacher used a rocket to show the class the moon from school.", answer: "The teacher used a telescope to show the class the moon from school.", studentAnswer: "The teacher used a rocket to show the class the moon from school.", explanationEn: "A telescope is for viewing faraway objects; a rocket travels into space.", explanationZh: "telescope 用来观察；rocket 用于进入太空。", tag: "Meaning" },
      { prompt: "The moon's sky is the path it follows around the Earth.", answer: "The moon's orbit is the path it follows around the Earth.", studentAnswer: "The moon's sky is the path it follows around the Earth.", explanationEn: "Orbit means the path around another object in space.", explanationZh: "orbit 指绕另一个天体运行的轨道。", tag: "Meaning" },
      { prompt: "An astronaut is the machine that carries people into space.", answer: "A rocket is a machine that can carry people into space.", studentAnswer: "An astronaut is the machine that carries people into space.", explanationEn: "An astronaut is a person; a rocket is a vehicle.", explanationZh: "astronaut 是人；rocket 是运载工具。", tag: "Word choice" },
      { prompt: "Ella asked why the Earth looked different each night.", answer: "Ella asked why the moon looked different on some nights.", studentAnswer: "Ella asked why the Earth looked different each night.", explanationEn: "Ella's question was about the moon's changing appearance.", explanationZh: "Ella 问的是 moon 在某些夜晚外观为何不同。", tag: "Reading evidence" }
    ],
    creativePrompt: "Use five words from today's list to describe what you might see at a science club meeting.",
    examples: [
      { en: "We used a telescope to look at the moon in the night sky.", zh: "我们用望远镜观察夜空中的月亮。" },
      { en: "The Earth is a planet, and the sun is a star.", zh: "地球是行星，太阳是恒星。" },
      { en: "A rocket carried an astronaut into space.", zh: "火箭把一名宇航员送入太空。" }
    ]
  },
  {
    id: "038",
    version: "v38",
    date: "2026-11-29",
    topic: "At the Dentist",
    title: "English Daily Vocabulary: At the Dentist",
    words: [
      { word: "dentist", meaning: "牙医", phonetic: "/ˈdentɪst/", audioUrl: "/audio/papers/038/words/dentist.mp3" },
      { word: "tooth", meaning: "牙齿（单数）", phonetic: "/tuːθ/", audioUrl: "/audio/papers/038/words/tooth.mp3" },
      { word: "brush", meaning: "刷；刷子", phonetic: "/brʌʃ/", audioUrl: "/audio/papers/038/words/brush.mp3" },
      { word: "toothpaste", meaning: "牙膏", phonetic: "/ˈtuːθpeɪst/", audioUrl: "/audio/papers/038/words/toothpaste.mp3" },
      { word: "floss", meaning: "用牙线清洁；牙线", phonetic: "/flɔːs/", audioUrl: "/audio/papers/038/words/floss.mp3" },
      { word: "cavity", meaning: "蛀牙；龋洞", phonetic: "/ˈkævəti/", audioUrl: "/audio/papers/038/words/cavity.mp3" },
      { word: "checkup", meaning: "检查；体检", phonetic: "/ˈtʃekʌp/", audioUrl: "/audio/papers/038/words/checkup.mp3" },
      { word: "gum", meaning: "牙龈", phonetic: "/ɡʌm/", audioUrl: "/audio/papers/038/words/gum.mp3" },
      { word: "rinse", meaning: "漱；冲洗", phonetic: "/rɪns/", audioUrl: "/audio/papers/038/words/rinse.mp3" },
      { word: "smile", meaning: "微笑；笑容", phonetic: "/smaɪl/", audioUrl: "/audio/papers/038/words/smile.mp3" }
    ],
    reading: "On Tuesday, Leo visited the dentist for a checkup. One tooth hurt when he ate something cold. The dentist looked at his teeth and found a small cavity. She explained that his gum was healthy, but the cavity needed treatment. Leo was worried, so she told him what she would do before she started. Afterwards, she showed him how to brush each tooth with a little toothpaste. She also taught him to floss gently between his teeth and rinse his mouth with water. Leo promised to practise every evening. When he left, he could smile again because he understood how to care for his teeth.",
    readingAudioUrl: "/audio/papers/038/reading.mp3",
    questions: [
      { question: "Why did Leo visit the dentist?", answer: "For a checkup.", studentAnswer: "To buy toothpaste.", explanationEn: "The first sentence says he visited for a checkup.", explanationZh: "第一句说明 Leo 去做 checkup，而不是买牙膏。", tag: "Purpose" },
      { question: "When did Leo's tooth hurt?", answer: "When he ate something cold.", studentAnswer: "When he brushed his teeth.", explanationEn: "Cold food caused the pain in one tooth.", explanationZh: "Leo 吃冷的东西时有一颗 tooth 会疼。", tag: "Detail" },
      { question: "What did the dentist find?", answer: "A small cavity.", studentAnswer: "An unhealthy gum.", explanationEn: "She found a small cavity, but said his gum was healthy.", explanationZh: "发现的是小 cavity；牙龈是健康的。", tag: "Contrast" },
      { question: "What did she teach Leo to do between his teeth?", answer: "Floss gently.", studentAnswer: "Rinse with toothpaste.", explanationEn: "Floss cleans between teeth; rinse is done with water.", explanationZh: "牙缝间要轻轻 floss；rinse 是用水漱口。", tag: "Action" },
      { question: "Why could Leo smile when he left?", answer: "He understood how to care for his teeth.", studentAnswer: "He no longer needed to brush.", explanationEn: "He felt better because he knew how to care for his teeth.", explanationZh: "Leo 学会了照顾牙齿，所以离开时能安心 smile。", tag: "Reason" }
    ],
    wordStudy: [
      { word: "tooth", collocations: ["a sore tooth", "brush each tooth", "teeth and gums"], similar: ["teeth", "gum"], note: "Tooth is singular; teeth is plural. A gum is the soft tissue around teeth." },
      { word: "brush", collocations: ["brush your teeth", "a soft brush", "brush twice a day"], similar: ["clean", "floss"], note: "Brush cleans tooth surfaces; floss cleans the spaces between teeth." },
      { word: "checkup", collocations: ["a dental checkup", "go for a checkup", "regular checkups"], similar: ["examination", "treatment"], note: "A checkup looks for problems; treatment fixes a problem after it is found." }
    ],
    blanks: [
      { sentenceBefore: "Leo visited the", sentenceAfter: "to have his teeth examined.", answer: "dentist", studentAnswer: "tooth", explanationEn: "A dentist is the person who examines teeth.", explanationZh: "dentist 是检查牙齿的医生。" },
      { sentenceBefore: "One", sentenceAfter: "hurt when Leo ate cold food.", answer: "tooth", studentAnswer: "gum", explanationEn: "One tooth is singular; teeth is plural.", explanationZh: "一颗牙用 tooth；多颗牙用 teeth。" },
      { sentenceBefore: "Use a soft toothbrush to", sentenceAfter: "your teeth.", answer: "brush", studentAnswer: "rinse", explanationEn: "Brush means clean by moving a toothbrush over teeth.", explanationZh: "用牙刷清洁牙齿要用 brush。" },
      { sentenceBefore: "Put a little", sentenceAfter: "on the toothbrush.", answer: "toothpaste", studentAnswer: "floss", explanationEn: "Toothpaste goes on a toothbrush.", explanationZh: "牙刷上挤的是 toothpaste。" },
      { sentenceBefore: "Use dental", sentenceAfter: "to clean between your teeth.", answer: "floss", studentAnswer: "toothpaste", explanationEn: "Dental floss cleans the narrow spaces between teeth.", explanationZh: "牙缝间用 floss 清洁。" },
      { sentenceBefore: "The dentist found a small", sentenceAfter: "in Leo's tooth.", answer: "cavity", studentAnswer: "checkup", explanationEn: "A cavity is a damaged hole in a tooth.", explanationZh: "cavity 指牙齿上的龋洞。" },
      { sentenceBefore: "Leo went for a dental", sentenceAfter: "on Tuesday.", answer: "checkup", studentAnswer: "cavity", explanationEn: "A checkup is an examination, not a tooth problem.", explanationZh: "checkup 是检查，不是蛀牙。" },
      { sentenceBefore: "The soft tissue around a tooth is the", sentenceAfter: ".", answer: "gum", studentAnswer: "tooth", explanationEn: "The gum surrounds the teeth.", explanationZh: "gum 是牙齿周围的牙龈。" },
      { sentenceBefore: "After brushing, Leo used water to", sentenceAfter: "his mouth.", answer: "rinse", studentAnswer: "brush", explanationEn: "Rinse means wash with water.", explanationZh: "rinse 是用水漱口。" },
      { sentenceBefore: "Leo gave the dentist a happy", sentenceAfter: "before leaving.", answer: "smile", studentAnswer: "checkup", explanationEn: "A smile is a happy facial expression.", explanationZh: "smile 是高兴时的笑容。" }
    ],
    corrections: [
      { prompt: "Leo went to the cavity for a checkup.", answer: "Leo went to the dentist for a checkup.", studentAnswer: "Leo went to the cavity for a checkup.", explanationEn: "A dentist is a person; a cavity is a problem in a tooth.", explanationZh: "dentist 是人；cavity 是牙上的龋洞。", tag: "Confusing nouns" },
      { prompt: "The dentist found a checkup in Leo's tooth.", answer: "The dentist found a cavity in Leo's tooth.", studentAnswer: "The dentist found a checkup in Leo's tooth.", explanationEn: "A cavity can be found during a checkup.", explanationZh: "checkup 中可能发现 cavity。", tag: "Meaning" },
      { prompt: "Leo used toothpaste to clean between his teeth.", answer: "Leo used floss to clean between his teeth.", studentAnswer: "Leo used toothpaste to clean between his teeth.", explanationEn: "Floss is used between teeth; toothpaste goes on a brush.", explanationZh: "floss 清洁牙缝；toothpaste 涂在牙刷上。", tag: "Word choice" },
      { prompt: "Leo brushed his mouth with water after cleaning his teeth.", answer: "Leo rinsed his mouth with water after cleaning his teeth.", studentAnswer: "Leo brushed his mouth with water after cleaning his teeth.", explanationEn: "Rinse means wash the mouth with water.", explanationZh: "用水漱口说 rinse your mouth。", tag: "Collocation" },
      { prompt: "The dentist said Leo's gum was unhealthy.", answer: "The dentist said Leo's gum was healthy.", studentAnswer: "The dentist said Leo's gum was unhealthy.", explanationEn: "The reading says his gum was healthy; only the tooth had a cavity.", explanationZh: "原文说 gum 健康，只有牙齿有 cavity。", tag: "Reading evidence" }
    ],
    creativePrompt: "Use five words from today's list to explain a good daily tooth-care routine.",
    examples: [
      { en: "The dentist found a small cavity during my checkup.", zh: "牙医在检查时发现一处小蛀牙。" },
      { en: "Brush your teeth with toothpaste and floss gently.", zh: "用牙膏刷牙，再轻轻使用牙线。" },
      { en: "Rinse your mouth with water and give a big smile.", zh: "用水漱口，然后露出灿烂的笑容。" }
    ]
  },
  {
    id: "039", version: "v39", date: "2026-11-30", topic: "At the Swimming Pool",
    title: "English Daily Vocabulary: At the Swimming Pool",
    words: [
      { word: "pool", meaning: "游泳池", phonetic: "/puːl/", audioUrl: "/audio/papers/039/words/pool.mp3" },
      { word: "swimsuit", meaning: "泳衣", phonetic: "/ˈswɪmsuːt/", audioUrl: "/audio/papers/039/words/swimsuit.mp3" },
      { word: "goggles", meaning: "护目镜；泳镜", phonetic: "/ˈɡɑːɡəlz/", audioUrl: "/audio/papers/039/words/goggles.mp3" },
      { word: "instructor", meaning: "教练；指导员", phonetic: "/ɪnˈstrʌktər/", audioUrl: "/audio/papers/039/words/instructor.mp3" },
      { word: "lane", meaning: "泳道；车道", phonetic: "/leɪn/", audioUrl: "/audio/papers/039/words/lane.mp3" },
      { word: "dive", meaning: "跳水；潜水", phonetic: "/daɪv/", audioUrl: "/audio/papers/039/words/dive.mp3" },
      { word: "float", meaning: "漂浮", phonetic: "/floʊt/", audioUrl: "/audio/papers/039/words/float.mp3" },
      { word: "shallow", meaning: "浅的", phonetic: "/ˈʃæloʊ/", audioUrl: "/audio/papers/039/words/shallow.mp3" },
      { word: "deep", meaning: "深的", phonetic: "/diːp/", audioUrl: "/audio/papers/039/words/deep.mp3" },
      { word: "towel", meaning: "毛巾", phonetic: "/ˈtaʊəl/", audioUrl: "/audio/papers/039/words/towel.mp3" }
    ],
    reading: "On Saturday, Nora went to the swimming pool for her first lesson. She put on her swimsuit and goggles, then met the instructor beside the shallow end. He asked the beginners to stay in one lane. First, Nora held the side of the pool and learnt to float on her back. Next, she kicked gently while the instructor walked beside her. Her friend wanted to dive from the edge, but the instructor explained that diving was only allowed in the deep end and not during this lesson. After half an hour, Nora got out, dried herself with a towel and told her friend that she felt more confident in the water.",
    readingAudioUrl: "/audio/papers/039/reading.mp3",
    questions: [
      { question: "When did Nora go to the pool?", answer: "On Saturday.", studentAnswer: "On Sunday.", explanationEn: "The lesson took place on Saturday.", explanationZh: "材料开头说是周六。", tag: "Time" },
      { question: "Where did Nora meet the instructor?", answer: "Beside the shallow end.", studentAnswer: "At the deep end.", explanationEn: "The beginners met beside the shallow end.", explanationZh: "初学者在 shallow end 旁见到教练。", tag: "Place" },
      { question: "What did Nora learn first?", answer: "To float on her back.", studentAnswer: "To dive from the edge.", explanationEn: "She first held the side and learnt to float.", explanationZh: "她先扶着池边学 float，没有学跳水。", tag: "Sequence" },
      { question: "Why could her friend not dive during the lesson?", answer: "Diving was only allowed in the deep end and not during this lesson.", studentAnswer: "The friend had forgotten goggles.", explanationEn: "The instructor explained both the place and lesson rule for diving.", explanationZh: "dive 只能在深水区进行，而且这节课不允许。", tag: "Rule" },
      { question: "What did Nora use after getting out?", answer: "A towel.", studentAnswer: "Her goggles.", explanationEn: "She dried herself with a towel.", explanationZh: "出水后她用 towel 擦干身体。", tag: "Detail" }
    ],
    wordStudy: [
      { word: "shallow", collocations: ["the shallow end", "shallow water", "a shallow pool"], similar: ["not deep", "deep"], note: "Shallow and deep are opposites; beginners practised in the shallow end." },
      { word: "float", collocations: ["float on your back", "float in water", "learn to float"], similar: ["stay on the surface", "dive"], note: "Float means stay on the water's surface; dive means go into or under water." },
      { word: "lane", collocations: ["a swimming lane", "stay in your lane", "the first lane"], similar: ["path", "pool"], note: "A lane is one marked section of a pool; the pool is the whole place." }
    ],
    blanks: [
      { sentenceBefore: "Nora went to the swimming", sentenceAfter: "for a lesson.", answer: "pool", studentAnswer: "lane", explanationEn: "The pool is the whole place where people swim.", explanationZh: "pool 是整座游泳池；lane 只是泳道。" },
      { sentenceBefore: "She put on her", sentenceAfter: "before entering the water.", answer: "swimsuit", studentAnswer: "towel", explanationEn: "A swimsuit is clothing worn for swimming.", explanationZh: "swimsuit 是下水穿的泳衣。" },
      { sentenceBefore: "She wore", sentenceAfter: "to protect her eyes in the water.", answer: "goggles", studentAnswer: "swimsuit", explanationEn: "Goggles protect a swimmer's eyes.", explanationZh: "goggles 是保护眼睛的泳镜。" },
      { sentenceBefore: "The", sentenceAfter: "taught the beginners how to swim.", answer: "instructor", studentAnswer: "pool", explanationEn: "An instructor teaches a skill.", explanationZh: "instructor 是教技能的人。" },
      { sentenceBefore: "The beginners stayed in one swimming", sentenceAfter: ".", answer: "lane", studentAnswer: "towel", explanationEn: "A lane is a marked swimming area.", explanationZh: "lane 是划分出的泳道。" },
      { sentenceBefore: "Do not", sentenceAfter: "into the shallow water.", answer: "dive", studentAnswer: "float", explanationEn: "Dive means enter the water headfirst or go underwater.", explanationZh: "dive 是跳入或潜入水中；浅水区不适合。" },
      { sentenceBefore: "Nora learnt to", sentenceAfter: "on her back.", answer: "float", studentAnswer: "dive", explanationEn: "Float on your back means stay on the surface.", explanationZh: "float on your back 是仰面漂浮。" },
      { sentenceBefore: "Beginners started at the", sentenceAfter: "end.", answer: "shallow", studentAnswer: "deep", explanationEn: "The passage places beginners at the shallow end.", explanationZh: "原文说初学者从 shallow end 开始。" },
      { sentenceBefore: "Diving was only allowed in the", sentenceAfter: "end.", answer: "deep", studentAnswer: "shallow", explanationEn: "The deep end has deeper water than the shallow end.", explanationZh: "允许跳水的是 deep end 深水区。" },
      { sentenceBefore: "After swimming, Nora dried herself with a", sentenceAfter: ".", answer: "towel", studentAnswer: "goggles", explanationEn: "A towel is used for drying.", explanationZh: "towel 用来擦干身体。" }
    ],
    corrections: [
      { prompt: "Nora dried herself with goggles.", answer: "Nora dried herself with a towel.", studentAnswer: "Nora dried herself with goggles.", explanationEn: "A towel dries the body; goggles protect the eyes.", explanationZh: "towel 擦干身体；goggles 保护眼睛。", tag: "Word choice" },
      { prompt: "The beginners practised in the deep end.", answer: "The beginners practised in the shallow end.", studentAnswer: "The beginners practised in the deep end.", explanationEn: "They met and practised beside the shallow end.", explanationZh: "初学者在 shallow end 练习。", tag: "Reading evidence" },
      { prompt: "Nora learnt to dive on her back at the side.", answer: "Nora learnt to float on her back at the side.", studentAnswer: "Nora learnt to dive on her back at the side.", explanationEn: "She stayed on the surface to float, not dive.", explanationZh: "她练的是仰面 float，不是 dive。", tag: "Confusing verbs" },
      { prompt: "The lane taught Nora how to swim.", answer: "The instructor taught Nora how to swim.", studentAnswer: "The lane taught Nora how to swim.", explanationEn: "An instructor is a person who teaches; a lane is part of the pool.", explanationZh: "教人的是 instructor；lane 是泳道。", tag: "Meaning" },
      { prompt: "Nora wore a towel in the water to protect her eyes.", answer: "Nora wore goggles in the water to protect her eyes.", studentAnswer: "Nora wore a towel in the water to protect her eyes.", explanationEn: "Goggles protect eyes; a towel is for drying afterwards.", explanationZh: "goggles 保护眼睛；towel 留到游完擦干。", tag: "Word choice" }
    ],
    creativePrompt: "Use five words from today's list to describe a safe first swimming lesson.",
    examples: [
      { en: "The instructor asked us to stay in one lane.", zh: "教练让我们待在同一条泳道里。" },
      { en: "I wore goggles and learnt to float in the shallow end.", zh: "我戴着泳镜，在浅水区学习漂浮。" },
      { en: "After leaving the pool, I dried myself with a towel.", zh: "离开泳池后，我用毛巾擦干身体。" }
    ]
  },
  {
    id: "040", version: "v40", date: "2026-12-01", topic: "At the Bicycle Workshop",
    title: "English Daily Vocabulary: At the Bicycle Workshop",
    words: [
      { word: "mechanic", meaning: "机械修理工", phonetic: "/məˈkænɪk/", audioUrl: "/audio/papers/040/words/mechanic.mp3" },
      { word: "pedal", meaning: "脚踏板；踩踏", phonetic: "/ˈpedəl/", audioUrl: "/audio/papers/040/words/pedal.mp3" },
      { word: "tyre", meaning: "轮胎", phonetic: "/ˈtaɪər/", audioUrl: "/audio/papers/040/words/tyre.mp3" },
      { word: "brake", meaning: "刹车；制动", phonetic: "/breɪk/", audioUrl: "/audio/papers/040/words/brake.mp3" },
      { word: "chain", meaning: "链条", phonetic: "/tʃeɪn/", audioUrl: "/audio/papers/040/words/chain.mp3" },
      { word: "wheel", meaning: "车轮", phonetic: "/wiːl/", audioUrl: "/audio/papers/040/words/wheel.mp3" },
      { word: "pump", meaning: "打气筒；用泵输送", phonetic: "/pʌmp/", audioUrl: "/audio/papers/040/words/pump.mp3" },
      { word: "puncture", meaning: "刺孔；扎破", phonetic: "/ˈpʌŋktʃər/", audioUrl: "/audio/papers/040/words/puncture.mp3" },
      { word: "handlebar", meaning: "车把", phonetic: "/ˈhændəlbɑːr/", audioUrl: "/audio/papers/040/words/handlebar.mp3" },
      { word: "tool", meaning: "工具", phonetic: "/tuːl/", audioUrl: "/audio/papers/040/words/tool.mp3" }
    ],
    reading: "On Monday, Ben took his bicycle to a small workshop because the back tyre was flat. A mechanic found a puncture caused by a sharp piece of glass. She used a tool to remove the glass, repaired the tyre and filled it with air using a pump. While she worked, Ben noticed that one pedal was loose and the chain made a noise. The mechanic tightened the pedal and cleaned the chain. She also checked each wheel, the handlebar and the brakes before Ben rode away. She explained that a brake should stop the bicycle smoothly, and Ben should test it in a quiet place first. Ben thanked her and promised to check his bicycle regularly.",
    readingAudioUrl: "/audio/papers/040/reading.mp3",
    questions: [
      { question: "Why did Ben take his bicycle to the workshop?", answer: "The back tyre was flat.", studentAnswer: "The handlebar was missing.", explanationEn: "The first sentence says the back tyre was flat.", explanationZh: "第一句指出后 tyre 瘪了。", tag: "Reason" },
      { question: "What caused the puncture?", answer: "A sharp piece of glass.", studentAnswer: "A loose pedal.", explanationEn: "The mechanic found glass in the tyre.", explanationZh: "puncture 是尖玻璃造成的，不是 pedal。", tag: "Cause" },
      { question: "What did the mechanic use to put air into the tyre?", answer: "A pump.", studentAnswer: "A brake.", explanationEn: "A pump puts air into a tyre.", explanationZh: "给轮胎打气用 pump。", tag: "Tool" },
      { question: "Which two other parts needed attention?", answer: "The pedal and the chain.", studentAnswer: "The wheel and the handlebar.", explanationEn: "One pedal was loose and the chain made a noise.", explanationZh: "松动的是 pedal，发出噪声的是 chain。", tag: "Detail" },
      { question: "Where should Ben test the brake first?", answer: "In a quiet place.", studentAnswer: "On a busy road.", explanationEn: "The mechanic advised testing it in a quiet place.", explanationZh: "mechanic 建议先在安静的地方测试 brake。", tag: "Safety" }
    ],
    wordStudy: [
      { word: "brake", collocations: ["use the brakes", "check a brake", "brake smoothly"], similar: ["stop", "break"], note: "Brake slows a vehicle; break means damage something. They sound alike but differ in spelling and meaning." },
      { word: "tyre", collocations: ["a flat tyre", "pump up a tyre", "repair a tyre"], similar: ["tire", "wheel"], note: "Tyre is British spelling (tire in US English); a tyre is the rubber part around a wheel." },
      { word: "puncture", collocations: ["a tyre puncture", "repair a puncture", "get a puncture"], similar: ["hole", "flat tyre"], note: "A puncture is a small hole; a flat tyre can be the result of a puncture." }
    ],
    blanks: [
      { sentenceBefore: "The", sentenceAfter: "fixed Ben's bicycle at the workshop.", answer: "mechanic", studentAnswer: "tool", explanationEn: "A mechanic is a person who repairs machines.", explanationZh: "mechanic 是修理机器的人。" },
      { sentenceBefore: "Ben pushed the", sentenceAfter: "with his foot.", answer: "pedal", studentAnswer: "handlebar", explanationEn: "A pedal is pushed with the foot.", explanationZh: "pedal 是脚踩的踏板。" },
      { sentenceBefore: "The back", sentenceAfter: "had lost its air.", answer: "tyre", studentAnswer: "chain", explanationEn: "A tyre is filled with air.", explanationZh: "充气的是 tyre 轮胎。" },
      { sentenceBefore: "Use the", sentenceAfter: "to slow the bicycle.", answer: "brake", studentAnswer: "break", explanationEn: "A brake slows a bicycle; break means damage.", explanationZh: "brake 是刹车；break 是弄坏。" },
      { sentenceBefore: "The bicycle", sentenceAfter: "made a noise as Ben rode.", answer: "chain", studentAnswer: "pump", explanationEn: "The chain made the noise in the reading.", explanationZh: "原文中发出噪声的是 chain。" },
      { sentenceBefore: "The rubber tyre goes around a", sentenceAfter: ".", answer: "wheel", studentAnswer: "pedal", explanationEn: "The tyre fits around a wheel.", explanationZh: "tyre 包在 wheel 外面。" },
      { sentenceBefore: "The mechanic used a", sentenceAfter: "to add air.", answer: "pump", studentAnswer: "brake", explanationEn: "A pump moves air into a tyre.", explanationZh: "pump 把空气打进轮胎。" },
      { sentenceBefore: "The piece of glass caused a", sentenceAfter: "in the tyre.", answer: "puncture", studentAnswer: "pedal", explanationEn: "A puncture is a small hole.", explanationZh: "puncture 是被刺出的孔。" },
      { sentenceBefore: "Ben held the", sentenceAfter: "to steer the bicycle.", answer: "handlebar", studentAnswer: "chain", explanationEn: "The handlebar is used to steer.", explanationZh: "handlebar 是控制方向的车把。" },
      { sentenceBefore: "The mechanic chose a", sentenceAfter: "to remove the glass.", answer: "tool", studentAnswer: "wheel", explanationEn: "A tool helps with repair work.", explanationZh: "tool 是修理时使用的工具。" }
    ],
    corrections: [
      { prompt: "The back wheel lost its air through a puncture.", answer: "The back tyre lost its air through a puncture.", studentAnswer: "The back wheel lost its air through a puncture.", explanationEn: "The tyre is the air-filled rubber part around the wheel.", explanationZh: "漏气的是 tyre；wheel 是整个车轮。", tag: "Part versus whole" },
      { prompt: "The mechanic used a brake to fill the tyre with air.", answer: "The mechanic used a pump to fill the tyre with air.", studentAnswer: "The mechanic used a brake to fill the tyre with air.", explanationEn: "A pump adds air; a brake slows the bicycle.", explanationZh: "pump 打气；brake 减速。", tag: "Confusing nouns" },
      { prompt: "Ben pushed the handlebar with his foot.", answer: "Ben pushed the pedal with his foot.", studentAnswer: "Ben pushed the handlebar with his foot.", explanationEn: "Feet push pedals; hands hold the handlebar.", explanationZh: "脚踩 pedal；手握 handlebar。", tag: "Collocation" },
      { prompt: "The brake made a noise, so the mechanic cleaned it.", answer: "The chain made a noise, so the mechanic cleaned it.", studentAnswer: "The brake made a noise, so the mechanic cleaned it.", explanationEn: "The reading says the chain made a noise and was cleaned.", explanationZh: "原文中发声并被清洁的是 chain。", tag: "Reading evidence" },
      { prompt: "Ben should test the brake first on a busy road.", answer: "Ben should test the brake first in a quiet place.", studentAnswer: "Ben should test the brake first on a busy road.", explanationEn: "The mechanic recommended a quiet place for safety.", explanationZh: "mechanic 建议在安静的地方先测试刹车。", tag: "Safety" }
    ],
    creativePrompt: "Use five words from today's list to explain how to check a bicycle before a ride.",
    examples: [
      { en: "The mechanic repaired a puncture in the back tyre.", zh: "修理工修好了后轮胎上的刺孔。" },
      { en: "Use a pump to put air into the tyre.", zh: "用打气筒给轮胎充气。" },
      { en: "Check the chain and brakes before riding.", zh: "骑行前检查链条和刹车。" }
    ]
  },
  {
    id: "041", version: "v41", date: "2026-12-03", topic: "A Snowy Day",
    title: "English Daily Vocabulary: A Snowy Day",
    words: [
      { word: "snowflake", meaning: "雪花", phonetic: "/ˈsnoʊfleɪk/", audioUrl: "/audio/papers/041/words/snowflake.mp3" },
      { word: "snowman", meaning: "雪人", phonetic: "/ˈsnoʊmæn/", audioUrl: "/audio/papers/041/words/snowman.mp3" },
      { word: "sled", meaning: "雪橇", phonetic: "/sled/", audioUrl: "/audio/papers/041/words/sled.mp3" },
      { word: "scarf", meaning: "围巾", phonetic: "/skɑːrf/", audioUrl: "/audio/papers/041/words/scarf.mp3" },
      { word: "frost", meaning: "霜", phonetic: "/frɔːst/", audioUrl: "/audio/papers/041/words/frost.mp3" },
      { word: "ice", meaning: "冰", phonetic: "/aɪs/", audioUrl: "/audio/papers/041/words/ice.mp3" },
      { word: "slippery", meaning: "湿滑的", phonetic: "/ˈslɪpəri/", audioUrl: "/audio/papers/041/words/slippery.mp3" },
      { word: "freeze", meaning: "结冰；冻住", phonetic: "/friːz/", audioUrl: "/audio/papers/041/words/freeze.mp3" },
      { word: "shovel", meaning: "铲子；铲", phonetic: "/ˈʃʌvəl/", audioUrl: "/audio/papers/041/words/shovel.mp3" },
      { word: "snowball", meaning: "雪球", phonetic: "/ˈsnoʊbɔːl/", audioUrl: "/audio/papers/041/words/snowball.mp3" }
    ],
    reading: "On Sunday morning, a snowflake landed on Mia's window. Outside, frost covered the grass and a thin layer of ice made the path slippery. Mia put on her coat and scarf before going out with her brother. Their father used a shovel to clear the path so nobody would fall. In the garden, the children made a snowman and gave it a carrot nose. Mia rolled a small snowball, but she did not throw it at anyone. They wanted to ride a sled down the hill, yet their father asked them to wait until he checked that the hill was safe. By evening, the cold weather began to freeze the water in a bowl outside, so everyone went indoors for a warm drink.",
    readingAudioUrl: "/audio/papers/041/reading.mp3",
    questions: [
      { question: "What made the path slippery?", answer: "A thin layer of ice.", studentAnswer: "The scarf.", explanationEn: "Ice on the path made it slippery.", explanationZh: "路上的薄 ice 让小路 slippery。", tag: "Cause" },
      { question: "Why did their father use a shovel?", answer: "To clear the path so nobody would fall.", studentAnswer: "To build the snowman.", explanationEn: "He cleared the path for safety.", explanationZh: "爸爸用 shovel 清理小路，防止有人滑倒。", tag: "Purpose" },
      { question: "What did the children give the snowman?", answer: "A carrot nose.", studentAnswer: "A scarf.", explanationEn: "The reading says they gave it a carrot nose.", explanationZh: "原文说 snowman 有一个胡萝卜鼻子。", tag: "Detail" },
      { question: "Did Mia throw the snowball at anyone?", answer: "No.", studentAnswer: "Yes, at her brother.", explanationEn: "She rolled a snowball but did not throw it.", explanationZh: "Mia 滚了 snowball，却没有扔向任何人。", tag: "Negation" },
      { question: "Why did they wait before riding the sled?", answer: "Their father wanted to check that the hill was safe.", studentAnswer: "The sled was broken.", explanationEn: "Their father first checked whether the hill was safe.", explanationZh: "爸爸要先确认山坡安全，才让他们坐 sled。", tag: "Safety" }
    ],
    wordStudy: [
      { word: "frost", collocations: ["morning frost", "frost on the grass", "a layer of frost"], similar: ["ice", "snow"], note: "Frost is a thin layer of ice crystals on a surface; snow falls from clouds." },
      { word: "freeze", collocations: ["water can freeze", "freeze overnight", "below freezing"], similar: ["turn to ice", "melt"], note: "Freeze means become solid from cold; melt is the opposite." },
      { word: "slippery", collocations: ["a slippery path", "slippery ice", "be careful on slippery ground"], similar: ["slick", "safe"], note: "Slippery means easy to slide on, not safe to run on." }
    ],
    blanks: [
      { sentenceBefore: "A single", sentenceAfter: "landed on Mia's window.", answer: "snowflake", studentAnswer: "snowball", explanationEn: "A snowflake is one small piece of falling snow.", explanationZh: "snowflake 是一片飘落的雪花。" },
      { sentenceBefore: "The children made a", sentenceAfter: "with a carrot nose.", answer: "snowman", studentAnswer: "snowball", explanationEn: "A snowman is a figure made of snow.", explanationZh: "snowman 是用雪堆出的人形。" },
      { sentenceBefore: "They wanted to ride a", sentenceAfter: "down the hill.", answer: "sled", studentAnswer: "shovel", explanationEn: "A sled is used to slide down a snowy slope.", explanationZh: "sled 是滑下雪坡的雪橇。" },
      { sentenceBefore: "Mia wore a", sentenceAfter: "around her neck.", answer: "scarf", studentAnswer: "sled", explanationEn: "A scarf is worn around the neck.", explanationZh: "scarf 围在脖子上。" },
      { sentenceBefore: "White", sentenceAfter: "covered the grass in the morning.", answer: "frost", studentAnswer: "scarf", explanationEn: "Frost forms on cold surfaces.", explanationZh: "frost 是寒冷时表面形成的霜。" },
      { sentenceBefore: "A thin layer of", sentenceAfter: "covered the path.", answer: "ice", studentAnswer: "snowflake", explanationEn: "Ice made the path slippery.", explanationZh: "一层 ice 让路变滑。" },
      { sentenceBefore: "They walked slowly because the path was", sentenceAfter: ".", answer: "slippery", studentAnswer: "freeze", explanationEn: "Slippery describes a surface that is easy to slide on.", explanationZh: "slippery 描述容易打滑的路面。" },
      { sentenceBefore: "Cold weather can", sentenceAfter: "water in a bowl.", answer: "freeze", studentAnswer: "frost", explanationEn: "Freeze is a verb meaning turn to ice.", explanationZh: "freeze 是使水结冰的动词。" },
      { sentenceBefore: "Their father used a", sentenceAfter: "to clear the path.", answer: "shovel", studentAnswer: "sled", explanationEn: "A shovel is a tool for moving snow.", explanationZh: "shovel 是铲雪的工具。" },
      { sentenceBefore: "Mia rolled a small", sentenceAfter: "but did not throw it.", answer: "snowball", studentAnswer: "snowman", explanationEn: "A snowball is a small ball made of snow.", explanationZh: "snowball 是滚成球的雪。" }
    ],
    corrections: [
      { prompt: "Mia wore a sled around her neck.", answer: "Mia wore a scarf around her neck.", studentAnswer: "Mia wore a sled around her neck.", explanationEn: "A scarf is clothing; a sled is for travelling on snow.", explanationZh: "scarf 是围巾；sled 是雪橇。", tag: "Word choice" },
      { prompt: "Their father used a snowball to clear the path.", answer: "Their father used a shovel to clear the path.", studentAnswer: "Their father used a snowball to clear the path.", explanationEn: "A shovel is the tool for clearing snow.", explanationZh: "清理积雪的工具是 shovel。", tag: "Meaning" },
      { prompt: "The path was slippery because of the scarf.", answer: "The path was slippery because of the ice.", studentAnswer: "The path was slippery because of the scarf.", explanationEn: "Ice, not clothing, made the path slippery.", explanationZh: "导致 slippery 的是 ice，不是围巾。", tag: "Reading evidence" },
      { prompt: "Mia threw a snowball at her brother.", answer: "Mia rolled a snowball but did not throw it at anyone.", studentAnswer: "Mia threw a snowball at her brother.", explanationEn: "The passage explicitly says she did not throw it.", explanationZh: "原文明确说她没有扔 snowball。", tag: "Negation" },
      { prompt: "Frost means snow falling from a cloud.", answer: "Frost means ice crystals forming on a cold surface.", studentAnswer: "Frost means snow falling from a cloud.", explanationEn: "Frost forms on surfaces; snow falls from clouds.", explanationZh: "frost 在冷的表面形成；雪从云中落下。", tag: "Confusing nouns" }
    ],
    creativePrompt: "Use five words from today's list to describe how to play safely on a snowy day.",
    examples: [
      { en: "Frost and ice made the path slippery.", zh: "霜和冰让小路变得湿滑。" },
      { en: "We used a shovel before riding the sled.", zh: "坐雪橇前我们先用铲子清理积雪。" },
      { en: "A snowflake landed on our snowman.", zh: "一片雪花落在我们的雪人身上。" }
    ]
  },
  {
    id: "042", version: "v42", date: "2026-12-07", topic: "A Visit to the Fire Station",
    title: "English Daily Vocabulary: A Visit to the Fire Station",
    words: [
      { word: "firefighter", meaning: "消防员", phonetic: "/ˈfaɪərfaɪtər/", audioUrl: "/audio/papers/042/words/firefighter.mp3" },
      { word: "fire", meaning: "火；火灾", phonetic: "/faɪər/", audioUrl: "/audio/papers/042/words/fire.mp3" },
      { word: "hose", meaning: "水管；软管", phonetic: "/hoʊz/", audioUrl: "/audio/papers/042/words/hose.mp3" },
      { word: "ladder", meaning: "梯子", phonetic: "/ˈlædər/", audioUrl: "/audio/papers/042/words/ladder.mp3" },
      { word: "alarm", meaning: "警报器；警报", phonetic: "/əˈlɑːrm/", audioUrl: "/audio/papers/042/words/alarm.mp3" },
      { word: "smoke", meaning: "烟；冒烟", phonetic: "/smoʊk/", audioUrl: "/audio/papers/042/words/smoke.mp3" },
      { word: "rescue", meaning: "营救；救援", phonetic: "/ˈreskjuː/", audioUrl: "/audio/papers/042/words/rescue.mp3" },
      { word: "emergency", meaning: "紧急情况", phonetic: "/ɪˈmɜːrdʒənsi/", audioUrl: "/audio/papers/042/words/emergency.mp3" },
      { word: "extinguisher", meaning: "灭火器", phonetic: "/ɪkˈstɪŋɡwɪʃər/", audioUrl: "/audio/papers/042/words/extinguisher.mp3" },
      { word: "evacuate", meaning: "疏散；撤离", phonetic: "/ɪˈvækjueɪt/", audioUrl: "/audio/papers/042/words/evacuate.mp3" }
    ],
    reading: "On Friday, Ava's class visited the local fire station. A firefighter showed them a hose, a ladder and a fire extinguisher. She explained that the hose carries water, while an extinguisher can put out a small fire when used by a trained adult. Then she played the sound of a fire alarm. The children practised how to evacuate their classroom calmly: leave their bags, follow the teacher and go to the meeting point outside. Ava asked what to do if she saw smoke. The firefighter said to move away, tell an adult and call the emergency number with an adult's help. Firefighters can rescue people, but children should never go back into a burning building. The class thanked her for the lesson.",
    readingAudioUrl: "/audio/papers/042/reading.mp3",
    questions: [
      { question: "Where did Ava's class go?", answer: "To the local fire station.", studentAnswer: "To a hospital.", explanationEn: "The first sentence names the fire station.", explanationZh: "开头写的是参观当地消防站。", tag: "Place" },
      { question: "What carries water?", answer: "A hose.", studentAnswer: "A ladder.", explanationEn: "The firefighter explained that the hose carries water.", explanationZh: "hose 是输送水的软管；ladder 是梯子。", tag: "Function" },
      { question: "What should children leave behind when evacuating?", answer: "Their bags.", studentAnswer: "Their teacher.", explanationEn: "They were told to leave their bags and follow the teacher.", explanationZh: "evacuate 时留下书包，跟随老师。", tag: "Safety" },
      { question: "What should Ava do if she sees smoke?", answer: "Move away and tell an adult.", studentAnswer: "Go back into the building.", explanationEn: "The firefighter said to move away and tell an adult.", explanationZh: "看到 smoke 要离开并告知大人。", tag: "Safety" },
      { question: "Should children go back into a burning building?", answer: "No.", studentAnswer: "Yes, to rescue their bags.", explanationEn: "Children should never go back into a burning building.", explanationZh: "孩子绝不能返回着火的建筑。", tag: "Negation" }
    ],
    wordStudy: [
      { word: "alarm", collocations: ["fire alarm", "hear an alarm", "sound the alarm"], similar: ["warning", "emergency"], note: "An alarm is a warning sound or device; an emergency is a serious situation requiring quick action." },
      { word: "evacuate", collocations: ["evacuate a building", "evacuate calmly", "evacuation route"], similar: ["leave", "rescue"], note: "Evacuate means leave a dangerous place; rescue means bring someone to safety." },
      { word: "extinguisher", collocations: ["fire extinguisher", "use an extinguisher", "check an extinguisher"], similar: ["hose", "alarm"], note: "An extinguisher is a device for a small fire; a hose carries water, and an alarm warns people." }
    ],
    blanks: [
      { sentenceBefore: "A", sentenceAfter: "showed the class around the station.", answer: "firefighter", studentAnswer: "extinguisher", explanationEn: "A firefighter is a trained person.", explanationZh: "firefighter 是受过训练的消防员。" },
      { sentenceBefore: "A small", sentenceAfter: "can still be dangerous.", answer: "fire", studentAnswer: "alarm", explanationEn: "Fire is burning; an alarm warns about danger.", explanationZh: "fire 是火；alarm 是警报。" },
      { sentenceBefore: "Water travelled through the", sentenceAfter: ".", answer: "hose", studentAnswer: "ladder", explanationEn: "A hose is a flexible tube for water.", explanationZh: "hose 是送水的软管。" },
      { sentenceBefore: "The firefighters used a", sentenceAfter: "to reach a high window.", answer: "ladder", studentAnswer: "hose", explanationEn: "A ladder helps people climb up.", explanationZh: "ladder 帮助人爬到高处。" },
      { sentenceBefore: "The fire", sentenceAfter: "made a loud warning sound.", answer: "alarm", studentAnswer: "emergency", explanationEn: "An alarm gives a warning sound.", explanationZh: "alarm 发出警示声音。" },
      { sentenceBefore: "Ava saw dark", sentenceAfter: "and moved away.", answer: "smoke", studentAnswer: "firefighter", explanationEn: "Smoke can rise from burning material.", explanationZh: "smoke 是燃烧时产生的烟。" },
      { sentenceBefore: "Firefighters train to", sentenceAfter: "people from danger.", answer: "rescue", studentAnswer: "evacuate", explanationEn: "Rescue means bring someone to safety.", explanationZh: "rescue 是把别人从危险中救出。" },
      { sentenceBefore: "Call for help in an", sentenceAfter: ".", answer: "emergency", studentAnswer: "alarm", explanationEn: "An emergency is a serious urgent situation.", explanationZh: "emergency 是需要迅速处理的紧急情况。" },
      { sentenceBefore: "A trained adult used a fire", sentenceAfter: "on a small fire.", answer: "extinguisher", studentAnswer: "ladder", explanationEn: "An extinguisher is used to put out a small fire.", explanationZh: "extinguisher 是灭火器。" },
      { sentenceBefore: "When the alarm sounds, people should", sentenceAfter: "the building calmly.", answer: "evacuate", studentAnswer: "rescue", explanationEn: "Evacuate means leave a dangerous place.", explanationZh: "evacuate 是有序撤离。" }
    ],
    corrections: [
      { prompt: "The ladder carried water to the fire.", answer: "The hose carried water to the fire.", studentAnswer: "The ladder carried water to the fire.", explanationEn: "A hose carries water; a ladder helps people reach high places.", explanationZh: "hose 输水；ladder 用于登高。", tag: "Confusing tools" },
      { prompt: "The emergency made a loud warning sound.", answer: "The alarm made a loud warning sound.", studentAnswer: "The emergency made a loud warning sound.", explanationEn: "An alarm is the warning sound; an emergency is the dangerous situation.", explanationZh: "alarm 是警报声；emergency 是紧急情况。", tag: "Meaning" },
      { prompt: "The children went back inside to rescue their bags.", answer: "The children left their bags and evacuated the building.", studentAnswer: "The children went back inside to rescue their bags.", explanationEn: "They should leave bags behind and never return to a burning building.", explanationZh: "应留下书包并撤离，绝不能返回火场。", tag: "Safety" },
      { prompt: "An extinguisher is a person who fights fires.", answer: "A firefighter is a person who fights fires.", studentAnswer: "An extinguisher is a person who fights fires.", explanationEn: "A firefighter is a person; an extinguisher is a device.", explanationZh: "firefighter 是人；extinguisher 是设备。", tag: "Person versus object" },
      { prompt: "Evacuate means bring another person out of danger.", answer: "Rescue means bring another person out of danger.", studentAnswer: "Evacuate means bring another person out of danger.", explanationEn: "Rescue helps another person; evacuate means leave a place.", explanationZh: "rescue 是救别人；evacuate 是撤离危险地点。", tag: "Confusing verbs" }
    ],
    creativePrompt: "Use five words from today's list to explain what to do during a school fire drill.",
    examples: [
      { en: "The alarm warned us to evacuate calmly.", zh: "警报提醒我们有序撤离。" },
      { en: "A firefighter showed us a hose and a ladder.", zh: "消防员向我们展示了水管和梯子。" },
      { en: "Tell an adult if you see smoke or fire.", zh: "看到烟或火时要告诉大人。" }
    ]
  },
  {
    id: "043", version: "v43", date: "2026-12-08", topic: "At the Pharmacy",
    title: "English Daily Vocabulary: At the Pharmacy",
    words: [
      { word: "pharmacy", meaning: "药房", phonetic: "/ˈfɑːrməsi/", audioUrl: "/audio/papers/043/words/pharmacy.mp3" },
      { word: "pharmacist", meaning: "药剂师", phonetic: "/ˈfɑːrməsɪst/", audioUrl: "/audio/papers/043/words/pharmacist.mp3" },
      { word: "prescription", meaning: "处方", phonetic: "/prɪˈskrɪpʃən/", audioUrl: "/audio/papers/043/words/prescription.mp3" },
      { word: "dose", meaning: "一次用量", phonetic: "/doʊs/", audioUrl: "/audio/papers/043/words/dose.mp3" },
      { word: "label", meaning: "标签", phonetic: "/ˈleɪbəl/", audioUrl: "/audio/papers/043/words/label.mp3" },
      { word: "tablet", meaning: "药片；平板设备", phonetic: "/ˈtæblət/", audioUrl: "/audio/papers/043/words/tablet.mp3" },
      { word: "syrup", meaning: "糖浆；糖浆状药液", phonetic: "/ˈsɪrəp/", audioUrl: "/audio/papers/043/words/syrup.mp3" },
      { word: "allergy", meaning: "过敏", phonetic: "/ˈælərdʒi/", audioUrl: "/audio/papers/043/words/allergy.mp3" },
      { word: "cough", meaning: "咳嗽", phonetic: "/kɔːf/", audioUrl: "/audio/papers/043/words/cough.mp3" },
      { word: "fever", meaning: "发烧", phonetic: "/ˈfiːvər/", audioUrl: "/audio/papers/043/words/fever.mp3" }
    ],
    reading: "On Tuesday, Emma went to the pharmacy with her father. She had a cough and a fever, and their doctor had given them a prescription. The pharmacist checked the prescription and asked whether Emma had any allergy. Her father explained that she was allergic to one ingredient, so the pharmacist checked the medicine carefully with the doctor. She showed them a bottle of syrup and a packet of tablets, but said they should only take the medicine the doctor had approved. She pointed to the label and explained where the written instructions were. Emma's father asked about the correct dose, and the pharmacist checked the doctor's directions before answering. They thanked her and went home to rest.",
    readingAudioUrl: "/audio/papers/043/reading.mp3",
    questions: [
      { question: "Who went to the pharmacy with Emma?", answer: "Her father.", studentAnswer: "Her teacher.", explanationEn: "Emma visited with her father.", explanationZh: "陪 Emma 去 pharmacy 的是父亲。", tag: "People" },
      { question: "What two symptoms did Emma have?", answer: "A cough and a fever.", studentAnswer: "A headache and a sore tooth.", explanationEn: "The passage names a cough and a fever.", explanationZh: "文中说她有 cough 和 fever。", tag: "Detail" },
      { question: "Why did the pharmacist check with the doctor?", answer: "Emma had an allergy to one ingredient.", studentAnswer: "The pharmacy was closing.", explanationEn: "The allergy made it important to check the medicine with the doctor.", explanationZh: "因为 Emma 有 allergy，药剂师向医生核实。", tag: "Reason" },
      { question: "Where were the written instructions?", answer: "On the label.", studentAnswer: "On the shop window.", explanationEn: "The pharmacist pointed to the label.", explanationZh: "书面说明在 label 上。", tag: "Place" },
      { question: "How did the pharmacist answer the dose question?", answer: "She checked the doctor's directions first.", studentAnswer: "She guessed from the bottle size.", explanationEn: "She checked the doctor's directions before answering.", explanationZh: "她先核对医生的指示，再回答 dose 问题。", tag: "Sequence" }
    ],
    wordStudy: [
      { word: "pharmacy", collocations: ["go to a pharmacy", "local pharmacy", "pharmacy counter"], similar: ["drugstore", "pharmacist"], note: "A pharmacy is a place; a pharmacist is a trained professional who works there." },
      { word: "prescription", collocations: ["a doctor's prescription", "fill a prescription", "check a prescription"], similar: ["doctor's order", "label"], note: "A prescription comes from a medical professional; a label is attached to the medicine container." },
      { word: "tablet", collocations: ["a packet of tablets", "medicine tablet", "tablet computer"], similar: ["pill", "syrup"], note: "A tablet is a solid piece of medicine or a flat computer; syrup is a liquid." }
    ],
    blanks: [
      { sentenceBefore: "Emma and her father went to the", sentenceAfter: ".", answer: "pharmacy", studentAnswer: "pharmacist", explanationEn: "A pharmacy is a place.", explanationZh: "pharmacy 是药房这个地点。" },
      { sentenceBefore: "The", sentenceAfter: "checked the doctor's directions.", answer: "pharmacist", studentAnswer: "pharmacy", explanationEn: "A pharmacist is a trained person.", explanationZh: "pharmacist 是药剂师。" },
      { sentenceBefore: "The doctor gave them a", sentenceAfter: "for the medicine.", answer: "prescription", studentAnswer: "label", explanationEn: "A prescription is written by a medical professional.", explanationZh: "prescription 是专业人员开的处方。" },
      { sentenceBefore: "Her father asked about the correct", sentenceAfter: ".", answer: "dose", studentAnswer: "cough", explanationEn: "Dose means the amount taken at one time.", explanationZh: "dose 指一次用量。" },
      { sentenceBefore: "The written instructions were on the", sentenceAfter: ".", answer: "label", studentAnswer: "tablet", explanationEn: "A label is attached to a container.", explanationZh: "label 是容器上的标签。" },
      { sentenceBefore: "A medicine", sentenceAfter: "is solid, not liquid.", answer: "tablet", studentAnswer: "syrup", explanationEn: "A tablet is solid medicine.", explanationZh: "tablet 是固体药片。" },
      { sentenceBefore: "The liquid medicine was a", sentenceAfter: ".", answer: "syrup", studentAnswer: "tablet", explanationEn: "Syrup is liquid, unlike a tablet.", explanationZh: "syrup 是液体；tablet 是固体。" },
      { sentenceBefore: "Emma had an", sentenceAfter: "to one ingredient.", answer: "allergy", studentAnswer: "fever", explanationEn: "An allergy is a reaction to a substance.", explanationZh: "allergy 是对某种物质的过敏反应。" },
      { sentenceBefore: "Emma kept coughing because she had a", sentenceAfter: ".", answer: "cough", studentAnswer: "dose", explanationEn: "Cough is the noun for coughing.", explanationZh: "cough 是咳嗽。" },
      { sentenceBefore: "Her high body temperature meant she had a", sentenceAfter: ".", answer: "fever", studentAnswer: "label", explanationEn: "Fever means an unusually high body temperature.", explanationZh: "fever 是发烧。" }
    ],
    corrections: [
      { prompt: "The pharmacy asked Emma about her allergy.", answer: "The pharmacist asked Emma about her allergy.", studentAnswer: "The pharmacy asked Emma about her allergy.", explanationEn: "The pharmacist is a person; the pharmacy is the place.", explanationZh: "提问的是 pharmacist；pharmacy 是地点。", tag: "Person versus place" },
      { prompt: "The doctor wrote a label for Emma to bring to the shop.", answer: "The doctor wrote a prescription for Emma to bring to the shop.", studentAnswer: "The doctor wrote a label for Emma to bring to the shop.", explanationEn: "The doctor provides a prescription; a label goes on a container.", explanationZh: "医生开 prescription；label 贴在药品容器上。", tag: "Confusing nouns" },
      { prompt: "A tablet is liquid medicine in a bottle.", answer: "Syrup is liquid medicine in a bottle.", studentAnswer: "A tablet is liquid medicine in a bottle.", explanationEn: "Syrup is liquid; a medicine tablet is solid.", explanationZh: "syrup 是液体；tablet 是固体药片。", tag: "Meaning" },
      { prompt: "The pharmacist guessed the dose from the bottle size.", answer: "The pharmacist checked the doctor's directions before answering about the dose.", studentAnswer: "The pharmacist guessed the dose from the bottle size.", explanationEn: "She checked the doctor's directions and did not guess.", explanationZh: "她查了医生的指示，没有猜测 dose。", tag: "Reading evidence" },
      { prompt: "Emma had a cough and an allergy instead of a fever.", answer: "Emma had a cough and a fever, and also had an allergy.", studentAnswer: "Emma had a cough and an allergy instead of a fever.", explanationEn: "She had both symptoms plus an allergy to an ingredient.", explanationZh: "她有 cough 和 fever，并对一种成分过敏。", tag: "Reading evidence" }
    ],
    creativePrompt: "Use five words from today's list to describe questions you would ask a pharmacist about a prescription.",
    examples: [
      { en: "The pharmacist checked the prescription carefully.", zh: "药剂师仔细核对了处方。" },
      { en: "The label has written instructions about the medicine.", zh: "标签上有关于药品的书面说明。" },
      { en: "Tell the pharmacist about any allergy before taking medicine.", zh: "服药前要告知药剂师任何过敏情况。" }
    ]
  },
  {
    id: "044", version: "v44", date: "2026-12-11", topic: "The School Orchestra",
    title: "English Daily Vocabulary: The School Orchestra",
    words: [
      { word: "orchestra", meaning: "管弦乐队", phonetic: "/ˈɔːrkɪstrə/", audioUrl: "/audio/papers/044/words/orchestra.mp3" },
      { word: "conductor", meaning: "指挥", phonetic: "/kənˈdʌktər/", audioUrl: "/audio/papers/044/words/conductor.mp3" },
      { word: "violin", meaning: "小提琴", phonetic: "/ˌvaɪəˈlɪn/", audioUrl: "/audio/papers/044/words/violin.mp3" },
      { word: "flute", meaning: "长笛", phonetic: "/fluːt/", audioUrl: "/audio/papers/044/words/flute.mp3" },
      { word: "drum", meaning: "鼓", phonetic: "/drʌm/", audioUrl: "/audio/papers/044/words/drum.mp3" },
      { word: "trumpet", meaning: "小号", phonetic: "/ˈtrʌmpɪt/", audioUrl: "/audio/papers/044/words/trumpet.mp3" },
      { word: "rehearsal", meaning: "排练", phonetic: "/rɪˈhɜːrsəl/", audioUrl: "/audio/papers/044/words/rehearsal.mp3" },
      { word: "harmony", meaning: "和声；和谐", phonetic: "/ˈhɑːrməni/", audioUrl: "/audio/papers/044/words/harmony.mp3" },
      { word: "piano", meaning: "钢琴", phonetic: "/piˈænoʊ/", audioUrl: "/audio/papers/044/words/piano.mp3" },
      { word: "choir", meaning: "合唱团", phonetic: "/ˈkwaɪər/", audioUrl: "/audio/papers/044/words/choir.mp3" }
    ],
    reading: "On Thursday afternoon, the school orchestra met for a rehearsal. Their conductor asked everyone to listen before starting. Maya played the violin, Ben played the flute, and Leo played the trumpet. At the back, a student tapped a drum to keep a steady beat. The piano joined them for the second piece. At first, the trumpet was too loud, so the conductor asked Leo to play more softly. The instruments then sounded better in harmony. After the break, the school choir came in to practise a song with the orchestra. Maya felt nervous about Saturday's concert, but the rehearsal helped her feel ready. The conductor thanked everyone for listening to one another.",
    readingAudioUrl: "/audio/papers/044/reading.mp3",
    questions: [
      { question: "When did the orchestra rehearse?", answer: "On Thursday afternoon.", studentAnswer: "On Saturday morning.", explanationEn: "The rehearsal was on Thursday afternoon; the concert was on Saturday.", explanationZh: "rehearsal 在周四下午，concert 才在周六。", tag: "Time" },
      { question: "Which instrument did Maya play?", answer: "The violin.", studentAnswer: "The flute.", explanationEn: "Maya played the violin; Ben played the flute.", explanationZh: "Maya 拉 violin；Ben 吹 flute。", tag: "People" },
      { question: "Why did the conductor ask Leo to play more softly?", answer: "The trumpet was too loud.", studentAnswer: "The piano was broken.", explanationEn: "Leo's trumpet was louder than the other instruments.", explanationZh: "Leo 的 trumpet 声音太大。", tag: "Reason" },
      { question: "What did the choir practise after the break?", answer: "A song with the orchestra.", studentAnswer: "A drum solo.", explanationEn: "The choir practised a song with the orchestra.", explanationZh: "choir 与 orchestra 一起排练歌曲。", tag: "Detail" },
      { question: "How did Maya feel after the rehearsal?", answer: "Ready for the concert.", studentAnswer: "More nervous than before.", explanationEn: "The rehearsal helped her feel ready.", explanationZh: "排练后 Maya 觉得准备好了。", tag: "Feeling" }
    ],
    wordStudy: [
      { word: "orchestra", collocations: ["school orchestra", "join an orchestra", "orchestra rehearsal"], similar: ["band", "choir"], note: "An orchestra is a group playing instruments; a choir is a group of singers." },
      { word: "rehearsal", collocations: ["have a rehearsal", "dress rehearsal", "rehearsal before a concert"], similar: ["practice", "concert"], note: "A rehearsal is practice before a performance; a concert is the event for an audience." },
      { word: "harmony", collocations: ["sing in harmony", "play in harmony", "beautiful harmony"], similar: ["agreement", "noise"], note: "Harmony is when musical sounds fit well together, rather than competing." }
    ],
    blanks: [
      { sentenceBefore: "The school", sentenceAfter: "played several instruments together.", answer: "orchestra", studentAnswer: "choir", explanationEn: "An orchestra plays instruments; a choir sings.", explanationZh: "orchestra 演奏乐器；choir 唱歌。" },
      { sentenceBefore: "The", sentenceAfter: "asked the musicians to listen.", answer: "conductor", studentAnswer: "drum", explanationEn: "The conductor leads the group.", explanationZh: "conductor 指挥乐队。" },
      { sentenceBefore: "Maya played the", sentenceAfter: "with a bow.", answer: "violin", studentAnswer: "flute", explanationEn: "A violin is usually played with a bow.", explanationZh: "violin 通常用琴弓演奏。" },
      { sentenceBefore: "Ben blew into his", sentenceAfter: "to make music.", answer: "flute", studentAnswer: "violin", explanationEn: "A flute is played by blowing air across it.", explanationZh: "flute 是吹奏的长笛。" },
      { sentenceBefore: "A student tapped the", sentenceAfter: "to keep a beat.", answer: "drum", studentAnswer: "piano", explanationEn: "A drum is tapped or struck to make a beat.", explanationZh: "drum 敲出节拍。" },
      { sentenceBefore: "Leo played the", sentenceAfter: "too loudly at first.", answer: "trumpet", studentAnswer: "flute", explanationEn: "The reading says Leo's trumpet was too loud.", explanationZh: "文中说 Leo 的 trumpet 起初太响。" },
      { sentenceBefore: "They had a", sentenceAfter: "before Saturday's concert.", answer: "rehearsal", studentAnswer: "choir", explanationEn: "A rehearsal is a practice session.", explanationZh: "rehearsal 是演出前的排练。" },
      { sentenceBefore: "The instruments sounded better in", sentenceAfter: ".", answer: "harmony", studentAnswer: "rehearsal", explanationEn: "In harmony means their sounds fit together well.", explanationZh: "in harmony 表示声音和谐。" },
      { sentenceBefore: "The", sentenceAfter: "joined the instruments in the second piece.", answer: "piano", studentAnswer: "choir", explanationEn: "The piano is an instrument that joined the second piece.", explanationZh: "第二首加入的乐器是 piano。" },
      { sentenceBefore: "The school", sentenceAfter: "came in to sing after the break.", answer: "choir", studentAnswer: "orchestra", explanationEn: "A choir is a group of singers.", explanationZh: "choir 是合唱团。" }
    ],
    corrections: [
      { prompt: "The choir played several instruments together.", answer: "The orchestra played several instruments together.", studentAnswer: "The choir played several instruments together.", explanationEn: "An orchestra plays instruments; a choir sings.", explanationZh: "orchestra 演奏乐器；choir 合唱。", tag: "Confusing groups" },
      { prompt: "Maya blew into her violin to make music.", answer: "Maya played her violin with a bow to make music.", studentAnswer: "Maya blew into her violin to make music.", explanationEn: "A violin is played with a bow; a flute is played by blowing.", explanationZh: "violin 用弓拉；flute 用嘴吹。", tag: "Instrument action" },
      { prompt: "The conductor asked Leo to play the trumpet louder.", answer: "The conductor asked Leo to play the trumpet more softly.", studentAnswer: "The conductor asked Leo to play the trumpet louder.", explanationEn: "Leo's trumpet was already too loud.", explanationZh: "trumpet 已经太响，因此要轻些。", tag: "Reading evidence" },
      { prompt: "A concert is a practice before the real event.", answer: "A rehearsal is a practice before the real event.", studentAnswer: "A concert is a practice before the real event.", explanationEn: "Rehearsal is practice; a concert is a public performance.", explanationZh: "rehearsal 是排练；concert 是正式音乐会。", tag: "Meaning" },
      { prompt: "The piano kept the beat by being tapped at the back.", answer: "The drum kept the beat by being tapped at the back.", studentAnswer: "The piano kept the beat by being tapped at the back.", explanationEn: "The student tapped a drum at the back.", explanationZh: "后排被敲击以保持节拍的是 drum。", tag: "Reading evidence" }
    ],
    creativePrompt: "Use five words from today's list to describe a school music rehearsal.",
    examples: [
      { en: "The conductor led the orchestra during rehearsal.", zh: "指挥带领管弦乐队排练。" },
      { en: "A violin and a flute can sound beautiful in harmony.", zh: "小提琴和长笛合奏可以非常和谐。" },
      { en: "The choir sang while the piano played softly.", zh: "合唱团歌唱时，钢琴轻声伴奏。" }
    ]
  },
  {
    id: "045", version: "v45", date: "2026-12-12", topic: "A Class Debate",
    title: "English Daily Vocabulary: A Class Debate",
    words: [
      { word: "debate", meaning: "辩论；讨论", phonetic: "/dɪˈbeɪt/", audioUrl: "/audio/papers/045/words/debate.mp3" },
      { word: "argument", meaning: "论点；争论", phonetic: "/ˈɑːrɡjəmənt/", audioUrl: "/audio/papers/045/words/argument.mp3" },
      { word: "agree", meaning: "同意", phonetic: "/əˈɡriː/", audioUrl: "/audio/papers/045/words/agree.mp3" },
      { word: "disagree", meaning: "不同意", phonetic: "/ˌdɪsəˈɡriː/", audioUrl: "/audio/papers/045/words/disagree.mp3" },
      { word: "moderator", meaning: "主持人；协调人", phonetic: "/ˈmɑːdəreɪtər/", audioUrl: "/audio/papers/045/words/moderator.mp3" },
      { word: "persuade", meaning: "说服", phonetic: "/pərˈsweɪd/", audioUrl: "/audio/papers/045/words/persuade.mp3" },
      { word: "respect", meaning: "尊重", phonetic: "/rɪˈspekt/", audioUrl: "/audio/papers/045/words/respect.mp3" },
      { word: "conclusion", meaning: "结论", phonetic: "/kənˈkluːʒən/", audioUrl: "/audio/papers/045/words/conclusion.mp3" },
      { word: "viewpoint", meaning: "观点；看法", phonetic: "/ˈvjuːpɔɪnt/", audioUrl: "/audio/papers/045/words/viewpoint.mp3" },
      { word: "vote", meaning: "投票；选票", phonetic: "/voʊt/", audioUrl: "/audio/papers/045/words/vote.mp3" }
    ],
    reading: "On Wednesday, Mia's class held a debate about whether homework should be shorter. Their teacher acted as the moderator and gave each student time to speak. Mia's argument was that shorter homework would leave more time for reading. Leo had a different viewpoint: some practice at home helped him remember new ideas. He said he could disagree with Mia while still showing respect. Neither student tried to persuade the other by shouting; they listened and asked questions instead. At the end, the moderator invited everyone to vote. More students agreed with Mia, but the class's conclusion was not that all homework should disappear. They suggested a short weekly plan that left time for both practice and reading.",
    readingAudioUrl: "/audio/papers/045/reading.mp3",
    questions: [
      { question: "What was the debate about?", answer: "Whether homework should be shorter.", studentAnswer: "Whether school should close.", explanationEn: "The class discussed the length of homework.", explanationZh: "debate 的主题是作业是否应缩短。", tag: "Topic" },
      { question: "Who acted as moderator?", answer: "Their teacher.", studentAnswer: "Mia.", explanationEn: "The teacher gave each student time to speak.", explanationZh: "老师担任 moderator。", tag: "Role" },
      { question: "Why did Leo want some practice at home?", answer: "It helped him remember new ideas.", studentAnswer: "He did not like reading.", explanationEn: "Leo said home practice helped his memory.", explanationZh: "Leo 认为家庭练习帮助记住新知识。", tag: "Reason" },
      { question: "How did Mia and Leo handle disagreement?", answer: "They listened and asked questions.", studentAnswer: "They shouted at each other.", explanationEn: "They showed respect by listening rather than shouting.", explanationZh: "两人互相倾听并提问，表现出 respect。", tag: "Behavior" },
      { question: "What did the class suggest in the end?", answer: "A short weekly plan for practice and reading.", studentAnswer: "No homework of any kind.", explanationEn: "Their conclusion was a balanced weekly plan.", explanationZh: "最终 conclusion 是兼顾练习和阅读的短计划。", tag: "Conclusion" }
    ],
    wordStudy: [
      { word: "argument", collocations: ["make an argument", "a strong argument", "support an argument"], similar: ["reason", "quarrel"], note: "In a debate, an argument is a reasoned point; it need not mean an angry quarrel." },
      { word: "agree", collocations: ["agree with someone", "agree on a plan", "agree that something helps"], similar: ["accept", "disagree"], note: "Agree with a person or idea; disagree with is the opposite." },
      { word: "conclusion", collocations: ["reach a conclusion", "draw a conclusion", "in conclusion"], similar: ["result", "viewpoint"], note: "A viewpoint is a person's position; a conclusion is a decision reached after considering ideas." }
    ],
    blanks: [
      { sentenceBefore: "The class held a", sentenceAfter: "about shorter homework.", answer: "debate", studentAnswer: "vote", explanationEn: "A debate is a structured discussion.", explanationZh: "debate 是有组织的辩论。" },
      { sentenceBefore: "Mia's main", sentenceAfter: "was about having time to read.", answer: "argument", studentAnswer: "moderator", explanationEn: "An argument is a reasoned point.", explanationZh: "argument 是支持观点的论点。" },
      { sentenceBefore: "More students", sentenceAfter: "with Mia's idea.", answer: "agree", studentAnswer: "disagree", explanationEn: "Agree with means share the same view.", explanationZh: "agree with 表示同意。" },
      { sentenceBefore: "Leo could", sentenceAfter: "with Mia without being rude.", answer: "disagree", studentAnswer: "agree", explanationEn: "Disagree with means have a different view.", explanationZh: "disagree with 表示看法不同。" },
      { sentenceBefore: "The teacher was the", sentenceAfter: "and gave each student a turn.", answer: "moderator", studentAnswer: "argument", explanationEn: "A moderator manages the discussion.", explanationZh: "moderator 主持并协调讨论。" },
      { sentenceBefore: "They tried to", sentenceAfter: "others with reasons, not shouting.", answer: "persuade", studentAnswer: "respect", explanationEn: "Persuade means convince someone.", explanationZh: "persuade 指用理由说服别人。" },
      { sentenceBefore: "Listening to a different opinion shows", sentenceAfter: ".", answer: "respect", studentAnswer: "vote", explanationEn: "Respect means treating others well even in disagreement.", explanationZh: "respect 是尊重不同意见。" },
      { sentenceBefore: "The class reached a", sentenceAfter: "after discussing both ideas.", answer: "conclusion", studentAnswer: "viewpoint", explanationEn: "A conclusion comes after considering arguments.", explanationZh: "conclusion 是考虑各方意见后的结论。" },
      { sentenceBefore: "Leo's", sentenceAfter: "was different from Mia's.", answer: "viewpoint", studentAnswer: "moderator", explanationEn: "A viewpoint is a person's opinion or position.", explanationZh: "viewpoint 是个人观点。" },
      { sentenceBefore: "At the end, the students had a", sentenceAfter: "on the proposal.", answer: "vote", studentAnswer: "debate", explanationEn: "A vote records people's choices.", explanationZh: "vote 是表达选择的投票。" }
    ],
    corrections: [
      { prompt: "The moderator was Mia's reason for shorter homework.", answer: "The argument was Mia's reason for shorter homework.", studentAnswer: "The moderator was Mia's reason for shorter homework.", explanationEn: "An argument is a reasoned point; a moderator is a person who guides debate.", explanationZh: "argument 是论点；moderator 是主持人。", tag: "Meaning" },
      { prompt: "Leo agreed with Mia because he had a different viewpoint.", answer: "Leo disagreed with Mia because he had a different viewpoint.", studentAnswer: "Leo agreed with Mia because he had a different viewpoint.", explanationEn: "A different viewpoint means they disagreed.", explanationZh: "viewpoint 不同，表示 Leo disagree。", tag: "Opposites" },
      { prompt: "The students persuaded each other by shouting.", answer: "The students tried to persuade each other by listening and asking questions.", studentAnswer: "The students persuaded each other by shouting.", explanationEn: "The text says they did not shout.", explanationZh: "原文说他们没有喊叫，而是倾听提问。", tag: "Reading evidence" },
      { prompt: "The viewpoint was the decision reached at the end.", answer: "The conclusion was the decision reached at the end.", studentAnswer: "The viewpoint was the decision reached at the end.", explanationEn: "A viewpoint is an individual position; a conclusion follows discussion.", explanationZh: "viewpoint 是个人看法；conclusion 是讨论后的结论。", tag: "Confusing nouns" },
      { prompt: "The class voted to remove all homework.", answer: "The class suggested a short weekly plan for practice and reading.", studentAnswer: "The class voted to remove all homework.", explanationEn: "The passage explicitly says not all homework should disappear.", explanationZh: "原文明确说并非取消所有作业。", tag: "Reading evidence" }
    ],
    creativePrompt: "Use five words from today's list to describe a respectful classroom debate.",
    examples: [
      { en: "I can disagree with your viewpoint and still show respect.", zh: "我可以不同意你的观点，同时仍然尊重你。" },
      { en: "The moderator asked us to support each argument.", zh: "主持人请我们为每个论点提供支持。" },
      { en: "After the vote, the class reached a conclusion.", zh: "投票后，全班得出了结论。" }
    ]
  },
  {
    id: "046", version: "v46", date: "2026-12-13", topic: "At the Flower Shop",
    title: "English Daily Vocabulary: At the Flower Shop",
    words: [
      { word: "florist", meaning: "花店店员；花艺师", phonetic: "/ˈflɔːrɪst/", audioUrl: "/audio/papers/046/words/florist.mp3" },
      { word: "bouquet", meaning: "花束", phonetic: "/buːˈkeɪ/", audioUrl: "/audio/papers/046/words/bouquet.mp3" },
      { word: "vase", meaning: "花瓶", phonetic: "/veɪs/", audioUrl: "/audio/papers/046/words/vase.mp3" },
      { word: "petal", meaning: "花瓣", phonetic: "/ˈpetəl/", audioUrl: "/audio/papers/046/words/petal.mp3" },
      { word: "rose", meaning: "玫瑰", phonetic: "/roʊz/", audioUrl: "/audio/papers/046/words/rose.mp3" },
      { word: "tulip", meaning: "郁金香", phonetic: "/ˈtuːlɪp/", audioUrl: "/audio/papers/046/words/tulip.mp3" },
      { word: "sunflower", meaning: "向日葵", phonetic: "/ˈsʌnflaʊər/", audioUrl: "/audio/papers/046/words/sunflower.mp3" },
      { word: "fragrance", meaning: "香气", phonetic: "/ˈfreɪɡrəns/", audioUrl: "/audio/papers/046/words/fragrance.mp3" },
      { word: "ribbon", meaning: "丝带", phonetic: "/ˈrɪbən/", audioUrl: "/audio/papers/046/words/ribbon.mp3" },
      { word: "blossom", meaning: "花朵；开花", phonetic: "/ˈblɑːsəm/", audioUrl: "/audio/papers/046/words/blossom.mp3" }
    ],
    reading: "On Saturday, Lily visited a flower shop to choose a gift for her grandmother. The florist showed her a bouquet of roses and tulips, but Lily wanted one bright sunflower in the middle. The florist added it and tied the bouquet with a blue ribbon. Lily noticed a soft fragrance from the roses. One red petal had fallen onto the counter, so the florist gently moved it aside. Near the window, a branch with a pink blossom stood in a glass vase. Lily liked the vase too, but it was too heavy to carry on the bus. She bought the bouquet and asked her grandmother to put it in a vase at home. Her grandmother smiled when she saw the flowers.",
    readingAudioUrl: "/audio/papers/046/reading.mp3",
    questions: [
      { question: "Who was the gift for?", answer: "Lily's grandmother.", studentAnswer: "The florist.", explanationEn: "Lily was choosing a gift for her grandmother.", explanationZh: "Lily 给奶奶挑礼物。", tag: "People" },
      { question: "What did Lily want in the middle of the bouquet?", answer: "One bright sunflower.", studentAnswer: "A glass vase.", explanationEn: "She asked for a sunflower in the middle.", explanationZh: "bouquet 中间要放一朵 sunflower。", tag: "Detail" },
      { question: "What colour was the ribbon?", answer: "Blue.", studentAnswer: "Red.", explanationEn: "The florist tied the bouquet with a blue ribbon.", explanationZh: "系花束的 ribbon 是蓝色。", tag: "Colour" },
      { question: "Where was the fallen petal?", answer: "On the counter.", studentAnswer: "On the bus.", explanationEn: "One red petal fell onto the counter.", explanationZh: "红色 petal 落在柜台上。", tag: "Place" },
      { question: "Why did Lily not buy the glass vase?", answer: "It was too heavy to carry on the bus.", studentAnswer: "It had no flowers in it.", explanationEn: "The vase was too heavy for the bus journey.", explanationZh: "vase 太重，不方便坐公交带走。", tag: "Reason" }
    ],
    wordStudy: [
      { word: "bouquet", collocations: ["a bouquet of flowers", "tie a bouquet", "give a bouquet"], similar: ["bunch", "vase"], note: "A bouquet is a group of cut flowers; a vase is a container for them." },
      { word: "petal", collocations: ["a rose petal", "soft petals", "a falling petal"], similar: ["flower part", "blossom"], note: "A petal is one part of a flower; a blossom is the whole flower on a plant." },
      { word: "fragrance", collocations: ["a soft fragrance", "floral fragrance", "the fragrance of roses"], similar: ["scent", "colour"], note: "Fragrance is a pleasant smell, not something seen." }
    ],
    blanks: [
      { sentenceBefore: "The", sentenceAfter: "arranged the flowers for Lily.", answer: "florist", studentAnswer: "vase", explanationEn: "A florist is a person who works with flowers.", explanationZh: "florist 是花艺师。" },
      { sentenceBefore: "Lily carried a", sentenceAfter: "of flowers home.", answer: "bouquet", studentAnswer: "vase", explanationEn: "A bouquet is a group of cut flowers.", explanationZh: "bouquet 是花束。" },
      { sentenceBefore: "Her grandmother put the flowers in a", sentenceAfter: ".", answer: "vase", studentAnswer: "ribbon", explanationEn: "A vase is a container for flowers.", explanationZh: "vase 是插花的容器。" },
      { sentenceBefore: "One red", sentenceAfter: "fell from a flower.", answer: "petal", studentAnswer: "bouquet", explanationEn: "A petal is one soft part of a flower.", explanationZh: "petal 是一片花瓣。" },
      { sentenceBefore: "The red", sentenceAfter: "had a pleasant smell.", answer: "rose", studentAnswer: "ribbon", explanationEn: "A rose is a flower that can have a scent.", explanationZh: "rose 是玫瑰。" },
      { sentenceBefore: "A", sentenceAfter: "stood beside the roses in the bouquet.", answer: "tulip", studentAnswer: "vase", explanationEn: "The bouquet contained roses and tulips.", explanationZh: "花束里有 roses 和 tulips。" },
      { sentenceBefore: "Lily chose a bright", sentenceAfter: "for the centre.", answer: "sunflower", studentAnswer: "petal", explanationEn: "A sunflower is the large bright flower she chose.", explanationZh: "中间选的是 sunflower 向日葵。" },
      { sentenceBefore: "The roses had a soft", sentenceAfter: ".", answer: "fragrance", studentAnswer: "ribbon", explanationEn: "Fragrance means a pleasant smell.", explanationZh: "fragrance 是香气。" },
      { sentenceBefore: "A blue", sentenceAfter: "held the flowers together.", answer: "ribbon", studentAnswer: "petal", explanationEn: "A ribbon can be tied around a bouquet.", explanationZh: "ribbon 是用来捆花束的丝带。" },
      { sentenceBefore: "A pink", sentenceAfter: "grew on the branch.", answer: "blossom", studentAnswer: "bouquet", explanationEn: "A blossom is a flower growing on a plant.", explanationZh: "blossom 是枝头开放的花朵。" }
    ],
    corrections: [
      { prompt: "The vase tied the flowers together.", answer: "The ribbon tied the flowers together.", studentAnswer: "The vase tied the flowers together.", explanationEn: "A ribbon ties flowers; a vase holds them.", explanationZh: "ribbon 捆花；vase 盛花。", tag: "Confusing nouns" },
      { prompt: "Lily smelled the colour of the roses.", answer: "Lily smelled the fragrance of the roses.", studentAnswer: "Lily smelled the colour of the roses.", explanationEn: "Fragrance is sensed by smell; colour is seen.", explanationZh: "fragrance 用鼻子闻；colour 用眼睛看。", tag: "Senses" },
      { prompt: "One bouquet fell from the rose onto the counter.", answer: "One petal fell from the rose onto the counter.", studentAnswer: "One bouquet fell from the rose onto the counter.", explanationEn: "A petal is one flower part; a bouquet is many cut flowers.", explanationZh: "petal 是一片花瓣；bouquet 是一束花。", tag: "Part versus group" },
      { prompt: "Lily bought the glass vase to carry on the bus.", answer: "Lily did not buy the glass vase because it was too heavy to carry on the bus.", studentAnswer: "Lily bought the glass vase to carry on the bus.", explanationEn: "The vase was too heavy, so Lily bought only the bouquet.", explanationZh: "vase 太重，Lily 只买了 bouquet。", tag: "Reading evidence" },
      { prompt: "A blossom is the blue material tied around flowers.", answer: "A ribbon is the blue material tied around flowers.", studentAnswer: "A blossom is the blue material tied around flowers.", explanationEn: "A ribbon is fabric; a blossom is a flower on a plant.", explanationZh: "ribbon 是丝带；blossom 是花朵。", tag: "Meaning" }
    ],
    creativePrompt: "Use five words from today's list to describe a gift from a flower shop.",
    examples: [
      { en: "The florist tied the bouquet with a blue ribbon.", zh: "花艺师用蓝色丝带系好花束。" },
      { en: "A rose petal fell beside the vase.", zh: "一片玫瑰花瓣落在花瓶旁。" },
      { en: "The sunflower added colour, and the roses had a soft fragrance.", zh: "向日葵增添色彩，玫瑰散发淡淡香气。" }
    ]
  },
  {
    id: "047", version: "v47", date: "2026-12-15", topic: "At the Shoe Shop",
    title: "English Daily Vocabulary: At the Shoe Shop",
    words: [
      { word: "shoe", meaning: "鞋", phonetic: "/ʃuː/", audioUrl: "/audio/papers/047/words/shoe.mp3" },
      { word: "shoelace", meaning: "鞋带", phonetic: "/ˈʃuːleɪs/", audioUrl: "/audio/papers/047/words/shoelace.mp3" },
      { word: "sole", meaning: "鞋底", phonetic: "/soʊl/", audioUrl: "/audio/papers/047/words/sole.mp3" },
      { word: "heel", meaning: "脚跟；鞋跟", phonetic: "/hiːl/", audioUrl: "/audio/papers/047/words/heel.mp3" },
      { word: "pair", meaning: "一双；一对", phonetic: "/per/", audioUrl: "/audio/papers/047/words/pair.mp3" },
      { word: "sneaker", meaning: "运动鞋", phonetic: "/ˈsniːkər/", audioUrl: "/audio/papers/047/words/sneaker.mp3" },
      { word: "boot", meaning: "靴子", phonetic: "/buːt/", audioUrl: "/audio/papers/047/words/boot.mp3" },
      { word: "sandal", meaning: "凉鞋", phonetic: "/ˈsændəl/", audioUrl: "/audio/papers/047/words/sandal.mp3" },
      { word: "leather", meaning: "皮革", phonetic: "/ˈleðər/", audioUrl: "/audio/papers/047/words/leather.mp3" },
      { word: "mirror", meaning: "镜子", phonetic: "/ˈmɪrər/", audioUrl: "/audio/papers/047/words/mirror.mp3" }
    ],
    reading: "On Saturday, Anna and her father visited a shoe shop because her old sneakers were too small. Anna wanted a new pair for school. The assistant brought a blue sneaker in two sizes and asked her to try both shoes on. Anna tied each shoelace and walked around the shop. One shoe felt loose at the heel, so she tried the smaller pair. She checked the sole to see whether it would be comfortable on wet paths. In the mirror, she liked the blue colour. Nearby, her father looked at a leather boot for winter, while Anna's little brother admired a light sandal for summer. Anna chose the smaller pair of sneakers and thanked the assistant for helping her compare them.",
    readingAudioUrl: "/audio/papers/047/reading.mp3",
    questions: [
      { question: "Why did Anna need new shoes?", answer: "Her old sneakers were too small.", studentAnswer: "She lost her boots.", explanationEn: "The first sentence says her sneakers were too small.", explanationZh: "原来的 sneakers 太小。", tag: "Reason" },
      { question: "What did Anna do before walking around?", answer: "She tied each shoelace.", studentAnswer: "She bought a sandal.", explanationEn: "She tied the laces before testing the shoes.", explanationZh: "走动试穿前她系好每根 shoelace。", tag: "Sequence" },
      { question: "Why did Anna try a smaller pair?", answer: "One shoe was loose at the heel.", studentAnswer: "The sole had a hole.", explanationEn: "A loose heel led her to try a smaller pair.", explanationZh: "一只鞋的 heel 太松，因此试更小的一双。", tag: "Reason" },
      { question: "What was Anna's father looking at?", answer: "A leather boot for winter.", studentAnswer: "A summer sandal.", explanationEn: "Her father looked at a leather boot.", explanationZh: "父亲看的是冬季 leather boot。", tag: "Detail" },
      { question: "Which shoes did Anna choose?", answer: "The smaller pair of blue sneakers.", studentAnswer: "The larger pair of boots.", explanationEn: "She chose the smaller pair of sneakers.", explanationZh: "Anna 选了较小的一双蓝色 sneakers。", tag: "Conclusion" }
    ],
    wordStudy: [
      { word: "pair", collocations: ["a pair of shoes", "a new pair", "two pairs of boots"], similar: ["two matching things", "single shoe"], note: "A pair means two matching items; one shoe is not a pair." },
      { word: "sole", collocations: ["shoe sole", "rubber sole", "check the sole"], similar: ["bottom", "heel"], note: "The sole is the bottom of a shoe; the heel is its back part or the back of the foot." },
      { word: "sneaker", collocations: ["a pair of sneakers", "blue sneakers", "wear sneakers to school"], similar: ["trainer", "boot"], note: "A sneaker is a casual sports shoe; a boot usually covers the ankle or more of the leg." }
    ],
    blanks: [
      { sentenceBefore: "Anna tried on one blue", sentenceAfter: "first.", answer: "shoe", studentAnswer: "pair", explanationEn: "One item is a shoe, not a pair.", explanationZh: "一只用 shoe；一双用 pair。" },
      { sentenceBefore: "She tied each", sentenceAfter: "before walking.", answer: "shoelace", studentAnswer: "sole", explanationEn: "A shoelace is tied to keep a shoe on the foot.", explanationZh: "系的是 shoelace 鞋带。" },
      { sentenceBefore: "She checked the", sentenceAfter: "under the shoe.", answer: "sole", studentAnswer: "heel", explanationEn: "The sole is the bottom part of a shoe.", explanationZh: "sole 是鞋底。" },
      { sentenceBefore: "The shoe was loose at the back of her foot, near the", sentenceAfter: ".", answer: "heel", studentAnswer: "sole", explanationEn: "The heel is at the back of the foot.", explanationZh: "heel 位于脚后跟。" },
      { sentenceBefore: "She bought a", sentenceAfter: "of sneakers for school.", answer: "pair", studentAnswer: "shoe", explanationEn: "A pair contains two matching shoes.", explanationZh: "pair of sneakers 是一双运动鞋。" },
      { sentenceBefore: "A", sentenceAfter: "is a comfortable sports-style shoe.", answer: "sneaker", studentAnswer: "boot", explanationEn: "A sneaker is a sports-style shoe.", explanationZh: "sneaker 是运动鞋。" },
      { sentenceBefore: "Her father chose a winter", sentenceAfter: "that covered his ankle.", answer: "boot", studentAnswer: "sandal", explanationEn: "A boot covers more of the foot and ankle.", explanationZh: "boot 是覆盖脚踝的靴子。" },
      { sentenceBefore: "Her brother liked an open summer", sentenceAfter: ".", answer: "sandal", studentAnswer: "boot", explanationEn: "A sandal is an open shoe for warm weather.", explanationZh: "sandal 是敞开的夏季凉鞋。" },
      { sentenceBefore: "The winter boot was made of", sentenceAfter: ".", answer: "leather", studentAnswer: "mirror", explanationEn: "Leather is a material used to make shoes.", explanationZh: "leather 是制作鞋子的皮革。" },
      { sentenceBefore: "Anna looked in the", sentenceAfter: "to see the blue shoes.", answer: "mirror", studentAnswer: "sole", explanationEn: "A mirror shows how the shoes look.", explanationZh: "mirror 是照鞋子的镜子。" }
    ],
    corrections: [
      { prompt: "Anna tied each sole before walking.", answer: "Anna tied each shoelace before walking.", studentAnswer: "Anna tied each sole before walking.", explanationEn: "A shoelace is tied; the sole is underneath the shoe.", explanationZh: "shoelace 可以系；sole 是鞋底。", tag: "Confusing parts" },
      { prompt: "One sneaker is a pair of shoes.", answer: "Two matching sneakers are a pair of shoes.", studentAnswer: "One sneaker is a pair of shoes.", explanationEn: "A pair has two matching items.", explanationZh: "pair 必须有两个配套物品。", tag: "Quantity" },
      { prompt: "Her father chose an open sandal for winter.", answer: "Her father looked at a leather boot for winter.", studentAnswer: "Her father chose an open sandal for winter.", explanationEn: "The father looked at a winter boot; the brother liked the sandal.", explanationZh: "父亲看 winter boot；弟弟喜欢 sandal。", tag: "Reading evidence" },
      { prompt: "Anna looked in the leather to check the blue colour.", answer: "Anna looked in the mirror to check the blue colour.", studentAnswer: "Anna looked in the leather to check the blue colour.", explanationEn: "A mirror reflects an image; leather is a material.", explanationZh: "mirror 映照外观；leather 是材料。", tag: "Meaning" },
      { prompt: "Anna chose the larger pair because the smaller heel was loose.", answer: "Anna chose the smaller pair because the other shoe was loose at the heel.", studentAnswer: "Anna chose the larger pair because the smaller heel was loose.", explanationEn: "A loose heel made her choose the smaller pair.", explanationZh: "鞋跟松，所以 Anna 选较小的一双。", tag: "Reading evidence" }
    ],
    creativePrompt: "Use five words from today's list to describe trying on shoes in a shop.",
    examples: [
      { en: "I tied the shoelaces on my new pair of sneakers.", zh: "我系好了新运动鞋的鞋带。" },
      { en: "The sole felt firm, but the heel was loose.", zh: "鞋底很结实，但鞋跟有些松。" },
      { en: "I looked in the mirror while trying on the leather boot.", zh: "试穿皮靴时，我照了照镜子。" }
    ]
  },
  {
    id: "048", version: "v48", date: "2026-12-18", topic: "The School Chess Club",
    title: "English Daily Vocabulary: The School Chess Club",
    words: [
      { word: "chess", meaning: "国际象棋", phonetic: "/tʃes/", audioUrl: "/audio/papers/048/words/chess.mp3" },
      { word: "board", meaning: "棋盘；板", phonetic: "/bɔːrd/", audioUrl: "/audio/papers/048/words/board.mp3" },
      { word: "piece", meaning: "棋子；一件", phonetic: "/piːs/", audioUrl: "/audio/papers/048/words/piece.mp3" },
      { word: "pawn", meaning: "兵（国际象棋）", phonetic: "/pɔːn/", audioUrl: "/audio/papers/048/words/pawn.mp3" },
      { word: "bishop", meaning: "象（国际象棋）", phonetic: "/ˈbɪʃəp/", audioUrl: "/audio/papers/048/words/bishop.mp3" },
      { word: "rook", meaning: "车（国际象棋）", phonetic: "/rʊk/", audioUrl: "/audio/papers/048/words/rook.mp3" },
      { word: "strategy", meaning: "策略", phonetic: "/ˈstrætədʒi/", audioUrl: "/audio/papers/048/words/strategy.mp3" },
      { word: "opponent", meaning: "对手", phonetic: "/əˈpoʊnənt/", audioUrl: "/audio/papers/048/words/opponent.mp3" },
      { word: "move", meaning: "一步棋；移动", phonetic: "/muːv/", audioUrl: "/audio/papers/048/words/move.mp3" },
      { word: "draw", meaning: "平局；画画", phonetic: "/drɔː/", audioUrl: "/audio/papers/048/words/draw.mp3" }
    ],
    reading: "On Monday, Ben joined the school chess club. The teacher put a board on the table and helped everyone arrange each piece. She showed Ben how a pawn usually moves forward, while a bishop travels diagonally and a rook travels in straight lines. Ben's opponent was Maya, who had played before. Ben wanted to make his first move quickly, but Maya suggested looking at the whole board first. Ben chose a simple strategy: keep his pieces safe while making space for his bishop. During the game, he lost a pawn but learnt from the mistake. Neither player won before the club ended, so they agreed to call the game a draw. Ben said he would return next week to practise.",
    readingAudioUrl: "/audio/papers/048/reading.mp3",
    questions: [
      { question: "When did Ben join the chess club?", answer: "On Monday.", studentAnswer: "On Friday.", explanationEn: "The first sentence says Monday.", explanationZh: "开头写的是周一。", tag: "Time" },
      { question: "How does a bishop travel?", answer: "Diagonally.", studentAnswer: "Only in straight lines.", explanationEn: "The teacher contrasted the bishop's diagonal path with the rook's straight lines.", explanationZh: "bishop 斜着走；rook 走直线。", tag: "Contrast" },
      { question: "Who was Ben's opponent?", answer: "Maya.", studentAnswer: "The teacher.", explanationEn: "Maya played against Ben.", explanationZh: "Ben 的 opponent 是 Maya。", tag: "People" },
      { question: "What was Ben's strategy?", answer: "Keep his pieces safe while making space for his bishop.", studentAnswer: "Move every piece as fast as possible.", explanationEn: "He planned to protect pieces and make room for the bishop.", explanationZh: "他的 strategy 是保护棋子，并给 bishop 腾位置。", tag: "Plan" },
      { question: "Why did they call the game a draw?", answer: "Neither player won before the club ended.", studentAnswer: "Ben refused to play.", explanationEn: "No one won before time ran out.", explanationZh: "俱乐部结束时无人获胜，所以算 draw。", tag: "Reason" }
    ],
    wordStudy: [
      { word: "piece", collocations: ["a chess piece", "move a piece", "protect your pieces"], similar: ["figure", "board"], note: "A piece is one object used in the game; the board is the surface on which pieces move." },
      { word: "move", collocations: ["make a move", "a good move", "move a pawn"], similar: ["step", "strategy"], note: "A move is one action in a game; a strategy is a wider plan covering several moves." },
      { word: "draw", collocations: ["end in a draw", "call it a draw", "a close draw"], similar: ["tie", "win"], note: "In games, a draw means neither side wins; draw can also mean make a picture." }
    ],
    blanks: [
      { sentenceBefore: "Ben joined the school", sentenceAfter: "club.", answer: "chess", studentAnswer: "board", explanationEn: "Chess is the name of the game.", explanationZh: "chess 是国际象棋这个游戏。" },
      { sentenceBefore: "The teacher placed the", sentenceAfter: "on the table.", answer: "board", studentAnswer: "piece", explanationEn: "A chess board is the surface for the game.", explanationZh: "board 是棋盘。" },
      { sentenceBefore: "Each chess", sentenceAfter: "has its own role.", answer: "piece", studentAnswer: "board", explanationEn: "A piece is an individual item on the board.", explanationZh: "piece 是单个棋子。" },
      { sentenceBefore: "Ben lost one", sentenceAfter: "during the game.", answer: "pawn", studentAnswer: "board", explanationEn: "The reading says Ben lost a pawn.", explanationZh: "原文说 Ben 失去了一个 pawn。" },
      { sentenceBefore: "The", sentenceAfter: "travels diagonally.", answer: "bishop", studentAnswer: "rook", explanationEn: "A bishop moves diagonally.", explanationZh: "bishop 沿斜线走。" },
      { sentenceBefore: "The", sentenceAfter: "travels in straight lines.", answer: "rook", studentAnswer: "bishop", explanationEn: "A rook moves along ranks or files, in straight lines.", explanationZh: "rook 沿横线或竖线走。" },
      { sentenceBefore: "Ben's", sentenceAfter: "was to keep his pieces safe.", answer: "strategy", studentAnswer: "move", explanationEn: "A strategy is an overall plan.", explanationZh: "strategy 是总体计划。" },
      { sentenceBefore: "Maya was Ben's", sentenceAfter: "in the game.", answer: "opponent", studentAnswer: "bishop", explanationEn: "An opponent is the person you play against.", explanationZh: "opponent 是比赛对手。" },
      { sentenceBefore: "Ben thought before making his first", sentenceAfter: ".", answer: "move", studentAnswer: "draw", explanationEn: "A move is one action in a game.", explanationZh: "move 是走的一步棋。" },
      { sentenceBefore: "Neither player won, so the game was a", sentenceAfter: ".", answer: "draw", studentAnswer: "strategy", explanationEn: "A draw is a game without a winner.", explanationZh: "draw 指双方未分胜负的平局。" }
    ],
    corrections: [
      { prompt: "The board is one small object that moves across the pieces.", answer: "A piece is one small object that moves across the board.", studentAnswer: "The board is one small object that moves across the pieces.", explanationEn: "Pieces move on the board, not the other way around.", explanationZh: "piece 在 board 上移动。", tag: "Part versus surface" },
      { prompt: "The rook moved diagonally while the bishop moved in straight lines.", answer: "The bishop moved diagonally while the rook moved in straight lines.", studentAnswer: "The rook moved diagonally while the bishop moved in straight lines.", explanationEn: "The bishop moves diagonally; the rook moves straight.", explanationZh: "bishop 走斜线；rook 走直线。", tag: "Confusing pieces" },
      { prompt: "Maya was Ben's strategy during the game.", answer: "Maya was Ben's opponent during the game.", studentAnswer: "Maya was Ben's strategy during the game.", explanationEn: "An opponent is a person; a strategy is a plan.", explanationZh: "opponent 是人；strategy 是计划。", tag: "Meaning" },
      { prompt: "Ben won the game before the club ended.", answer: "Neither player won before the club ended, so it was a draw.", studentAnswer: "Ben won the game before the club ended.", explanationEn: "The reading says the game ended in a draw.", explanationZh: "原文写的是 draw，无人获胜。", tag: "Reading evidence" },
      { prompt: "Ben's first move was his whole long-term plan.", answer: "Ben's strategy was his whole long-term plan.", studentAnswer: "Ben's first move was his whole long-term plan.", explanationEn: "A move is one action; a strategy is a wider plan.", explanationZh: "move 是一步；strategy 是整体计划。", tag: "Confusing nouns" }
    ],
    creativePrompt: "Use five words from today's list to describe a thoughtful chess game.",
    examples: [
      { en: "I looked at the board before making my first move.", zh: "走第一步棋前，我先看了看棋盘。" },
      { en: "My opponent moved a bishop, so I protected my pawn.", zh: "对手走象后，我保护了自己的兵。" },
      { en: "The game ended in a draw, but I learnt a new strategy.", zh: "比赛以平局结束，但我学到了一种新策略。" }
    ]
  },
  {
    id: "049", version: "v49", date: "2026-12-19", topic: "The School Charity Sale",
    title: "English Daily Vocabulary: The School Charity Sale",
    words: [
      { word: "charity", meaning: "慈善机构；慈善活动", phonetic: "/ˈtʃærəti/", audioUrl: "/audio/papers/049/words/charity.mp3" },
      { word: "donation", meaning: "捐赠；捐款", phonetic: "/doʊˈneɪʃən/", audioUrl: "/audio/papers/049/words/donation.mp3" },
      { word: "stall", meaning: "摊位", phonetic: "/stɔːl/", audioUrl: "/audio/papers/049/words/stall.mp3" },
      { word: "handmade", meaning: "手工制作的", phonetic: "/ˌhændˈmeɪd/", audioUrl: "/audio/papers/049/words/handmade.mp3" },
      { word: "bargain", meaning: "便宜货；讨价还价", phonetic: "/ˈbɑːrɡən/", audioUrl: "/audio/papers/049/words/bargain.mp3" },
      { word: "change", meaning: "找零；变化", phonetic: "/tʃeɪndʒ/", audioUrl: "/audio/papers/049/words/change.mp3" },
      { word: "coin", meaning: "硬币", phonetic: "/kɔɪn/", audioUrl: "/audio/papers/049/words/coin.mp3" },
      { word: "budget", meaning: "预算", phonetic: "/ˈbʌdʒɪt/", audioUrl: "/audio/papers/049/words/budget.mp3" },
      { word: "collect", meaning: "收集", phonetic: "/kəˈlekt/", audioUrl: "/audio/papers/049/words/collect.mp3" },
      { word: "raise", meaning: "筹集；提高", phonetic: "/reɪz/", audioUrl: "/audio/papers/049/words/raise.mp3" }
    ],
    reading: "On Friday, Mia's class held a charity sale in the school hall. Their aim was to raise money for new library books. Mia and Ben ran a stall with handmade bookmarks and small cakes. Mia had a budget of ten pounds for buying materials, so she kept each cost in a notebook. A visitor called the bookmarks a bargain because they were useful and inexpensive. When the visitor paid with a large note, Ben counted out the correct change, including two coins. Another classmate stood by a box to collect each donation. By the end of the afternoon, the class had raised enough money for several books. The teacher thanked everyone for helping and said they would share the final amount after checking the records.",
    readingAudioUrl: "/audio/papers/049/reading.mp3",
    questions: [
      { question: "What did the class want to raise money for?", answer: "New library books.", studentAnswer: "A new sports field.", explanationEn: "The aim was to buy new library books.", explanationZh: "筹款是为了买新的图书馆书籍。", tag: "Purpose" },
      { question: "What did Mia and Ben sell?", answer: "Handmade bookmarks and small cakes.", studentAnswer: "Old shoes and coats.", explanationEn: "Their stall offered bookmarks and cakes.", explanationZh: "stall 卖手工书签和小蛋糕。", tag: "Detail" },
      { question: "What was Mia's budget for materials?", answer: "Ten pounds.", studentAnswer: "Twenty pounds.", explanationEn: "The passage gives a ten-pound budget.", explanationZh: "材料的 budget 是十英镑。", tag: "Number" },
      { question: "Why did the visitor call the bookmarks a bargain?", answer: "They were useful and inexpensive.", studentAnswer: "They were very old.", explanationEn: "Useful and inexpensive goods can be called a bargain.", explanationZh: "书签实用又不贵，因此是 bargain。", tag: "Reason" },
      { question: "Why did the teacher not announce the final amount yet?", answer: "The records still needed checking.", studentAnswer: "No money had been collected.", explanationEn: "She said they would share it after checking the records.", explanationZh: "老师要先核对记录，再公布最终金额。", tag: "Sequence" }
    ],
    wordStudy: [
      { word: "donation", collocations: ["make a donation", "collect donations", "a small donation"], similar: ["gift", "payment"], note: "A donation is given to help a cause; a payment buys something." },
      { word: "change", collocations: ["give change", "count the change", "correct change"], similar: ["money returned", "coin"], note: "In shopping, change is money returned after paying more than the price; a coin is one type of money." },
      { word: "raise", collocations: ["raise money", "raise funds", "raise a question"], similar: ["collect", "increase"], note: "Raise money means gather it for a purpose; collect can mean gather many things, including donations." }
    ],
    blanks: [
      { sentenceBefore: "The class held a", sentenceAfter: "sale to help the library.", answer: "charity", studentAnswer: "stall", explanationEn: "Charity describes helping a cause.", explanationZh: "charity sale 是慈善义卖。" },
      { sentenceBefore: "A classmate put each", sentenceAfter: "in a box.", answer: "donation", studentAnswer: "bargain", explanationEn: "A donation is money or goods given to help.", explanationZh: "donation 是捐款或捐物。" },
      { sentenceBefore: "Mia and Ben sold things at their", sentenceAfter: ".", answer: "stall", studentAnswer: "budget", explanationEn: "A stall is a place where goods are sold.", explanationZh: "stall 是摊位。" },
      { sentenceBefore: "The bookmarks were", sentenceAfter: "by the students.", answer: "handmade", studentAnswer: "change", explanationEn: "Handmade means made by hand.", explanationZh: "handmade 指手工制作。" },
      { sentenceBefore: "The cheap, useful bookmarks were a", sentenceAfter: ".", answer: "bargain", studentAnswer: "donation", explanationEn: "A bargain is something bought for a good price.", explanationZh: "bargain 是价格划算的东西。" },
      { sentenceBefore: "Ben gave the visitor the correct", sentenceAfter: "after payment.", answer: "change", studentAnswer: "budget", explanationEn: "Change is money returned after a purchase.", explanationZh: "change 是付款后的找零。" },
      { sentenceBefore: "Ben counted each", sentenceAfter: "carefully.", answer: "coin", studentAnswer: "stall", explanationEn: "A coin is a small piece of metal money.", explanationZh: "coin 是硬币。" },
      { sentenceBefore: "Mia had a ten-pound", sentenceAfter: "for materials.", answer: "budget", studentAnswer: "change", explanationEn: "A budget is a spending limit or plan.", explanationZh: "budget 是预算。" },
      { sentenceBefore: "A classmate helped", sentenceAfter: "donations.", answer: "collect", studentAnswer: "raise", explanationEn: "Collect donations means gather them together.", explanationZh: "collect donations 是收集捐款。" },
      { sentenceBefore: "The class hoped to", sentenceAfter: "money for books.", answer: "raise", studentAnswer: "change", explanationEn: "Raise money means gather funds for a purpose.", explanationZh: "raise money 是为目标筹款。" }
    ],
    corrections: [
      { prompt: "Mia's stall was a ten-pound spending plan.", answer: "Mia's budget was a ten-pound spending plan.", studentAnswer: "Mia's stall was a ten-pound spending plan.", explanationEn: "A budget is a spending plan; a stall is where goods are sold.", explanationZh: "budget 是预算；stall 是摊位。", tag: "Confusing nouns" },
      { prompt: "Ben gave a budget back to the visitor after payment.", answer: "Ben gave change back to the visitor after payment.", studentAnswer: "Ben gave a budget back to the visitor after payment.", explanationEn: "Change is money returned after paying.", explanationZh: "付款后返还的是 change。", tag: "Meaning" },
      { prompt: "The bookmarks were handmade because a factory made them.", answer: "The bookmarks were handmade because students made them by hand.", studentAnswer: "The bookmarks were handmade because a factory made them.", explanationEn: "Handmade means made by people using their hands.", explanationZh: "handmade 表示学生亲手制作。", tag: "Meaning" },
      { prompt: "The visitor called the bookmarks a bargain because they were expensive.", answer: "The visitor called the bookmarks a bargain because they were inexpensive and useful.", studentAnswer: "The visitor called the bookmarks a bargain because they were expensive.", explanationEn: "A bargain has a good price.", explanationZh: "bargain 指价格划算，不是昂贵。", tag: "Reading evidence" },
      { prompt: "The class raised money for new sports equipment.", answer: "The class raised money for new library books.", studentAnswer: "The class raised money for new sports equipment.", explanationEn: "The stated purpose was new library books.", explanationZh: "筹款目标是图书馆新书。", tag: "Reading evidence" }
    ],
    creativePrompt: "Use five words from today's list to plan a small class charity sale.",
    examples: [
      { en: "We sold handmade bookmarks at a small stall.", zh: "我们在小摊位出售手工书签。" },
      { en: "Count the coins and give the correct change.", zh: "数清硬币，给出正确的找零。" },
      { en: "Our budget helped us raise money for the library.", zh: "预算帮助我们为图书馆筹款。" }
    ]
  },
  {
    id: "050", version: "v50", date: "2026-12-22", topic: "A Pottery Workshop",
    title: "English Daily Vocabulary: A Pottery Workshop",
    words: [
      { word: "craft", meaning: "手工艺；制作", phonetic: "/kræft/", audioUrl: "/audio/papers/050/words/craft.mp3" },
      { word: "clay", meaning: "黏土", phonetic: "/kleɪ/", audioUrl: "/audio/papers/050/words/clay.mp3" },
      { word: "pottery", meaning: "陶艺；陶器", phonetic: "/ˈpɑːtəri/", audioUrl: "/audio/papers/050/words/pottery.mp3" },
      { word: "potter", meaning: "陶艺师", phonetic: "/ˈpɑːtər/", audioUrl: "/audio/papers/050/words/potter.mp3" },
      { word: "kiln", meaning: "陶窑", phonetic: "/kɪln/", audioUrl: "/audio/papers/050/words/kiln.mp3" },
      { word: "glaze", meaning: "釉；上釉", phonetic: "/ɡleɪz/", audioUrl: "/audio/papers/050/words/glaze.mp3" },
      { word: "apron", meaning: "围裙", phonetic: "/ˈeɪprən/", audioUrl: "/audio/papers/050/words/apron.mp3" },
      { word: "texture", meaning: "质地；纹理", phonetic: "/ˈtekstʃər/", audioUrl: "/audio/papers/050/words/texture.mp3" },
      { word: "pattern", meaning: "图案；模式", phonetic: "/ˈpætərn/", audioUrl: "/audio/papers/050/words/pattern.mp3" },
      { word: "shape", meaning: "形状；塑形", phonetic: "/ʃeɪp/", audioUrl: "/audio/papers/050/words/shape.mp3" }
    ],
    reading: "On Saturday, Nora attended a pottery workshop with her aunt. A potter welcomed the group and gave each person an apron to protect their clothes. She explained that pottery is a craft made with clay. Nora pressed the soft clay into the shape of a small bowl. She used a wooden tool to make a leaf pattern on the outside and liked its rough texture. The potter said the bowl needed to dry before she could add a blue glaze. After that, only the potter would put it in the hot kiln. Nora could not take the bowl home that day, but the potter promised to send a message when it was ready. Nora washed her hands and thanked her aunt for the lesson.",
    readingAudioUrl: "/audio/papers/050/reading.mp3",
    questions: [
      { question: "Who went with Nora to the workshop?", answer: "Her aunt.", studentAnswer: "Her teacher.", explanationEn: "Nora attended with her aunt.", explanationZh: "陪 Nora 去的是她的姑姨。", tag: "People" },
      { question: "Why did the potter give everyone an apron?", answer: "To protect their clothes.", studentAnswer: "To carry the bowls home.", explanationEn: "The apron kept clay off their clothing.", explanationZh: "apron 用来保护衣服。", tag: "Purpose" },
      { question: "What shape did Nora make?", answer: "A small bowl.", studentAnswer: "A large vase.", explanationEn: "She shaped the clay into a small bowl.", explanationZh: "Nora 用 clay 做了小碗。", tag: "Detail" },
      { question: "What pattern did Nora make?", answer: "A leaf pattern.", studentAnswer: "A star pattern.", explanationEn: "She made a leaf pattern on the outside.", explanationZh: "碗外面是叶子 pattern。", tag: "Detail" },
      { question: "Why could Nora not take the bowl home that day?", answer: "It still needed to dry, be glazed and go in the kiln.", studentAnswer: "She did not like the texture.", explanationEn: "The bowl needed more steps before it was ready.", explanationZh: "碗还需晾干、上 glaze、进 kiln。", tag: "Sequence" }
    ],
    wordStudy: [
      { word: "pottery", collocations: ["make pottery", "pottery workshop", "pottery class"], similar: ["ceramics", "potter"], note: "Pottery is the craft or objects; a potter is the person who makes them." },
      { word: "texture", collocations: ["rough texture", "smooth texture", "feel the texture"], similar: ["surface feel", "pattern"], note: "Texture is how a surface feels; a pattern is a repeated visual design." },
      { word: "shape", collocations: ["shape the clay", "bowl shape", "change the shape"], similar: ["form", "pattern"], note: "Shape is the form of an object; pattern is decoration on its surface." }
    ],
    blanks: [
      { sentenceBefore: "Pottery is a", sentenceAfter: "people can learn by making things.", answer: "craft", studentAnswer: "kiln", explanationEn: "A craft is a skill of making things by hand.", explanationZh: "craft 是手工制作技艺。" },
      { sentenceBefore: "Nora pressed soft", sentenceAfter: "into a bowl.", answer: "clay", studentAnswer: "glaze", explanationEn: "Clay is shaped before it is fired.", explanationZh: "clay 是制作陶器的黏土。" },
      { sentenceBefore: "The workshop taught the craft of", sentenceAfter: ".", answer: "pottery", studentAnswer: "potter", explanationEn: "Pottery is the craft; a potter is a person.", explanationZh: "pottery 是陶艺；potter 是陶艺师。" },
      { sentenceBefore: "The", sentenceAfter: "guided the group through the lesson.", answer: "potter", studentAnswer: "pottery", explanationEn: "A potter is a person who makes pottery.", explanationZh: "potter 是制作陶器的人。" },
      { sentenceBefore: "Only the potter placed the bowl in the hot", sentenceAfter: ".", answer: "kiln", studentAnswer: "apron", explanationEn: "A kiln heats pottery at a high temperature.", explanationZh: "kiln 是高温烧制陶器的窑。" },
      { sentenceBefore: "The potter planned to add blue", sentenceAfter: "after the bowl dried.", answer: "glaze", studentAnswer: "clay", explanationEn: "Glaze is a coating added to pottery.", explanationZh: "glaze 是陶器表面的釉。" },
      { sentenceBefore: "Nora wore an", sentenceAfter: "to protect her clothes.", answer: "apron", studentAnswer: "kiln", explanationEn: "An apron covers clothing during messy work.", explanationZh: "apron 是保护衣服的围裙。" },
      { sentenceBefore: "The bowl's surface had a rough", sentenceAfter: ".", answer: "texture", studentAnswer: "pattern", explanationEn: "Texture describes how a surface feels.", explanationZh: "texture 描述表面的触感。" },
      { sentenceBefore: "Nora made a leaf", sentenceAfter: "on the outside.", answer: "pattern", studentAnswer: "texture", explanationEn: "A pattern is a decorative design.", explanationZh: "pattern 是装饰图案。" },
      { sentenceBefore: "Nora formed the clay into the", sentenceAfter: "of a bowl.", answer: "shape", studentAnswer: "glaze", explanationEn: "Shape means the form of an object.", explanationZh: "shape 是物品的形状。" }
    ],
    corrections: [
      { prompt: "The pottery welcomed the class and taught them.", answer: "The potter welcomed the class and taught them.", studentAnswer: "The pottery welcomed the class and taught them.", explanationEn: "A potter is a person; pottery is the craft or objects.", explanationZh: "potter 是人；pottery 是陶艺。", tag: "Person versus craft" },
      { prompt: "Nora wore a kiln to protect her clothes.", answer: "Nora wore an apron to protect her clothes.", studentAnswer: "Nora wore a kiln to protect her clothes.", explanationEn: "An apron is worn; a kiln is a hot oven for pottery.", explanationZh: "apron 可穿戴；kiln 是高温陶窑。", tag: "Meaning" },
      { prompt: "The bowl's rough pattern was how it felt.", answer: "The bowl's rough texture was how it felt.", studentAnswer: "The bowl's rough pattern was how it felt.", explanationEn: "Texture is touch; pattern is a visual design.", explanationZh: "texture 是触感；pattern 是图案。", tag: "Confusing nouns" },
      { prompt: "Nora added the glaze before the bowl dried.", answer: "The potter planned to add the glaze after the bowl dried.", studentAnswer: "Nora added the glaze before the bowl dried.", explanationEn: "The potter said drying came before glazing.", explanationZh: "先晾干，再由 potter 上 glaze。", tag: "Sequence" },
      { prompt: "Nora took the finished bowl home on Saturday.", answer: "Nora could not take the bowl home on Saturday because it was not finished.", studentAnswer: "Nora took the finished bowl home on Saturday.", explanationEn: "The bowl needed drying, glazing and firing first.", explanationZh: "碗还没完成，周六不能带回家。", tag: "Reading evidence" }
    ],
    creativePrompt: "Use five words from today's list to describe making a small clay bowl.",
    examples: [
      { en: "The potter helped me shape the clay.", zh: "陶艺师帮我给黏土塑形。" },
      { en: "I made a leaf pattern and felt its rough texture.", zh: "我做了叶子图案，并摸了摸粗糙的纹理。" },
      { en: "The bowl needed glaze before the potter fired it in the kiln.", zh: "陶艺师把碗送进窑烧制前，需要先上釉。" }
    ]
  },
  {
    id: "051", version: "v51", date: "2026-12-23", topic: "At Airport Security",
    title: "English Daily Vocabulary: At Airport Security",
    words: [
      { word: "security", meaning: "安检；安全", phonetic: "/sɪˈkjʊrəti/", audioUrl: "/audio/papers/051/words/security.mp3" },
      { word: "scanner", meaning: "扫描仪", phonetic: "/ˈskænər/", audioUrl: "/audio/papers/051/words/scanner.mp3" },
      { word: "tray", meaning: "托盘", phonetic: "/treɪ/", audioUrl: "/audio/papers/051/words/tray.mp3" },
      { word: "belt", meaning: "传送带；腰带", phonetic: "/belt/", audioUrl: "/audio/papers/051/words/belt.mp3" },
      { word: "metal", meaning: "金属", phonetic: "/ˈmetəl/", audioUrl: "/audio/papers/051/words/metal.mp3" },
      { word: "liquid", meaning: "液体", phonetic: "/ˈlɪkwɪd/", audioUrl: "/audio/papers/051/words/liquid.mp3" },
      { word: "officer", meaning: "工作人员；官员", phonetic: "/ˈɔːfɪsər/", audioUrl: "/audio/papers/051/words/officer.mp3" },
      { word: "screening", meaning: "安检；筛查", phonetic: "/ˈskriːnɪŋ/", audioUrl: "/audio/papers/051/words/screening.mp3" },
      { word: "checkpoint", meaning: "检查站", phonetic: "/ˈtʃekpɔɪnt/", audioUrl: "/audio/papers/051/words/checkpoint.mp3" },
      { word: "detector", meaning: "探测器", phonetic: "/dɪˈtektər/", audioUrl: "/audio/papers/051/words/detector.mp3" }
    ],
    reading: "On Monday, Sam and his mother reached the airport security checkpoint early. An officer welcomed them and explained the screening process at that airport. Sam put his small bag in a tray, which moved along a belt into a scanner. The officer asked him to place a metal key in the tray too. His mother showed the officer a bottle of liquid from her bag and followed the instructions she was given. Sam then walked past a detector. It made a sound, so the officer calmly asked him to check his pockets. Sam found another small metal coin and placed it in a tray. After the check, they collected their things and thanked the officer. Sam was glad they had left enough time before their flight.",
    readingAudioUrl: "/audio/papers/051/reading.mp3",
    questions: [
      { question: "Where did Sam and his mother go first?", answer: "To the airport security checkpoint.", studentAnswer: "To the airport cafe.", explanationEn: "They reached the checkpoint early.", explanationZh: "他们先到 security checkpoint。", tag: "Place" },
      { question: "Where did Sam put his small bag?", answer: "In a tray.", studentAnswer: "In his pocket.", explanationEn: "The bag went in a tray on the belt.", explanationZh: "小包放进 tray。", tag: "Detail" },
      { question: "What did his mother show the officer?", answer: "A bottle of liquid.", studentAnswer: "A metal key.", explanationEn: "His mother showed the liquid bottle; Sam handled the key.", explanationZh: "母亲向 officer 展示的是一瓶 liquid。", tag: "People" },
      { question: "Why did the detector make a sound?", answer: "Sam had a metal coin in his pocket.", studentAnswer: "The scanner was broken.", explanationEn: "Sam found a metal coin after the detector sounded.", explanationZh: "Sam 口袋里还有 metal coin。", tag: "Cause" },
      { question: "What did they do after the check?", answer: "They collected their things and thanked the officer.", studentAnswer: "They left their bag behind.", explanationEn: "The last part says they took their belongings and thanked the officer.", explanationZh: "安检后他们取回物品并感谢 officer。", tag: "Sequence" }
    ],
    wordStudy: [
      { word: "security", collocations: ["airport security", "security check", "security officer"], similar: ["safety", "screening"], note: "Security is protection or the people and process that provide it; screening is one checking process." },
      { word: "scanner", collocations: ["bag scanner", "go through a scanner", "scanner image"], similar: ["detector", "camera"], note: "A scanner creates an image or reads an item; a detector notices the presence of something such as metal." },
      { word: "tray", collocations: ["put it in a tray", "plastic tray", "collect the tray"], similar: ["container", "belt"], note: "A tray holds items; a belt moves them along." }
    ],
    blanks: [
      { sentenceBefore: "Sam reached airport", sentenceAfter: "early.", answer: "security", studentAnswer: "liquid", explanationEn: "Airport security is the checking area and process.", explanationZh: "airport security 是机场安检。" },
      { sentenceBefore: "The bag entered a", sentenceAfter: "that checked it.", answer: "scanner", studentAnswer: "tray", explanationEn: "A scanner checks an item; a tray holds it.", explanationZh: "scanner 扫描物品；tray 装物品。" },
      { sentenceBefore: "Sam placed his bag in a", sentenceAfter: ".", answer: "tray", studentAnswer: "detector", explanationEn: "A tray is a shallow container for items.", explanationZh: "tray 是放物品的托盘。" },
      { sentenceBefore: "The tray moved along a", sentenceAfter: ".", answer: "belt", studentAnswer: "scanner", explanationEn: "A moving belt transports the tray.", explanationZh: "belt 传送托盘。" },
      { sentenceBefore: "The key and coin were made of", sentenceAfter: ".", answer: "metal", studentAnswer: "liquid", explanationEn: "Keys and coins can be metal objects.", explanationZh: "钥匙和硬币是 metal 金属物品。" },
      { sentenceBefore: "His mother showed a bottle of", sentenceAfter: "to the officer.", answer: "liquid", studentAnswer: "metal", explanationEn: "Liquid is something that flows, such as water.", explanationZh: "liquid 是液体。" },
      { sentenceBefore: "The", sentenceAfter: "explained the process to Sam.", answer: "officer", studentAnswer: "checkpoint", explanationEn: "An officer is a person working there.", explanationZh: "officer 是工作人员。" },
      { sentenceBefore: "The airport", sentenceAfter: "included checking their bags.", answer: "screening", studentAnswer: "belt", explanationEn: "Screening is the checking process.", explanationZh: "screening 是检查过程。" },
      { sentenceBefore: "They entered the security", sentenceAfter: "before their flight.", answer: "checkpoint", studentAnswer: "detector", explanationEn: "A checkpoint is a place where checks happen.", explanationZh: "checkpoint 是检查站点。" },
      { sentenceBefore: "The", sentenceAfter: "made a sound when Sam passed it.", answer: "detector", studentAnswer: "tray", explanationEn: "A detector can notice metal and make a sound.", explanationZh: "detector 可以探测金属并发声。" }
    ],
    corrections: [
      { prompt: "The scanner carried the tray along the moving line.", answer: "The belt carried the tray along the moving line.", studentAnswer: "The scanner carried the tray along the moving line.", explanationEn: "The belt moves trays; the scanner checks items.", explanationZh: "belt 传送；scanner 检查。", tag: "Confusing equipment" },
      { prompt: "Sam placed the bag inside the officer.", answer: "Sam placed the bag inside the tray.", studentAnswer: "Sam placed the bag inside the officer.", explanationEn: "A tray holds items; an officer is a person.", explanationZh: "tray 放物品；officer 是人。", tag: "Meaning" },
      { prompt: "The liquid coin made the detector sound.", answer: "The metal coin made the detector sound.", studentAnswer: "The liquid coin made the detector sound.", explanationEn: "The coin was metal, not liquid.", explanationZh: "硬币是 metal，不是 liquid。", tag: "Word choice" },
      { prompt: "A checkpoint is the person who explains screening.", answer: "An officer is the person who explains screening.", studentAnswer: "A checkpoint is the person who explains screening.", explanationEn: "An officer is a person; a checkpoint is a place.", explanationZh: "officer 是人；checkpoint 是地点。", tag: "Person versus place" },
      { prompt: "Sam left his bag at the checkpoint after the check.", answer: "Sam collected his bag after the check.", studentAnswer: "Sam left his bag at the checkpoint after the check.", explanationEn: "They collected their things before leaving.", explanationZh: "安检后他们取回了物品。", tag: "Reading evidence" }
    ],
    creativePrompt: "Use five words from today's list to describe a calm airport security check.",
    examples: [
      { en: "The officer showed us where to put the tray.", zh: "工作人员告诉我们托盘放在哪里。" },
      { en: "The belt carried our bags into the scanner.", zh: "传送带把我们的包送进扫描仪。" },
      { en: "Sam found a metal coin after the detector sounded.", zh: "探测器响后，Sam 找到一枚金属硬币。" }
    ]
  },
  {
    id: "052", version: "v52", date: "2026-12-24", topic: "A Ferry Voyage",
    title: "English Daily Vocabulary: A Ferry Voyage",
    words: [
      { word: "ferry", meaning: "渡轮", phonetic: "/ˈferi/" },
      { word: "dock", meaning: "码头；停靠", phonetic: "/dɑːk/" },
      { word: "captain", meaning: "船长", phonetic: "/ˈkæptɪn/" },
      { word: "sail", meaning: "航行；帆", phonetic: "/seɪl/" },
      { word: "deck", meaning: "甲板", phonetic: "/dek/" },
      { word: "anchor", meaning: "锚", phonetic: "/ˈæŋkər/" },
      { word: "port", meaning: "港口", phonetic: "/pɔːrt/" },
      { word: "boat", meaning: "小船", phonetic: "/boʊt/" },
      { word: "seasick", meaning: "晕船的", phonetic: "/ˈsiːsɪk/" },
      { word: "voyage", meaning: "航程", phonetic: "/ˈvɔɪɪdʒ/" }
    ],
    reading: "On Sunday, Ella and her father took a ferry across the bay. They arrived at the dock early and watched a small fishing boat leave the port. When everyone was on board, the captain announced that the ferry was ready to sail. Ella stood on the upper deck with her father and watched the shore grow smaller. She saw an anchor near the front of the ferry, but it stayed in place during the trip. Halfway across, Ella felt a little seasick, so she sat down inside and looked at a fixed point on the wall. Her father stayed beside her. The voyage lasted forty minutes. By the time they reached the other side, Ella felt better and was ready to explore the town.",
    questions: [
      { question: "Where did Ella and her father arrive early?", answer: "At the dock.", studentAnswer: "At the town library.", explanationEn: "They reached the dock before boarding the ferry.", explanationZh: "他们提前到达 dock 码头。", tag: "Place" },
      { question: "What did they watch leave the port?", answer: "A small fishing boat.", studentAnswer: "A large plane.", explanationEn: "The small fishing boat left the port.", explanationZh: "离开 port 的是一艘小 fishing boat。", tag: "Detail" },
      { question: "Who announced that the ferry was ready to sail?", answer: "The captain.", studentAnswer: "Ella.", explanationEn: "The captain made the announcement.", explanationZh: "宣布准备 sail 的是 captain。", tag: "People" },
      { question: "What did Ella do when she felt seasick?", answer: "She sat down inside and looked at a fixed point.", studentAnswer: "She went onto the deck alone.", explanationEn: "Ella went inside and sat down while her father stayed with her.", explanationZh: "Ella 晕船后进船舱坐下，父亲陪着她。", tag: "Sequence" },
      { question: "How long did the voyage last?", answer: "Forty minutes.", studentAnswer: "Four hours.", explanationEn: "The passage gives a forty-minute voyage.", explanationZh: "voyage 持续了四十分钟。", tag: "Time" }
    ],
    wordStudy: [
      { word: "ferry", collocations: ["take a ferry", "ferry across the bay", "ferry terminal"], similar: ["boat", "ship"], note: "A ferry carries people or vehicles on a regular route; boat is a more general word." },
      { word: "port", collocations: ["leave the port", "busy port", "port town"], similar: ["harbour", "dock"], note: "A port is an area where ships arrive and leave; a dock is a particular place where one can stop." },
      { word: "voyage", collocations: ["a short voyage", "sea voyage", "begin a voyage"], similar: ["journey", "sail"], note: "A voyage is a journey by sea; sail is the action of travelling on water." }
    ],
    blanks: [
      { sentenceBefore: "Ella and her father crossed the bay on a", sentenceAfter: ".", answer: "ferry", studentAnswer: "dock", explanationEn: "A ferry carries passengers across water.", explanationZh: "ferry 是载客过水的渡轮。" },
      { sentenceBefore: "They waited at the", sentenceAfter: "before boarding.", answer: "dock", studentAnswer: "deck", explanationEn: "A dock is where a boat stops to load passengers.", explanationZh: "dock 是登船的码头。" },
      { sentenceBefore: "The", sentenceAfter: "announced that the ferry was ready.", answer: "captain", studentAnswer: "anchor", explanationEn: "A captain leads the vessel.", explanationZh: "captain 是船长。" },
      { sentenceBefore: "The ferry was ready to", sentenceAfter: "across the bay.", answer: "sail", studentAnswer: "dock", explanationEn: "Sail means travel on water.", explanationZh: "sail 是在水上航行。" },
      { sentenceBefore: "Ella stood on the upper", sentenceAfter: "and watched the shore.", answer: "deck", studentAnswer: "dock", explanationEn: "A deck is a floor area on a ship.", explanationZh: "deck 是船上的甲板。" },
      { sentenceBefore: "The heavy", sentenceAfter: "stayed in place during the trip.", answer: "anchor", studentAnswer: "captain", explanationEn: "An anchor is used to hold a vessel in place when lowered.", explanationZh: "anchor 是锚；航行时没有放下。" },
      { sentenceBefore: "A fishing boat left the", sentenceAfter: "early.", answer: "port", studentAnswer: "deck", explanationEn: "A port is a place ships arrive and depart.", explanationZh: "port 是船舶进出的港口。" },
      { sentenceBefore: "They saw a small fishing", sentenceAfter: ".", answer: "boat", studentAnswer: "voyage", explanationEn: "A boat is a vessel on water.", explanationZh: "boat 是小船。" },
      { sentenceBefore: "Ella sat down because she felt", sentenceAfter: ".", answer: "seasick", studentAnswer: "sail", explanationEn: "Seasick means feeling unwell on a boat.", explanationZh: "seasick 表示晕船不舒服。" },
      { sentenceBefore: "The sea", sentenceAfter: "lasted forty minutes.", answer: "voyage", studentAnswer: "port", explanationEn: "A voyage is a journey on water.", explanationZh: "voyage 是海上航程。" }
    ],
    corrections: [
      { prompt: "The deck was the place where they boarded from land.", answer: "The dock was the place where they boarded from land.", studentAnswer: "The deck was the place where they boarded from land.", explanationEn: "The dock is on shore; the deck is part of the ferry.", explanationZh: "dock 在岸边；deck 在船上。", tag: "Confusing places" },
      { prompt: "The anchor told passengers they were ready to sail.", answer: "The captain told passengers they were ready to sail.", studentAnswer: "The anchor told passengers they were ready to sail.", explanationEn: "A captain is a person; an anchor is equipment.", explanationZh: "captain 是船长；anchor 是锚。", tag: "Person versus object" },
      { prompt: "Ella and her father travelled across the bay on a dock.", answer: "Ella and her father travelled across the bay on a ferry.", studentAnswer: "Ella and her father travelled across the bay on a dock.", explanationEn: "A ferry moves across water; a dock stays on shore.", explanationZh: "ferry 过海湾；dock 固定在岸边。", tag: "Meaning" },
      { prompt: "Ella felt seasick for the whole voyage and never felt better.", answer: "Ella felt a little seasick halfway across but felt better by the end.", studentAnswer: "Ella felt seasick for the whole voyage and never felt better.", explanationEn: "She improved before the ferry arrived.", explanationZh: "Ella 中途 seasick，抵达时已经好转。", tag: "Reading evidence" },
      { prompt: "The fishing boat left the deck early.", answer: "The fishing boat left the port early.", studentAnswer: "The fishing boat left the deck early.", explanationEn: "A boat leaves a port, not another vessel's deck in this story.", explanationZh: "小船离开的是 port 港口。", tag: "Reading evidence" }
    ],
    creativePrompt: "Use five words from today's list to describe a short trip by ferry.",
    examples: [
      { en: "We waited at the dock before taking the ferry.", zh: "我们在码头等待，然后乘上渡轮。" },
      { en: "The captain told us when the boat would sail.", zh: "船长告诉我们小船何时启航。" },
      { en: "I stood on the deck during the short voyage.", zh: "短暂航程中我站在甲板上。" }
    ]
  },
  {
    id: "053", version: "v53", date: "2026-12-25", topic: "At the Lost Property Office",
    title: "English Daily Vocabulary: At the Lost Property Office",
    words: [
      { word: "wallet", meaning: "钱包", phonetic: "/ˈwɑːlɪt/" },
      { word: "owner", meaning: "主人；所有者", phonetic: "/ˈoʊnər/" },
      { word: "identify", meaning: "认出；确认身份", phonetic: "/aɪˈdentɪfaɪ/" },
      { word: "contact", meaning: "联系", phonetic: "/ˈkɑːntækt/" },
      { word: "belongings", meaning: "随身物品", phonetic: "/bɪˈlɔːŋɪŋz/" },
      { word: "claim", meaning: "认领；声称", phonetic: "/kleɪm/" },
      { word: "valuable", meaning: "贵重的；有价值的", phonetic: "/ˈvæljuəbəl/" },
      { word: "report", meaning: "报告；报失", phonetic: "/rɪˈpɔːrt/" },
      { word: "description", meaning: "描述", phonetic: "/dɪˈskrɪpʃən/" },
      { word: "proof", meaning: "证明；证据", phonetic: "/pruːf/" }
    ],
    reading: "After school, Maya noticed that her wallet was missing. She checked her belongings, then went to the lost property office. She gave the assistant a description: the wallet was green and had a small star on it. The assistant said someone had found a green wallet in the library. Before Maya could claim it, the assistant asked her to identify two things inside it. Maya named her bus card and a photograph of her dog. That was enough proof that she was the owner. The assistant wrote a short report and asked Maya for a phone number so the school could contact her if anything else was found. Maya was pleased to get her wallet back. She decided to keep valuable things in a zipped pocket from then on.",
    questions: [
      { question: "Where did Maya go after checking her belongings?", answer: "To the lost property office.", studentAnswer: "To the bus station.", explanationEn: "She went to the lost property office at school.", explanationZh: "她去的是学校的失物招领处。", tag: "Place" },
      { question: "What did the wallet look like?", answer: "It was green with a small star on it.", studentAnswer: "It was blue with a flower.", explanationEn: "Maya described a green wallet with a star.", explanationZh: "她的 description 是绿色、带一颗小星星。", tag: "Detail" },
      { question: "Where had someone found the wallet?", answer: "In the library.", studentAnswer: "In the classroom.", explanationEn: "The assistant said it had been found in the library.", explanationZh: "钱包是在图书馆被发现的。", tag: "Place" },
      { question: "What did Maya name to prove the wallet was hers?", answer: "Her bus card and a photograph of her dog.", studentAnswer: "Her keys and a ticket.", explanationEn: "She identified two things inside: a bus card and a dog photograph.", explanationZh: "她说出了里面的公交卡和狗的照片，作为 proof。", tag: "Evidence" },
      { question: "How would Maya keep valuable things in future?", answer: "In a zipped pocket.", studentAnswer: "On the library table.", explanationEn: "At the end, she decided to use a zipped pocket.", explanationZh: "最后她决定把贵重物品放进带拉链的口袋。", tag: "Conclusion" }
    ],
    wordStudy: [
      { word: "claim", collocations: ["claim a lost item", "claim your bag", "make a claim"], similar: ["collect", "say something is yours"], note: "Claim means say an item belongs to you and ask for it back; collect only means take it away." },
      { word: "proof", collocations: ["proof of ownership", "show proof", "enough proof"], similar: ["evidence", "description"], note: "Proof supports a claim; a description tells what something looks like but may not prove ownership." },
      { word: "contact", collocations: ["contact a parent", "contact by phone", "contact details"], similar: ["call", "reach"], note: "Contact covers calling, writing, or messaging; call specifically means using a phone or voice." }
    ],
    blanks: [
      { sentenceBefore: "Maya could not find her", sentenceAfter: "after school.", answer: "wallet", studentAnswer: "proof", explanationEn: "A wallet holds small items such as cards.", explanationZh: "wallet 是钱包。" },
      { sentenceBefore: "Maya was the", sentenceAfter: "of the green wallet.", answer: "owner", studentAnswer: "report", explanationEn: "The owner is the person something belongs to.", explanationZh: "owner 是物品的主人。" },
      { sentenceBefore: "She could", sentenceAfter: "two things inside it.", answer: "identify", studentAnswer: "contact", explanationEn: "Identify means recognise or name correctly.", explanationZh: "identify 是辨认出。" },
      { sentenceBefore: "The school could", sentenceAfter: "Maya by phone.", answer: "contact", studentAnswer: "claim", explanationEn: "Contact someone means get in touch with them.", explanationZh: "contact 表示联系。" },
      { sentenceBefore: "She checked her", sentenceAfter: "before asking for help.", answer: "belongings", studentAnswer: "description", explanationEn: "Belongings are personal things you have with you.", explanationZh: "belongings 是随身物品。" },
      { sentenceBefore: "Maya could", sentenceAfter: "the wallet after answering questions.", answer: "claim", studentAnswer: "report", explanationEn: "Claim means ask for your own lost item back.", explanationZh: "claim 在这里是认领。" },
      { sentenceBefore: "She put", sentenceAfter: "things in a zipped pocket.", answer: "valuable", studentAnswer: "owner", explanationEn: "Valuable describes things worth protecting.", explanationZh: "valuable 表示贵重的。" },
      { sentenceBefore: "The assistant wrote a short", sentenceAfter: "about the case.", answer: "report", studentAnswer: "wallet", explanationEn: "A report is a written account of what happened.", explanationZh: "report 是记录情况的报告。" },
      { sentenceBefore: "She gave a", sentenceAfter: "of the wallet's colour and star.", answer: "description", studentAnswer: "proof", explanationEn: "A description tells what an item looks like.", explanationZh: "description 是外观描述。" },
      { sentenceBefore: "Naming the items inside gave", sentenceAfter: "of ownership.", answer: "proof", studentAnswer: "contact", explanationEn: "Proof is evidence supporting ownership.", explanationZh: "proof 是所有权的证明。" }
    ],
    corrections: [
      { prompt: "Maya was the report of the wallet.", answer: "Maya was the owner of the wallet.", studentAnswer: "Maya was the report of the wallet.", explanationEn: "A person can be the owner of an item; a report is a written account.", explanationZh: "人是 owner；report 是报告。", tag: "Person or document" },
      { prompt: "The wallet's colour was its proof.", answer: "The wallet's colour was part of its description.", studentAnswer: "The wallet's colour was its proof.", explanationEn: "Colour describes appearance; it does not alone prove ownership.", explanationZh: "颜色属于 description，单凭颜色不足以证明所有权。", tag: "Description or evidence" },
      { prompt: "Maya contacted the wallet after answering questions.", answer: "Maya claimed the wallet after answering questions.", studentAnswer: "Maya contacted the wallet after answering questions.", explanationEn: "You claim a lost item; you contact a person.", explanationZh: "认领物品用 claim；联系他人用 contact。", tag: "Collocation" },
      { prompt: "The assistant found the wallet in the bus station.", answer: "The wallet had been found in the library.", studentAnswer: "The assistant found the wallet in the bus station.", explanationEn: "The passage says someone found it in the library.", explanationZh: "原文说有人在图书馆找到钱包。", tag: "Reading evidence" },
      { prompt: "Maya decided to leave valuable things on a table.", answer: "Maya decided to keep valuable things in a zipped pocket.", studentAnswer: "Maya decided to leave valuable things on a table.", explanationEn: "Her new plan was to use a zipped pocket.", explanationZh: "她决定把贵重物品放在带拉链的口袋里。", tag: "Reading evidence" }
    ],
    creativePrompt: "Use five words from today's list to describe returning a lost item to its owner.",
    examples: [
      { en: "I gave the assistant a description of my wallet.", zh: "我向工作人员描述了我的钱包。" },
      { en: "The bus card was proof that I was the owner.", zh: "公交卡证明我是主人。" },
      { en: "Please contact the office before you claim your belongings.", zh: "认领随身物品前，请先联系办公室。" }
    ]
  },
  {
    id: "054", version: "v54", date: "2026-12-27", topic: "Caring for a New Pet",
    title: "English Daily Vocabulary: Caring for a New Pet",
    words: [
      { word: "animal", meaning: "动物", phonetic: "/ˈænɪməl/" },
      { word: "adopt", meaning: "领养", phonetic: "/əˈdɑːpt/" },
      { word: "vet", meaning: "兽医", phonetic: "/vet/" },
      { word: "cage", meaning: "笼子", phonetic: "/keɪdʒ/" },
      { word: "fur", meaning: "皮毛", phonetic: "/fɜːr/" },
      { word: "leash", meaning: "牵引绳", phonetic: "/liːʃ/" },
      { word: "puppy", meaning: "小狗", phonetic: "/ˈpʌpi/" },
      { word: "kitten", meaning: "小猫", phonetic: "/ˈkɪtən/" },
      { word: "gentle", meaning: "温柔的；轻柔的", phonetic: "/ˈdʒentəl/" },
      { word: "care", meaning: "照顾；关心", phonetic: "/ker/" }
    ],
    reading: "On Saturday, Leo visited an animal centre with his mother. He wanted to adopt a pet, but first he learnt what each animal needed. A kitten with soft fur was sleeping in a large cage. Nearby, a lively puppy was playing with a toy. A worker explained that the puppy needed daily walks, gentle handling, and regular visits to a vet. Leo chose the puppy because his family had time to care for it. Before they left, the worker showed him how to attach a leash without pulling too hard. At home, Leo made a quiet place for the puppy to rest. He knew a pet was not just a new friend; it was a responsibility every day.",
    questions: [
      { question: "Where did Leo go on Saturday?", answer: "To an animal centre.", studentAnswer: "To a pet shop.", explanationEn: "The passage begins at an animal centre.", explanationZh: "短文开头说 Leo 去了动物中心。", tag: "Place" },
      { question: "Which animal was sleeping in a cage?", answer: "A kitten.", studentAnswer: "A puppy.", explanationEn: "The kitten was asleep in the cage; the puppy was playing.", explanationZh: "在 cage 里睡觉的是 kitten，不是 puppy。", tag: "Detail" },
      { question: "What did the worker say the puppy needed?", answer: "Daily walks, gentle handling, and regular vet visits.", studentAnswer: "Only a toy.", explanationEn: "The worker listed three ongoing needs, not just a toy.", explanationZh: "工作人员提到每天散步、温柔对待和定期看兽医。", tag: "List" },
      { question: "Why did Leo choose the puppy?", answer: "His family had time to care for it.", studentAnswer: "Its fur was the softest.", explanationEn: "Leo chose it because his family could give it time and care.", explanationZh: "他家有时间照顾小狗，这是选择的原因。", tag: "Reason" },
      { question: "What did Leo make at home?", answer: "A quiet place for the puppy to rest.", studentAnswer: "A new cage for the kitten.", explanationEn: "He prepared a resting place for the puppy.", explanationZh: "他在家给小狗准备了安静的休息处。", tag: "Sequence" }
    ],
    wordStudy: [
      { word: "adopt", collocations: ["adopt a pet", "adopt a puppy", "adopt an animal"], similar: ["buy", "take home"], note: "Adopt means take responsibility for an animal and give it a home; buy focuses on paying for it." },
      { word: "care", collocations: ["care for a pet", "take care of a kitten", "daily care"], similar: ["look after", "worry"], note: "Care for means look after; care about means feel that something matters." },
      { word: "gentle", collocations: ["be gentle with animals", "a gentle touch", "gentle handling"], similar: ["kind", "soft"], note: "Gentle describes careful, soft behaviour; soft can describe fur or other textures." }
    ],
    blanks: [
      { sentenceBefore: "Leo visited an", sentenceAfter: "centre with his mother.", answer: "animal", studentAnswer: "cage", explanationEn: "An animal centre looks after animals.", explanationZh: "animal centre 是动物中心。" },
      { sentenceBefore: "He wanted to", sentenceAfter: "a pet and give it a home.", answer: "adopt", studentAnswer: "vet", explanationEn: "Adopt means take an animal home to care for it.", explanationZh: "adopt 是领养。" },
      { sentenceBefore: "The puppy would need regular visits to a", sentenceAfter: ".", answer: "vet", studentAnswer: "leash", explanationEn: "A vet is a doctor for animals.", explanationZh: "vet 是兽医。" },
      { sentenceBefore: "The kitten slept in a large", sentenceAfter: ".", answer: "cage", studentAnswer: "fur", explanationEn: "A cage is an enclosed space for an animal.", explanationZh: "cage 是笼子。" },
      { sentenceBefore: "The kitten had soft", sentenceAfter: ".", answer: "fur", studentAnswer: "care", explanationEn: "Fur is the hair covering many animals.", explanationZh: "fur 是动物的皮毛。" },
      { sentenceBefore: "Leo learnt how to attach a", sentenceAfter: "before walking the puppy.", answer: "leash", studentAnswer: "cage", explanationEn: "A leash helps someone walk a dog safely.", explanationZh: "leash 是牵引绳。" },
      { sentenceBefore: "The lively", sentenceAfter: "played with a toy.", answer: "puppy", studentAnswer: "kitten", explanationEn: "The young dog was playing; the young cat was sleeping.", explanationZh: "玩玩具的是 puppy 小狗。" },
      { sentenceBefore: "A", sentenceAfter: "was sleeping nearby.", answer: "kitten", studentAnswer: "puppy", explanationEn: "A kitten is a young cat.", explanationZh: "kitten 是小猫。" },
      { sentenceBefore: "The worker asked Leo to be", sentenceAfter: "with the puppy.", answer: "gentle", studentAnswer: "fur", explanationEn: "Gentle means careful and not rough.", explanationZh: "gentle 表示温柔的。" },
      { sentenceBefore: "His family had time to", sentenceAfter: "for a pet.", answer: "care", studentAnswer: "adopt", explanationEn: "Care for means look after.", explanationZh: "care for 表示照顾。" }
    ],
    corrections: [
      { prompt: "Leo visited a vet centre to choose a pet.", answer: "Leo visited an animal centre to choose a pet.", studentAnswer: "Leo visited a vet centre to choose a pet.", explanationEn: "The place was an animal centre; a vet treats animals.", explanationZh: "地点是 animal centre；vet 是兽医。", tag: "Place or person" },
      { prompt: "The puppy slept in the cage while the kitten played.", answer: "The kitten slept in the cage while the puppy played.", studentAnswer: "The puppy slept in the cage while the kitten played.", explanationEn: "The passage gives the opposite arrangement.", explanationZh: "睡觉的是 kitten，玩耍的是 puppy。", tag: "Reading evidence" },
      { prompt: "Leo used a fur to walk the puppy.", answer: "Leo used a leash to walk the puppy.", studentAnswer: "Leo used a fur to walk the puppy.", explanationEn: "A leash is used for walking a dog; fur covers its body.", explanationZh: "遛狗用 leash；fur 是皮毛。", tag: "Meaning" },
      { prompt: "Leo's family had no time to care for a pet.", answer: "Leo's family had time to care for a pet.", studentAnswer: "Leo's family had no time to care for a pet.", explanationEn: "Their available time was why Leo chose the puppy.", explanationZh: "家人有时间照顾宠物，所以 Leo 选择了小狗。", tag: "Reading evidence" },
      { prompt: "Be gentle for the puppy.", answer: "Be gentle with the puppy.", studentAnswer: "Be gentle for the puppy.", explanationEn: "The usual pattern is be gentle with someone or something.", explanationZh: "固定搭配是 be gentle with。", tag: "Collocation" }
    ],
    creativePrompt: "Use five words from today's list to describe how you would care for a new pet.",
    examples: [
      { en: "We decided to adopt a puppy from an animal centre.", zh: "我们决定从动物中心领养一只小狗。" },
      { en: "Be gentle with the kitten when you touch its fur.", zh: "摸小猫的皮毛时要轻柔。" },
      { en: "A vet can help us learn how to care for the puppy.", zh: "兽医可以帮助我们学习如何照顾小狗。" }
    ]
  },
  {
    id: "055", version: "v55", date: "2026-12-28", topic: "Welcoming a New Classmate",
    title: "English Daily Vocabulary: Welcoming a New Classmate",
    words: [
      { word: "classmate", meaning: "同班同学", phonetic: "/ˈklæsmeɪt/" },
      { word: "introduce", meaning: "介绍", phonetic: "/ˌɪntrəˈduːs/" },
      { word: "welcome", meaning: "欢迎", phonetic: "/ˈwelkəm/" },
      { word: "shy", meaning: "害羞的", phonetic: "/ʃaɪ/" },
      { word: "confident", meaning: "自信的", phonetic: "/ˈkɑːnfɪdənt/" },
      { word: "partner", meaning: "搭档", phonetic: "/ˈpɑːrtnər/" },
      { word: "invite", meaning: "邀请", phonetic: "/ɪnˈvaɪt/" },
      { word: "include", meaning: "把……包括在内", phonetic: "/ɪnˈkluːd/" },
      { word: "friendly", meaning: "友好的", phonetic: "/ˈfrendli/" },
      { word: "friendship", meaning: "友谊", phonetic: "/ˈfrendʃɪp/" }
    ],
    reading: "A new classmate called Omar joined Lily's class on Monday. Their teacher asked Lily to introduce herself and show him the classroom. Omar seemed shy and spoke very quietly. Lily gave him a friendly welcome and asked him to be her partner in a science activity. At lunch, she invited him to sit with her group. One student was making plans for a game, so Lily reminded the group to include Omar too. He smiled and offered an idea for the game. By Friday, Omar felt more confident about speaking in class. Lily was glad that one small invitation had helped a new friendship begin.",
    questions: [
      { question: "Who joined Lily's class on Monday?", answer: "Omar.", studentAnswer: "A new teacher.", explanationEn: "Omar was the new classmate.", explanationZh: "周一加入班级的新同学是 Omar。", tag: "People" },
      { question: "How did Omar seem at first?", answer: "Shy; he spoke very quietly.", studentAnswer: "Very confident and loud.", explanationEn: "The passage says he was shy and quiet.", explanationZh: "起初他很 shy，说话很轻。", tag: "Character" },
      { question: "What did Lily ask Omar to do in science?", answer: "Be her partner.", studentAnswer: "Work alone.", explanationEn: "She invited him to be her science partner.", explanationZh: "Lily 请他做科学活动的 partner。", tag: "Detail" },
      { question: "What did Lily remind the group to do?", answer: "Include Omar in the game.", studentAnswer: "Leave Omar out of the game.", explanationEn: "Lily wanted the group to include him.", explanationZh: "Lily 提醒大家也让 Omar 参加游戏。", tag: "Action" },
      { question: "How did Omar feel by Friday?", answer: "More confident about speaking in class.", studentAnswer: "Too shy to come to school.", explanationEn: "He became more confident during the week.", explanationZh: "到周五，他在课堂发言时更有信心。", tag: "Change" }
    ],
    wordStudy: [
      { word: "invite", collocations: ["invite someone to lunch", "invite a friend to play", "invite someone to join"], similar: ["ask", "include"], note: "Invite means ask someone to come or take part; include means make sure they are part of the group." },
      { word: "confident", collocations: ["feel confident", "be confident about speaking", "become more confident"], similar: ["sure", "shy"], note: "Confident means believing you can do something; shy means uneasy with other people." },
      { word: "friendship", collocations: ["begin a friendship", "a close friendship", "build a friendship"], similar: ["friend", "relationship"], note: "Friendship names the relationship; a friend is a person." }
    ],
    blanks: [
      { sentenceBefore: "Omar was a new", sentenceAfter: "in Lily's class.", answer: "classmate", studentAnswer: "friendship", explanationEn: "A classmate is a student in the same class.", explanationZh: "classmate 是同班同学。" },
      { sentenceBefore: "The teacher asked Lily to", sentenceAfter: "herself.", answer: "introduce", studentAnswer: "include", explanationEn: "Introduce yourself means tell someone who you are.", explanationZh: "introduce yourself 是自我介绍。" },
      { sentenceBefore: "Lily gave Omar a warm", sentenceAfter: ".", answer: "welcome", studentAnswer: "partner", explanationEn: "A welcome is a friendly greeting.", explanationZh: "welcome 是欢迎。" },
      { sentenceBefore: "Omar was", sentenceAfter: "and spoke quietly at first.", answer: "shy", studentAnswer: "confident", explanationEn: "Shy describes his early quiet behaviour.", explanationZh: "一开始 Omar 很害羞。" },
      { sentenceBefore: "By Friday, Omar felt more", sentenceAfter: ".", answer: "confident", studentAnswer: "shy", explanationEn: "He felt more able to speak in class.", explanationZh: "周五他更自信了。" },
      { sentenceBefore: "Omar became Lily's science", sentenceAfter: ".", answer: "partner", studentAnswer: "classmate", explanationEn: "A partner works with you on an activity.", explanationZh: "partner 是活动搭档。" },
      { sentenceBefore: "Lily decided to", sentenceAfter: "Omar to sit with her group.", answer: "invite", studentAnswer: "friendship", explanationEn: "Invite someone to do something is the right pattern.", explanationZh: "invite someone to do something 表示邀请。" },
      { sentenceBefore: "The group should", sentenceAfter: "Omar in its game.", answer: "include", studentAnswer: "introduce", explanationEn: "Include means make him part of the game.", explanationZh: "include 是把他也纳入游戏。" },
      { sentenceBefore: "Lily gave Omar a", sentenceAfter: "smile.", answer: "friendly", studentAnswer: "friendship", explanationEn: "Friendly is an adjective describing the smile.", explanationZh: "friendly 是形容词，修饰 smile。" },
      { sentenceBefore: "Their new", sentenceAfter: "began with a small invitation.", answer: "friendship", studentAnswer: "friendly", explanationEn: "Friendship is a noun naming the relationship.", explanationZh: "friendship 是名词，表示友谊。" }
    ],
    corrections: [
      { prompt: "Omar was a new friendship in Lily's class.", answer: "Omar was a new classmate in Lily's class.", studentAnswer: "Omar was a new friendship in Lily's class.", explanationEn: "A classmate is a person; friendship is a relationship.", explanationZh: "classmate 指人；friendship 指关系。", tag: "Person or relationship" },
      { prompt: "Lily invited Omar sit with her group.", answer: "Lily invited Omar to sit with her group.", studentAnswer: "Lily invited Omar sit with her group.", explanationEn: "Use invite someone to do something.", explanationZh: "搭配是 invite someone to do something。", tag: "Grammar" },
      { prompt: "Omar was confident and loud on his first day.", answer: "Omar was shy and quiet on his first day.", studentAnswer: "Omar was confident and loud on his first day.", explanationEn: "He became more confident later, not on day one.", explanationZh: "第一天他害羞安静，后来才更自信。", tag: "Reading evidence" },
      { prompt: "Lily asked the group to leave Omar out.", answer: "Lily asked the group to include Omar.", studentAnswer: "Lily asked the group to leave Omar out.", explanationEn: "She wanted Omar to join the game.", explanationZh: "Lily 希望大家让 Omar 一起玩。", tag: "Reading evidence" },
      { prompt: "Lily gave Omar a friendship smile.", answer: "Lily gave Omar a friendly smile.", studentAnswer: "Lily gave Omar a friendship smile.", explanationEn: "Friendly is the adjective before smile; friendship is a noun.", explanationZh: "修饰 smile 要用形容词 friendly。", tag: "Word form" }
    ],
    creativePrompt: "Use five words from today's list to describe welcoming a new classmate.",
    examples: [
      { en: "I introduced myself to our new classmate.", zh: "我向新同学做了自我介绍。" },
      { en: "We invited her to be our partner in the game.", zh: "我们邀请她做游戏搭档。" },
      { en: "A friendly welcome can begin a friendship.", zh: "友好的欢迎可以开启一段友谊。" }
    ]
  },
  {
    id: "056", version: "v56", date: "2026-12-29", topic: "Staying Safe Online",
    title: "English Daily Vocabulary: Staying Safe Online",
    words: [
      { word: "password", meaning: "密码", phonetic: "/ˈpæswɜːrd/" },
      { word: "account", meaning: "账户", phonetic: "/əˈkaʊnt/" },
      { word: "privacy", meaning: "隐私", phonetic: "/ˈpraɪvəsi/" },
      { word: "link", meaning: "链接", phonetic: "/lɪŋk/" },
      { word: "click", meaning: "点击", phonetic: "/klɪk/" },
      { word: "stranger", meaning: "陌生人", phonetic: "/ˈstreɪndʒər/" },
      { word: "personal", meaning: "个人的；私人的", phonetic: "/ˈpɜːrsənəl/" },
      { word: "share", meaning: "分享", phonetic: "/ʃer/" },
      { word: "secure", meaning: "安全的；保护好", phonetic: "/sɪˈkjʊr/" },
      { word: "information", meaning: "信息", phonetic: "/ˌɪnfərˈmeɪʃən/" }
    ],
    reading: "During a computer lesson, Maya learnt how to keep her school account secure. Her teacher reminded the class not to share a password with friends. Later, Maya saw a message from a stranger asking for personal information. It included a link and said she should click it quickly to win a prize. Maya did not open the link or reply. Instead, she told her teacher. The teacher explained that privacy matters online and that a surprising message should be checked with a trusted adult. Together they reported the message and changed the account settings. Maya felt pleased that she had stopped to think before acting.",
    questions: [
      { question: "What did Maya learn to keep secure?", answer: "Her school account.", studentAnswer: "Her lunch box.", explanationEn: "The lesson was about keeping a school account secure.", explanationZh: "课堂讨论的是保护学校 account。", tag: "Main idea" },
      { question: "What should students not share with friends?", answer: "A password.", studentAnswer: "A school book.", explanationEn: "The teacher specifically warned against sharing passwords.", explanationZh: "老师提醒大家不要分享 password。", tag: "Detail" },
      { question: "Who sent Maya the message?", answer: "A stranger.", studentAnswer: "Her teacher.", explanationEn: "The message came from a stranger, not a trusted adult.", explanationZh: "消息来自陌生人 stranger。", tag: "People" },
      { question: "Did Maya click the link?", answer: "No. She told her teacher instead.", studentAnswer: "Yes, she clicked it immediately.", explanationEn: "Maya neither opened the link nor replied.", explanationZh: "她没有点击 link，也没有回复，而是告诉老师。", tag: "Action" },
      { question: "What did they do after speaking to the teacher?", answer: "They reported the message and changed the account settings.", studentAnswer: "They sent the stranger more information.", explanationEn: "They reported it and changed settings together.", explanationZh: "他们一起举报消息并修改账户设置。", tag: "Sequence" }
    ],
    wordStudy: [
      { word: "share", collocations: ["share a photo", "share information", "share a password"], similar: ["send", "keep private"], note: "Share means let others have or see something. A password should be kept private, not shared." },
      { word: "personal", collocations: ["personal information", "personal details", "personal account"], similar: ["private", "public"], note: "Personal information concerns a particular person; public information is meant for everyone." },
      { word: "secure", collocations: ["keep an account secure", "secure password", "secure website"], similar: ["safe", "protected"], note: "Secure means protected from unwanted access. Safe is broader and can describe people, places, or actions." }
    ],
    blanks: [
      { sentenceBefore: "Do not tell anyone your", sentenceAfter: ".", answer: "password", studentAnswer: "link", explanationEn: "A password is the secret used to access an account.", explanationZh: "password 是账户密码。" },
      { sentenceBefore: "Maya used her school", sentenceAfter: "in the computer lesson.", answer: "account", studentAnswer: "stranger", explanationEn: "An account is a user's online space or login.", explanationZh: "account 是账户。" },
      { sentenceBefore: "The teacher said online", sentenceAfter: "matters.", answer: "privacy", studentAnswer: "click", explanationEn: "Privacy means control over personal information.", explanationZh: "privacy 是隐私。" },
      { sentenceBefore: "The strange message contained a", sentenceAfter: ".", answer: "link", studentAnswer: "password", explanationEn: "A link can take you to another page.", explanationZh: "link 是链接。" },
      { sentenceBefore: "Maya chose not to", sentenceAfter: "the link.", answer: "click", studentAnswer: "share", explanationEn: "Click means select a link or button.", explanationZh: "click 是点击。" },
      { sentenceBefore: "The message came from a", sentenceAfter: ".", answer: "stranger", studentAnswer: "account", explanationEn: "A stranger is someone Maya did not know.", explanationZh: "stranger 是陌生人。" },
      { sentenceBefore: "She did not give out", sentenceAfter: "details.", answer: "personal", studentAnswer: "secure", explanationEn: "Personal details are about an individual.", explanationZh: "personal details 是个人资料。" },
      { sentenceBefore: "Students should not", sentenceAfter: "their passwords.", answer: "share", studentAnswer: "secure", explanationEn: "Share means let another person know it.", explanationZh: "share 表示分享；密码不应随意分享。" },
      { sentenceBefore: "The class learnt to keep accounts", sentenceAfter: ".", answer: "secure", studentAnswer: "personal", explanationEn: "Keep an account secure means protect it.", explanationZh: "keep an account secure 表示保护账户安全。" },
      { sentenceBefore: "The stranger asked for personal", sentenceAfter: ".", answer: "information", studentAnswer: "privacy", explanationEn: "Information means facts or details.", explanationZh: "information 是信息。" }
    ],
    corrections: [
      { prompt: "Maya shared her password with the stranger.", answer: "Maya did not share her password with the stranger.", studentAnswer: "Maya shared her password with the stranger.", explanationEn: "The teacher warned against sharing passwords, and Maya did not reply.", explanationZh: "老师提醒不要分享密码；Maya 也没有回复。", tag: "Reading evidence" },
      { prompt: "Maya clicked the link to win a prize.", answer: "Maya did not click the link.", studentAnswer: "Maya clicked the link to win a prize.", explanationEn: "She stopped and spoke to her teacher instead.", explanationZh: "她没有点击链接，而是告诉老师。", tag: "Reading evidence" },
      { prompt: "The message came from her teacher.", answer: "The message came from a stranger.", studentAnswer: "The message came from her teacher.", explanationEn: "The sender was a stranger.", explanationZh: "发消息的是 stranger 陌生人。", tag: "Reading evidence" },
      { prompt: "Keep your account privacy.", answer: "Keep your account secure.", studentAnswer: "Keep your account privacy.", explanationEn: "Secure is an adjective; privacy is a noun.", explanationZh: "这里要用形容词 secure；privacy 是名词。", tag: "Word form" },
      { prompt: "The stranger asked for person information.", answer: "The stranger asked for personal information.", studentAnswer: "The stranger asked for person information.", explanationEn: "Personal is the adjective before information.", explanationZh: "修饰 information 要用 personal。", tag: "Word form" }
    ],
    creativePrompt: "Use five words from today's list to explain what you would do with a surprising online message.",
    examples: [
      { en: "I keep my account secure with a private password.", zh: "我用不公开的密码保护账户。" },
      { en: "I did not click the link from a stranger.", zh: "我没有点击陌生人发来的链接。" },
      { en: "I asked a trusted adult before sharing personal information.", zh: "分享个人信息前，我先问了信任的大人。" }
    ]
  }
];

export function getPaper(id: string) {
  return papers.find((paper) => paper.id === id);
}

export function getNextPaperId(id: string) {
  const index = papers.findIndex((paper) => paper.id === id);
  return papers[index + 1]?.id;
}

export function getPreviousPaperId(id: string) {
  const index = papers.findIndex((paper) => paper.id === id);
  return papers[index - 1]?.id;
}
