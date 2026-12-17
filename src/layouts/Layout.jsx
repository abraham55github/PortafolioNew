
import { Outlet } from "react-router-dom"
import NavBar from "../components/Navbar/NavBar"
import Footer from "../components/Footer"


export default function Layout() {
    return (
        <>
            <a className="skip-link" href="#main">Saltar al contenido</a>
            <NavBar />


            <Outlet />

            <Footer />

        </>
    )
}
