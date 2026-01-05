import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const fetchItems=async(pageNumber)=>{
            return await axios.get(`http://localhost:3001/items?_limit=10&_page=${pageNumber}`)
        }
const PaginationQueries = () => {
  
        const [page,setPage]=useState(1);

        const{data}=useQuery({
            queryKey:['pageItems',page],
            queryFn:()=>fetchItems(page)
        });
        console.log(data);
    return(
        <div className="container">
            <h3>Pagination Queries</h3>
            {
                data?.data.map((item)=>(
                    <div key={item.id} className="post">
                        <h3>{item.id} - {item.name} {item.date}</h3>
                    </div>
                ))
            }

            <div>
                <button disabled={page ===1} onClick={()=>setPage(prev=>prev-1)} className="post">Previous</button>
                <button disabled={data?.data.length < 11} onClick={()=>setPage(prev=>prev+1)} className="post">Next</button>
            </div>
        </div>
    )
};
export default PaginationQueries;