<template>
  <div>
    <div class="page-title-area">
      <div class="container">
        <ul>
          <li>
            <nuxt-link to="/">Home</nuxt-link>
          </li>
          <li>
            <nuxt-link to="/press">Press</nuxt-link>
          </li>
          <li>{{ post.title }}</li>
        </ul>
      </div>
    </div>
    <section class="blog-details-area ptb-60">
      <div class="container">
        <div class="row">
          <div class="col-lg-12 col-md-12">
            <div class="blog-details">
              <div class="article-img">
                <img :src="post.imageUrl" :alt="post.title" />
              </div>
              <div class="article-content">
                <h3>{{ post.title }}</h3>
                <p>{{ post.body }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  async asyncData({ $axios, params }) {
    let response = await $axios.get(`/press/${params.id}`)
    let post = response.data
    return {
      post,
    }
  },
  head() {
    return {
      title: `${this.post.title} - The Art House Gallery`,
    }
  },
}
</script>

<style lang="scss" scoped></style>
