
import { Outlet } from 'react-router'
import { navbar as Navbar } from '../components/navbar'

const MainLayout = () => {
  return (
    //general layout

    <div className="
      grid
      grid-cols-8 grid-rows-8 bg-black 

      md:grid-cols-8 grid-rows-8 bg-black
    ">

      {/**nav bar main */}
      
      <nav className="
     col-start-1 col-end-9 row-start-1 row-end-3 bg-red-500
     grid grid-cols-4 grid-rows-2 gap-2

     md:col-start-1 md:col-end-3   
     md:row-start-3 md:row-end-8
     md:grid md:grid-cols-1 md:grid-rows-1
      ">
        <Navbar /> 
      </nav>

      {/** fragment content  */}
 
      <div className="
      col-start-1 col-end-9 
      row-start-3 row-end-9  bg-orange-500

      md:col-start-3 col-end-9
      md:row-start-1 row-end-9 bg-orange-500 

      ">
        <Outlet />
      </div>

    </div>

  )
}

export default MainLayout