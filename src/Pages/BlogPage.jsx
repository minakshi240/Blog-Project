import Header from '../components/Header'
import { useContext, useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import BlogDetails from '../components/BlogDetails'
import { AppContext } from '../context/AppContext'
import { baseUrl } from '../utils/constants'

const BlogPage = () => {
    const [blog, setBlog] = useState(null)
    const [relatedBlog, setRelatedBlog] = useState([])
    const location = useLocation()
    const navigate = useNavigate()
    const { loading, setLoading } = useContext(AppContext)
    const blogId = location.pathname.split('/').at(-1)

    async function fetchRelatedBlogs() {
        setLoading(true)
        let url = `${baseUrl}get-blog?blogId=${blogId}`
        try {
            const res = await fetch(url)
            const data = await res.json()

            setBlog(data.blog)
            setRelatedBlog(data.relatedBlogs)
        } catch (error) {
            console.log('Error in blog id call', error)
            setBlog(null)
            setRelatedBlog([])
        }
        setLoading(false)
    }

    useEffect(() => {
        if(blogId) {
            fetchRelatedBlogs()
        }
    },[location.pathname])


  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="max-w-2xl mx-auto px-4 pt-16 pb-16">
        <button
        onClick={() => navigate(-1)} className="mt-5 mb-4 text-sm text-gray-500 hover:text-gray-800">
            ← Back
        </button>
      </div>
      {
        loading ? 
        (<div>
            <p className="text-center text-sm text-gray-400 py-20">Loading...</p>
        </div>) : 
        blog ?
        (<div className="mt-8">
            <BlogDetails post={blog} />
            <h2 className="text-base font-semibold text-gray-700 mb-2">Related Blog</h2>
            {
                relatedBlog.map((post) => (
                    <div key={post.id} >
                        <BlogDetails post={post}/>
                    </div>
                ))
            }
        </div>) : 
         (<div>
            <p className="text-center text-sm text-gray-400 py-20">Blog not found</p>
        </div>)
      }
    </div>
  )
}

export default BlogPage
