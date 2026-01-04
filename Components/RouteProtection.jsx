import { Navigate } from "react-router-dom"

export default function RouteProtection( { connected, children }){
    if(connected){
        return children
    }

    alert('Your must be connected')
    return <Navigate to='/' />
}