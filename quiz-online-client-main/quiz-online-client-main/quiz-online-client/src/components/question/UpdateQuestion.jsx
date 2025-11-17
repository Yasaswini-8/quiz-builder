import { useEffect, useState } from "react"

import { Link, useNavigate, useParams } from "react-router-dom"
import { getQuestionById, updateQuestion } from "../../../utils/QuizService"

const UpdateQuestion = () => {
	const { id } = useParams()
	const navigate = useNavigate()
	const [question, setQuestion] = useState("")
	const [choices, setChoices] = useState([""])
	const [correctAnswers, setCorrectAnswers] = useState("")
	const [isLoading, setIsLoading] = useState(true)
	const [subject, setSubject] = useState("")

	useEffect(() => {
		fetchQuestion()
	}, [])

	const fetchQuestion = async () => {
		try {
			const questionToUpdate = await getQuestionById(id)
			if (questionToUpdate) {
				setQuestion(questionToUpdate.question)
				setChoices(questionToUpdate.choices)
				setCorrectAnswers(questionToUpdate.correctAnswers)
				setSubject(questionToUpdate.subject || "")
			}
			setIsLoading(false)
		} catch (error) {
			console.error(error)
		}
	}

	const handleQuestionChange = (e) => {
		setQuestion(e.target.value)
	}

	const handleChoiceChange = (index, e) => {
		const updatedChoices = [...choices]
		updatedChoices[index] = e.target.value
		setChoices(updatedChoices)
	}

	const handleCorrectAnswerChange = (e) => {
		setCorrectAnswers(e.target.value)
	}

	const handleUpdate = async (e) => {
		e.preventDefault()
		try {
			const updatedQuestion = {
				question,
				choices,
				correctAnswers: correctAnswers
					.toString()
					.split(",")
					.map((answer) => answer.trim())
			}
			await updateQuestion(id, updatedQuestion)
			navigate("/all-quizzes")
		} catch (error) {
			console.error(error)
		}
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
				<p>Loading question...</p>
				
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
		<div className="update-question-3d container">
			<div className="row justify-content-center">
				<div className="col-md-8">
					{subject && (
						<div className="subject-header-update" style={{ 
							background: `linear-gradient(135deg, ${getSubjectColor(subject)} 0%, #ffffff 100%)`
						}}>
							<div className="subject-icon-update">
								{getSubjectIcon(subject)}
							</div>
							<h4 className="subject-update-title">Updating {subject} Question</h4>
						</div>
					)}
					
					<div className="card-3d">
						<div className="card-body-3d">
							<form onSubmit={handleUpdate}>
								<div className="form-group-3d mb-4">
									<label className="form-label-3d">Question:</label>
									<textarea
										className="form-textarea-3d"
										rows={4}
										value={question}
										onChange={handleQuestionChange}></textarea>
								</div>

								<div className="form-group-3d mb-4">
									<label className="form-label-3d">Choices:</label>
									{choices.map((choice, index) => (
										<input
											key={index}
											type="text"
											className="form-input-3d mb-3"
											value={choice}
											onChange={(e) => handleChoiceChange(index, e)}
										/>
									))}
								</div>
								
								<div className="form-group-3d mb-4">
									<label className="form-label-3d">Correct Answer(s):</label>
									<input
										type="text"
										className="form-input-3d"
										value={correctAnswers}
										onChange={handleCorrectAnswerChange}
									/>
									<small className="form-hint">Separate multiple answers with commas</small>
								</div>

								<div className="button-group-3d">
									<button type="submit" className="btn-3d btn-update">
										Update Question
									</button>
									<Link to={"/all-quizzes"} className="btn-3d btn-back">
										Back to Questions
									</Link>
								</div>
							</form>
						</div>
					</div>
				</div>
			</div>
			
			<style>{`
				.update-question-3d {
					perspective: 1000px;
					padding: 20px 0;
					background: linear-gradient(135deg, #c3cfe2 0%, #f5f7fa 100%);
					min-height: 100vh;
				}
				
				.subject-header-update {
					padding: 20px;
					border-radius: 15px;
					margin: 20px auto;
					display: flex;
					align-items: center;
					justify-content: center;
					gap: 15px;
					box-shadow: 0 5px 15px rgba(0,0,0,0.1);
					max-width: 800px;
				}
				
				.subject-icon-update {
					font-size: 2rem;
					width: 60px;
					height: 60px;
					border-radius: 50%;
					background: rgba(255, 255, 255, 0.5);
					display: flex;
					align-items: center;
					justify-content: center;
				}
				
				.subject-update-title {
					margin: 0;
					color: #4a4a8a;
				}
				
				.card-3d {
					background: rgba(255, 255, 255, 0.9);
					border-radius: 20px;
					box-shadow: 
						0 20px 40px rgba(0, 0, 0, 0.2),
						0 10px 20px rgba(0, 0, 0, 0.1);
					transform-style: preserve-3d;
					transform: rotateX(5deg);
					transition: transform 0.3s ease;
					border: 1px solid rgba(0,0,0,0.1);
					max-width: 800px;
					margin: 0 auto;
				}
				
				.card-3d:hover {
					transform: rotateX(0deg) translateY(-10px);
				}
				
				.card-body-3d {
					padding: 30px;
				}
				
				.form-group-3d {
					transform: translateZ(10px);
				}
				
				.form-label-3d {
					display: block;
					margin-bottom: 10px;
					font-weight: bold;
					color: #4a4a8a;
					font-size: 1.1rem;
					transform: translateZ(5px);
				}
				
				.form-input-3d, .form-textarea-3d {
					width: 100%;
					padding: 15px;
					border-radius: 10px;
					border: 2px solid #ddd;
					font-size: 1rem;
					transition: all 0.3s ease;
					transform: translateZ(5px);
					background: rgba(255, 255, 255, 0.8);
					box-shadow: 0 5px 15px rgba(0,0,0,0.05);
				}
				
				.form-input-3d:focus, .form-textarea-3d:focus {
					border-color: #667eea;
					outline: none;
					box-shadow: 0 5px 15px rgba(102, 126, 234, 0.2);
				}
				
				.form-hint {
					display: block;
					margin-top: 5px;
					color: #6c757d;
					font-size: 0.9rem;
					transform: translateZ(5px);
				}
				
				.button-group-3d {
					display: flex;
					gap: 15px;
					flex-wrap: wrap;
					margin-top: 30px;
				}
				
				.btn-3d {
					padding: 12px 20px;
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
				
				.btn-update {
					background: linear-gradient(45deg, #ffc107, #e0a800);
					color: white;
				}
				
				.btn-back {
					background: linear-gradient(45deg, #6c757d, #5a6268);
					color: white !important;
					text-decoration: none;
					display: inline-flex;
					align-items: center;
					justify-content: center;
				}
				
				@media (max-width: 768px) {
					.button-group-3d {
						flex-direction: column;
					}
					
					.btn-3d {
						width: 100%;
					}
					
					.subject-header-update {
						flex-direction: column;
						text-align: center;
					}
				}
			`}</style>
		</div>
	)
}

export default UpdateQuestion