/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mic2, 
  Star, 
  Droplets, 
  ChevronLeft, 
  ChevronRight, 
  BookOpen, 
  Volume2, 
  Cloud,
  Puzzle,
  Sparkles,
  Heart
} from 'lucide-react';

// --- Types ---
interface DialogueLine {
  order: number;
  english: string;
  chinese: string;
  phonetic: string;
}

// --- Data ---
const DIALOGUES: DialogueLine[] = [
  { order: 1, english: "How do you do?", chinese: "你好！", phonetic: "haʊ duː juː duː" },
  { order: 2, english: "I'm the King.", chinese: "我是国王。", phonetic: "aɪm ðə kɪŋ" },
  { order: 3, english: "I'm the King of Gondoland.", chinese: "我是贡多兰的国王。", phonetic: "aɪm ðə kɪŋ ɒv ˈɡɒndəlænd" },
  { order: 4, english: "I'm the Queen.", chinese: "我是王后。", phonetic: "aɪm ðə kwiːn" },
  { order: 5, english: "Good night.", chinese: "晚安。", phonetic: "ɡʊd naɪt" },
  { order: 6, english: "Hello.", chinese: "你好。", phonetic: "həˈləʊ" },
  { order: 7, english: "I'm Princess Sylvia.", chinese: "我是西尔维娅公主。", phonetic: "aɪm ˌprɪnˈses ˈsɪlviə" },
  { order: 8, english: "I'm Bob.", chinese: "我是鲍勃。", phonetic: "aɪm bɒb" },
  { order: 9, english: "I'm the gardener.", chinese: "我是园丁。", phonetic: "aɪm ðə ˈɡɑːdnə" },
  { order: 10, english: "I'm Corvax.", chinese: "我是科瓦克斯。", phonetic: "aɪm ˈkɔːvæks" },
  { order: 11, english: "Thank you, Corvax.", chinese: "谢谢你，科瓦克斯。", phonetic: "θæŋk juː ˈkɔːvæks" },
  { order: 12, english: "Hi!", chinese: "嗨！", phonetic: "haɪ" },
  { order: 13, english: "I'm Muzzy.", chinese: "我是马齐。", phonetic: "aɪm ˈmʌzi" },
  { order: 14, english: "Big Muzzy.", chinese: "大块头马齐。", phonetic: "bɪɡ ˈmʌzi" },
  { order: 15, english: "Good morning.", chinese: "早上好。", phonetic: "ɡʊd ˈmɔːnɪŋ" },
  { order: 16, english: "Good afternoon.", chinese: "下午好。", phonetic: "ɡʊd ˌɑːftəˈnuːn" },
  { order: 17, english: "Good evening.", chinese: "晚上好。", phonetic: "ɡʊd ˈiːvnɪŋ" },
  { order: 18, english: "I'm strong.", chinese: "我很强壮。", phonetic: "aɪm strɒŋ" },
  { order: 19, english: "I'm fat.", chinese: "我胖胖的。", phonetic: "aɪm fæt" },
  { order: 20, english: "I'm beautiful.", chinese: "我很漂亮。", phonetic: "aɪm ˈbjuːtɪfl" },
  { order: 21, english: "I'm clever.", chinese: "我很聪明。", phonetic: "aɪm ˈklevə" },
  { order: 22, english: "I'm brave.", chinese: "我很勇敢。", phonetic: "aɪm breɪv" },
  { order: 23, english: "You're strong.", chinese: "你很强壮。", phonetic: "jʊə strɒŋ" },
  { order: 24, english: "Yes, I am.", chinese: "是的，我是。", phonetic: "jes aɪ æm" },
  { order: 25, english: "You're fat.", chinese: "你胖胖的。", phonetic: "jʊə fæt" },
  { order: 26, english: "She's beautiful.", chinese: "她很漂亮。", phonetic: "ʃiːz ˈbjuːtɪfl" },
  { order: 27, english: "He's brave.", chinese: "他很勇敢。", phonetic: "hiːz breɪv" },
  { order: 28, english: "He's clever.", chinese: "他很聪明。", phonetic: "hiːz ˈklevə" },
  { order: 29, english: "No, no!", chinese: "不，不！", phonetic: "nəʊ nəʊ" },
  { order: 30, english: "I'm big.", chinese: "很大。", phonetic: "aɪm bɪɡ" },
  { order: 31, english: "Big.", chinese: "大。", phonetic: "bɪɡ" },
  { order: 32, english: "Small.", chinese: "小。", phonetic: "smɔːl" },
  { order: 33, english: "I've got a bag.", chinese: "我有一个包。", phonetic: "aɪv ɡɒt ə bæɡ" },
  { order: 34, english: "A big bag.", chinese: "一个大包。", phonetic: "ə bɪɡ bæɡ" },
  { order: 35, english: "I've got a map.", chinese: "我有一张地图。", phonetic: "aɪv ɡɒt ə mæp" },
  { order: 36, english: "I've got a hamburger.", chinese: "我有一个汉堡。", phonetic: "aɪv ɡɒt ə ˈhæmbɜːɡə" },
  { order: 37, english: "I've got a bike.", chinese: "我有一辆自行车。", phonetic: "aɪv ɡɒt ə baɪk" },
  { order: 38, english: "A motorcycle.", chinese: "一辆摩托车。", phonetic: "ə ˈməʊtəsaɪkl" },
  { order: 39, english: "I've got a computer.", chinese: "我有一台电脑。", phonetic: "aɪv ɡɒt ə kəmˈpjuːtə" },
  { order: 40, english: "I've got a garden.", chinese: "我有一个花园。", phonetic: "aɪv ɡɒt ə ˈɡɑːdn" },
  { order: 41, english: "Look!", chinese: "看！", phonetic: "lʊk" },
  { order: 42, english: "I've got plums.", chinese: "我有李子。", phonetic: "aɪv ɡɒt plʌmz" },
  { order: 43, english: "I've got peaches.", chinese: "我有桃子。", phonetic: "aɪv ɡɒt ˈpiːtʃɪz" },
  { order: 44, english: "I've got grapes.", chinese: "我有葡萄。", phonetic: "aɪv ɡɒt ɡreɪps" },
  { order: 45, english: "I like plums.", chinese: "我喜欢李子。", phonetic: "aɪ laɪk plʌmz" },
  { order: 46, english: "I like peaches.", chinese: "我喜欢桃子。", phonetic: "aɪ laɪk ˈpiːtʃɪz" },
  { order: 47, english: "I like grapes.", chinese: "我喜欢葡萄。", phonetic: "aɪ laɪk ɡreɪps" },
  { order: 48, english: "And I like grapes.", chinese: "我也喜欢葡萄。", phonetic: "ænd aɪ laɪk ɡreɪps" },
  { order: 49, english: "Hello, Mommy.", chinese: "你好，妈妈。", phonetic: "həˈləʊ ˈmʌmi" },
  { order: 50, english: "Hello, Daddy.", chinese: "你好，爸爸。", phonetic: "həˈləʊ ˈdædi" },
  { order: 51, english: "Can I have a peach, please?", chinese: "请问我能吃一个桃子吗？", phonetic: "kæn aɪ hæv ə piːtʃ pliːz" },
  { order: 52, english: "I like hamburgers.", chinese: "我喜欢汉堡。", phonetic: "aɪ laɪk ˈhæmbɜːɡəz" },
  { order: 53, english: "Can I have a hamburger, please?", chinese: "请问我能吃一个汉堡吗？", phonetic: "kæn aɪ hæv ə ˈhæmbɜːɡə pliːz" },
  { order: 54, english: "Here you are.", chinese: "给你。", phonetic: "hɪə juː ɑː" },
  { order: 55, english: "Thank you.", chinese: "谢谢你。", phonetic: "θæŋk juː" },
  { order: 56, english: "Can I have a salad, please?", chinese: "请问我能吃一份沙拉吗？", phonetic: "kæn aɪ hæv ə ˈsæləd pliːz" },
  { order: 57, english: "Can I have a drink, please?", chinese: "请问我能喝一杯饮料吗？", phonetic: "kæn aɪ hæv ə drɪŋk pliːz" },
  { order: 58, english: "Can I have an ice-cream, please?", chinese: "请问我能吃一个冰淇淋吗？", phonetic: "kæn aɪ hæv ən ˈaɪskriːm pliːz" },
  { order: 59, english: "Can I get cleaned up, please?", chinese: "请问我能清理一下吗？", phonetic: "kæn aɪ ɡet kliːnd ʌp pliːz" },
  { order: 60, english: "Can I have a plum and some grapes, please?", chinese: "请问我能吃一个李子和一些葡萄吗？", phonetic: "kæn aɪ hæv ə plʌm ænd səm ɡreɪps pliːz" },
  { order: 61, english: "Yes.", chinese: "好的。", phonetic: "jes" },
  { order: 62, english: "A plum and some grapes!", chinese: "一个李子和一些葡萄！", phonetic: "ə plʌm ænd səm ɡreɪps" },
  { order: 63, english: "A plum, a peach, a grape.", chinese: "一个李子，一个桃子，一颗葡萄。", phonetic: "ə plʌm ə piːtʃ ə ɡreɪp" },
  { order: 64, english: "A plum, a peach, some grapes.", chinese: "一个李子，一个桃子，一些葡萄。", phonetic: "ə plʌm ə piːtʃ səm ɡreɪps" },
  { order: 65, english: "Three plums!", chinese: "三个李子！", phonetic: "θriː plʌmz" },
  { order: 66, english: "Jackpot!", chinese: "中大奖啦！", phonetic: "ˈdʒækpɒt" },
  { order: 67, english: "Plums!", chinese: "李子！", phonetic: "plʌmz" },
  { order: 68, english: "Bob!", chinese: "鲍勃！", phonetic: "bɒb" },
  { order: 69, english: "Yes?", chinese: "嗯？", phonetic: "jes" },
  { order: 70, english: "Trees!", chinese: "树！", phonetic: "triːz" },
  { order: 71, english: "Trees?", chinese: "树？", phonetic: "triːz" },
  { order: 72, english: "How many trees?", chinese: "有多少棵树？", phonetic: "haʊ ˈmeni triːz" },
  { order: 73, english: "Count!", chinese: "数一数！", phonetic: "kaʊnt" },
  { order: 74, english: "One, two, three, four, five, six, seven, eight, nine, ten.", chinese: "一、二、三、四、五、六、七、八、九、十。", phonetic: "wʌn tuː θriː fɔː faɪv sɪks ˈsevən eɪt naɪn ten" },
  { order: 75, english: "How many trees are there?", chinese: "这里有多少棵树？", phonetic: "haʊ ˈmeni triːz ɑː ðeə" },
  { order: 76, english: "Bushes!", chinese: "灌木丛！", phonetic: "ˈbʊʃɪz" },
  { order: 77, english: "How many bushes are there?", chinese: "这里有多少丛灌木？", phonetic: "haʊ ˈmeni ˈbʊʃɪz ɑː ðeə" },
  { order: 78, english: "There are two, four, six, eight, ten.", chinese: "有二、四、六、八、十。", phonetic: "ðeə ɑː tuː fɔː sɪks eɪt ten" },
  { order: 79, english: "And how many flowers are there?", chinese: "那有多少朵花？", phonetic: "ænd haʊ ˈmeni ˈflaʊəz ɑː ðeə" },
  { order: 80, english: "Flowers?", chinese: "花？", phonetic: "ˈflaʊəz" },
  { order: 81, english: "A hundred?", chinese: "一百朵？", phonetic: "ə ˈhʌndrəd" },
  { order: 82, english: "Two hundred?", chinese: "两百朵？", phonetic: "tuː ˈhʌndrəd" },
  { order: 83, english: "Three hundred?", chinese: "三百朵？", phonetic: "θriː ˈhʌndrəd" },
  { order: 84, english: "I don't know.", chinese: "我不知道。", phonetic: "aɪ dəʊnt nəʊ" },
  { order: 85, english: "A hundred and seven.", chinese: "一百零七。", phonetic: "ə ˈhʌndrəd ænd ˈsevən" },
  { order: 86, english: "A hundred and eight.", chinese: "一百零八。", phonetic: "ə ˈhʌndrəd ænd eɪt" },
  { order: 87, english: "A hundred and nine.", chinese: "一百零九。", phonetic: "ə ˈhʌndrəd ænd naɪn" },
  { order: 88, english: "A hundred and ten.", chinese: "一百一十。", phonetic: "ə ˈhʌndrəd ænd ten" },
  { order: 89, english: "Can I have a rose, please?", chinese: "请问我能要一朵玫瑰吗？", phonetic: "kæn aɪ hæv ə rəʊz pliːz" },
  { order: 90, english: "I like roses.", chinese: "我喜欢玫瑰。", phonetic: "aɪ laɪk ˈrəʊzɪz" },
  { order: 91, english: "And I like you.", chinese: "我也喜欢你。", phonetic: "ænd aɪ laɪk juː" },
  { order: 92, english: "Oh, look!", chinese: "哦，看！", phonetic: "əʊ lʊk" },
  { order: 93, english: "I've got a rose.", chinese: "我有一朵玫瑰。", phonetic: "aɪv ɡɒt ə rəʊz" },
  { order: 94, english: "I love you.", chinese: "我爱你。", phonetic: "aɪ lʌv juː" },
  { order: 95, english: "Here we go!", chinese: "我们走吧！", phonetic: "hɪə wiː ɡəʊ" },
  { order: 96, english: "No! No! No!", chinese: "不！不！不！", phonetic: "nəʊ nəʊ nəʊ" },
  { order: 97, english: "I love the Princess!", chinese: "我爱公主！", phonetic: "aɪ lʌv ðə ˌprɪnˈses" },
  { order: 98, english: "I love Sylvia!", chinese: "我爱西尔维娅！", phonetic: "aɪ lʌv ˈsɪlviə" },
  { order: 99, english: "The gardener loves the Princess?", chinese: "园丁爱公主？", phonetic: "ðə ˈɡɑːdnə lʌvz ðə ˌprɪnˈses" },
  { order: 100, english: "Yes! Yes!", chinese: "是的！是的！", phonetic: "jes jes" },
  { order: 101, english: "No! No! No!", chinese: "不！不！不！", phonetic: "nəʊ nəʊ nəʊ" },
  { order: 102, english: "The Princess loves the gardener!", chinese: "公主爱园丁！", phonetic: "ðə ˌprɪnˈses lʌvz ðə ˈɡɑːdnə" },
  { order: 103, english: "Come on!", chinese: "快来！", phonetic: "kʌm ɒn" },
  { order: 104, english: "Off we go!", chinese: "我们走！", phonetic: "ɒf wiː ɡəʊ" },
  { order: 105, english: "Follow me!", chinese: "跟我来！", phonetic: "ˈfɒləʊ miː" },
  { order: 106, english: "Bye!", chinese: "再见！", phonetic: "baɪ" },
];

