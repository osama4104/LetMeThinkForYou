"use client";

import { useCallback, useState } from "react";

import styles from "./ShouldI.module.css";
import {
   Long_Input_Snarks,
   Short_Input_Snarks,
   Should_I_Answers,
   Snarky_Comments
} from "@/app/utils/constants";
import { generateSnark } from "@/app/utils/helpers";

export const ShouldI = () => {

   const [isThinking, setIsThinking] = useState(false);
   const [prompt, setPrompt] = useState<string>("");
   const [answer, setAnswer] = useState<string | null>(null);
   const [isSubmitClicked, setIsSubmitClicked] = useState(false);
   const [snarkyComment, setSnarkyComment] = useState<string>("");

   const handleSnark = (list: readonly string[]) => {
      setSnarkyComment((prev) => generateSnark(list, prev));
   };

   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setPrompt(e.target.value);
   };

   const handleDecision = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setIsSubmitClicked(true);

      const trimmedPrompt = prompt.trim();

      // Empty input
      if (!trimmedPrompt) {
         handleSnark(Snarky_Comments);
         return;
      }

      // Too short input
      if (trimmedPrompt.length < 5) {
         handleSnark(Short_Input_Snarks);
         return;
      }

      // Too long input
      if (trimmedPrompt.length > 40) {
         handleSnark(Long_Input_Snarks);
         return;
      }

      // Valid input → proceed
      setIsThinking(true);
      setAnswer(null);

      setTimeout(() => {
         const randomAnswer =
            Should_I_Answers[Math.floor(Math.random() * Should_I_Answers.length)];

         setAnswer(randomAnswer.trim());
         setIsThinking(false);
      }, 1500);
   };

   const handleReset = useCallback(() => {
      setPrompt("");
      setAnswer(null);
      setIsSubmitClicked(false);
   }, []);

   return (
      <>
         <form
            className={styles.container}
            onSubmit={handleDecision}
         >
            <span className={styles.label}>Ask, and you shall receive</span>
            <input
               id="prompt"
               type="text"
               value={prompt}
               onChange={handleInputChange}
               placeholder="Should I go out?"
               className={styles.input}
            />
            <div className={styles.buttonGroup}>
               <button type="submit" className={styles.primaryButton}>
                  Reveal fate
               </button>

               <button
                  type="button"
                  className={styles.secondaryButton}
                  onClick={handleReset}
               >
                  Reset
               </button>
            </div>
         </form>

         {isThinking && (
            <div className={styles.thinking}>
               Thinking<span className={styles.dots}></span> 🤔
            </div>
         )}

         {answer && (
            <div className={styles.result}>
               {answer}
            </div>
         )}

         {isSubmitClicked && !isThinking && !answer && (
            <div className={styles.error}>
               {snarkyComment}
            </div>
         )}
      </>
   )
}
