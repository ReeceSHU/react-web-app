import './App.css'
import { useState, useEffect } from 'react'
import Navbar from './Components/Navbar'
import Banner from './Components/Banner'
import Welcome from './Components/Welcome'
import Footer from './Components/Footer'
import Staff from './Components/Staff'
import Students from './Components/Students'
import Courses from './Components/Courses'


const App = () => {
  const [activeComponent, setActiveComponent] = useState('Welcome');

  const handleNav = (ev, link) => {
    ev.preventDefault();
    setActiveComponent(link);
  }

  const renderComponent = () => {
    switch (activeComponent) {
      case 'Staff':
        return <Staff />;
      case 'Students':
        return <Students />;
      case 'Courses':
        return <Courses />;
      case 'Welcome':
        return <Welcome />;
      default:
        return <Welcome />;
    }
  }
  return (
    <>
      <Navbar handleNav={handleNav} />
      <Banner />
      <main>
        {renderComponent()}
      </main>
      <Footer />
    </>
  )
}

export default App