const COLORS = {
  subject: 'word-subject',
  verb: 'word-verb',
  object: 'word-object',
  other: 'word-other',
};

// --- Helpers ---
const scrambleWords = (english: string) => {
  return english.split(' ').sort(() => Math.random() - 0.5);
};

const getWordType = (index: number) => {
  if (index === 0) return 'subject';
  if (index === 1) return 'verb';
  return 'other';
};

// --- Components ---
export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [masteredIds, setMasteredIds] = useState<Set<number>>(new Set());
  const [speechRate, setSpeechRate] = useState(0.8);
  const [puzzleMode, setPuzzleMode] = useState(false);
  const [assembledWords, setAssembledWords] = useState<string[]>([]);
  const [availableWords, setAvailableWords] = useState<string[]>([]);
  const [showSticker, setShowSticker] = useState(false);
  const [errorFeedback, setErrorFeedback] = useState(false);

  const currentLine = DIALOGUES[currentIndex];

  // Initialize words for scramble mode
  useEffect(() => {
    setAssembledWords([]);
    setAvailableWords(scrambleWords(currentLine.english));
    setShowSticker(false);
    setErrorFeedback(false);
  }, [currentIndex, puzzleMode]);

  const speak = useCallback((text: string) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    
    // --- 根据角色特征调整音色 (Pitch) 和语速 (Rate) ---
    let characterPitch = 1.0;
    let characterRate = speechRate;

    const lowerText = text.toLowerCase();
    
    if (lowerText.includes("king")) {
      characterPitch = 0.6; // 国王：低沉雄厚
      characterRate = speechRate * 0.9;
    } else if (lowerText.includes("muzzy")) {
      characterPitch = 0.5; // Muzzy：非常低沉憨厚
      characterRate = speechRate * 0.8;
    } else if (lowerText.includes("princess") || lowerText.includes("sylvia") || lowerText.includes("queen")) {
      characterPitch = 1.2; // 公主/王后：清脆温柔
    } else if (lowerText.includes("corvax")) {
      characterPitch = 1.1;
      characterRate = speechRate * 1.1; // Corvax：稍微急躁一点
    }

    utterance.pitch = characterPitch;
    utterance.rate = characterRate;

    // 尝试寻找系统中的优质男声或女声（如果设备支持）
    const voices = window.speechSynthesis.getVoices();
    if (lowerText.includes("king") || lowerText.includes("muzzy") || lowerText.includes("bob")) {
      const maleVoice = voices.find(v => v.name.includes("Male") || v.name.includes("David") || v.name.includes("Google US English"));
      if (maleVoice) utterance.voice = maleVoice;
    }

    window.speechSynthesis.speak(utterance);
  }, [speechRate]);

  // --- 自动播放功能：切换题目时触发 ---
  useEffect(() => {
    const timer = setTimeout(() => {
      speak(currentLine.english);
    }, 300);
    return () => clearTimeout(timer);
  }, [currentIndex, speak, currentLine.english]);

  const handleNext = () => {
    if (currentIndex < DIALOGUES.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const toggleMastery = () => {
    setMasteredIds(prev => {
      const next = new Set(prev);
      if (next.has(currentLine.order)) {
        next.delete(currentLine.order);
      } else {
        next.add(currentLine.order);
      }
      return next;
    });
  };

  const handleWordClick = (word: string, index: number) => {
    const targetWords = currentLine.english.split(' ');
    const nextExpectedWord = targetWords[assembledWords.length];

    if (word === nextExpectedWord) {
      const newAssembled = [...assembledWords, word];
      setAssembledWords(newAssembled);
      const newAvailable = [...availableWords];
      newAvailable.splice(index, 1);
      setAvailableWords(newAvailable);

      if (newAssembled.length === targetWords.length) {
        setShowSticker(true);
        speak(currentLine.english);
      }
    } else {
      setErrorFeedback(true);
      setTimeout(() => setErrorFeedback(false), 500);
    }
  };

  return (
    <div className="flex flex-col h-screen font-sans text-gray-700 select-none overflow-hidden">
      
      {/* Background Rainbow Decorations */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10 opacity-20">
        <div className="absolute top-1/4 -left-1/4 w-full h-1 bg-gradient-to-r from-pink via-blue to-yellow blur-xl rotate-45" />
        <div className="absolute top-1/2 -right-1/4 w-full h-1 bg-gradient-to-r from-blue via-green to-pink blur-xl -rotate-12" />
      </div>

      <div className="p-6 flex flex-col h-full max-w-6xl mx-auto w-full">
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-pink rounded-full flex items-center justify-center text-white text-2xl shadow-md border-2 border-white">
              🐻
            </div>
            <h1 className="text-2xl font-bold text-pink-400">Big Muzzy 英语乐园</h1>
          </div>
          
          <div className="flex-1 mx-8 md:mx-16 relative hidden sm:block">
            <div className="rainbow-bar w-full shadow-inner"></div>
            <motion.div 
              animate={{ left: `${((currentIndex + 1) / DIALOGUES.length) * 100}%` }}
              className="absolute -top-3 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md border-2 border-pink-100 transition-all"
            >
              ☁️
            </motion.div>
            <div className="text-center mt-2 text-sm font-bold text-pink-400">
              第 {currentIndex + 1} 题 / 共 {DIALOGUES.length} 题
            </div>
          </div>

          <div className="flex space-x-2">
            <div className="sticker">⭐</div>
            <div className="sticker hidden md:flex">🍭</div>
          </div>
        </header>

        <main className="flex-1 flex flex-col items-center justify-center px-4 md:px-12 pb-32">
          {/* Main Learning Card */}
          <motion.div 
            key={currentIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="kawaii-card w-full max-w-4xl p-8 md:p-12 relative overflow-hidden"
          >
            <div className="absolute top-4 right-4 opacity-10 text-8xl pointer-events-none">🌈</div>
            
            <div className="flex flex-col items-center space-y-8 text-center">
              {/* Top: IPA */}
              <div className="px-6 py-1 bg-pink/20 rounded-full text-pink-500 font-mono text-xl border border-pink/30">
                [{currentLine.phonetic}]
              </div>

              {/* Center: English Sentence */}
              <div className="flex flex-wrap justify-center items-center gap-3 min-h-[100px]">
                {puzzleMode ? (
                  // Puzzle Assembly Area
                  <div className={`flex flex-wrap gap-2 justify-center transition-all ${errorFeedback ? 'animate-shake' : ''}`}>
                    {assembledWords.map((word, idx) => (
                      <motion.span
                        key={`${word}-${idx}`}
                        initial={{ scale: 0.8, y: 10 }}
                        animate={{ scale: 1, y: 0 }}
                        className={`word-btn ${COLORS[getWordType(idx) as keyof typeof COLORS]}`}
                      >
                        {word}
                      </motion.span>
                    ))}
                    {assembledWords.length === 0 && (
                      <div className="text-gray-300 text-3xl font-bold animate-pulse">
                        点击下方单词拼一拼！
                      </div>
                    )}
                  </div>
                ) : (
                  // Display Mode
                  currentLine.english.split(' ').map((word, idx) => (
                    <span 
                      key={idx}
                      className={`word-btn ${COLORS[getWordType(idx) as keyof typeof COLORS]}`}
                    >
                      {word}
                    </span>
                  ))
                )}
              </div>

              {/* Chinese Translation */}
              <div className="flex items-center space-x-4 bg-white/50 px-8 py-4 rounded-[30px] border border-white/50 shadow-sm">
                <span className="text-3xl md:text-5xl text-gray-700 font-bold leading-tight">
                  {currentLine.chinese}
                </span>
                <div className="text-4xl">📖</div>
              </div>

              {/* Tip */}
              <p className="text-pink-400 text-lg italic font-medium">
                {currentIndex < 3 ? "“这是一句非常有礼貌的问候哦 ~ ✨”" : currentIndex < 30 ? "“这是介绍自己的简单句子哦 ~ 🎒”" : "“这是在贡多兰王国里的对话哦 ~ 🏰”"}
              </p>
            </div>

            {/* Sticker Reward */}
            <AnimatePresence>
              {showSticker && (
                <motion.div
                  initial={{ scale: 0, rotate: -20 }}
                  animate={{ scale: 1, rotate: 10 }}
                  exit={{ scale: 0 }}
                  className="absolute top-4 left-4 z-20"
                >
                  <div className="bg-yellow p-4 rounded-3xl shadow-lg border-4 border-white flex flex-col items-center">
                    <Star className="text-yellow-600 fill-yellow-400 mb-1" size={32} />
                    <span className="text-sm font-bold text-yellow-700">棒极了!</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Puzzle Options */}
          {puzzleMode && availableWords.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-10 w-full flex flex-wrap justify-center bg-white/30 p-6 rounded-[40px] border-2 border-dashed border-pink-200 backdrop-blur-sm"
            >
              {availableWords.map((word, idx) => (
                <motion.button
                  key={`${word}-${idx}`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleWordClick(word, idx)}
                  className={`word-btn ${COLORS[getWordType(assembledWords.length) as keyof typeof COLORS]} shadow-lg`}
                >
                  {word}
                </motion.button>
              ))}
            </motion.div>
          )}

          {/* Mode Toggles and Speed */}
          <div className="mt-8 flex gap-4">
            <button
              onClick={() => setPuzzleMode(!puzzleMode)}
              className={`flex items-center gap-2 px-8 py-3 rounded-full font-bold text-lg border-2 transition-all btn-pill ${
                puzzleMode ? 'bg-purple text-white border-purple' : 'bg-white text-purple border-purple'
              }`}
            >
              <Puzzle size={24} />
              {puzzleMode ? "拼题模式中" : "挑战拼句子"}
            </button>
            
            <div className="flex items-center bg-white/80 rounded-full px-6 py-2 border-2 border-white shadow-sm">
              <Volume2 size={24} className="mr-3 text-pink-400" />
              <select 
                value={speechRate}
                onChange={(e) => setSpeechRate(parseFloat(e.target.value))}
                className="bg-transparent font-bold text-gray-600 focus:outline-none cursor-pointer"
              >
                <option value="0.75">0.75x (乌龟慢)</option>
                <option value="0.8">0.8x (标准慢)</option>
                <option value="1.0">1.0x (正常度)</option>
              </select>
            </div>
          </div>
        </main>

        <footer className="fixed bottom-0 left-0 right-0 p-6 flex justify-center bg-white/40 backdrop-blur-md border-t-2 border-white/50">
          <div className="flex items-center justify-center space-x-4 md:space-x-8 max-w-4xl w-full">
            <ControlIconBtn 
              icon={<ChevronLeft />} 
              label="上一个" 
              bgColor="bg-blue/30" 
              textColor="text-blue-600"
              borderColor="border-blue/50"
              onClick={handlePrev}
              disabled={currentIndex === 0}
              size="w-20 h-20 md:w-24 md:h-24"
            />

            <ControlIconBtn 
              icon={<Mic2 />} 
              label="听一听" 
              bgColor="bg-pink/30" 
              textColor="text-pink-600"
              borderColor="border-pink/50"
              onClick={() => speak(currentLine.english)}
              size="w-24 h-24 md:w-32 md:h-32"
              iconSize={48}
            />

            <ControlIconBtn 
              icon={<Star className={masteredIds.has(currentLine.order) ? "fill-yellow-400 text-yellow-500" : "text-yellow-600"} />} 
              label="我会啦" 
              bgColor="bg-yellow/30" 
              textColor="text-yellow-700"
              borderColor="border-yellow/50"
              onClick={toggleMastery}
              size="w-22 h-22 md:w-28 md:h-28"
            />

            <ControlIconBtn 
              icon={<Droplets />} 
              label="再学学" 
              bgColor="bg-purple/30" 
              textColor="text-purple-600"
              borderColor="border-purple/50"
              onClick={() => {
                setAssembledWords([]);
                setAvailableWords(scrambleWords(currentLine.english));
                setShowSticker(false);
              }}
              size="w-20 h-20 md:w-24 md:h-24"
            />

            <ControlIconBtn 
              icon={<ChevronRight />} 
              label="下一个" 
              bgColor="bg-green/30" 
              textColor="text-green-600"
              borderColor="border-green/50"
              onClick={handleNext}
              disabled={currentIndex === DIALOGUES.length - 1}
              size="w-20 h-20 md:w-24 md:h-24"
            />
          </div>
        </footer>
      </div>

      {/* Interactive Floater Effects */}
      <AnimatePresence>
        {showSticker && (
          <div className="fixed inset-0 pointer-events-none flex items-center justify-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: [1, 2, 1.5], opacity: [1, 1, 0] }}
              transition={{ duration: 1.5 }}
              className="z-50 flex gap-4"
            >
              <Heart className="text-pink-400 fill-pink-400" size={64} />
              <Sparkles className="text-yellow-400 fill-yellow-400" size={64} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Responsive Padding for fixed bar */}
      <div className="h-48 md:h-56" />

      {/* Shake animation for errors */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.2s ease-in-out 0s 2;
        }
      `}</style>
    </div>
  );
}

function ControlIconBtn({ 
  icon, 
  label, 
  bgColor, 
  textColor = "text-gray-700",
  borderColor = "border-gray-200",
  onClick, 
  disabled = false,
  size = "w-14 h-14 md:w-20 md:h-20",
  iconSize = 32
}: { 
  icon: React.ReactNode; 
  label: string; 
  bgColor: string; 
  textColor?: string;
  borderColor?: string;
  onClick: () => void;
  disabled?: boolean;
  size?: string;
  iconSize?: number;
}) {
  return (
    <div className="flex flex-col items-center gap-1">
      <motion.button
        whileHover={!disabled ? { scale: 1.1 } : {}}
        whileTap={!disabled ? { scale: 0.9 } : {}}
        onClick={onClick}
        disabled={disabled}
        className={`${size} rounded-full flex flex-col items-center justify-center border-b-8 transition-all btn-pill ${bgColor} ${textColor} ${borderColor} ${disabled ? 'opacity-30 grayscale cursor-not-allowed' : 'cursor-pointer'}`}
      >
        {React.cloneElement(icon as React.ReactElement, { size: iconSize, className: (icon as React.ReactElement).props.className || textColor })}
      </motion.button>
      <span className="text-[10px] md:text-sm font-bold text-gray-400 uppercase tracking-tighter">{label}</span>
    </div>
  );
}
