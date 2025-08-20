import { useState, useEffect } from 'react'
import axios from 'axios'
import CountryDetails from './components/CountryDetails'

const App = () => {
  const [value, setValue] = useState('')
  const [countries, setCountries] = useState([])
  const [name, setName] = useState(null)
  const [countryToShow, setCountryToShow] = useState(null)

  useEffect(() => {
    if (name) {
      axios
        .get(`https://restcountries.com/v3.1/name/${name}`)
        .then((response) => {
          setCountries(response.data)
        })
    }
  }, [name])

  const handleChange = (event) => {
    setValue(event.target.value)
  }

  const onSearch = (event) => {
    event.preventDefault()
    setName(value)
  }

  return (
    <div>
      <form onSubmit={onSearch}>
        find countries <input value={value} onChange={handleChange} />
        <button>search</button>
      </form>

      {countries.length > 10 ? (
        <p>To many matches, specify another filter</p>
      ) : countries.length == 1 ? (
        <CountryDetails country={countries[0]} />
      ) : (
        <div>
          {countries.map((country) => (
            <>
              <span>{country.name.common}</span>{' '}
              <button onClick={() => setCountryToShow(country)}>show</button>
              <br />
            </>
          ))}
          {countryToShow && <CountryDetails country={countryToShow} />}
        </div>
      )}
    </div>
  )
}

export default App
