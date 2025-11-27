import { Link } from 'react-router-dom'

const Admin = () => {

	return (
		<section className="admin-3d container">
			<div className="admin-card-3d">
				<h2 className="admin-title mt-5">Welcome to Admin Dashboard</h2>
				<hr className="admin-divider" />
				
				<div className="admin-options">
					<Link to={"/create-quiz"} className="admin-option-card create-card">
						<div className="option-content">
							<div className="option-icon">+</div>
							<h3>Create Quiz</h3>
							<p>Add new questions to the quiz database</p>
						</div>
					</Link>
					
					<Link to={"/all-quizzes"} className="admin-option-card manage-card">
						<div className="option-content">
							<div className="option-icon">⚙️</div>
							<h3>Manage Quizzes</h3>
							<p>View, edit, or delete existing quizzes</p>
						</div>
					</Link>
				</div>
				
				<div className="subject-showcase-admin">
					<h3>Popular Subjects</h3>
					<div className="subject-grid">
						<div className="subject-item math-bg">
							<span>∑ Mathematics</span>
						</div>
						<div className="subject-item history-bg">
							<span>🏛 History</span>
						</div>
						<div className="subject-item geography-bg">
							<span>🌍 Geography</span>
						</div>
					</div>
				</div>
			</div>
			
			<style>{`
				.admin-3d {
					display: flex;
					justify-content: center;
					align-items: center;
					min-height: 80vh;
					perspective: 1000px;
					background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
					padding: 20px;
				}
				
				.admin-card-3d {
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
					max-width: 800px;
					width: 100%;
				}
				
				.admin-card-3d:hover {
					transform: rotateX(0deg) translateY(-10px);
				}
				
				.admin-title {
					color: #4a4a8a;
					text-align: center;
					font-size: 2.5rem;
					margin-bottom: 20px;
					transform: translateZ(20px);
				}
				
				.admin-divider {
					border-top: 2px solid rgba(102, 126, 234, 0.3);
					margin: 30px 0;
					transform: translateZ(10px);
				}
				
				.admin-options {
					display: flex;
					gap: 30px;
					flex-wrap: wrap;
					justify-content: center;
					margin-bottom: 40px;
				}
				
				.admin-option-card {
					flex: 1;
					min-width: 250px;
					border-radius: 15px;
					padding: 30px;
					text-decoration: none;
					color: white;
					transition: all 0.3s ease;
					transform-style: preserve-3d;
					transform: translateZ(15px);
					box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
				}
				
				.admin-option-card:hover {
					transform: translateZ(25px) translateY(-10px);
					box-shadow: 0 15px 30px rgba(0, 0, 0, 0.3);
				}
				
				.create-card {
					background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
				}
				
				.manage-card {
					background: linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%);
				}
				
				.option-content {
					text-align: center;
				}
				
				.option-icon {
					font-size: 3rem;
					margin-bottom: 15px;
				}
				
				.option-content h3 {
					font-size: 1.8rem;
					margin-bottom: 15px;
					transform: translateZ(10px);
				}
				
				.option-content p {
					font-size: 1.1rem;
					opacity: 0.9;
					transform: translateZ(5px);
				}
				
				.subject-showcase-admin {
					background: rgba(102, 126, 234, 0.1);
					border-radius: 15px;
					padding: 20px;
					transform: translateZ(10px);
				}
				
				.subject-showcase-admin h3 {
					color: #4a4a8a;
					text-align: center;
					margin-bottom: 20px;
				}
				
				.subject-grid {
					display: flex;
					gap: 15px;
					justify-content: center;
					flex-wrap: wrap;
				}
				
				.subject-item {
					padding: 15px 25px;
					border-radius: 10px;
					color: white;
					font-weight: bold;
					box-shadow: 0 5px 15px rgba(0,0,0,0.1);
				}
				
				.math-bg {
					background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
					min-width: 150px;
					text-align: center;
					background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white"><path d="M16 4h2a2 2 0 0 1 2 2v1h-2V6h-2V4zM4 6a2 2 0 0 1 2-2h2v2H6v1H4V6zm2 4H4v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10h-2v10H6V10zm4-2h4a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1V11a1 1 0 0 1 1-1z"/></svg>');
					background-repeat: no-repeat;
					background-position: 10px center;
					background-size: 24px;
					padding-left: 40px;
					display: flex;
					align-items: center;
				}
				
				.history-bg {
					background: linear-gradient(135deg, #ff758c 0%, #ff7eb3 100%);
					min-width: 150px;
					text-align: center;
					background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/></svg>');
					background-repeat: no-repeat;
					background-position: 10px center;
					background-size: 24px;
					padding-left: 40px;
					display: flex;
					align-items: center;
				}
				
				.geography-bg {
					background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
					min-width: 150px;
					text-align: center;
					background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg>');
					background-repeat: no-repeat;
					background-position: 10px center;
					background-size: 24px;
					padding-left: 40px;
					display: flex;
					align-items: center;
				}
				
				@media (max-width: 768px) {
					.admin-options {
						flex-direction: column;
					}
					
					.admin-option-card {
						width: 100%;
					}
				}
			`}</style>
		</section>
	)
}

export default Admin