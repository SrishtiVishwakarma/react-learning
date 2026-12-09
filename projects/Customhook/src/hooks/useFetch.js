import { useEffect, useState } from "react";


function useFetch(url){

  const [data,setdata]=useState([]);
  const[loading,setloading]=useState(true);
  const[error,seterror]=useState(null);
  

  useEffect(()=>{
    async function fetchData() {
      try{
      setloading(true);
      seterror(null);
      const res=await fetch(url);

      if(!res.ok){
        throw new Error("failed to load");
      }
   
      const data=await res.json();
    
     setdata(data);
    } catch (err) {
                seterror(err.message);
            }finally {
    setloading(false);
}

    
    }

    fetchData();
  },[url]);





return {data,loading,error};
}

export default useFetch;