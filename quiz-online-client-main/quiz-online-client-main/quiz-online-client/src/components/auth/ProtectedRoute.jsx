import React from 'react';
import { Navigate } from 'react-router-dom';
import { getCurrentUser } from '../../../utils/QuizService';

const ProtectedRoute = ({ children, requiredRole = null }) => {
    const currentUser = getCurrentUser();
    
    // If no user is logged in, redirect to login
    if (!currentUser) {
        return <Navigate to="/login" replace />;
    }
    
    // If a specific role is required, check if user has it
    if (requiredRole) {
        const hasRequiredRole = currentUser.roles && 
            (currentUser.roles.includes(requiredRole) || 
             currentUser.roles.includes(`ROLE_${requiredRole}`));
        
        if (!hasRequiredRole) {
            // Redirect to home or unauthorized page
            return <Navigate to="/" replace />;
        }
    }
    
    // User is authenticated and has required role (if any)
    return children;
};

export default ProtectedRoute;