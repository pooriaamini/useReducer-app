import { use, useEffect } from "react";
import { useDispatch, useQuestions } from "../context/QuizContext";

function Timer() {
  const {secondsRemaining}=useQuestions()
  const dispatch=useDispatch()
  const mins = Math.floor(secondsRemaining / 60);
  const seconds = secondsRemaining % 60;
  const formattedSeconds = seconds < 10 ? `0${seconds}` : seconds;

  useEffect(
    function () {
      const interval = setInterval(() => {
        dispatch({ type: "tick" });
      }, 1000);

      return () => clearInterval(interval);
    },
    [dispatch],
  );

  return <div className="timer">{`${mins}:${formattedSeconds}`}</div>;
}

export default Timer;
