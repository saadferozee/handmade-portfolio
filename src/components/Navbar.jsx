import React from 'react';

const Navbar = () => {
    return (
        <div className='border-2 min-h-4'>
            <div className='w-[80%] mx-auto py-3 h-full flex justify-between items-center'>
                <h1 className='font-bold text-3xl'>&lt;Saad Ferozee/&gt;</h1>
                <nav className='flex gap-2'>
                    <button className='border px-5 py-1'>Projcts</button>
                    <button className='border px-5 py-1'>Resume</button>
                    <button className='border px-5 py-1'>Certificates</button>
                </nav>
            </div>
        </div>
    );
};

export default Navbar;