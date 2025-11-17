import { useEffect, useState } from "react"
import { deleteQuestion, getAllQuestions } from "../../../utils/QuizService"
import { Link } from "react-router-dom"
import {FaPlus} from "react-icons/fa"

const GetAllQuiz = () => {
	const [questions, setQuestions] = useState([
		{ id: "", question: "", correctAnswers: "", choices: [] }
	])
	const [isLoading, setIsLoading] = useState(true)
	const [isQuestionDeleted, setIsQuestionDeleted] = useState(false)
	const [deleteSuccess, setDeleteSuccess] = useState("")

	useEffect(() => {
		fetchQuestions()
	}, [])

	const fetchQuestions = async () => {
		try {
			const data = await getAllQuestions()
			setQuestions(data)
			setIsLoading(false)
		} catch (error) {
			console.error(error)
		}
	}

	const handleDeleteQuestion = async (id) => {
		try {
			await deleteQuestion(id)
			setQuestions(questions.filter((question) => question.id !== id))
			setIsQuestionDeleted(true)
			setDeleteSuccess("Question deleted successfully.")
		} catch (error) {
			console.error(error)
		}
		setTimeout(() => {
			setDeleteSuccess("")
		}, 4000)
	}

	const getSubjectColor = (subject) => {
		switch(subject?.toLowerCase()) {
			case 'mathematics':
				return '#ff9a9e';
			case 'history':
				return '#a1c4fd';
			case 'geography':
				return '#d4fc79';
			default:
				return '#667eea';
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

	if (isLoading) {
		return (
			<div className="loading-container">
				<div className="loading-spinner"></div>
				<p>Loading questions...</p>
				
				<style>{`
					.loading-container {
						display: flex;
						flex-direction: column;
						align-items: center;
						justify-content: center;
						height: 80vh;
						background: linear-gradient(135deg, #c3cfe2 0%, #f5f7fa 100%);
					}
					
					.loading-spinner {
						width: 50px;
						height: 50px;
						border: 5px solid rgba(102, 126, 234, 0.3);
						border-top: 5px solid #667eea;
						border-radius: 50%;
						animation: spin 1s linear infinite;
						margin-bottom: 20px;
					}
					
					@keyframes spin {
						0% { transform: rotate(0deg); }
						100% { transform: rotate(360deg); }
					}
				`}</style>
			</div>
		)
	}

	return (
		<section className="all-quiz-3d container">
			<div className="quiz-header-3d">
				<div className="row mt-5">
					<div className="col-md-6 mb-2 md-mb-0">
						<h4 className="quiz-title">All Quiz Questions</h4>
					</div>
					<div className="col-md-6 d-flex justify-content-end">
						<Link to={"/create-quiz"} className="btn-add-question">
							<FaPlus className="plus-icon" /> Add Question
						</Link>
					</div>
				</div>
			</div>
			
			<hr className="quiz-divider" />
			
			{isQuestionDeleted && (
				<div className="alert alert-success alert-3d">
					{deleteSuccess}
				</div>
			)}
			
			<div className="questions-container">
				{questions.map((question, index) => (
					<div key={question.id} className="question-card-3d">
						<div className="question-header">
							<div className="question-subject-badge" style={{ 
								background: `linear-gradient(135deg, ${getSubjectColor(question.subject)} 0%, #ffffff 100%)`
							}}>
								<span className="subject-icon-small">{getSubjectIcon(question.subject)}</span>
								<span className="subject-name">{question.subject || "General"}</span>
							</div>
							<h4 className="question-number">Question {index + 1}</h4>
							<pre className="question-text">{question.question}</pre>
						</div>
						
						<div className="choices-container">
							<h5>Choices:</h5>
							<ul className="choices-list">
								{question.choices.map((choice, choiceIndex) => (
									<li key={choiceIndex} className="choice-item">
										{String.fromCharCode(65 + choiceIndex)}. {choice}
									</li>
								))}
							</ul>
						</div>
						
						<div className="correct-answer">
							<p className="correct-answer-text">
								<span className="correct-label">Correct Answer:</span> {question.correctAnswers}
							</p>
						</div>
						
						<div className="question-actions">
							<Link to={`/update-quiz/${question.id}`}>
								<button className="btn btn-3d btn-edit">Edit Question</button>
							</Link>
							<button
								className="btn btn-3d btn-delete"
								onClick={() => handleDeleteQuestion(question.id)}>
								Delete Question
							</button>
						</div>
					</div>
				))}
			</div>
			
			<style>{`
				.all-quiz-3d {
					perspective: 1000px;
					padding: 20px 0;
					background: linear-gradient(135deg, #c3cfe2 0%, #f5f7fa 100%);
					min-height: 100vh;
				}
				
				.quiz-header-3d {
					transform: translateZ(20px);
					padding: 0 20px;
				}
				
				.quiz-title {
					color: #4a4a8a;
					font-size: 2rem;
					transform: translateZ(15px);
				}
				
				.btn-add-question {
					background: linear-gradient(45deg, #667eea, #764ba2);
					color: white !important;
					padding: 12px 20px;
					border-radius: 10px;
					text-decoration: none;
					font-weight: bold;
					display: flex;
					align-items: center;
					gap: 8px;
					transition: all 0.3s ease;
					transform: translateZ(15px);
					box-shadow: 0 5px 15px rgba(0,0,0,0.2);
				}
				
				.btn-add-question:hover {
					transform: translateZ(25px) translateY(-3px);
					box-shadow: 0 8px 20px rgba(0,0,0,0.3);
				}
				
				.plus-icon {
					transform: translateZ(5px);
				}
				
				.quiz-divider {
					border-top: 2px solid rgba(102, 126, 234, 0.3);
					margin: 30px 0;
					transform: translateZ(10px);
				}
				
				.alert-3d {
					transform: translateZ(15px);
					border-radius: 10px;
					box-shadow: 0 5px 15px rgba(0,0,0,0.1);
					max-width: 800px;
					margin: 0 auto 20px;
				}
				
				.questions-container {
					display: flex;
					flex-direction: column;
					gap: 30px;
					padding: 0 20px;
				}
				
				.question-card-3d {
					background: rgba(255, 255, 255, 0.9);
					border-radius: 20px;
					padding: 30px;
					box-shadow: 
						0 10px 20px rgba(0, 0, 0, 0.1),
						0 5px 10px rgba(0, 0, 0, 0.05);
					transform-style: preserve-3d;
					transform: translateZ(5px);
					border: 1px solid rgba(0,0,0,0.1);
					transition: transform 0.3s ease;
					max-width: 800px;
					margin: 0 auto;
				}
				
				.question-card-3d:hover {
					transform: translateZ(15px) translateY(-5px);
					box-shadow: 
						0 15px 30px rgba(0, 0, 0, 0.15),
						0 8px 15px rgba(0, 0, 0, 0.1);
				}
				
				.question-header {
					margin-bottom: 20px;
				}
				
				.question-subject-badge {
					display: inline-flex;
					align-items: center;
					gap: 8px;
					padding: 8px 15px;
					border-radius: 20px;
					margin-bottom: 15px;
					box-shadow: 0 3px 10px rgba(0,0,0,0.1);
				}
				
				.subject-icon-small {
					font-size: 1.2rem;
				}
				
				.subject-name {
					font-weight: bold;
					color: #4a4a8a;
				}
				
				.question-number {
					color: #667eea;
					font-size: 1.3rem;
					margin-bottom: 10px;
					transform: translateZ(10px);
				}
				
				.question-text {
					background: transparent;
					border: none;
					padding: 0;
					margin: 0;
					white-space: pre-wrap;
					word-wrap: break-word;
					font-family: inherit;
					font-size: 1.2rem;
					line-height: 1.6;
					color: #333;
					transform: translateZ(10px);
				}
				
				.choices-container {
					margin: 20px 0;
				}
				
				.choices-container h5 {
					color: #4a4a8a;
					margin-bottom: 15px;
					transform: translateZ(10px);
				}
				
				.choices-list {
					list-style-type: none;
					padding: 0;
				}
				
				.choice-item {
					padding: 12px 15px;
					margin-bottom: 10px;
					background: rgba(102, 126, 234, 0.05);
					border-radius: 10px;
					transition: all 0.3s ease;
					transform: translateZ(5px);
				}
				
				.choice-item:hover {
					background: rgba(102, 126, 234, 0.1);
				}
				
				.correct-answer {
					margin: 20px 0;
					padding: 15px;
					background: rgba(40, 167, 69, 0.1);
					border-radius: 10px;
					transform: translateZ(10px);
				}
				
				.correct-label {
					font-weight: bold;
					color: #28a745;
				}
				
				.correct-answer-text {
					margin: 0;
					font-size: 1.1rem;
				}
				
				.question-actions {
					display: flex;
					gap: 15px;
					flex-wrap: wrap;
					margin-top: 20px;
				}
				
				.btn-3d {
					padding: 10px 20px;
					border: none;
					border-radius: 10px;
					font-weight: bold;
					cursor: pointer;
					transition: all 0.3s ease;
					transform-style: preserve-3d;
					transform: translateZ(10px);
					box-shadow: 0 5px 15px rgba(0,0,0,0.1);
				}
				
				.btn-3d:hover {
					transform: translateZ(20px) translateY(-3px);
					box-shadow: 0 8px 20px rgba(0,0,0,0.2);
				}
				
				.btn-edit {
					background: linear-gradient(45deg, #ffc107, #fd7e14);
					color: white;
				}
				
				.btn-delete {
					background: linear-gradient(45deg, #dc3545, #c82333);
					color: white;
				}
				
				@media (max-width: 768px) {
					.question-actions {
						flex-direction: column;
					}
					
					.btn-3d {
						width: 100%;
					}
					
					.all-quiz-3d {
						padding: 10px 0;
					}
				}
			`}</style>
		</section>
	)
}

export default GetAllQuiz