<template>
  <div class="container">
    <h1>CMS - Artists List</h1>
    <div v-for="artist in artists" :key="artist">{{ artist.name }}</div>
  </div>
</template>

<script>
export default {
  layout: 'cms_layout',
  data() {
    return {
      artists: [
        {
          id: '1',
          name: 'Charlie Brow'
        },
        {
          id: '2',
          name: 'Linus van Pelt'
        },
        {
          id: '3',
          name: 'Sally Brown'
        },
        {
          id: '4',
          name: 'Peppermint Patty'
        }
      ]
    }
  }
}
</script>

<style lang="scss" scoped></style>
