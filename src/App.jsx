import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes ,NavLink} from 'react-router-dom'
import Home from './components/Home'
import RegularFetch from './components/RegularFetch'
import ReactQueryFetch from './components/ReactQueryFetch'
import ReactQueryFetchByClick from './components/ReactQueryFetchByClick'
import ReactQueryById from './components/ReactQueryById'
import PaginationQueries from './components/PaginationQueries'
import InfiniteScrolling from './components/InfiniteScrolling'
import InfiniteQueryScroll from './components/InfiniteQueryScroll'
import UseQueriesDemo from './components/UseQueriesDemo'
function App() {

  return (
    <>
    <BrowserRouter>
      <nav className='navbar'>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/regular">Regular Fetch</NavLink>
        <NavLink to="/react-query">React Query Fetch</NavLink>
        <NavLink to="/react-click">React Query Fetch By Click</NavLink>
        <NavLink to="/pagination-queries">Pagination Queries</NavLink>
        <NavLink to="/infinite-scrolling">Infinite Scrolling</NavLink>
        <NavLink to="/infinite-scroll">Infinite Scroll</NavLink>
        <NavLink to="/use-queries-demo">Use Queries Demo</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path='/regular' element={<RegularFetch/>}></Route>
        <Route path='/react-query' element={<ReactQueryFetch/>}></Route>
        <Route path='/react-click' element={<ReactQueryFetchByClick/>}></Route>
        <Route path='/react-query/:postId' element={<ReactQueryById/>}></Route>
        <Route path='/pagination-queries' element={<PaginationQueries/>}></Route>
        <Route path='/infinite-scrolling' element={<InfiniteScrolling/>}></Route>
        <Route path='/infinite-scroll' element={<InfiniteQueryScroll/>}></Route>
        <Route path='/use-queries-demo' element={<UseQueriesDemo/>}></Route>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
