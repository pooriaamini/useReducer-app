import { useDerivedState, useDispatch, useQuestions } from "../context/QuizContext";

function NextButton() {
  const dispatch=useDispatch()
  const {answer, index,}=useQuestions()
  const {QuestionsNum}=useDerivedState()
  if (answer === null) return null;
  if (index < QuestionsNum - 1)
    return (
      <button
        className=" btn btn-ui"
        onClick={() => dispatch({ type: "nextQuestion" })}
      >
        Next
      </button>
    );
  if (index === QuestionsNum - 1)
    return (
      <button
        className=" btn btn-ui"
        onClick={() => dispatch({ type: "finish" })}
      >
        Finish
      </button>
    );
}
 
export default NextButton;
