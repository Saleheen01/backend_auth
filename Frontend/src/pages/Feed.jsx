import React ,{useState} from 'react'

const Feed = () => {

  const [posts, setPosts] = React.useState([
    {
      _id:"1",
      image:"https://ik.imagekit.io/g3qucxg6xi/image_XWXAWVj3Z.png",
      caption:"beautiful Saleheen."
    }
  ])
  return (
    <section className='feed-section'>
      {
       posts.length > 0 ? (
         posts.map((post) => (
          <div key={post._id} className='post-card'>
            <img src={post.image} alt={post.caption} />   
            <p>{post.caption}</p>
          </div>    
        )) 
       ) : ( 
        <p>No posts available.</p>
      ) 
    }
    </section>
  )
}

export default Feed