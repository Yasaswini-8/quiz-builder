import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../../../utils/QuizService';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [glowActive, setGlowActive] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setMessage('');
        setLoading(true);

        try {
            const response = await login({ username, password });
            if (response.accessToken) {
                localStorage.setItem('user', JSON.stringify(response));
                navigate('/admin');
                window.location.reload();
            }
        } catch (error) {
            setMessage('Login failed. Please check your credentials.');
            setLoading(false);
        }
    };

    return (
        <div style={{position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 9999}}>
            <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
            
            <div className="glowing-login-container">
                <div className="glowing-login-box">
                    <div className="glowing-light"></div>
                    
                    <input 
                        type="checkbox" 
                        className="glowing-input-check" 
                        checked={glowActive}
                        onChange={(e) => setGlowActive(e.target.checked)}
                    />
                    
                    <h2>Login</h2>
                    
                    <form onSubmit={handleLogin}>
                        <div className="glowing-input-box">
                            <input
                                type="text"
                                name="username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                            <label>Username</label>
                            <span className="glowing-icon">
                                <ion-icon name="person"></ion-icon>
                            </span>
                            <span className="glowing-input-line"></span>
                        </div>

                        <div className="glowing-input-box">
                            <input
                                type="password"
                                name="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            <label>Password</label>
                            <span className="glowing-icon">
                                <ion-icon name="lock-closed"></ion-icon>
                            </span>
                            <span className="glowing-input-line"></span>
                        </div>

                        <div className="glowing-remember-forgot">
                            <label>
                                <input type="checkbox" /> Remember me
                            </label>
                            <a href="#">Forgot Password?</a>
                        </div>

                        <button type="submit" disabled={loading}>
                            {loading ? 'Loading...' : 'Login'}
                        </button>

                        {message && (
                            <div className="glowing-alert glowing-alert-danger">
                                {message}
                            </div>
                        )}
                    </form>

                    <div className="glowing-register-link">
                        <p>Don&apos;t have an account? <a href="/register">Register</a></p>
                    </div>

                    <div className="glowing-light-beam"></div>
                    
                    <div className="glowing-toggle">
                        <span className="glowing-text glowing-text-off">Off</span>
                        <span className="glowing-text glowing-text-on">On</span>
                    </div>
                </div>
            </div>

            <style>{`
                .glowing-login-container {
                    display: flex !important;
                    justify-content: center;
                    align-items: center;
                    min-height: 100vh;
                    background: #151f28 !important;
                    overflow: hidden;
                    font-family: 'Poppins', sans-serif;
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                }

                .glowing-login-container::before {
                    content: '';
                    position: absolute;
                    top: -50%;
                    left: -50%;
                    width: 200%;
                    height: 200%;
                    background: radial-gradient(circle, rgba(0, 247, 255, 0.15) 0%, rgba(0, 247, 255, 0) 70%);
                    animation: rotate-glow 20s linear infinite;
                    z-index: 0;
                }

                @keyframes rotate-glow {
                    0% {
                        transform: rotate(0deg);
                    }
                    100% {
                        transform: rotate(360deg);
                    }
                }

                .glowing-login-box {
                    position: relative;
                    width: 400px;
                    min-height: 550px;
                    background: #191919;
                    border-radius: 20px;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    padding: 40px;
                    z-index: 1;
                    box-shadow: 0 0 40px rgba(0, 247, 255, 0.3), 0 0 80px rgba(0, 247, 255, 0.1);
                }

                .glowing-login-box h2 {
                    font-size: 2em;
                    color: #fff;
                    text-align: center;
                    transition: .5s ease;
                    margin-bottom: 30px;
                    font-family: 'Poppins', sans-serif;
                }

                .glowing-input-check:checked ~ .glowing-login-box h2 {
                    color: #00f7ff;
                    text-shadow: 0 0 15px #00f7ff, 0 0 30px #00f7ff, 0 0 45px #00f7ff;
                }

                .glowing-input-box {
                    position: relative;
                    width: 310px;
                    margin: 30px 0;
                }

                .glowing-input-line {
                    position: absolute;
                    bottom: -2px;
                    left: 0;
                    width: 100%;
                    height: 2.5px;
                    background: #fff;
                    transition: .5s ease;
                }

                .glowing-input-check:checked ~ .glowing-login-box form .glowing-input-line {
                    background: #00f7ff;
                    box-shadow: 0 0 10px #00f7ff;
                }

                .glowing-input-box label {
                    position: absolute;
                    top: 50%;
                    left: 5px;
                    transform: translateY(-50%);
                    font-size: 1em;
                    color: #fff;
                    pointer-events: none;
                    transition: .5s ease;
                    font-family: 'Poppins', sans-serif;
                }

                .glowing-input-box input:focus ~ label,
                .glowing-input-box input:valid ~ label {
                    top: -5px;
                    font-size: 0.85em;
                }

                .glowing-input-check:checked ~ .glowing-login-box form .glowing-input-box label {
                    color: #00f7ff;
                    text-shadow: 0 0 10px #00f7ff, 0 0 20px #00f7ff;
                }

                .glowing-input-box input {
                    width: 100%;
                    height: 50px;
                    background: transparent;
                    border: none;
                    outline: none;
                    font-size: 1em;
                    color: #fff;
                    padding: 0 35px 0 5px;
                    transition: .5s ease;
                    font-family: 'Poppins', sans-serif;
                }

                .glowing-input-check:checked ~ .glowing-login-box form .glowing-input-box input {
                    color: #00f7ff;
                    text-shadow: 0 0 5px #00f7ff, 0 0 10px #00f7ff;
                }

                .glowing-icon {
                    position: absolute;
                    right: 8px;
                    top: 0;
                    color: #fff;
                    font-size: 1.2em;
                    line-height: 57px;
                    transition: .5s ease;
                }

                .glowing-input-check:checked ~ .glowing-login-box form .glowing-icon {
                    color: #00f7ff;
                    filter: drop-shadow(0 0 5px #00f7ff);
                }

                .glowing-remember-forgot {
                    color: #fff;
                    font-size: .9em;
                    margin: -15px 0 15px;
                    display: flex;
                    justify-content: space-between;
                    transition: .5s ease;
                    font-family: 'Poppins', sans-serif;
                    width: 100%;
                }

                .glowing-input-check:checked ~ .glowing-login-box form .glowing-remember-forgot {
                    color: #00f7ff;
                    text-shadow: 0 0 10px #00f7ff, 0 0 20px #00f7ff;
                }

                .glowing-remember-forgot label input {
                    accent-color: #fff;
                    margin-right: 3px;
                    transition: .5s ease;
                }

                .glowing-input-check:checked ~ .glowing-login-box form .glowing-remember-forgot label input {
                    accent-color: #00f7ff;
                }

                .glowing-remember-forgot a {
                    color: #fff;
                    text-decoration: none;
                    transition: color .5s ease;
                }

                .glowing-remember-forgot a:hover {
                    text-decoration: underline;
                }

                .glowing-input-check:checked ~ .glowing-login-box form .glowing-remember-forgot a {
                    color: #00f7ff;
                }

                .glowing-login-box button {
                    width: 100%;
                    height: 40px;
                    background: #fff;
                    border: none;
                    outline: none;
                    border-radius: 40px;
                    cursor: pointer;
                    font-size: 1em;
                    color: #191919;
                    font-weight: 500;
                    transition: .5s ease;
                    margin-top: 10px;
                    font-family: 'Poppins', sans-serif;
                }

                .glowing-input-check:checked ~ .glowing-login-box form button {
                    background: #00f7ff;
                    box-shadow: 0 0 25px #00f7ff, 0 0 50px #00f7ff, 0 0 75px #00f7ff;
                    color: #000;
                }

                .glowing-login-box button:disabled {
                    opacity: 0.7;
                    cursor: not-allowed;
                }

                .glowing-light {
                    position: absolute;
                    top: 0;
                    left: 50%;
                    transform: translateX(-50%);
                    width: 500px;
                    height: 10px;
                    background: #00f7ff;
                    border-radius: 20px;
                    box-shadow: 0 0 30px #00f7ff, 0 0 60px #00f7ff;
                    animation: pulse-light 3s ease-in-out infinite;
                }

                @keyframes pulse-light {
                    0%, 100% {
                        opacity: 1;
                        box-shadow: 0 0 30px #00f7ff, 0 0 60px #00f7ff;
                    }
                    50% {
                        opacity: 0.6;
                        box-shadow: 0 0 50px #00f7ff, 0 0 100px #00f7ff;
                    }
                }

                .glowing-register-link {
                    color: #fff;
                    font-size: .9em;
                    text-align: center;
                    margin: 25px 0 10px;
                    transition: .5s ease;
                    font-family: 'Poppins', sans-serif;
                }

                .glowing-input-check:checked ~ .glowing-login-box .glowing-register-link {
                    color: #00f7ff;
                    text-shadow: 0 0 10px #00f7ff, 0 0 20px #00f7ff;
                }

                .glowing-register-link p a {
                    color: #fff;
                    text-decoration: none;
                    font-weight: 600;
                    transition: color .5s ease;
                }

                .glowing-register-link p a:hover {
                    text-decoration: underline;
                }

                .glowing-input-check:checked ~ .glowing-login-box .glowing-register-link p a {
                    color: #00f7ff;
                }

                .glowing-light-beam {
                    position: absolute;
                    top: -200%;
                    left: 0;
                    width: 100%;
                    height: 950px;
                    background: linear-gradient(to bottom, rgba(0, 247, 255, 0.4) -50%, rgba(0, 247, 255, 0) 90%);
                    clip-path: polygon(20% 0, 80% 0, 100% 100%, 0 100%);
                    pointer-events: none;
                    transition: .5s ease;
                    opacity: 0;
                }

                .glowing-input-check:checked ~ .glowing-login-box .glowing-light-beam {
                    top: -90%;
                    opacity: 1;
                }

                .glowing-toggle {
                    position: absolute;
                    top: 20px;
                    right: -70px;
                    width: 60px;
                    height: 120px;
                    background: #191919;
                    border-radius: 10px;
                }

                .glowing-toggle::before {
                    content: '';
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    width: 10px;
                    height: 80%;
                    background: #000;
                }

                .glowing-toggle::after {
                    content: '';
                    position: absolute;
                    top: 5px;
                    left: 50%;
                    transform: translateX(-50%);
                    width: 45px;
                    height: 45px;
                    background: #333;
                    border: 2px solid #191919;
                    border-radius: 10px;
                    cursor: pointer;
                    box-shadow: 0 0 10px rgba(0, 0, 0, .5);
                    transition: .5s ease;
                }

                .glowing-input-check:checked ~ .glowing-login-box .glowing-toggle::after {
                    top: 65px;
                }

                .glowing-input-check {
                    position: absolute;
                    right: -70px;
                    top: 20px;
                    z-index: 1;
                    opacity: 0;
                    width: 60px;
                    height: 120px;
                    cursor: pointer;
                }

                .glowing-text {
                    position: absolute;
                    top: 17px;
                    left: 50%;
                    transform: translateX(-50%);
                    color: #fff;
                    font-size: 1em;
                    z-index: 1;
                    text-transform: uppercase;
                    pointer-events: none;
                    transition: .5s ease;
                    font-family: 'Poppins', sans-serif;
                }

                .glowing-text-off {
                    opacity: 1;
                }

                .glowing-input-check:checked ~ .glowing-login-box .glowing-toggle .glowing-text-off {
                    top: 76px;
                    opacity: 0;
                }

                .glowing-text-on {
                    opacity: 0;
                }

                .glowing-input-check:checked ~ .glowing-login-box .glowing-toggle .glowing-text-on {
                    top: 76px;
                    opacity: 1;
                    color: #00f7ff;
                    text-shadow: 0 0 15px #00f7ff, 0 0 30px #00f7ff, 0 0 45px #00f7ff, 0 0 60px #00f7ff;
                }

                .glowing-alert {
                    padding: 12px 15px;
                    border-radius: 5px;
                    margin-top: 15px;
                    text-align: center;
                    font-family: 'Poppins', sans-serif;
                    width: 100%;
                }

                .glowing-alert-danger {
                    background-color: rgba(248, 215, 218, 0.9);
                    color: #721c24;
                    border: 1px solid #f5c6cb;
                }
            `}</style>
        </div>
    );
};

export default Login;