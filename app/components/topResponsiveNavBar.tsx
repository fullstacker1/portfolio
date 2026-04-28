import React from 'react'

const topResponsiveNavBar = (props: any) => {
    const { title } = props
    return (
        <>
            <img
                src='/menu-white-back.png'
                alt='menu-white-button'
                width={100}
                height={100}
                className='
                col-start-1 
                col-end-4
                row-start-1
                '
            />

            <div
                className='
                col-start-4 
                col-end-6
                row-start-1
                '
            >
                {title}
            </div>

        </>
    )
}

export default topResponsiveNavBar