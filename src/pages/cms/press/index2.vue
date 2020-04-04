<template>
  <div>
    <h1>CMS - Press List</h1>
    <ul v-for="pressItem in pressItems" :key="pressItem.id">
      <li>
        <h2>{{ pressItem.title }}</h2>
        <p>{{ pressItem.body }}</p>
        <img :src="pressItem.imageUrl" :alt="pressItem.title" />
        <p>By: {{ pressItem.author }}</p>
        <p>Date Published: {{ pressItem.dateCreated }}</p>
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
      'https://us-central1-thearthouse-api-fb23f.cloudfunctions.net/v1_0/press'
    )
    return { pressItems: data }
  }
}
</script>
