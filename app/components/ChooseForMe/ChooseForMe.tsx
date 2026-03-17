"use client";

import { useState } from "react";
import { Plus, RotateCcw, X } from "lucide-react";

import styles from "./ChooseForMe.module.css";
import {
   Duplicate_Option_Snarks,
   Long_Input_Snarks,
   Single_Option_Snarks,
   Snarky_Comments,
   Too_Many_Options_Snarks
} from "@/app/utils/constants";
import { generateSnark } from "@/app/utils/helpers";

export const ChooseForMe = () => {

   const [enteredOptions, setEnteredOptions] = useState<Array<string>>([]);
   const [newOption, setNewOption] = useState<string>("");
   const [isThinking, setIsThinking] = useState(false);
   const [chosenOption, setChosenOption] = useState<string>("");
   const [isAddNewOptionClicked, setIsAddNewOptionClicked] = useState(false);
   const [isChooseButtonClicked, setIsChooseButtonClicked] = useState(false);
   const [snarkyComment, setSnarkyComment] = useState<string>("");

   const handleSnark = (list: readonly string[]) => {
      setSnarkyComment((prev) => generateSnark(list, prev));
   };

   const handleReset = () => {
      setEnteredOptions([]);
      setChosenOption("");
      setIsThinking(false);
      setIsAddNewOptionClicked(false);
      setIsChooseButtonClicked(false);
   }

   const handleAddNewOptionReset = () => {
      setNewOption("");
      setIsAddNewOptionClicked(false);
      handleSnark(Snarky_Comments);
   }

   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setNewOption(e.target.value);
   }

   const handleAddNewOption = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setIsAddNewOptionClicked(true);

      const trimmedOption = newOption.trim();

      // Empty input
      if (!trimmedOption) {
         handleSnark(Snarky_Comments);
         return
      };

      // Too long input
      if (trimmedOption.length > 35) {
         handleSnark(Long_Input_Snarks);
         return;
      }

      // Duplicate option
      if (enteredOptions.some(opt => opt.toLowerCase() === trimmedOption.toLowerCase())) {
         handleSnark(Duplicate_Option_Snarks);
         return;
      }

      // Too many options
      if (enteredOptions.length >= 5) {
         handleSnark(Too_Many_Options_Snarks);
         return;
      }

      setEnteredOptions(prev => [...prev, trimmedOption]);
      setNewOption("");
      setIsAddNewOptionClicked(false);
   }

   const handleChoseForMe = () => {
      setIsChooseButtonClicked(true);
      setChosenOption("");

      if (enteredOptions?.length === 0) {
         handleSnark(Snarky_Comments);
         return;
      }

      if (enteredOptions.length === 1) {
         handleSnark(Single_Option_Snarks);
         setChosenOption(enteredOptions[0]);
         return;
      }

      setIsThinking(true);

      setTimeout(() => {
         const randomOption = enteredOptions[Math.floor(Math.random() * enteredOptions.length)];
         setChosenOption(randomOption);
         setIsThinking(false);
         setIsAddNewOptionClicked(false);
         setIsChooseButtonClicked(false);
      }, 1500);
   }

   const removeOption = (optionToRemove: string) => {
      setEnteredOptions((prev) =>
         prev.filter((option) => option !== optionToRemove)
      );
   };

   return (
      <div className={styles.container}>

         <span className={styles.label}>Enter your options, you indecisive person:</span>

         <form className={styles.inputForm} onSubmit={handleAddNewOption}>
            <input
               id="option"
               type="text"
               value={newOption}
               onChange={handleInputChange}
               placeholder="Pizza, Burgers, Salad?"
               className={styles.input}
            />
            <button type="submit" className={styles.iconButton}>
               <Plus size={16} />
            </button>
            <button type="button" onClick={handleAddNewOptionReset} className={styles.iconButton}>
               <RotateCcw size={16} />
            </button>
         </form>

         {enteredOptions.length > 0 && (
            <div className={styles.optionsList}>
               {enteredOptions.map((option, index) => (
                  <span
                     key={option + index}
                     className={`${styles.optionItem} ${chosenOption === option ? styles.selected : ""}`}
                  >
                     {option}
                     <button className={styles.removeButton} onClick={() => removeOption(option)}>
                        <X size={16} />
                     </button>
                  </span>
               ))}
            </div>
         )}

         <div className={styles.actions}>
            <button onClick={handleChoseForMe}>Choose for me!</button>
            <button onClick={handleReset}>Reset</button>
         </div>

         {isThinking && (
            <div>
               Thinking<span></span> 🤔
            </div>
         )}

         {chosenOption && (
            <div className={styles.result}>
               You should go with: <strong>{chosenOption}</strong>!
            </div>
         )}

         {(isAddNewOptionClicked || isChooseButtonClicked) && !isThinking && !chosenOption && (
            <div className={styles.error}>
               {snarkyComment}
            </div>
         )}
      </div>
   )
}
