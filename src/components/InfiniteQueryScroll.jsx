import React, { useEffect } from 'react';
import axios from "axios";
import { useInfiniteQuery } from '@tanstack/react-query';
import { useInView } from 'react-intersection-observer';

const fetchItems=async(pageParam)=>{
            return await axios.get(`http://localhost:3001/items?_limit=10&_page=${pageParam.pageParam}`)

        }

const InfiniteQueryScroll = () => {

    const{data,fetchNextPage,isLoading,hasNextPage,isFetching}=useInfiniteQuery({
        queryKey:['infiniteItems'],
        queryFn:fetchItems,
        initialPageParam:1,
        getNextPageParam:(lastPage,allPages)=>{
            if(allPages.length<10){
                return allPages.length + 1;
            }else return undefined
        }
    })
   const {ref,inView}=useInView()
   useEffect(()=>{
       if(inView && hasNextPage){
           fetchNextPage()
       }
   },[inView])
   if(isLoading) return <h2>Loading...</h2>
   return (
        <div className="container">
        <h1>Infinite Query Scroll Component</h1>
        {
            data?.pages?.map(page=>(
                page.data.map(item=>(
                    <div key={item.id} className="post">
                        <h3>{item.id} - {item.name} {item.date}</h3>
                    </div>
                ))
            ))}
            {isFetching && <h2>Loading...</h2>}
            <div ref={ref}></div>
        </div>
    );
};
export default InfiniteQueryScroll;