import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Shuffle, ArrowLeft } from "lucide-react";
import { Input } from "./components/ui/input";
import { Button } from "./components/ui/button";
import { SpinningWheel } from "./components/SpinningWheel";

type Screen = "input" | "spinning" | "result";

export default function App() {
  const [screen, setScreen] = useState<Screen>("input");
  const [choices, setChoices] = useState<string[]>(["", "", "", "", ""]);
  const [selectedChoice, setSelectedChoice] = useState<string>("");
  const [isSpinning, setIsSpinning] = useState(false);

  const handleChoiceChange = (index: number, value: string) => {
    const newChoices = [...choices];
    newChoices[index] = value;
    setChoices(newChoices);
  };

  const handleDecide = () => {
    const filledChoices = choices.filter((choice) => choice.trim() !== "");
    
    if (filledChoices.length < 2) {
      return;
    }

    setIsSpinning(true);
    setSelectedChoice("");
    
    // Navigate to spinning screen
    setScreen("spinning");

    // Select the winning choice after spinning
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * filledChoices.length);
      setSelectedChoice(filledChoices[randomIndex]);
      setIsSpinning(false);
      // Navigate to result screen
      setTimeout(() => {
        setScreen("result");
      }, 500);
    }, 4000);
  };

  const handleReset = () => {
    setChoices(["", "", "", "", ""]);
    setSelectedChoice("");
    setScreen("input");
  };

  const filledChoicesCount = choices.filter((choice) => choice.trim() !== "").length;
  const canDecide = filledChoicesCount >= 2;

  return (
    <div className="size-full flex items-center justify-center bg-gradient-to-br from-blue-50 via-teal-50 to-orange-50 p-4">
      <AnimatePresence mode="wait">
        {screen === "input" && (
          <motion.div
            key="input-screen"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="w-full max-w-md"
          >
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-8"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-teal-500 rounded-full mb-4">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-blue-900 mb-2">Decision Maker</h1>
              <p className="text-teal-700">Can't decide? Let me help!</p>
            </motion.div>

            {/* Input Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-3xl p-6 shadow-lg mb-6"
            >
              <label className="text-blue-900 block mb-4">Add your choices (at least 2):</label>
              <div className="space-y-3">
                {choices.map((choice, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <Input
                      type="text"
                      value={choice}
                      onChange={(e) => handleChoiceChange(index, e.target.value)}
                      placeholder={`Choice ${index + 1}${index < 2 ? " *" : ""}`}
                      className="rounded-xl border-2 border-gray-200 focus:border-teal-400 bg-gray-50 px-4 py-6 transition-colors"
                      maxLength={50}
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Decide Button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Button
                onClick={handleDecide}
                disabled={!canDecide || isSpinning}
                className="w-full h-16 rounded-2xl bg-gradient-to-r from-blue-500 via-teal-500 to-blue-500 hover:from-blue-600 hover:via-teal-600 hover:to-blue-600 text-white shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:shadow-xl hover:scale-105 active:scale-95"
              >
                <Shuffle className={`w-5 h-5 mr-2 ${isSpinning ? "animate-spin" : ""}`} />
                {isSpinning ? "Deciding..." : "Decide for Me!"}
              </Button>
            </motion.div>

            {/* Helper Text */}
            {!canDecide && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-center text-teal-600 mt-4"
              >
                Add at least 2 choices to get started! ✨
              </motion.p>
            )}
          </motion.div>
        )}

        {screen === "spinning" && (
          <motion.div
            key="spinning-screen"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full flex items-center justify-center"
          >
            <SpinningWheel choices={choices.filter((c) => c.trim() !== "")} />
          </motion.div>
        )}

        {screen === "result" && (
          <motion.div
            key="result-screen"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="w-full max-w-md h-full flex flex-col"
          >
            {/* Back Button */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-auto pt-4"
            >
              <Button
                onClick={() => setScreen("input")}
                variant="ghost"
                className="text-blue-900 hover:bg-white/50 rounded-xl"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back
              </Button>
            </motion.div>

            {/* Result Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, type: "spring", bounce: 0.5 }}
              className="text-center mb-auto"
            >
              {/* Animated Icon */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: "spring", bounce: 0.6 }}
                className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-orange-400 to-orange-500 rounded-full mb-6 shadow-xl"
              >
                <motion.div
                  animate={{ rotate: [0, 10, -10, 10, 0] }}
                  transition={{
                    delay: 0.5,
                    duration: 0.5,
                    repeat: Infinity,
                    repeatDelay: 2,
                  }}
                >
                  <Sparkles className="w-12 h-12 text-white" />
                </motion.div>
              </motion.div>

              {/* Result Text */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <p className="text-teal-700 mb-4">Your decision is:</p>
                <motion.div
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, type: "spring", bounce: 0.4 }}
                  className="bg-white rounded-3xl p-8 shadow-xl mb-8"
                >
                  <h1 className="text-blue-900 break-words">{selectedChoice}</h1>
                </motion.div>
              </motion.div>

              {/* Confetti Effect */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="flex justify-center gap-2 mb-8"
              >
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      delay: 0.6 + i * 0.1,
                      repeat: Infinity,
                      repeatType: "reverse",
                      duration: 1,
                    }}
                    className="text-2xl"
                  >
                    {["🎉", "✨", "🎊", "⭐", "🌟"][i]}
                  </motion.div>
                ))}
              </motion.div>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="space-y-3"
              >
                <Button
                  onClick={handleReset}
                  className="w-full h-14 rounded-2xl bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600 text-white shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105 active:scale-95"
                >
                  Make Another Decision
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
