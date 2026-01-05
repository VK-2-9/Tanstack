import React from 'react';
import axios from "axios";
import { useInfiniteQuery } from '@tanstack/react-query';

const fetchItems=async(pageParam)=>{
    console.log("Fetching page:", pageParam.pageParam);
            return await axios.get(`http://localhost:3001/items?_limit=10&_page=${pageParam.pageParam}`)

        }

const InfiniteScrolling = () => {

    const{data,fetchNextPage,hasNextPage}=useInfiniteQuery({
        queryKey:['infiniteItems'],
        queryFn:fetchItems,
        initialPageParam:1,
        getNextPageParam:(lastPage,allPages)=>{
            if(allPages.length<10){
                return allPages.length + 1;
            }else return undefined
        }
    })
    console.log(data);
    return (
        <div className="container">
        <h1>Infinite Scrolling button</h1>
        {
            data?.pages?.map(page=>(
                page.data.map(item=>(
                    <div key={item.id} className="post">
                        <h3>{item.id} - {item.name} {item.date}</h3>
                    </div>
                ))
            ))}

            <button disabled={!hasNextPage} className='post' onClick={fetchNextPage}>Load more</button>
        </div>
    );
};
export default InfiniteScrolling;