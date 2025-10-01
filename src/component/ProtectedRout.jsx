import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router-dom'

function ProtectedRout() {
const user = useSelector(state=>state.user.user)
const token = localStorage.getItem("token")
if (token || user?.token) {
    return <Outlet /> 
} else {
   return <Navigate to="/login" /> 
}

}

export default ProtectedRout
