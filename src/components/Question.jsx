import { useQuestions } from "../context/QuizContext";
import Options from "./Options";

function Question() {
  const { questions, index } = useQuestions();
  const currentQues = questions[index];
  return (
    <div>
      <h4>{currentQues.question}</h4>
      <Options currentQues={currentQues} />
    </div>
  );
}

export default Question;
