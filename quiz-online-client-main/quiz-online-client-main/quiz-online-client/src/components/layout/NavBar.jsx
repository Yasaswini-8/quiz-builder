import { NavLink, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { getCurrentUser, logout } from "../../../utils/QuizService"

const Navbar = () => {
	const [currentUser, setCurrentUser] = useState(null);
	const navigate = useNavigate();

	useEffect(() => {
		setCurrentUser(getCurrentUser());
	}, []);

	const logOut = () => {
		logout();
		setCurrentUser(null);
		navigate("/login");
	};

	return (
		<nav className="navbar-3d navbar-expand-lg px-5 shadow sticky-top">
			<div className="container-fluid">
				<NavLink className="navbar-brand-3d" to={"/"}>
					<div className="brand-content">
						<span className="brand-text">Online Quiz App</span>
					</div>
				</NavLink>
				<button
					className="navbar-toggler-3d"
					type="button"
					data-bs-toggle="collapse"
					data-bs-target="#navbarNav"
					aria-controls="navbarNav"
					aria-expanded="false"
					aria-label="Toggle navigation">
					<span className="navbar-toggler-icon-3d"></span>
				</button>
				<div className="collapse navbar-collapse" id="navbarNav">
					<ul className="navbar-nav ml-auto">
						{!currentUser && (
							<>
								<li className="nav-item-3d">
									<NavLink className="nav-link-3d" to={"/login"}>
										Login
									</NavLink>
								</li>
								<li className="nav-item-3d">
									<NavLink className="nav-link-3d" to={"/register"}>
										Register
									</NavLink>
								</li>
							</>
						)}

						{currentUser && (
							<>
								<li className="nav-item-3d">
									<NavLink className="nav-link-3d" to={"/admin"}>
										Admin
									</NavLink>
								</li>
								<li className="nav-item-3d">
									<NavLink className="nav-link-3d" to={"/quiz-stepper"}>
										Take Quiz
									</NavLink>
								</li>
								<li className="nav-item-3d">
									<span className="nav-link-3d" onClick={logOut} style={{cursor: 'pointer'}}>
										Logout ({currentUser.username})
									</span>
								</li>
							</>
						)}
					</ul>
				</div>
			</div>
			
			<style>{`
				.navbar-3d {
					background: rgba(255, 255, 255, 0.9);
					backdrop-filter: blur(10px);
					border-bottom: 1px solid rgba(0, 0, 0, 0.1);
					box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
					transform-style: preserve-3d;
					position: relative;
					z-index: 1000;
					position: relative;
					overflow: hidden;
				}
				
				.navbar-3d::before {
					content: "";
					position: absolute;
					top: -50%;
					left: -50%;
					width: 200%;
					height: 200%;
					background: radial-gradient(circle, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 70%);
					animation: rotate 30s linear infinite;
					z-index: 0;
				}
				
				.navbar-brand-3d {
					font-size: 1.8rem;
					font-weight: bold;
					color: #4a4a8a !important;
					text-decoration: none;
					transform: translateZ(20px);
					transition: all 0.3s ease;
					position: relative;
					z-index: 1;
				}
				
				.brand-content {
					background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
					-webkit-background-clip: text;
					-webkit-text-fill-color: transparent;
					background-clip: text;
					padding: 5px 15px;
					border-radius: 10px;
					box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
				}
				
				.navbar-brand-3d:hover {
					transform: translateZ(30px) translateY(-3px);
				}
				
				.navbar-toggler-3d {
					border: none;
					background: rgba(102, 126, 234, 0.2);
					border-radius: 10px;
					padding: 8px 12px;
					transform: translateZ(15px);
				}
				
				.navbar-toggler-icon-3d {
					background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3e%3cpath stroke='rgba%2874, 74, 138, 0.8%29' stroke-linecap='round' stroke-miterlimit='10' stroke-width='2' d='M4 7h22M4 15h22M4 23h22'/%3e%3c/svg%3e");
					transform: translateZ(10px);
				}
				
				.nav-item-3d {
					margin: 0 10px;
					transform: translateZ(15px);
					position: relative;
					z-index: 1;
				}
				
				.nav-link-3d {
					color: #4a4a8a !important;
					font-weight: 600;
					padding: 10px 20px !important;
					border-radius: 10px;
					transition: all 0.3s ease;
					position: relative;
					transform: translateZ(10px);
					z-index: 1;
				}
				
				.nav-link-3d:hover, .nav-link-3d.active {
					background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
					color: white !important;
					transform: translateZ(20px) translateY(-3px);
					box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
				}
				
				.nav-link-3d::before {
					content: '';
					position: absolute;
					top: 0;
					left: 0;
					right: 0;
					bottom: 0;
					background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
					border-radius: 10px;
					z-index: -1;
					opacity: 0;
					transition: opacity 0.3s ease;
				}
				
				.nav-link-3d:hover::before, .nav-link-3d.active::before {
					opacity: 1;
				}
				
				@keyframes rotate {
					0% {
						transform: rotate(0deg);
					}
					100% {
						transform: rotate(360deg);
					}
				}
				
				@media (max-width: 992px) {
					.navbar-collapse {
						background: rgba(255, 255, 255, 0.95);
						border-radius: 10px;
						padding: 20px;
						margin-top: 15px;
						box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
					}
					
					.nav-item-3d {
						margin: 10px 0;
					}
				}
			`}</style>
		</nav>
	)
}

export default Navbar