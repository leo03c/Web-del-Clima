import { useState,useEffect } from "react";

useEffect

function Resultado({region, temp, humedad, viento}) {
    // console.log(import.meta.env.VITE_API_KEY)

   

  return (
    <div>
        <div className="">
          <div className=" flex">
             <p className="text-9xl font-bold text-oro mb-12">{region}</p>
             <p className="text-2xl font-bold text-oro mb-12 w-auto" >{temp}°C</p>
          </div>
          <div className="flex">
             <p className="text-2xl font-bold text-oro mb-12 w-1/2 ">Viento: <span className="text-7xl">{viento}</span> </p>
             <p className="text-2xl font-bold text-oro mb-12">Humedad: <span className="text-7xl">{humedad}</span></p>
          </div>
             <p>{}</p>
         </div>
    </div>
  )
}

export default Resultado
