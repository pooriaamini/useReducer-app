import { useDerivedState, useQuestions } from "../context/QuizContext"

function Progress() {
    const {QuestionsNum,allPoints}=useDerivedState()
    const {index,point,answer}=useQuestions()
    return (
        <header className="progress">
            <progress max={QuestionsNum} 
            value={index +Number(answer !==null)}></progress>
            <p>Question <strong>{index}</strong> / {QuestionsNum}</p>
            <p><strong>{point}</strong> / {allPoints}</p>
        </header>
    )
}

export default Progress
 