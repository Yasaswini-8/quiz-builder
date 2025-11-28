import "bootstrap/dist/css/bootstrap.min.css"
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom"
import Home from "./components/Home"
import QuizStepper from "./components/quiz/QuizStepper"
import Quiz from "./components/quiz/Quiz"
import QuizResult from "./components/quiz/QuizResult"
import GetAllQuiz from "./components/quiz/GetAllQuiz"
import AddQuestion from "./components/question/AddQuestion"
import UpdateQuestion from "./components/question/UpdateQuestion"
import Navbar from "./components/layout/NavBar"
import Admin from "./components/Admin"
import Login from "./components/auth/Login"
import Register from "./components/auth/Register"

function AppContent() {
	const location = useLocation();
	const hideNavbar = location.pathname === '/login' || location.pathname === '/register';

	return (
		<main className="container-3d mt-5 mb-5">
			{!hideNavbar && <Navbar />}
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/quiz-stepper" element={<QuizStepper />} />
				<Route path="/take-quiz" element={<Quiz />} />
				<Route path="/login" element={<Login />} />
				<Route path="/register" element={<Register />} />
				<Route path="/admin" element={<Admin />} />

				<Route path="/create-quiz" element={<AddQuestion />} />
				<Route path="/update-quiz/:id" element={<UpdateQuestion />} />
				<Route path="/all-quizzes" element={<GetAllQuiz />} />
				<Route path="/quiz-result" element={<QuizResult />} />
			</Routes>
			
			<style>{`
				.container-3d {
					perspective: 1000px;
					min-height: 100vh;
					transform-style: preserve-3d;
				}
				
				body {
					background: linear-gradient(135deg, #c3cfe2 0%, #f5f7fa 100%);
					font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
					overflow-x: hidden;
					margin: 0;
					padding: 0;
					position: relative;
				}
				
				body::before {
					content: "";
					position: fixed;
					top: -50%;
					left: -50%;
					width: 200%;
					height: 200%;
					background: 
						radial-gradient(circle at 10% 20%, rgba(255, 154, 158, 0.1) 0%, transparent 20%),
						radial-gradient(circle at 90% 80%, rgba(161, 196, 253, 0.1) 0%, transparent 20%),
						radial-gradient(circle at 50% 50%, rgba(212, 252, 121, 0.1) 0%, transparent 20%);
					z-index: -1;
					animation: bg-float 20s infinite linear;
				}
				
				* {
					transform-style: preserve-3d;
				}
				
				h1, h2, h3, h4, h5, h6 {
					transform: translateZ(10px);
				}
				
				p {
					transform: translateZ(5px);
				}
				
				@keyframes float {
					0% {
						transform: translateY(0px);
					}
					50% {
						transform: translateY(-10px);
					}
					100% {
						transform: translateY(0px);
					}
				}
				
				.floating {
					animation: float 3s ease-in-out infinite;
				}
				
				@keyframes bg-float {
					0% {
						transform: rotate(0deg);
					}
					100% {
						transform: rotate(360deg);
					}
				}
				
				@media (max-width: 768px) {
					.container-3d {
						margin-top: 20px;
						margin-bottom: 20px;
					}
				}
			`}</style>
		</main>
	);
}

function App() {
	return (
		<Router>
			<AppContent />
		</Router>
	);
}

export default App