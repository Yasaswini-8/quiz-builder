import PropTypes from 'prop-types';

const AnswerOptions = ({ question, isChecked, handleAnswerChange, handleCheckboxChange }) => {
	if (!question) {
		return (
			<div className="no-questions-message">
				No questions available, <br /> you may try again by reducing your requested number of
				questions on this topic
			</div>
		)
	}

	const { id, questionType, choices } = question

	if (questionType === "single") {
		return (
			<div className="answer-options-container">
				{choices && choices.sort ? choices.sort().map((choice) => (
					<div key={choice} className="form-check answer-option-3d">
						<input
							className="form-check-input"
							type="radio"
							id={`${id}-${choice}`}
							name={id}
							value={choice}
							checked={isChecked ? isChecked(id, choice) : false}
							onChange={() => handleAnswerChange && handleAnswerChange(id, choice)}
						/>
						<label htmlFor={`${id}-${choice}`} className="form-check-label ms-2">
							{choice}
						</label>
					</div>
				)) : null}
				
				<style>{`
					.answer-options-container {
						display: flex;
						flex-direction: column;
						gap: 15px;
					}
					
					.answer-option-3d {
						padding: 20px;
						border-radius: 15px;
						background: rgba(255, 255, 255, 0.7);
						border: 2px solid transparent;
						transition: all 0.3s ease;
						transform-style: preserve-3d;
						transform: translateZ(5px);
						box-shadow: 0 5px 15px rgba(0,0,0,0.1);
						cursor: pointer;
						position: relative;
						overflow: hidden;
					}
					
					.answer-option-3d::before {
						content: "";
						position: absolute;
						top: -50%;
						left: -50%;
						width: 200%;
						height: 200%;
						background: radial-gradient(circle, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 70%);
						animation: rotate 20s linear infinite;
						opacity: 0;
						transition: opacity 0.3s ease;
					}
					
					.answer-option-3d:hover {
						background: rgba(102, 126, 234, 0.1);
						transform: translateZ(10px) translateY(-3px);
						border-color: #667eea;
						box-shadow: 0 8px 20px rgba(0,0,0,0.15);
					}
					
					.answer-option-3d:hover::before {
						opacity: 1;
					}
					
					.answer-option-3d input:checked + label {
						font-weight: bold;
						color: #4a4a8a;
					}
					
					.form-check-input {
						transform: scale(1.3) translateZ(10px);
						margin-right: 10px;
					}
					
					.form-check-label {
						font-size: 1.1rem;
						cursor: pointer;
						transform: translateZ(5px);
					}
					
					.no-questions-message {
						text-align: center;
						padding: 30px;
						background: rgba(255, 255, 255, 0.7);
						border-radius: 15px;
						font-size: 1.2rem;
						color: #666;
						box-shadow: 0 5px 15px rgba(0,0,0,0.1);
					}
					
					@keyframes rotate {
						0% {
							transform: rotate(0deg);
						}
						100% {
							transform: rotate(360deg);
						}
					}
				`}</style>
			</div>
		)
	} else if (questionType === "multiple") {
		return (
			<div className="answer-options-container">
				{choices && choices.sort ? choices.sort().map((choice) => (
					<div key={choice} className="form-check answer-option-3d">
						<input
							className="form-check-input"
							type="checkbox"
							id={`${id}-${choice}`}
							name={id}
							value={choice}
							checked={isChecked ? isChecked(id, choice) : false}
							onChange={() => handleCheckboxChange && handleCheckboxChange(id, choice)}
						/>
						<label htmlFor={`${id}-${choice}`} className="form-check-label ms-2">
							{choice}
						</label>
					</div>
				)) : null}
				
				<style>{`
					.answer-options-container {
						display: flex;
						flex-direction: column;
						gap: 15px;
					}
					
					.answer-option-3d {
						padding: 20px;
						border-radius: 15px;
						background: rgba(255, 255, 255, 0.7);
						border: 2px solid transparent;
						transition: all 0.3s ease;
						transform-style: preserve-3d;
						transform: translateZ(5px);
						box-shadow: 0 5px 15px rgba(0,0,0,0.1);
						cursor: pointer;
						position: relative;
						overflow: hidden;
					}
					
					.answer-option-3d::before {
						content: "";
						position: absolute;
						top: -50%;
						left: -50%;
						width: 200%;
						height: 200%;
						background: radial-gradient(circle, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 70%);
						animation: rotate 20s linear infinite;
						opacity: 0;
						transition: opacity 0.3s ease;
					}
					
					.answer-option-3d:hover {
						background: rgba(102, 126, 234, 0.1);
						transform: translateZ(10px) translateY(-3px);
						border-color: #667eea;
						box-shadow: 0 8px 20px rgba(0,0,0,0.15);
					}
					
					.answer-option-3d:hover::before {
						opacity: 1;
					}
					
					.answer-option-3d input:checked + label {
						font-weight: bold;
						color: #4a4a8a;
					}
					
					.form-check-input {
						transform: scale(1.3) translateZ(10px);
						margin-right: 10px;
					}
					
					.form-check-label {
						font-size: 1.1rem;
						cursor: pointer;
						transform: translateZ(5px);
					}
					
					.no-questions-message {
						text-align: center;
						padding: 30px;
						background: rgba(255, 255, 255, 0.7);
						border-radius: 15px;
						font-size: 1.2rem;
						color: #666;
						box-shadow: 0 5px 15px rgba(0,0,0,0.1);
					}
					
					@keyframes rotate {
						0% {
							transform: rotate(0deg);
						}
						100% {
							transform: rotate(360deg);
						}
					}
				`}</style>
			</div>
		)
	} else {
		return null
	}
}

AnswerOptions.propTypes = {
	question: PropTypes.shape({
		id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
		questionType: PropTypes.string,
		choices: PropTypes.arrayOf(PropTypes.string)
	}),
	isChecked: PropTypes.func,
	handleAnswerChange: PropTypes.func,
	handleCheckboxChange: PropTypes.func
};

export default AnswerOptions