<template>
  <h1>{{ item.title }}</h1>
</template>

<script>
export default {
  layout: 'dashboard',
  async asyncData({ $axios, params }) {
    let response = await $axios.get(`/press/${params.id}`)
    let item = response.data

    return {
      item,
    }
  },
}
</script>
