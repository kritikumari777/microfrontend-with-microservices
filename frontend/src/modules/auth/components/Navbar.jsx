import { useContext } from "react"
import { Link } from "react-router-dom"
import { AuthContext } from "../../../context/AuthContext"

const Navbar = () => {

    const { user } = useContext(AuthContext)

    if (user === "null") return <p>loding...</p>
    return (
        <nav>
            {!user &&
                <ol className="bg-yellow-950 py-3 mb-5 flex justify-around">
                    <li>
                        <Link to="/register">Register</Link>
                    </li>
                    <li>
                        <Link to="/login">Login</Link>
                    </li>
                </ol>
            }
        </nav>
    )
}

export default Navbar