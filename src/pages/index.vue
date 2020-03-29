<template>
  <div class="container">
    <div>
      <h1 class="title">thearthouse_app</h1>
      <h2 class="subtitle">The Art House Gallery</h2>
      <nuxt-link to="/">Home</nuxt-link>
      <nuxt-link to="/artists">Artist</nuxt-link>
      <nuxt-link to="/exhibitions">Exhibitions</nuxt-link>
      <nuxt-link to="/auctions">Auctions</nuxt-link>
      <nuxt-link to="/press">Press</nuxt-link>
      <nuxt-link to="/submissions">Submissions</nuxt-link>
      <nuxt-link to="/about">About Us</nuxt-link>
      <nuxt-link to="/cms">cms</nuxt-link>
    </div>
  </div>
</template>

<script>
export default {
  components: {}
}
</script>

<style>
.container {
  margin: 0 auto;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
}

.title {
  font-family: 'Quicksand', 'Source Sans Pro', -apple-system, BlinkMacSystemFont,
    'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  display: block;
  font-weight: 300;
  font-size: 100px;
  color: #35495e;
  letter-spacing: 1px;
}

.subtitle {
  font-weight: 300;
  font-size: 42px;
  color: #526488;
  word-spacing: 5px;
  padding-bottom: 15px;
}

.links {
  padding-top: 15px;
}
</style>
