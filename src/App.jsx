import { useEffect, useReducer } from "react";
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

const intialState = {
  questions: [],
  // loading , error , ready , active , finished
  status: "loading",
  index: 0,
  answer: null,
  point: 0,
  highScore: 0,
  secondsRemaining: null,
};

const secondsPerQuestion=30


function reducer(state, action) {
  switch (action.type) {
    case "dateRecived":
      return { ...state, questions: action.payload, status: "ready" };
    case "dataFaild":
      return { ...state, status: "error" };
    case "start":
      return { ...state, status: "active" ,
      secondsRemaining:state.questions.length * secondsPerQuestion};
    case "newAnswer":
      const question = state.questions.at(state.index);
      return {
        ...state,
        answer: action.payload,
        point:
          action.payload === question.correctOption
            ? state.point + question.points
            : state.point,
      };
    case "nextQuestion":
      return { ...state, index: state.index + 1, answer: null };
    case "finish":
      return {
        ...state,
        status: "finished",
        highScore:
          state.highScore > state.point ? state.highScore : state.point,
      };
    case "restart":
      return {
        ...intialState,
        questions: state.questions,
        status: "ready",
        highScore: state.highScore,
      };
    case "tick":
      return {
        ...state,
        secondsRemaining: state.secondsRemaining - 1 ,
        status: state.secondsRemaining===0 ? "finished" : state.status
      };
    default:
      throw new Error("Action unknow");
  }
}

export default function App() {
  const [
    { questions, status, index, answer, point, secondsRemaining, highScore },
    dispatch,
  ] = useReducer(reducer, intialState);

  // derived state
  const QuestionsNum = questions.length;
  const allPoints = questions.reduce((acc, curr) => curr.points + acc, 0);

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
          <StartScreen dispatch={dispatch} QuestionsNum={QuestionsNum} />
        )}
        {status === "active" && (
          <>
            <Progress
              answer={answer}
              point={point}
              allPoints={allPoints}
              index={index}
              QuestionsNum={QuestionsNum}
            />
            <Question
              index={index}
              questions={questions[index]}
              dispatch={dispatch}
              answer={answer}
            />
            <Footer>
              <NextButton
                QuestionsNum={QuestionsNum}
                index={index}
                point={point}
                answer={answer}
                dispatch={dispatch}
              />
              <Timer 
              secondsRemaining={secondsRemaining} dispatch={dispatch} />
            </Footer>
          </>
        )}
        {status === "finished" && (
          <FinishScreen
            dispatch={dispatch}
            index={index}
            QuestionsNum={QuestionsNum}
            allPoints={allPoints}
            point={point}
            highScore={highScore}
          />
        )}
      </MainApp>
    </div>
  );
}
