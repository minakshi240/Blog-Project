import React from 'react'
import { NavLink } from 'react-router-dom'

const BlogDetails = ({ post }) => {
  return (
    <div className='py-5 border-b border-gray-200'>
      <NavLink to={`/blog/${post.id}`}>
        <h2 className="text-lg font-semibold text-gray-900 hover:text-blue-600 mb-1">{post.title}</h2>
      </NavLink>
      <p className="text-sm text-gray-500 mb-2">By 
        <span className="text-gray-700 font-medium">{post.author}</span> &middot;{" "}
        on {" "}
        <NavLink to={`/categories/${post.category.replaceAll(" ","-")}`} className="text-blue-500 hover:underline">
          {post.category}
        </NavLink>{" "}
        &middot; {post.date}
        </p>
        <p className="text-sm text-gray-600 leading-relaxed mb-3">{post.content}</p>
        <div className="flex flex-wrap gap-2">
            {post.tags.map((tag,index) => (
                <NavLink key={index} to={`/tags/${tag.replaceAll(" ","-")}`}             className="text-xs text-gray-500 bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded">
                    {`#${tag}`}
                </NavLink>
            ))}
        </div>
    </div>
  )
}

export default BlogDetails
