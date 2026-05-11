import { useDerivedState, useDispatch } from "../context/QuizContext"

function StartScreen() {
    const dispatch=useDispatch()
    const {QuestionsNum}=useDerivedState()
    return (
        <div className="start">
            <h2>Welcome to The React Quiz! </h2>
            <h3>{QuestionsNum} question to test your React mastery</h3>
            <button onClick={(e)=>dispatch({type:'start'})} className="btn btn-ui">Lets's start</button>
        </div>
    )
}

export default StartScreen
