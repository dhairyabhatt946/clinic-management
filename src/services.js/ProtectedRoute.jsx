import { Navigate, Outlet } from "react-router-dom";
import Login from "../Login";

function ProtectedRoute() {
    const token = localStorage.getItem('token');
    
    return(
        token? <Outlet/> : <Navigate to={<Login/>}/>
    );
}

export default ProtectedRoute;