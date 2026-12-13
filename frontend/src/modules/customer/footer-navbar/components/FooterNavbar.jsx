import{ useContext } from 'react'
import { footerData } from '../../footer/constants/footer.constant'
import { AuthContext } from '../../../../context/AuthContext'
import { Link } from 'react-router-dom'

const FooterNavbar = () => {

    const { user } = useContext(AuthContext)
    const {footerText} = footerData

    if (user === 'null') return <p>loading...</p>

    return (
        <nav className='bg-yellow-950 pt-2 fixed bottom-0 left-0 w-full z-50'>
            {user?.role === 'Customer' &&
                <ol className='flex justify-around'>
                    <li><Link to="/">{footerText?.home}</Link></li>
                    <li><Link to="/category">{footerText?.category}</Link></li>
                    <li><Link to="/cart">{footerText?.cart}</Link></li>
                    <li><Link to="/profile">{footerText?.profile}</Link></li>
                </ol>
            }
        </nav>
    )
}

export default FooterNavbar