const Home = () => {
	return (
		<main className="home-container">
			<div className="welcome-card">
				<h1 className="welcome-title">Welcome to Online Quiz</h1>
				<h2 className="welcome-subtitle">Test Your Knowledge in Style</h2>
				
				<div className="subject-showcase">
					<div className="subject-card math-card">
						<div className="subject-icon math-icon">
							<div className="subject-image math-image"></div>
						</div>
						<h3>Mathematics</h3>
						<p>Challenge your numerical skills</p>
					</div>
					
					<div className="subject-card history-card">
						<div className="subject-icon history-icon">
							<div className="subject-image history-image"></div>
						</div>
						<h3>History</h3>
						<p>Explore the past</p>
					</div>
					
					<div className="subject-card geography-card">
						<div className="subject-icon geography-icon">
							<div className="subject-image geography-image"></div>
						</div>
						<h3>Geography</h3>
						<p>Discover the world</p>
					</div>
				</div>
				
				<p className="welcome-text">
					Challenge yourself with our interactive quizzes on various subjects. 
					Experience learning like never before with our engaging 3D interface!
				</p>
				<a href="/quiz-stepper" className="start-button">
					Get Started
				</a>
			</div>
			
			<style>{`
				.home-container {
					display: flex;
					justify-content: center;
					align-items: center;
					min-height: 80vh;
					background: linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%);
					padding: 20px;
					position: relative;
					overflow: hidden;
				}
				
				.home-container::before {
					content: "";
					position: absolute;
					top: -50%;
					left: -50%;
					width: 200%;
					height: 200%;
					background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 70%);
					animation: rotate 20s linear infinite;
				}
				
				.welcome-card {
					background: rgba(255, 255, 255, 0.15);
					backdrop-filter: blur(10px);
					border-radius: 20px;
					padding: 40px;
					text-align: center;
					box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
					border: 1px solid rgba(255, 255, 255, 0.2);
					position: relative;
					z-index: 2;
					max-width: 800px;
					animation: float 3s ease-in-out infinite;
				}
				
				.welcome-title {
					color: #4a4a8a;
					font-size: 3rem;
					margin-bottom: 10px;
					text-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
					transform: translateZ(30px);
				}
				
				.welcome-subtitle {
					color: #667eea;
					font-size: 1.5rem;
					margin-bottom: 30px;
					text-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
				}
				
				.subject-showcase {
					display: flex;
					justify-content: center;
					gap: 30px;
					margin: 40px 0;
					flex-wrap: wrap;
				}
				
				.subject-card {
					background: rgba(255, 255, 255, 0.2);
					border-radius: 15px;
					padding: 20px;
					width: 150px;
					transition: all 0.3s ease;
					transform-style: preserve-3d;
					transform: translateZ(10px);
					box-shadow: 0 5px 15px rgba(0,0,0,0.1);
				}
				
				.subject-card:hover {
					transform: translateZ(20px) translateY(-10px);
					background: rgba(255, 255, 255, 0.3);
					box-shadow: 0 10px 25px rgba(0,0,0,0.2);
				}
				
				.subject-icon {
					width: 80px;
					height: 80px;
					margin: 0 auto 15px;
					border-radius: 50%;
					display: flex;
					align-items: center;
					justify-content: center;
					font-size: 2rem;
					background-size: cover;
					background-position: center;
				}
				
				.subject-image {
					width: 100%;
					height: 100%;
					border-radius: 50%;
					background-size: cover;
					background-position: center;
				}
				
				.math-icon {
					background: linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%);
					position: relative;
				}
				
				.math-image {
					background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
					position: relative;
				}
				
				.history-icon {
					background: linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%);
					position: relative;
				}
				
				.history-image {
					background: linear-gradient(135deg, #ff758c 0%, #ff7eb3 100%);
					position: relative;
				}
				
				.geography-icon {
					background: linear-gradient(135deg, #d4fc79 0%, #96e6a1 100%);
					position: relative;
				}
				
				.geography-image {
					background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
					position: relative;
				}
				
				.subject-card h3 {
					color: #4a4a8a;
					margin: 10px 0 5px;
				}
				
				.subject-card p {
					color: #666;
					font-size: 0.9rem;
				}
				
				.welcome-text {
					color: #4a4a8a;
					font-size: 1.1rem;
					line-height: 1.6;
					margin-bottom: 30px;
				}
				
				.start-button {
					background: linear-gradient(45deg, #667eea, #764ba2);
					color: white;
					padding: 15px 30px;
					border-radius: 50px;
					text-decoration: none;
					font-weight: bold;
					font-size: 1.2rem;
					transition: all 0.3s ease;
					box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
					display: inline-block;
					transform: translateZ(20px);
				}
				
				.start-button:hover {
					transform: translateY(-5px) translateZ(30px);
					box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);
				}
				
				@keyframes float {
					0% {
						transform: translateY(0px) rotate(0deg);
					}
					50% {
						transform: translateY(-20px) rotate(5deg);
					}
					100% {
						transform: translateY(0px) rotate(0deg);
					}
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
					.subject-showcase {
						flex-direction: column;
						align-items: center;
					}
					
					.welcome-title {
						font-size: 2rem;
					}
				}
			`}</style>
		</main>
	)
}

export default Home