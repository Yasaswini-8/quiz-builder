import { useLocation } from "react-router-dom"

 const QuizResult = () => {
		const location = useLocation()
		const { quizQuestions, totalScores, subject } = location.state || {}
		const numQuestions = quizQuestions?.length || 0
		const percentage = numQuestions > 0 ? Math.round((totalScores / numQuestions) * 100) : 0

		const handleRetakeQuiz = () => {
			window.location.href = "/quiz-stepper"
		}

		// Determine performance message based on score
		const getPerformanceMessage = () => {
			if (percentage >= 90) return "Excellent! 🎉"
			if (percentage >= 70) return "Great job! 👍"
			if (percentage >= 50) return "Good effort! 👌"
			return "Keep practicing! 💪"
		}

		// Determine score color based on percentage
		const getScoreColor = () => {
			if (percentage >= 90) return "#28a745"
			if (percentage >= 70) return "#17a2b8"
			if (percentage >= 50) return "#ffc107"
			return "#dc3545"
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
			<section className="quiz-result-3d container mt-5">
				<div className="result-card-3d">
					<div className="subject-header" style={{ 
						background: getSubjectGradient(subject)
					}}>
						<div className="subject-icon-result">
							{getSubjectIcon(subject)}
						</div>
						<h3 className="subject-result-title">{subject} Quiz Results</h3>
					</div>
					
					<div className="score-display">
						<div className="score-circle" style={{ borderColor: getScoreColor() }}>
							<span className="score-percentage" style={{ color: getScoreColor() }}>
								{percentage}%
							</span>
						</div>
						<h5 className="score-text">
							You answered {totalScores} out of {numQuestions} questions correctly.
						</h5>
						<p className="performance-message">{getPerformanceMessage()}</p>
					</div>
					
					<div className="result-details">
						<div className="detail-item">
							<span className="detail-label">Total Questions:</span>
							<span className="detail-value">{numQuestions}</span>
						</div>
						<div className="detail-item">
							<span className="detail-label">Correct Answers:</span>
							<span className="detail-value">{totalScores}</span>
						</div>
						<div className="detail-item">
							<span className="detail-label">Incorrect Answers:</span>
							<span className="detail-value">{numQuestions - totalScores}</span>
						</div>
					</div>
					
					<button className="btn btn-3d btn-retake" onClick={handleRetakeQuiz}>
						Retake this quiz
					</button>
				</div>
				
				<style>{`
					.quiz-result-3d {
						display: flex;
						justify-content: center;
						align-items: center;
						min-height: 80vh;
						perspective: 1000px;
						background: linear-gradient(135deg, #c3cfe2 0%, #f5f7fa 100%);
						padding: 20px;
						position: relative;
						overflow: hidden;
					}
					
					.quiz-result-3d::before {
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
					
					.result-card-3d {
						background: rgba(255, 255, 255, 0.9);
						border-radius: 20px;
						padding: 40px;
						box-shadow: 
							0 20px 40px rgba(0, 0, 0, 0.2),
							0 10px 20px rgba(0, 0, 0, 0.1);
						transform-style: preserve-3d;
						transform: rotateX(5deg);
						transition: transform 0.3s ease;
						border: 1px solid rgba(0,0,0,0.1);
						max-width: 600px;
						width: 100%;
						position: relative;
						z-index: 1;
					}
					
					.result-card-3d:hover {
						transform: rotateX(0deg) translateY(-10px);
					}
					
					.subject-header {
						padding: 20px;
						border-radius: 15px;
						margin: -40px -40px 30px -40px;
						display: flex;
						align-items: center;
						justify-content: center;
						gap: 15px;
						box-shadow: 0 5px 15px rgba(0,0,0,0.1);
						position: relative;
						overflow: hidden;
					}
					
					.subject-header::before {
						content: "";
						position: absolute;
						top: -50%;
						left: -50%;
						width: 200%;
						height: 200%;
						background: radial-gradient(circle, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 70%);
						animation: rotate 20s linear infinite;
					}
					
					.subject-icon-result {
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
					
					.subject-result-title {
						margin: 0;
						color: white;
						position: relative;
						z-index: 1;
					}
					
					.score-display {
						text-align: center;
						margin: 30px 0;
						position: relative;
						z-index: 1;
					}
					
					.score-circle {
						width: 150px;
						height: 150px;
						border-radius: 50%;
						border: 10px solid;
						display: flex;
						align-items: center;
						justify-content: center;
						margin: 0 auto 20px;
						background: rgba(255, 255, 255, 0.8);
						box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
						transform: translateZ(25px);
						transition: transform 0.3s ease;
					}
					
					.score-circle:hover {
						transform: translateZ(35px) scale(1.05);
					}
					
					.score-percentage {
						font-size: 3rem;
						font-weight: bold;
					}
					
					.score-text {
						color: #4a4a8a;
						font-size: 1.3rem;
						margin: 20px 0;
						transform: translateZ(15px);
					}
					
					.performance-message {
						font-size: 1.5rem;
						font-weight: bold;
						margin: 10px 0 30px;
						transform: translateZ(15px);
					}
					
					.result-details {
						background: rgba(102, 126, 234, 0.1);
						border-radius: 15px;
						padding: 20px;
						margin: 30px 0;
						transform: translateZ(10px);
					}
					
					.detail-item {
						display: flex;
						justify-content: space-between;
						padding: 10px 0;
						border-bottom: 1px solid rgba(0, 0, 0, 0.1);
					}
					
					.detail-item:last-child {
						border-bottom: none;
					}
					
					.detail-label {
						font-weight: bold;
						color: #4a4a8a;
					}
					
					.detail-value {
						font-weight: bold;
						color: #667eea;
					}
					
					.btn-retake {
						background: linear-gradient(45deg, #667eea, #764ba2);
						color: white;
						padding: 15px 30px;
						border: none;
						border-radius: 10px;
						font-size: 1.1rem;
						font-weight: bold;
						cursor: pointer;
						transition: all 0.3s ease;
						transform: translateZ(15px);
						box-shadow: 0 5px 15px rgba(0,0,0,0.2);
						width: 100%;
					}
					
					.btn-retake:hover {
						transform: translateZ(25px) translateY(-5px);
						box-shadow: 0 10px 25px rgba(0,0,0,0.3);
					}
					
					.btn-retake:active {
						transform: translateZ(15px) translateY(0);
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
						.subject-header {
							flex-direction: column;
							text-align: center;
							margin: -40px -40px 20px -40px;
						}
					}
				`}</style>
			</section>
		)
 }

 export default QuizResult