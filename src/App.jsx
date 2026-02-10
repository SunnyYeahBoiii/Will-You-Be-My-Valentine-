import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import JSConfetti from "js-confetti";
import { Heart } from "lucide-react";
import { cn } from "./lib/utils";

import milkMochaBear from "./assets/Happy Love You Sticker by milkmochabear.gif";
import heartLove from "./assets/Heart Love Sticker.gif";
import kissSticker from "./assets/I Love You Kiss Sticker by thaomy.gif";
import iLoveYouSticker from "./assets/I Love You Sticker.gif";

const confetti = new JSConfetti();

export default function App() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);

  const handleNoClick = () => {
    setNoCount(noCount + 1);
  };

  const handleYesClick = () => {
    setYesPressed(true);
    confetti.addConfetti({
      emojis: ["❤️", "💕", "😍", "🥰", "💏", "💑"],
      emojiSize: 50,
      confettiNumber: 10,
    });
  };

  const getNoButtonText = () => {
    const phrases = [
      "No",
      "Are you sure?",
      "Really sure?",
      "Think again!",
      "Last chance!",
      "Surely not?",
      "You might regret this!",
      "Give it another thought!",
      "Are you absolutely certain?",
      "This could be a mistake!",
      "Have a heart!",
      "Don't be so cold!",
      "Change of heart?",
      "Wouldn't you reconsider?",
      "Is that your final answer?",
      "You're breaking my heart ;(",
    ];

    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  return (
    <div className="flex h-screen flex-col items-center justify-center bg-pink-100 selection:bg-rose-500 selection:text-white">
      {yesPressed ? (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center justify-center gap-8 p-4 text-center"
        >
          <img
            src={milkMochaBear}
            alt="Love Bear"
            className="h-64 rounded-xl shadow-lg ring-4 ring-rose-400/50"
          />
          <h1 className="text-4xl font-bold text-valentine md:text-6xl">
            Yay!!! I knew you would say yes! ❤️
          </h1>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <img src={heartLove} className="h-32 rounded-lg object-cover shadow" />
            <img src={kissSticker} className="h-32 rounded-lg object-cover shadow" />
            <img src={iLoveYouSticker} className="h-32 rounded-lg object-cover shadow" />
            <img src={heartLove} className="h-32 rounded-lg object-cover shadow" />
          </div>
        </motion.div>
      ) : (
        <div className="flex flex-col items-center gap-8">
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <img
              className="h-[200px] rounded-xl shadow-lg ring-4 ring-pink-400/50"
              src={kissSticker}
              alt="Cute bear"
            />
          </motion.div>
          <h1 className="px-4 text-center text-4xl font-bold leading-tight text-valentine md:text-6xl">
            Will you be my Valentine?
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              className={cn(
                "group relative rounded-full bg-green-500 font-bold text-white shadow-lg transition-all duration-300 hover:bg-green-600 focus:outline-none focus:ring-4 focus:ring-green-300",
              )}
              style={{ fontSize: noCount * 20 + 16, padding: `${noCount * 10 + 16}px ${noCount * 20 + 32}px` }}
              onClick={handleYesClick}
            >
              <span className="flex items-center gap-2">
                Yes <Heart className="fill-current animate-pulse" />
              </span>
              <span className="absolute -top-12 left-1/2 -translate-x-1/2 opacity-0 transition-opacity group-hover:opacity-100">
                <Heart className="h-10 w-10 text-rose-500 fill-current" />
              </span>
            </button>
            <button
              onClick={handleNoClick}
              className="rounded-full bg-rose-500 px-8 py-4 text-xl font-bold text-white shadow-lg transition-all duration-300 hover:scale-90 hover:bg-rose-600 focus:outline-none focus:ring-4 focus:ring-rose-300"
            >
              {noCount === 0 ? "No" : getNoButtonText()}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
