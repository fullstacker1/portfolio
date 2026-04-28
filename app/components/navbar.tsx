import React from 'react'
import { NavLink } from 'react-router'

export const navbar = () => {

    const routes: { name: string, path: string, gridPosition: string }[] = [
        {
            name: 'Home',
            path: '/',
            gridPosition: 'col-start-1 row-start-1'
        },
        {
            name: 'About',
            path: '/about',
            gridPosition: 'col-start-1 row-start-2'
        },
        {
            name: 'Projects',
            path: '/projects',
            gridPosition: 'col-start-1 row-start-3'
        },
        {
            name: 'Contact',
            path: '/contact',
            gridPosition: 'col-start-1 row-start-4'
        },
    ];

    return (
        <div className="w-full h-full">


            <div className='
            col-start-1 col-end-4 
            row-start-1 row-end-3
            grid grid-cols-4 grid-rows-2 
            md:hidden
            '>

                <div className='
                grid
                col-start-1 col-end-3
                row-start-1 row-end-4 bg-red-500
                flex items-center justify-center
                md:hidden
                '>
                    <img
                        src='/menu-white-back.png'
                        alt='menu-white-button'
                        width={20}
                        height={20}
                        className='col-start-1 row-start-1'
                    />
                </div>

                {/* <div>
                    <img
                    src="/x-close-white-back"
                    alt="x-white-back"
                        width={100}
                        height={100}
                        className='col-start-1 row-start-1 row-span-2 bg-red-500'
                        />
                        </div> */}

                <div
                    className='
                    
                    col-start-3 col-end-4
                    row-start-1 row-end-3 bg-red-500
                    flex items-center justify-center
                    md:hidden
                    '
                >
                    title
                </div>

            </div>



            <ul className='

             hidden
  md:grid grid-cols-1 grid-rows-4
  w-full h-full 

             ' >

                {
                    routes.map((route) => (
                        <li key={route.path} className={` flex items-center justify-center hover:bg-violet-600 w-full h-full ${route.gridPosition}`}>
                            <NavLink to={route.path} className={'font-extrabold block text-center text-[3.5vw] hover:text-mist-800'}>
                                {route.name}
                            </NavLink>
                        </li>
                    ))
                }

            </ul>
            
        </div>

    )
}
