<template>
  <div>
    <div class="page-title-area">
      <div class="container">
        <ul>
          <li>
            <nuxt-link to="/">
              Home
            </nuxt-link>
          </li>
          <li>Press</li>
        </ul>
      </div>
    </div>

    <section class="news-area ptb-60">
      <div class="container">
        <div class="row">
          <div v-for="post in posts" :key="post.id" class="col-lg-6 col-md-6">
            <div class="single-blog-post">
              <div class="blog-image">
                <nuxt-link :to="`/press/${post.id}`">
                  <img :src="post.imageUrl" :alt="post.title" />
                </nuxt-link>
                <div class="post-tag">
                  <a href="#">{{ post.category }}</a>
                </div>
              </div>
              <div class="blog-post-content">
                <span class="date">{{ post.datePublished | formatDate }}</span>
                <h3>
                  <nuxt-link :to="`/press/${post.id}`">
                    {{ post.title }}
                  </nuxt-link>
                </h3>
                <p>{{ GetPrevie(post.body) }}</p>
                <nuxt-link :to="`/press/${post.id}`" class="read-more-btn">
                  Read More
                </nuxt-link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { mapState } from "vuex"

export default {
  async fetch({ $axios, store }) {
    let response = await $axios.get("/press")
    let posts = response.data

    store.commit("SET_POSTS", posts)
  },
  computed: {
    ...mapState({
      posts: "posts",
    }),
  },
  methods: {
    GetPrevie(body) {
      let previewLength = 120
      if (body.length > previewLength) return body.substring(0, previewLength) + "..."
      else return body
    },
  },
  head: {
    title: "Press - The Art House Gallery",
  },
}
</script>
