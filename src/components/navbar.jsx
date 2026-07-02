import React from 'react'

const navbar = () => {
    return (
        <nav className="bg-slate-800  text-white">
            <div className="mycontainer p-4 flex justify-between items-center px-4 py-5 h-14">
                <div className="logo font-bold text-white text-2xl ">

                    <span className='text-green-500'> &lt;</span>
                    Pass
                    <span className='text-green-500'>OP/&gt;</span>
                </div>
                <ul className="flex items-center space-x-6">
                    <li>
                        <a href="#" className="text-white  font-normal hover:font-bold">Password</a>
                    </li>
                    <li>
                        <a href="#" className="text-white font-normal hover:font-bold">Login</a>
                    </li>
                    <li>
                        <a href="#" className="text-white  font-normal hover:font-bold">Register</a>
                    </li>
                </ul>

                <div className="ml-4">
                    <button
                        type="button"
                        aria-label="Open GitHub"
                        title="Open GitHub"
                        onClick={() => window.open('https://github.com/', '_blank', 'noopener,noreferrer')}
                        className="inline-flex items-center p-1 text-white bg-green-600  rounded-full hover:bg-green-500 focus:outline-none focus:ring-2 focus:ring-green-500">
                        <img src="/github.svg" alt="GitHub" className=" w-8 h-8 object-contain" />
                        <span className="font-bold px-2">Github</span>
                    </button>
                </div>
            </div>
        </nav>
    )
}

export default navbar

