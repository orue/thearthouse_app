<template>
  <div>
    <h1>CMS - Press List</h1>
    <ul v-for="post in posts" :key="post.id">
      <li>
        <h2>{{ post.title }}</h2>
        <p>{{ post.description }}</p>
      </li>
    </ul>
  </div>
</template>

<script>
import axios from 'axios'
export default {
  layout: 'dashboard',
  async asyncData() {
    const { data } = await axios.get(
      'https://thearthouse-api-fb23f.firebaseapp.com/press/'
    )
    return { posts: data }
  }
}
</script>
