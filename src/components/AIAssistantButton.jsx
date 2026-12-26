import React, { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import AIAssistant from "@/components/AIAssistant";

export default function AIAssistantButton() {
  const [isAIOpen, setIsAIOpen] = useState(false);

  return (
    <>
      <motion.button
        onClick={() => setIsAIOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-purple-600 to-purple-700 text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all font-semibold text-lg flex items-center gap-2"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <MessageCircle className="w-5 h-5" />
        AI
      </motion.button>

      <AIAssistant isOpen={isAIOpen} onClose={() => setIsAIOpen(false)} />
    </>
  );
}