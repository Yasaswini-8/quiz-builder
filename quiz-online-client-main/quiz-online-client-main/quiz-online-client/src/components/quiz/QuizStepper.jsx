import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { getSubjects } from "../../../utils/QuizService"

 const QuizStepper = () => {
		const [currentStep, setCurrentStep] = useState(1)
		const [selectedSubject, setSelectedSubject] = useState("")
		const [selectedNumQuestions, setSelectedNumQuestions] = useState("")
		const [subjects, setSubjects] = useState([])
		const navigate = useNavigate()

		useEffect(() => {
			fetchSubjectData()
		}, [])

		const fetchSubjectData = async () => {
			try {
				const subjectsData = await getSubjects()
				setSubjects(subjectsData)
			} catch (error) {
				console.error(error)
			}
		}

		const handleNext = () => {
			if (currentStep === 3) {
				if (selectedSubject && selectedNumQuestions) {
					navigate("/take-quiz", { state: { selectedNumQuestions, selectedSubject } })
				} else {
					alert("Please select a subject and number of questions.")
				}
			} else {
				setCurrentStep((prevStep) => prevStep + 1)
			}
		}

		const handlePrevious = () => {
			setCurrentStep((prevStep) => prevStep - 1)
		}

		const handleSubjectChange = (event) => {
			setSelectedSubject(event.target.value)
		}

		const handleNumQuestionsChange = (event) => {
			setSelectedNumQuestions(event.target.value)
		}

		const getSubjectColor = (subject) => {
			switch(subject.toLowerCase()) {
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

		const getSubjectGradient = (subject) => {
			switch(subject.toLowerCase()) {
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

		const renderStepContent = () => {
			switch (currentStep) {
				case 1:
					return (
						<div className="step-content">
							<h3 className="text-info mb-2">I want to take a quiz on :</h3>
							<select
								className="form-select 3d-select"
								value={selectedSubject}
								onChange={handleSubjectChange}>
								<option value="">Select a subject</option>
								{subjects.map((subject) => (
									<option key={subject} value={subject}>
										{subject}
									</option>
								))}
							</select>
							
							{selectedSubject && (
								<div className="subject-preview" style={{ 
									background: getSubjectGradient(selectedSubject)
								}}>
									<div className="subject-preview-icon">
										{selectedSubject.charAt(0)}
									</div>
									<h4>Selected Subject: {selectedSubject}</h4>
									<p>Get ready to test your knowledge!</p>
								</div>
							)}
						</div>
					)
				case 2:
					return (
						<div className="step-content">
							<h4 className="text-info mb-2">How many questions would you like to attempt ?</h4>
							<input
								type="number"
								className="form-control 3d-input"
								value={selectedNumQuestions}
								onChange={handleNumQuestionsChange}
								placeholder="Enter the number of questions"
								min="1"
								max="50"
							/>
							
							<div className="question-preview">
								<div className="preview-icon">
									{selectedNumQuestions || "0"}
								</div>
								<p>Questions Selected</p>
							</div>
						</div>
					)
				case 3:
					return (
						<div className="step-content confirmation-step">
							<h2 className="confirmation-title">Confirmation</h2>
							<div className="confirmation-details">
								<p><strong>Subject:</strong> {selectedSubject}</p>
								<p><strong>Number of Questions:</strong> {selectedNumQuestions}</p>
							</div>
							
							<div className="subject-confirmation" style={{ 
								background: getSubjectGradient(selectedSubject)
							}}>
								<div className="confirmation-icon">
									{selectedSubject.charAt(0)}
								</div>
								<h4>Ready for {selectedSubject} Quiz!</h4>
								<p>Prepare yourself for an exciting challenge</p>
							</div>
						</div>
					)
				default:
					return null
			}
		}

		const renderProgressBar = () => {
			const progress = currentStep === 3 ? 100 : ((currentStep - 1) / 2) * 100
			return (
				<div className="progress-3d-container">
					<div className="progress-3d">
						<div
							className="progress-3d-bar"
							role="progressbar"
							style={{ 
								width: `${progress}%`,
								background: selectedSubject ? getSubjectGradient(selectedSubject) : 'linear-gradient(45deg, #667eea, #764ba2)'
							}}
							aria-valuenow={progress}>
							<span className="progress-text">Step {currentStep}</span>
						</div>
					</div>
				</div>
			)
		}

		return (
			<section className="mt-5 quiz-stepper-3d">
				<h3 className="stepper-title mb-4">
					Welcome to quiz online
				</h3>
				{renderProgressBar()}
				<div className="card-3d">
					<div className="card-3d-body">
						{renderStepContent()}
						<div className="button-container">
							{currentStep > 1 && (
								<button className="btn btn-3d btn-previous" onClick={handlePrevious}>
									Previous
								</button>
							)}
							{currentStep < 3 && (
								<button
									className="btn btn-3d btn-next"
									onClick={handleNext}
									disabled={
										(currentStep === 1 && !selectedSubject) ||
										(currentStep === 2 && !selectedNumQuestions)
									}>
									Next
								</button>
							)}
							{currentStep === 3 && (
								<button className="btn btn-3d btn-start" onClick={handleNext}>
									Start Quiz
								</button>
							)}
						</div>
					</div>
				</div>
				
				<style>{`
					.quiz-stepper-3d {
						perspective: 1000px;
						padding: 20px;
						background: linear-gradient(135deg, #c3cfe2 0%, #f5f7fa 100%);
						min-height: 80vh;
						position: relative;
						overflow: hidden;
					}
					
					.quiz-stepper-3d::before {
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
					
					.stepper-title {
						color: #4a4a8a;
						text-align: center;
						font-size: 2rem;
						margin-bottom: 30px;
						text-shadow: 0 2px 4px rgba(0,0,0,0.1);
						position: relative;
						z-index: 1;
					}
					
					.progress-3d-container {
						margin-bottom: 30px;
						perspective: 1000px;
						position: relative;
						z-index: 1;
					}
					
					.progress-3d {
						height: 30px;
						background: rgba(255, 255, 255, 0.2);
						border-radius: 15px;
						box-shadow: 
							inset 0 1px 3px rgba(0,0,0,0.3),
							0 5px 15px rgba(0,0,0,0.2);
						position: relative;
						overflow: hidden;
						transform-style: preserve-3d;
					}
					
					.progress-3d-bar {
						height: 100%;
						border-radius: 15px;
						transition: width 0.5s ease, background 0.5s ease;
						position: relative;
						transform: translateZ(10px);
						display: flex;
						align-items: center;
						justify-content: center;
					}
					
					.progress-text {
						color: white;
						font-weight: bold;
						text-shadow: 0 1px 2px rgba(0,0,0,0.3);
						z-index: 2;
					}
					
					.card-3d {
						background: rgba(255, 255, 255, 0.9);
						border-radius: 20px;
						box-shadow: 
							0 20px 40px rgba(0, 0, 0, 0.2),
							0 10px 20px rgba(0, 0, 0, 0.1);
						padding: 30px;
						transform-style: preserve-3d;
						transform: rotateX(5deg);
						transition: transform 0.3s ease;
						border: 1px solid rgba(0,0,0,0.1);
						position: relative;
						z-index: 1;
					}
					
					.card-3d:hover {
						transform: rotateX(0deg) translateY(-10px);
					}
					
					.card-3d-body {
						transform: translateZ(20px);
					}
					
					.step-content {
						margin-bottom: 30px;
						transform: translateZ(15px);
					}
					
					.confirmation-step {
						text-align: center;
					}
					
					.confirmation-title {
						color: #4a4a8a;
						margin-bottom: 20px;
						transform: translateZ(20px);
					}
					
					.confirmation-details {
						background: rgba(102, 126, 234, 0.1);
						padding: 20px;
						border-radius: 15px;
						transform: translateZ(15px);
						margin-bottom: 20px;
						box-shadow: 0 5px 15px rgba(0,0,0,0.05);
					}
					
					.confirmation-details p {
						margin: 10px 0;
						font-size: 1.2rem;
					}
					
					.subject-preview, .subject-confirmation {
						margin-top: 20px;
						padding: 20px;
						border-radius: 15px;
						color: white;
						box-shadow: 0 5px 15px rgba(0,0,0,0.1);
						transform: translateZ(10px);
						text-align: center;
						position: relative;
						overflow: hidden;
					}
					
					.subject-preview::before, .subject-confirmation::before {
						content: "";
						position: absolute;
						top: -50%;
						left: -50%;
						width: 200%;
						height: 200%;
						background: radial-gradient(circle, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 70%);
						animation: rotate 20s linear infinite;
					}
					
					.subject-preview-icon, .confirmation-icon {
						width: 60px;
						height: 60px;
						border-radius: 50%;
						background: rgba(255, 255, 255, 0.2);
						display: flex;
						align-items: center;
						justify-content: center;
						font-size: 1.5rem;
						font-weight: bold;
						margin: 0 auto 15px;
						box-shadow: 0 5px 15px rgba(0,0,0,0.1);
						position: relative;
						z-index: 1;
					}
					
					.subject-preview h4, .subject-confirmation h4 {
						margin: 0 0 10px 0;
						position: relative;
						z-index: 1;
					}
					
					.subject-preview p, .subject-confirmation p {
						margin: 0;
						position: relative;
						z-index: 1;
					}
					
					.question-preview {
						text-align: center;
						margin-top: 30px;
					}
					
					.preview-icon {
						width: 80px;
						height: 80px;
						border-radius: 50%;
						background: linear-gradient(135deg, #667eea, #764ba2);
						display: flex;
						align-items: center;
						justify-content: center;
						font-size: 2rem;
						color: white;
						margin: 0 auto 15px;
						box-shadow: 0 5px 15px rgba(0,0,0,0.2);
					}
					
					.3d-select, .3d-input {
						padding: 15px;
						border-radius: 10px;
						border: 2px solid #ddd;
						font-size: 1rem;
						transition: all 0.3s ease;
						box-shadow: 0 5px 15px rgba(0,0,0,0.1);
						transform: translateZ(10px);
					}
					
					.3d-select:focus, .3d-input:focus {
						border-color: #667eea;
						box-shadow: 0 5px 15px rgba(102, 126, 234, 0.3);
						outline: none;
					}
					
					.button-container {
						display: flex;
						justify-content: space-between;
						margin-top: 30px;
						gap: 15px;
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
					
					.btn-previous {
						background: linear-gradient(45deg, #6c757d, #495057);
						color: white;
					}
					
					.btn-next {
						background: linear-gradient(45deg, #007bff, #0056b3);
						color: white;
					}
					
					.btn-start {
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
						.button-container {
							flex-direction: column;
						}
						
						.stepper-title {
							font-size: 1.5rem;
						}
					}
				`}</style>
			</section>
		)
 }

 export default QuizStepper