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
          <div v-for="item in press" :key="item.id" class="col-lg-6 col-md-6">
            <div class="single-blog-post">
              <div class="blog-image">
                <nuxt-link :to="`/press/${item.id}`">
                  <img :src="item.imageUrl" :alt="item.title" />
                </nuxt-link>
                <div class="post-tag">
                  <a href="#">{{ item.category }}</a>
                </div>
              </div>
              <div class="blog-post-content">
                <span class="date">{{ item.datePublished | formatDate }}</span>
                <h3>
                  <nuxt-link :to="`/press/${item.id}`">
                    {{ item.title }}
                  </nuxt-link>
                </h3>
                <p>{{ getPreview(item.body) }}</p>
                <nuxt-link :to="`/press/${item.id}`" class="read-more-btn">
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
import { mapState, mapGetters } from "vuex"

export default {
  async fetch({ store }) {
    await store.dispatch("press/getAll")
  },
  computed: {
    // ...mapGetters({
    //   getAll: "press/getAll",
    // }),
    ...mapState({
      press: (state) => {
        return state.press.list
      },
    }),
  },
  methods: {
    getPreview(body) {
      let previewLength = 120
      if (body) {
        if (body.length > previewLength) return body.substring(0, previewLength) + "..."
        else return body
      } else return ""
    },
  },
  head: {
    title: "Press - The Art House Gallery",
  },
}
</script>
