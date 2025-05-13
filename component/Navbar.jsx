import Link from 'next/link'
import React from 'react'
// #ad34ff
const Navbar = () => {
    return (
        <div className="h-16 dark:bg-[#020817] bg-white border-b dark:border-b-gray-800 border-b-gray-200 fixed top-0 left-0 right-0 duration-300 z-10">
            {/* desktop verson */}
            <div className="mx-auto h-16 bg-red-400 flex justify-between items-center px-10">
                <div className='logo flex gap-1'>
                    <span className='text-[#ad34ff] text-2xl font-extrabold'>&lt;</span>
                    <span className='text-2xl font-extrabold'>virpages.com</span>
                    <span className='text-[#ad34ff] text-2xl font-extrabold'>/&gt;</span>
                </div>
                <div className='content flex gap-4'>
                    <div className="relative text-black hover:text-[#ad34ff] cursor-pointer transition-all ease-in-out before:transition-[width] before:ease-in-out before:duration-700 before:absolute before:bg-[#ad34ff] before:origin-center before:h-[1px] before:w-0 hover:before:w-[50%] before:bottom-0 before:left-[50%] after:transition-[width] after:ease-in-out after:duration-700 after:absolute after:bg-[#ad34ff] after:origin-center after:h-[1px] after:w-0 hover:after:w-[50%] after:bottom-0 after:right-[50%]">
                        <Link href="" className=''>Home</Link>
                    </div>

                    <div className="relative text-black hover:text-[#ad34ff] cursor-pointer transition-all ease-in-out before:transition-[width] before:ease-in-out before:duration-700 before:absolute before:bg-[#ad34ff] before:origin-center before:h-[1px] before:w-0 hover:before:w-[50%] before:bottom-0 before:left-[50%] after:transition-[width] after:ease-in-out after:duration-700 after:absolute after:bg-[#ad34ff] after:origin-center after:h-[1px] after:w-0 hover:after:w-[50%] after:bottom-0 after:right-[50%]">
                        <Link href="" className=''>About</Link>
                    </div>

                    <div className="relative text-black hover:text-[#ad34ff] cursor-pointer transition-all ease-in-out before:transition-[width] before:ease-in-out before:duration-700 before:absolute before:bg-[#ad34ff] before:origin-center before:h-[1px] before:w-0 hover:before:w-[50%] before:bottom-0 before:left-[50%] after:transition-[width] after:ease-in-out after:duration-700 after:absolute after:bg-[#ad34ff] after:origin-center after:h-[1px] after:w-0 hover:after:w-[50%] after:bottom-0 after:right-[50%]">
                        <Link href="" className=''>Projects</Link>
                    </div>

                    <div className="relative text-black hover:text-[#ad34ff] cursor-pointer transition-all ease-in-out before:transition-[width] before:ease-in-out before:duration-700 before:absolute before:bg-[#ad34ff] before:origin-center before:h-[1px] before:w-0 hover:before:w-[50%] before:bottom-0 before:left-[50%] after:transition-[width] after:ease-in-out after:duration-700 after:absolute after:bg-[#ad34ff] after:origin-center after:h-[1px] after:w-0 hover:after:w-[50%] after:bottom-0 after:right-[50%]">
                        <Link href="" className=''>Contact</Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Navbar
