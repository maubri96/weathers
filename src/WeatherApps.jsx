import { useState } from "react"

export const WeatherApps = () => {

    const urlBase = 'https://api.openweathermap.org/data/2.5/weather'
    const API_KEY = 'b34a50bf9695751b3fc313950d7d14a7'
    const difKelv = 273.15

    const [ciudad, setCiudad] = useState('')
    const [dataClima, setDataClima] = useState(null)

    const handleCambioCiudad = (e) => {
        setCiudad(e.target.value)
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (ciudad.trim().length > 0) fetchClima()
    }

    // ✅ async en minúscula
    const fetchClima = async () => {
        try {
            const response = await fetch(`${urlBase}?q=${ciudad}&appid=${API_KEY}`)
            const data = await response.json()
            setDataClima(data)
            console.log(data) // 👀 Muestra el resultado en consola
        } catch (error) {
            console.error('Ocurrió el siguiente problema: ', error)
        }
    }

    return (
        <div className="container mt-4">
            <h1>Aplicación del Clima</h1>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    className="form-control"
                    placeholder="Ingresa una ciudad..."
                    value={ciudad}
                    onChange={handleCambioCiudad}
                />
                <button className="btn btn-primary mt-2" type="submit">Buscar</button>
            </form>

            {/* ✅ Mostrar los datos del clima si existen */}
            {dataClima && dataClima.main && (
                <div className="mt-4">
                    <h3>{dataClima.name}</h3>
                    <p>🌡️ Temperatura: {parseInt(dataClima.main.temp - difKelv)} °C</p>
                    <p>💧 Humedad: {dataClima.main.humidity}%</p>
                    <p>🌥️ Clima: {dataClima.weather[0].description}</p>
                    <img src={`https://openweathermap.org/img/wn/${dataClima.weather[0].icon}@2x.png`}/>
                </div>
            )}
        </div>
    )
}
