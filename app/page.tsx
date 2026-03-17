"use client";

import { useState } from "react";

import styles from "./main.module.css";
import { IDecisionMode } from "./types";
import { DECISION } from "./utils/constants";
import { ChooseForMe } from "./components/ChooseForMe/ChooseForMe";
import { ShouldI } from "./components/ShouldI/ShouldI";

const HomePage = () => {

  const [decisionMode, setDecisionMode] = useState<IDecisionMode>(DECISION.SHOULD_I);

  const handleModeChange = (mode: IDecisionMode) => {
    setDecisionMode(mode);
  };


  return (
    <div className={styles.main}>
      <div className={styles.header}>
        Let Me Think For You
        <div className={styles.subtext}>because decisions are hard</div>
      </div>

      <div className={styles.options}>
        <button
          className={`${styles.tab} ${decisionMode === DECISION.SHOULD_I ? styles.activeTab : ""}`}
          onClick={() => handleModeChange(DECISION.SHOULD_I)}
        >
          Should I...?
        </button>
        <button
          className={`${styles.tab} ${decisionMode === DECISION.CHOOSE ? styles.activeTab : ""}`}
          onClick={() => handleModeChange(DECISION.CHOOSE)}
        >
          Choose for me please!
        </button>
      </div>

      <div className={styles.card}>
        {decisionMode === DECISION.SHOULD_I ? <ShouldI /> : <ChooseForMe />}
      </div>
    </div>
  );
}

export default HomePage;
