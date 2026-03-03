import React from 'react'

const Tailwindcssconcept = () => {
    const arr=[1,2,3,4,5,6,7,9,10]
  return (
    <div className='w-screen h-auto flex flex-wrap gap-10 justify-evenly' >
        {/* <h1 className='bg-[green] text-[white] text-6xl linethrough'>tailwind</h1> */}
        {
            arr.map((ele,index)=>{
                return(
                    <div key={index}className='w-[300px] h-75 bg-amber-800 border-8 border-cyan-700 rounded-full items-center flex justify-evenly shadow-lg shadow-red-900 hover:bg-red-900 transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 animate-spin '>{ele}</div>
                )
            })
        }

        
    </div>
  )
}

export default Tailwindcssconcept