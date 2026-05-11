import { createContext, useContext, useReducer } from "react";

const QuestionContext = createContext(null);
const DispatchContext = createContext(null);
const DerivedStateContext = createContext(null);


export  function ContextProvider({ children }) {
  const [
    { questions, status, index, answer, point, secondsRemaining, highScore },
    dispatch,
  ] = useReducer(reducer, intialState);

  // derived state
  const QuestionsNum = questions.length;
  const allPoints = questions.reduce((acc, curr) => curr.points + acc, 0);

  return (
    <QuestionContext
      value={{
        questions,
        status,
        index,
        answer,
        point,
        secondsRemaining,
        highScore,
      }}>
      <DispatchContext value={dispatch}>
        <DerivedStateContext value={{QuestionsNum,allPoints}}>
            {children}
        </DerivedStateContext>
        </DispatchContext>
    </QuestionContext>
  );
}

export function useQuestions() {
  return useContext(QuestionContext);
}

export function useDispatch() {
  return useContext(DispatchContext);
}

export function useDerivedState() {
  return useContext(DerivedStateContext);
}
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
const secondsPerQuestion = 30;


function reducer(state, action) {

  switch (action.type) {
    case "dateRecived":
      return { ...state, questions: action.payload, status: "ready" };
    case "dataFaild":
      return { ...state, status: "error" };
    case "start":
      return {
        ...state,
        status: "active",
        secondsRemaining: state.questions.length * secondsPerQuestion,
      };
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
        secondsRemaining: state.secondsRemaining - 1,
        status: state.secondsRemaining === 0 ? "finished" : state.status,
      };
    default:
      throw new Error("Action unknow");
  }
}
