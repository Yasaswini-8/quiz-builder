import { useEffect, useState } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { fetchQuizForUser } from "../../../utils/QuizService"
import AnswerOptions from "../../../utils/AnswerOptions"

const Quiz = () => {
	const [quizQuestions, setQuizQuestions] = useState([
		{ id: "", correctAnswers: "", question: "", questionType: "" }
	])
	const [selectedAnswers, setSelectedAnswers] = useState([{ id: "", answer: "" }])
	const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
	const location = useLocation()
	const navigate = useNavigate()
	const { selectedSubject, selectedNumQuestions } = location.state

	useEffect(() => {
		fetchQuizData()
	}, [])

	const fetchQuizData = async () => {
		if (selectedNumQuestions && selectedSubject) {
			const questions = await fetchQuizForUser(selectedNumQuestions, selectedSubject)
			setQuizQuestions(questions)
		}
	}

	const handleAnswerChange = (questionId, answer) => {
		setSelectedAnswers((prevAnswers) => {
			const existingAnswerIndex = prevAnswers.findIndex((answerObj) => answerObj.id === questionId)
			const selectedAnswer = Array.isArray(answer)
				? answer.map((a) => a.charAt(0))
				: answer.charAt(0)

			if (existingAnswerIndex !== -1) {
				const updatedAnswers = [...prevAnswers]
				updatedAnswers[existingAnswerIndex] = { id: questionId, answer: selectedAnswer }
				console.log(updatedAnswers)
				return updatedAnswers
			} else {
				const newAnswer = { id: questionId, answer: selectedAnswer }

				return [...prevAnswers, newAnswer]
			}
		})
	}

	const isChecked = (questionId, choice) => {
		const selectedAnswer = selectedAnswers.find((answer) => answer.id === questionId)
		if (!selectedAnswer) {
			return false
		}
		if (Array.isArray(selectedAnswer.answer)) {
			return selectedAnswer.answer.includes(choice.charAt(0))
		}
		return selectedAnswer.answer === choice.charAt(0)
	}

	const handleCheckboxChange = (questionId, choice) => {
		setSelectedAnswers((prevAnswers) => {
			const existingAnswerIndex = prevAnswers.findIndex((answerObj) => answerObj.id === questionId)
			const selectedAnswer = Array.isArray(choice)
				? choice.map((c) => c.charAt(0))
				: choice.charAt(0)

			if (existingAnswerIndex !== -1) {
				const updatedAnswers = [...prevAnswers]
				const existingAnswer = updatedAnswers[existingAnswerIndex].answer
				let newAnswer
				if (Array.isArray(existingAnswer)) {
					newAnswer = existingAnswer.includes(selectedAnswer)
						? existingAnswer.filter((a) => a !== selectedAnswer)
						: [...existingAnswer, selectedAnswer]
				} else {
					newAnswer = [existingAnswer, selectedAnswer]
				}
				updatedAnswers[existingAnswerIndex] = { id: questionId, answer: newAnswer }
				console.log(updatedAnswers)
				return updatedAnswers
			} else {
				const newAnswer = { id: questionId, answer: [selectedAnswer] }
				return [...prevAnswers, newAnswer]
			}
		})
	}


const handleSubmit = () => {
  let scores = 0;
  quizQuestions.forEach((question) => {
    const selectedAnswer = selectedAnswers.find((answer) => answer.id === question.id);
    if (selectedAnswer) {
      const selectedOptions = Array.isArray(selectedAnswer.answer)
        ? selectedAnswer.answer.map((option) => option.charAt(0))
        : [selectedAnswer.answer.charAt(0)];
      const correctOptions = Array.isArray(question.correctAnswers)
        ? question.correctAnswers.map((option) => option.charAt(0))
        : [question.correctAnswers.charAt(0)];
      const isCorrect = selectedOptions.length === correctOptions.length && selectedOptions.every((option) => correctOptions.includes(option));
      if (isCorrect) {
        scores++;
      }
    }
  });
  setSelectedAnswers([]);
  setCurrentQuestionIndex(0);
  navigate("/quiz-result", { state: { quizQuestions, totalScores: scores, subject: selectedSubject } });
};


	const handleNextQuestion = () => {
		if (currentQuestionIndex < quizQuestions.length - 1) {
			setCurrentQuestionIndex((prevIndex) => prevIndex + 1)
			console.log(selectedAnswers)
		} else {
			handleSubmit()
		}
	}

	const handlePreviousQuestion = () => {
		if (currentQuestionIndex > 0) {
			setCurrentQuestionIndex((prevIndex) => prevIndex - 1)
		}
	}

	const getSubjectGradient = (subject) => {
		switch(subject?.toLowerCase()) {
			case 'mathematics':
				return 'linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)';
			case 'history':
				return 'linear-gradient(135deg, #ff758c 0%, #ff7eb3 100%)';
			case 'geography':
				return 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)';
			default:
				return 'linear-gradient(45deg, #667eea, #764ba2)';
		}
	}

	const getSubjectIcon = (subject) => {
		switch(subject?.toLowerCase()) {
			case 'mathematics':
				return '∑';
			case 'history':
				return '🏛';
			case 'geography':
				return '🌍';
			default:
				return '❓';
		}
	}

	return (
		<div className="quiz-container-3d p-5">
			<div className="quiz-header">
				<div className="subject-banner" style={{ 
					background: getSubjectGradient(selectedSubject)
				}}>
					<div className="subject-icon-large">
						{getSubjectIcon(selectedSubject)}
					</div>
					<h3 className="subject-title">{selectedSubject} Quiz</h3>
				</div>
				
				<h3 className="question-counter text-info">
					Question {quizQuestions.length > 0 ? currentQuestionIndex + 1 : 0} of {quizQuestions.length}
				</h3>
			</div>

			<div className="question-card-3d">
				<h4 className="question-text mb-4">
					<pre>{quizQuestions[currentQuestionIndex]?.question}</pre>
				</h4>

				<div className="answers-container">
					<AnswerOptions
						question={quizQuestions[currentQuestionIndex]}
						isChecked={isChecked}
						handleAnswerChange={handleAnswerChange}
						handleCheckboxChange={handleCheckboxChange}
					/>
				</div>
			</div>

			<div className="navigation-buttons mt-4">
				<button
					className="btn btn-3d btn-previous-question me-2"
					onClick={handlePreviousQuestion}
					disabled={currentQuestionIndex === 0}>
					Previous question
				</button>
				<button
					className={`btn btn-3d ${currentQuestionIndex === quizQuestions.length - 1 ? "btn-submit-quiz" : "btn-next-question"}`}
					onClick={handleNextQuestion}
					disabled={
						!selectedAnswers.find(
							(answer) =>
								answer.id === quizQuestions[currentQuestionIndex]?.id || answer.answer.length > 0
						)
					}>
					{currentQuestionIndex === quizQuestions.length - 1 ? "Submit quiz" : "Next question"}
				</button>
			</div>
			
			<style>{`
				.quiz-container-3d {
					perspective: 1000px;
					min-height: 80vh;
					display: flex;
					flex-direction: column;
					gap: 30px;
					background: linear-gradient(135deg, #c3cfe2 0%, #f5f7fa 100%);
					padding: 20px;
					position: relative;
					overflow: hidden;
				}
				
				.quiz-container-3d::before {
					content: "";
					position: absolute;
					top: -50%;
					left: -50%;
					width: 200%;
					height: 200%;
					background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 70%);
					animation: rotate 30s linear infinite;
					z-index: 0;
				}
				
				.quiz-header {
					text-align: center;
					transform: translateZ(20px);
					position: relative;
					z-index: 1;
				}
				
				.subject-banner {
					padding: 20px;
					border-radius: 15px;
					margin-bottom: 20px;
					box-shadow: 0 5px 15px rgba(0,0,0,0.1);
					display: flex;
					align-items: center;
					justify-content: center;
					gap: 15px;
					position: relative;
					overflow: hidden;
				}
				
				.subject-banner::before {
					content: "";
					position: absolute;
					top: -50%;
					left: -50%;
					width: 200%;
					height: 200%;
					background: radial-gradient(circle, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 70%);
					animation: rotate 20s linear infinite;
				}
				
				.subject-icon-large {
					font-size: 2rem;
					width: 60px;
					height: 60px;
					border-radius: 50%;
					background: rgba(255, 255, 255, 0.2);
					display: flex;
					align-items: center;
					justify-content: center;
					position: relative;
					z-index: 1;
				}
				
				.subject-title {
					margin: 0;
					color: white;
					position: relative;
					z-index: 1;
				}
				
				.question-counter {
					font-size: 1.5rem;
					font-weight: bold;
					color: #4a4a8a;
					text-shadow: 0 2px 4px rgba(0,0,0,0.1);
					position: relative;
					z-index: 1;
				}
				
				.question-card-3d {
					background: rgba(255, 255, 255, 0.9);
					border-radius: 20px;
					padding: 30px;
					box-shadow: 
						0 20px 40px rgba(0, 0, 0, 0.2),
						0 10px 20px rgba(0, 0, 0, 0.1);
					transform-style: preserve-3d;
					transform: rotateX(5deg);
					transition: transform 0.3s ease;
					border: 1px solid rgba(0,0,0,0.1);
					flex: 1;
					position: relative;
					z-index: 1;
				}
				
				.question-card-3d:hover {
					transform: rotateX(0deg) translateY(-10px);
				}
				
				.question-text {
					color: #333;
					font-size: 1.4rem;
					line-height: 1.6;
					transform: translateZ(15px);
				}
				
				.question-text pre {
					background: transparent;
					border: none;
					padding: 0;
					margin: 0;
					white-space: pre-wrap;
					word-wrap: break-word;
					font-family: inherit;
				}
				
				.answers-container {
					margin-top: 30px;
					transform: translateZ(10px);
				}
				
				.form-check {
					margin-bottom: 15px;
					padding: 15px;
					border-radius: 10px;
					background: rgba(102, 126, 234, 0.05);
					transition: all 0.3s ease;
					transform: translateZ(5px);
				}
				
				.form-check:hover {
					background: rgba(102, 126, 234, 0.1);
					transform: translateZ(10px) translateY(-3px);
				}
				
				.form-check-input:checked + .form-check-label {
					font-weight: bold;
					color: #4a4a8a;
				}
				
				.navigation-buttons {
					display: flex;
					justify-content: space-between;
					align-items: center;
					gap: 15px;
					position: relative;
					z-index: 1;
				}
				
				.btn-3d {
					padding: 12px 25px;
					border: none;
					border-radius: 10px;
					font-weight: bold;
					font-size: 1rem;
					cursor: pointer;
					transition: all 0.3s ease;
					position: relative;
					transform-style: preserve-3d;
					transform: translateZ(15px);
					box-shadow: 0 5px 15px rgba(0,0,0,0.2);
				}
				
				.btn-3d:hover:not(:disabled) {
					transform: translateZ(25px) translateY(-5px);
					box-shadow: 0 10px 25px rgba(0,0,0,0.3);
				}
				
				.btn-3d:active:not(:disabled) {
					transform: translateZ(10px) translateY(0);
				}
				
				.btn-3d:disabled {
					opacity: 0.6;
					cursor: not-allowed;
				}
				
				.btn-previous-question {
					background: linear-gradient(45deg, #6c757d, #495057);
					color: white;
				}
				
				.btn-next-question {
					background: linear-gradient(45deg, #007bff, #0056b3);
					color: white;
				}
				
				.btn-submit-quiz {
					background: linear-gradient(45deg, #28a745, #1e7e34);
					color: white;
					flex: 1;
				}
				
				@keyframes rotate {
					0% {
						transform: rotate(0deg);
					}
					100% {
						transform: rotate(360deg);
					}
				}
				
				@media (max-width: 768px) {
					.navigation-buttons {
						flex-direction: column;
					}
					
					.btn-3d {
						width: 100%;
						margin-bottom: 10px;
					}
					
					.subject-banner {
						flex-direction: column;
						text-align: center;
					}
				}
			`}</style>
		</div>
	)
}

export default Quiz