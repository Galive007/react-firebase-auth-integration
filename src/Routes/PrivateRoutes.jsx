import React, { use } from 'react';
import { AuthContext } from '../Context/AuthContext/AuthContext';
import { Navigate, useLocation } from 'react-router';
import { PacmanLoader } from 'react-spinners';
import MyContainer from '../Component/MyContainer/MyContainer';

const PrivateRoutes = ({ children }) => {
    const { user, loading } = use(AuthContext)


    const location = useLocation()
    console.log(location);



    if (loading) {
        return <MyContainer>
            <div className='flex justify-center items-center'><PacmanLoader color='yellow' /></div>
        </MyContainer>
    }
    if (user) {
        return children
    }
    return <Navigate state={location?.pathname} to='/login'></Navigate>
};

export default PrivateRoutes;