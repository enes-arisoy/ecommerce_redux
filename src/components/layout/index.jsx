import Navbar from './../navbar/index';
import { Outlet } from 'react-router-dom';
import Footer from './../footer/index';

const Layout = () => {
  return (
    <div>
        <Navbar />
        <Outlet />
        <Footer />
    </div>
  )
}

export default Layout