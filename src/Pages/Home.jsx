import React from 'react'
import Header from '../components/Header'
import Blogs from '../components/Blogs'
import Pagination from '../components/Pagination'

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="max-w-2xl mx-auto px-4 pt-16 pb-20">
        <Blogs />
        <Pagination />
      </div>
    </div>
  )
}

export default Home
