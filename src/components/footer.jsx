import React from 'react'

const footer = () => {
    return (
        <div className='bg-slate-800 text-white flex flex-col justify-center items-center fixed bottom-0 w-full'>
            <div className="logo font-bold text-white text-2xl ">

                <span className='text-green-500'> &lt;</span>
                Pass
                <span className='text-green-500'>OP/&gt;</span>
            </div>
            <div className='flex'>
                created with <img className='mx-2 justify-center items-center' width={20} src="public/heart.svg" alt="heart" />  by zaibi
            </div>
        </div>
    )
}

export default footer
