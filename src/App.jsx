import { useEffect, useState } from "react";
import Loading from "./Loading";
import Tours from "./Tours"

const url = 'https://www.course-api.com/react-tours-project';

const App = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [isError, setIsError] = useState(false)
  const [tours, setTours] = useState([])

  const removeTour = (id) => {
    const newTours = tours.filter((tour) => tour.id !== id)
    setTours(newTours)
  } 
  const fetchTours = async () => {
    try {
      setIsLoading(true)
      const resp = await fetch(url)
      if(!resp.ok) {
        setIsLoading(false)
        setIsError(true)
        return
      }
      const tours = await resp.json()
      setTours(tours)
      console.log(tours);      
    } catch (error) {
      setIsError(true)
      return
    }  
    setIsLoading(false)  
  }
  useEffect(() => {
    fetchTours()
  }, [])

  if(isLoading) {
    return <Loading />
  }
  if(isError) {
    return <h2>An error has occurred...</h2>
  }
  if(tours.length == 0){
    return (
      <main>
        <div className="title">
          <h2>No tours left</h2>
          <button type="button" style={{marginTop: '2rem'}} className="btn" onClick={fetchTours}>
            refresh
          </button>
        </div>
      </main>
    )
  }
  return (
    <main>
      <Tours tours={tours} removeTour={removeTour}/>      
    </main>
  );
};
export default App;
