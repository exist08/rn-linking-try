import { RouteProp, useRoute } from '@react-navigation/native'
import React, { useEffect, useState } from 'react'
import { View, Text, ActivityIndicator } from 'react-native'


type Post = {
    id: number
    title: string
    body: string
}
const PostDetail = ({ }) => {
  const { id } = useRoute<RouteProp<{}>>().params
  const [post, setPost] = useState<Post>({} as Post)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!id) return
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then(res => res.json())
      .then(data => {
        setPost(data)
        setLoading(false)
      })
      .catch(e => {
        setError(e)
        setLoading(false)
      })
  }, [id])

  if (loading) return <ActivityIndicator />
  if (error) return <Text>Error loading post.</Text>
  if (!post) return <Text>No post found.</Text>

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontWeight: 'bold', fontSize: 20 }}>{post.title}</Text>
      <Text style={{ marginTop: 10 }}>{post.body}</Text>
    </View>
  )
}

export default PostDetail