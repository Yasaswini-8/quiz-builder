import { useEffect, useState } from "react"

import { Link } from "react-router-dom"
import { createQuestion, getSubjects } from "../../../utils/QuizService"

const AddQuestion = () => {
	const [question, setQuestionText] = useState("")
	const [questionType, setQuestionType] = useState("single")
	const [choices, setChoices] = useState([""])
	const [correctAnswers, setCorrectAnswers] = useState([""])
	const [subject, setSubject] = useState("")
	const [newSubject, setNewSubject] = useState("")
	const [subjectOptions, setSubjectOptions] = useState([""])

	useEffect(() => {
		fetchSubjects()
	}, [])

	const fetchSubjects = async () => {
		try {
			const subjectsData = await getSubjects()
			setSubjectOptions(subjectsData)
		} catch (error) {
			console.error(error)
		}
	}

	const handleAddChoice = () => {
		const lastChoice = choices[choices.length - 1]
		const lastChoiceLetter = lastChoice ? lastChoice.charAt(0) : "A"
		const newChoiceLetter = String.fromCharCode(lastChoiceLetter.charCodeAt(0) + 1)
		const newChoice = `${newChoiceLetter}.`
		setChoices([...choices, newChoice])
	}

	const handleRemoveChoice = (index) => {
		setChoices(choices.filter((choice, i) => i !== index))
	}

	const handleChoiceChange = (index, value) => {
		setChoices(choices.map((choice, i) => (i === index ? value : choice)))
	}

	const handleCorrectAnswerChange = (index, value) => {
		setCorrectAnswers(correctAnswers.map((answer, i) => (i === index ? value : answer)))
	}

	const handleAddCorrectAnswer = () => {
		setCorrectAnswers([...correctAnswers, ""])
	}

	const handleRemoveCorrectAnswer = (index) => {
		setCorrectAnswers(correctAnswers.filter((answer, i) => i !== index))
	}

	const handleSubmit = async (e) => {
		e.preventDefault()
		try {
			const result = {
				question,
				questionType,
				choices,
				correctAnswers: correctAnswers.map((answer) => {
					const choiceLetter = answer.charAt(0).toUpperCase()
					const choiceIndex = choiceLetter.charCodeAt(0) - 65
					return choiceIndex >= 0 && choiceIndex < choices.length ? choiceLetter : null
				}),

				subject
			}

			await createQuestion(result)

			setQuestionText("")
			setQuestionType("single")
			setChoices([""])
			setCorrectAnswers([""])
			setSubject("")
		} catch (error) {
			console.error(error)
		}
	}

	const handleAddSubject = () => {
		if (newSubject.trim() !== "") {
			setSubject(newSubject.trim())
			setSubjectOptions([...subjectOptions, newSubject.trim()])
			setNewSubject("")
		}
	}

	const getSubjectColor = (subject) => {
		switch(subject?.toLowerCase()) {
			case 'mathematics':
				return '#6a11cb';
			case 'history':
				return '#ff758c';
			case 'geography':
				return '#f093fb';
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

	return (
		<div className="add-question-3d container">
			<div className="row justify-content-center">
				<div className="col-md-8 mt-5">
					<div className="card-3d">
						<div className="card-header-3d">
							<h5 className="card-title-3d">Add New Question</h5>
						</div>
						<div className="card-body-3d">
							<form onSubmit={handleSubmit} className="p-2">
								<div className="form-group-3d mb-4">
									<label htmlFor="subject" className="form-label-3d">
										Select a Subject
									</label>
									<select
										id="subject"
										value={subject}
										onChange={(e) => setSubject(e.target.value)}
										className="form-select-3d">
										<option value="">Select subject</option>
										<option value={"New"}>Add New</option>
										{subjectOptions.map((option) => (
											<option key={option} value={option}>
												{option}
											</option>
										))}
									</select>
									
									{subject && subject !== "New" && (
										<div className="subject-preview-selected" style={{ 
											background: `linear-gradient(135deg, ${getSubjectColor(subject)} 0%, #ffffff 100%)`,
											borderRadius: '15px',
											boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
											padding: '15px',
											marginTop: '15px',
											display: 'flex',
											alignItems: 'center',
											gap: '10px'
										}}>
											<span className="subject-icon-preview" style={{
												fontSize: '1.5rem',
												fontWeight: 'bold',
												color: 'white'
											}}>{getSubjectIcon(subject)}</span>
											<span className="subject-name-preview" style={{
												fontWeight: 'bold',
												color: '#4a4a8a'
											}}>{subject}</span>
										</div>
									)}
								</div>

								{subject === "New" && (
									<div className="form-group-3d mb-4">
										<label htmlFor="new-subject" className="form-label-3d">
											Add New Subject
										</label>
										<input
											type="text"
											id="new-subject"
											value={newSubject}
											onChange={(event) => setNewSubject(event.target.value)}
											className="form-input-3d"
										/>
										<button
											type="button"
											onClick={handleAddSubject}
											className="btn-3d btn-add-subject">
											Add Subject
										</button>
									</div>
								)}
								
								<div className="form-group-3d mb-4">
									<label htmlFor="question-text" className="form-label-3d">
										Question
									</label>
									<textarea
										className="form-textarea-3d"
										rows={4}
										value={question}
										onChange={(e) => setQuestionText(e.target.value)}></textarea>
								</div>
								
								<div className="form-group-3d mb-4">
									<label htmlFor="question-type" className="form-label-3d">
										Question Type
									</label>
									<select
										id="question-type"
										value={questionType}
										onChange={(event) => setQuestionType(event.target.value)}
										className="form-select-3d">
										<option value="single">Single Answer</option>
										<option value="multiple">Multiple Answers</option>
									</select>
								</div>
								
								<div className="form-group-3d mb-4">
									<label className="form-label-3d">
										Choices
									</label>
									{choices.map((choice, index) => (
										<div key={index} className="input-group-3d mb-3">
											<input
												type="text"
												value={choice}
												onChange={(e) => handleChoiceChange(index, e.target.value)}
												className="form-input-3d"
											/>
											<button
												type="button"
												onClick={() => handleRemoveChoice(index)}
												className="btn-3d btn-remove">
												Remove
											</button>
										</div>
									))}
									<button
										type="button"
										onClick={handleAddChoice}
										className="btn-3d btn-add">
										Add Choice
									</button>
								</div>
								
								{questionType === "single" && (
									<div className="form-group-3d mb-4">
										<label htmlFor="answer" className="form-label-3d">
											Correct Answer
										</label>
										<input
											type="text"
											className="form-input-3d"
											id="answer"
											value={correctAnswers[0]}
											onChange={(e) => handleCorrectAnswerChange(0, e.target.value)}
										/>
									</div>
								)}
								
								{questionType === "multiple" && (
									<div className="form-group-3d mb-4">
										<label className="form-label-3d">
											Correct Answers
										</label>
										{correctAnswers.map((answer, index) => (
											<div key={index} className="d-flex mb-2">
												<input
													type="text"
													className="form-input-3d me-2"
													value={answer}
													onChange={(e) => handleCorrectAnswerChange(index, e.target.value)}
												/>
												{index > 0 && (
													<button
														type="button"
														className="btn-3d btn-remove-small"
														onClick={() => handleRemoveCorrectAnswer(index)}>
														Remove
													</button>
												)}
											</div>
										))}
										<button
											type="button"
											className="btn-3d btn-add"
											onClick={handleAddCorrectAnswer}>
											Add Correct Answer
										</button>
									</div>
								)}

								{!correctAnswers.length && <p className="error-message">Please enter at least one correct answer.</p>}

								<div className="button-group-3d">
									<button type="submit" className="btn-3d btn-save">
										Save Question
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
				.add-question-3d {
					perspective: 1000px;
					padding: 20px 0;
					background: linear-gradient(135deg, #c3cfe2 0%, #f5f7fa 100%);
					min-height: 100vh;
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
				}
				
				.card-3d:hover {
					transform: rotateX(0deg) translateY(-10px);
				}
				
				.card-header-3d {
					background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
					border-radius: 20px 20px 0 0;
					padding: 20px;
					color: white;
				}
				
				.card-title-3d {
					font-size: 1.8rem;
					margin: 0;
					transform: translateZ(15px);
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
				
				.subject-preview-selected {
					display: inline-flex;
					align-items: center;
					gap: 8px;
					padding: 8px 15px;
					border-radius: 20px;
					margin-top: 10px;
					box-shadow: 0 3px 10px rgba(0,0,0,0.1);
				}
				
				.subject-icon-preview {
					font-size: 1.2rem;
				}
				
				.subject-name-preview {
					font-weight: bold;
					color: #4a4a8a;
				}
				
				.form-select-3d, .form-input-3d, .form-textarea-3d {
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
				
				.form-select-3d:focus, .form-input-3d:focus, .form-textarea-3d:focus {
					border-color: #667eea;
					outline: none;
					box-shadow: 0 5px 15px rgba(102, 126, 234, 0.2);
				}
				
				.input-group-3d {
					display: flex;
					gap: 10px;
					align-items: center;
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
				
				.btn-add {
					background: linear-gradient(45deg, #28a745, #1e7e34);
					color: white;
				}
				
				.btn-remove {
					background: linear-gradient(45deg, #dc3545, #c82333);
					color: white;
				}
				
				.btn-remove-small {
					background: linear-gradient(45deg, #ffc107, #e0a800);
					color: white;
					padding: 8px 15px;
				}
				
				.btn-add-subject {
					background: linear-gradient(45deg, #17a2b8, #138496);
					color: white;
					margin-top: 10px;
				}
				
				.btn-save {
					background: linear-gradient(45deg, #28a745, #1e7e34);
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
				
				.button-group-3d {
					display: flex;
					gap: 15px;
					flex-wrap: wrap;
					margin-top: 30px;
				}
				
				.error-message {
					color: #dc3545;
					font-weight: bold;
					transform: translateZ(5px);
				}
				
				@media (max-width: 768px) {
					.input-group-3d {
						flex-direction: column;
					}
					
					.button-group-3d {
						flex-direction: column;
					}
					
					.btn-3d {
						width: 100%;
					}
				}
			`}</style>
		</div>
	)
}

export default AddQuestion