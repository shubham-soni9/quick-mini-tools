"use client";

import { useState, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell
} from 'recharts';

// Define the personality types
type PersonalityKey = 'sovereign' | 'gremlin' | 'lapFungus' | 'shadow' | 'explorer';

interface Personality {
  title: string;
  emoji: string;
  description: string;
  color: string;
}

interface ChartData {
  name: string;
  score: number;
  color: string;
}

interface Result {
  title: string;
  emoji: string;
  description: string;
  color: string;
  chartData: ChartData[];
}

interface Answers {
  q1: PersonalityKey | '';
  q2: PersonalityKey | '';
  q3: PersonalityKey | '';
  q4: PersonalityKey | '';
  q5: PersonalityKey | '';
}

// Define the cat personalities
const PERSONALITIES: Record<PersonalityKey, Personality> = {
  sovereign: {
    title: "The Sovereign",
    emoji: "👑",
    description: "You appreciate the finer things in life. You're elegant, observant, and expect a certain level of respect. Your ideal spot is a high perch where you can survey your domain and judge your subjects with a benevolent but firm gaze.",
    color: "#a855f7", // purple-500
  },
  gremlin: {
    title: "The Gremlin",
    emoji: "🤪",
    description: "You're a whirlwind of chaotic energy and playful mischief. Life is a game, and your motto is 'play hard, nap hard'. The 3 AM zoomies are your signature move, and no glass of water is safe from your curious paws.",
    color: "#f97316", // orange-500
  },
  lapFungus: {
    title: "The Lap Fungus",
    emoji: "❤️",
    description: "Your purpose in life is to love and be loved. You're a professional cuddler, a purr machine, and you believe that any lap is a good lap for a nap. Your happy place is curled up, making biscuits on a soft blanket.",
    color: "#ec4899", // pink-500
  },
  shadow: {
    title: "The Shadow",
    emoji: "👻",
    description: "You are a gentle, cautious soul. You value peace, quiet, and the deep bond you share with your chosen few. New things can be scary, but a familiar blanket fort and a soft voice make everything okay.",
    color: "#3b82f6", // blue-500
  },
  explorer: {
    title: "The Explorer",
    emoji: "🗺️",
    description: "Curiosity may have gotten your ancestors in trouble, but for you, it's a way of life. Every closed door is a challenge, every new box is a potential fort, and the world is your oyster. You must know what's behind everything.",
    color: "#22c55e", // green-500
  }
};

/**
 * A fun, engaging "Catculator" to determine a user's personality if they were a cat.
 * This tool uses a series of personality-based questions to assign a cat archetype.
 * The UI is built with DaisyUI and features Recharts for a visual breakdown of the personality traits.
 */
