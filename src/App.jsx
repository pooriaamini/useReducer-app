import { useContext, useEffect } from "react";
import Header from "./components/Header";
import MainApp from "./components/MainApp";
import Loader from "./components/Loader";
import Error from "./components/Error";
import StartScreen from "./components/StartScreen";
import Question from "./components/Question";
import NextButton from "./components/NextButton";
import Progress from "./components/Progress";
import FinishScreen from "./components/FinishScreen";
import Timer from "./components/Timer";
import Footer from "./components/Footer";
import { useDispatch, useQuestions } from "./context/QuizContext";

export default function App() {
  const {status}=useQuestions()
  const dispatch=useDispatch()
  useEffect(function () {
    fetch("http://localhost:3000/questions")
      .then((res) => res.json())
      .then((date) => dispatch({ type: "dateRecived", payload: date }))
      .catch((err) => dispatch({ type: "dataFaild" }));
  }, []);
  
  return (
    <div className="app">
      <Header />
      <MainApp>
        {status === "loading" && <Loader />}
        {status === "error" && <Error />}
        {status === "ready" && (
          <StartScreen />
        )}
        {status === "active" && ( 
          <>
            <Progress/>
            <Question/>
            <Footer>
              <NextButton/>
              <Timer/>
            </Footer>
          </>
        )}
        {status === "finished" && (
          <FinishScreen/>
        )}
      </MainApp>
    </div>
  );
}
