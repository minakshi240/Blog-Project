import React from 'react'
import Header from '../components/Header'
import { useLocation, useNavigate } from 'react-router-dom'
import Blogs from '../components/Blogs'
import Pagination from '../components/Pagination'

const CategoryPage = () => {

    const navigate = useNavigate()
    const location = useLocation()
    const category = location.pathname.split('/').at(-1)
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="max-w-2xl mx-auto px-4 pt-16 pb-20">
        <button
        onClick={() => navigate(-1)} className="mt-5 mb-4 text-sm text-gray-500 hover:text-gray-800">
            ← Back
        </button>
        <h2 className="text-xl font-semibold text-gray-800 capitalize mb-1">{category}</h2>
        <p className="text-sm text-gray-400 mb-4 pb-4 border-b border-gray-200">Showing all posts in this category</p>
      </div>
      <Blogs />
      <Pagination />
    </div>
  )
}

export default CategoryPage