export default function Catculator() {
  // --- State Management ---
  const [answers, setAnswers] = useState<Answers>({
    q1: '', q2: '', q3: '', q4: '', q5: ''
  });
  
  const [result, setResult] = useState<Result | null>(null);

  // --- UI State ---
  const [isCalculated, setIsCalculated] = useState(false);
  const [showAbout, setShowAbout] = useState(true);
  const [error, setError] = useState('');

  // --- Calculation Logic ---
  const calculatePersonality = () => {
    if (Object.values(answers).some(a => a === '')) {
        setError('Please answer all the questions!');
        setIsCalculated(false);
        return;
    }

    const scores: Record<PersonalityKey, number> = { sovereign: 0, gremlin: 0, lapFungus: 0, shadow: 0, explorer: 0 };
    
    // Scoring based on answers
    scores[answers.q1 as PersonalityKey]++;
    scores[answers.q2 as PersonalityKey]++;
    scores[answers.q3 as PersonalityKey]++;
    scores[answers.q4 as PersonalityKey]++;
    scores[answers.q5 as PersonalityKey]++;

    // Find the personality with the highest score
    let maxScore = 0;
    let dominantPersonality: PersonalityKey = 'sovereign';
    for (const personality in scores) {
      const key = personality as PersonalityKey;
      if (scores[key] > maxScore) {
        maxScore = scores[key];
        dominantPersonality = key;
      }
    }
    
    const chartData: ChartData[] = Object.keys(PERSONALITIES).map(key => ({
      name: PERSONALITIES[key as PersonalityKey].title,
      score: scores[key as PersonalityKey],
      color: PERSONALITIES[key as PersonalityKey].color,
    }));

    setResult({
        ...PERSONALITIES[dominantPersonality],
        chartData,
    });
    setError('');
    setIsCalculated(true);
  };

  // --- UI Helper Functions ---
  const handleAnswerChange = (questionId: keyof Answers, value: PersonalityKey) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const clearAll = () => {
    setAnswers({ q1: '', q2: '', q3: '', q4: '', q5: '' });
    setResult(null);
    setError('');
    setIsCalculated(false);
  };

  return (
    <div className="space-y-4">
      {/* Main Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-4">

        {/* Left Side: Questions & About */}
        <div className="card bg-base-100 h-fit w-full lg:w-2/5">
          <div className="card-body space-y-4">
            <h2 className="card-title">The Cat Personality Quiz</h2>
            
            <QuizQuestion id="q1" label="Your ideal weekend is:" value={answers.q1} onChange={handleAnswerChange}>
              <option value="" disabled>Select an option</option>
              <option value="sovereign">Being pampered and admired.</option>
              <option value="gremlin">A whirlwind of activity and mischief.</option>
              <option value="lapFungus">Cuddled up with a loved one.</option>
              <option value="shadow">Quiet time at home, avoiding crowds.</option>
              <option value="explorer">Discovering a new place.</option>
            </QuizQuestion>

            <QuizQuestion id="q2" label="How do you react to new people?" value={answers.q2} onChange={handleAnswerChange}>
              <option value="" disabled>Select an option</option>
              <option value="sovereign">I observe them from a distance, judging.</option>
              <option value="gremlin">I'm the life of the party!</option>
              <option value="lapFungus">I'm friendly if they're gentle and calm.</option>
              <option value="shadow">I prefer to hide until they leave.</option>
              <option value="explorer">I cautiously investigate them.</option>
            </QuizQuestion>
            
            <QuizQuestion id="q3" label="Your favorite type of food is:" value={answers.q3} onChange={handleAnswerChange}>
              <option value="" disabled>Select an option</option>
              <option value="sovereign">A gourmet, high-end meal.</option>
              <option value="gremlin">Anything I can eat quickly!</option>
              <option value="lapFungus">Comfort food, maybe shared.</option>
              <option value="shadow">The same thing I always have.</option>
              <option value="explorer">Something new I've never tried.</option>
            </QuizQuestion>

            <QuizQuestion id="q4" label="Where would you rather sleep?" value={answers.q4} onChange={handleAnswerChange}>
              <option value="" disabled>Select an option</option>
              <option value="sovereign">The highest point in the room.</option>
              <option value="gremlin">Anywhere I happen to collapse.</option>
              <option value="lapFungus">Curled up next to my favorite person.</option>
              <option value="shadow">Tucked away in a safe, hidden spot.</option>
              <option value="explorer">Near a window with a view.</option>
            </QuizQuestion>

            <QuizQuestion id="q5" label="A mysterious box appears. You..." value={answers.q5} onChange={handleAnswerChange}>
              <option value="" disabled>Select an option</option>
              <option value="sovereign">Inspect it from afar, imperiously.</option>
              <option value="gremlin">Immediately jump in and on it.</option>
              <option value="lapFungus">Wait for reassurance before approaching.</option>
              <option value="shadow">Watch it suspiciously from under a bed.</option>
              <option value="explorer">Must. Get. Inside. The. Box.</option>
            </QuizQuestion>

            <div className="flex justify-end">
                <button onClick={clearAll} className="btn btn-outline btn-sm gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    Try Again
                </button>
            </div>
            <div className="space-y-1"></div>
            <div className="form-control">
                <button onClick={() => setShowAbout(!showAbout)} className="btn btn-ghost btn-sm justify-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform" style={{ transform: showAbout ? 'rotate(0deg)' : 'rotate(-90deg)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    About this tool
                </button>
                {showAbout && (
                    <div className="text-sm text-base-content/70 p-2 space-y-2">
                        <p>Ever wonder what kind of cat you'd be? This "Catculator" is a fun, lighthearted quiz to match your personality to a classic cat archetype.</p>
                        <p>Answer the questions to reveal your inner feline and see a breakdown of your personality traits. This is just for fun and not based on any actual science!</p>
                    </div>
                )}
            </div>
          </div>
        </div>

        {/* Right Side: Results & Chart */}
        <div className="flex-1 space-y-4">
          <div className="card bg-base-100">
            <div className="card-body">
              <button onClick={calculatePersonality} className="btn btn-primary w-full btn-lg">
                 Reveal My Inner Cat
              </button>
              {error && <p className="text-sm text-error text-center mt-2">{error}</p>}
              {!isCalculated && !error && <p className="text-sm text-base-content/60 text-center mt-2">Answer the questions to find your catsona!</p>}
            </div>
          </div>

          {isCalculated && result && (
            <>
              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <div className="text-center">
                    <div className="text-lg">Your cat personality is...</div>
                    <div className="text-6xl my-4">{result.emoji}</div>
                    <h3 className="card-title text-3xl justify-center" style={{ color: result.color }}>{result.title}</h3>
                    <p className="mt-4 max-w-md mx-auto">{result.description}</p>
                  </div>
                </div>
              </div>

              <div className="card bg-base-100 shadow-xs">
                <div className="card-body">
                  <h3 className="card-title text-base">Your Personality Trait Mix</h3>
                  <div className="h-72 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={result.chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" tick={{ fontSize: 10 }} interval={0}/>
                        <YAxis domain={[0, 'dataMax']} allowDecimals={false}/>
                        <Tooltip />
                        <Bar dataKey="score" name="Trait Score">
                            {result.chartData.map((entry, index) => (
                               <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// Sub-component for a quiz question
interface QuizQuestionProps {
  id: keyof Answers;
  label: string;
  value: PersonalityKey | '';
  onChange: (questionId: keyof Answers, value: PersonalityKey) => void;
  children: React.ReactNode;
}

const QuizQuestion = ({ id, label, value, onChange, children }: QuizQuestionProps) => (
    <div className="form-control">
        <label className="label">
            <span className="label-text font-medium">{label}</span>
        </label>
        <select value={value} onChange={(e) => onChange(id, e.target.value as PersonalityKey)} className="select select-bordered w-full">
            {children}
        </select>
    </div>
);