//import React from 'react'
import UseFetch from './UseFetch'
import './FetchData.css'
const FetchData = () => {
  const [data]=UseFetch('https://api.npoint.io/9045c260b1565daa9e15');
  const [yogaData]=UseFetch('https://api.npoint.io/4459a9a10e43812e1152')
  return (
    <>
     <ul className='list_data_main'>
        <h1 className='usefetch_heading'>Use Fetch Custom Hook</h1>
        {data && data.map((e,index)=>(
          <li key={index} className='list_data'>
            <h3>{e.name}</h3>
            <img src={e.image} alt={e.name} width="20%" />
            <p>Importance: {e.importance}</p>
            <p>Benefits: {e.benefits}</p>
            <p>Time to eat: {e.best_time_to_intake}</p>
          </li>
        ))}
        {yogaData && yogaData.map((e,index)=>(
          <li key={index} className='list_data'>
            <h3>{e.name}</h3>
            <p>Benefits: {e.benefits}</p>
            <p>Duration: {e.time_duration}</p>
          </li>
        ))}

     </ul>
    </>
  )
}

export default FetchData