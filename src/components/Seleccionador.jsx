import { useState, useEffect } from "react";
import Resultado from "./Resultado";

function Seleccionador() {

    const [pais,setPais] = useState('')
    const [ciudad,setCiudad] = useState('')
    const [datos,setDatos] = useState('')
    const [region,setRegion] = useState('')
    const [temperatura,setTemperatura] = useState('')
    const [viento,setViento] = useState('')
    const [humedad,setHumedad] = useState('')

    // function busqueda(pais,ciudad){
    //         fetch(`https://api.weatherapi.com/v1/current.json?key=0d1ed0c27673415daea182153241210&q=${ciudad}, ${pais}`)
    //         // fetch(`https://api.weatherapi.com/v1/current.json?key=0d1ed0c27673415daea182153241210&q=La Havana, Cuba`)
    //         .then((respuesta) => respuesta.json())
    //         .then((resultado) => setDatos(resultado))
    //         .catch((error) => console.error('Error al obtener los datos:', error));
    //         console.log(datos)
        
    // }

    async function busqueda(pais, ciudad) {
        try {
          const respuesta = await fetch(`https://api.weatherapi.com/v1/current.json?key=0d1ed0c27673415daea182153241210&q=${ciudad}, ${pais}`);
          if (!respuesta.ok) {
            throw new Error('Error en la solicitud');
          }
          const resultado = await respuesta.json();
          setDatos(resultado);
          setHumedad(resultado.current.humidity)
          setRegion(resultado.location.region)
          setViento(resultado.current.wind_kph)
          setTemperatura(resultado.current.temp_c)
        //   console.log(resultado); // Usa 'resultado' en lugar de 'datos' aquí
          console.log(humedad);
          console.log(viento);
          console.log(temperatura);
          console.log(region);
        } catch (error) {
          console.error('Error al obtener los datos:', error);
        }
      }
      

  return (
    <div className="flex">
        <div  className="bg-oro flex flex-col p-8 m-8 mt-20 w-2/4 rounded-xl ">
            <form action="" className="flex flex-col ">
                <input type="text" name="pais" id="pais" placeholder="Nombre del Pais" 
                className="p-2 text-moradoClaro rounded-md text-2xl py-5 my-5"
                value={pais}
                onChange={(e)=>setPais(e.target.value)}
                />
                <input type="text" name="capital" id="capital" placeholder="Nombre de la Capital" 
                className="mt-8 p-2 text-moradoClaro rounded-md text-2xl py-5 my-5"
                value={ciudad}
                onChange={(e)=>setCiudad(e.target.value)}
                />
                <input type="button" value="Consultar" 
                    className="bg-pastel mt-4 p-4 rounded-md py-5 my-5"
                    onClick={() => busqueda(pais,ciudad)}
                />
            </form>
        </div >
        <div className="w-2/4 p-8 m-8 mt-20  rounded-xl bg-moradoOscuro">
            {/* <Resultado pais={pais} ciudad={ciudad} datos={datos.location.region}></Resultado> */}
            <Resultado viento={viento} humedad={humedad} region={region} temp={temperatura} ></Resultado>
        </div>
    </div>
  )
}

export default Seleccionador
