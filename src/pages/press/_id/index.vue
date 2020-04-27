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
          <li>
            <nuxt-link to="/press">
              Press
            </nuxt-link>
          </li>
          <li>{{ newsItem.title }}</li>
        </ul>
      </div>
    </div>
    <section class="blog-details-area ptb-60">
      <div class="container">
        <div class="row">
          <div class="col-lg-12 col-md-12">
            <div class="blog-details">
              <div class="article-img">
                <img :src="newsItem.imageUrl" :alt="newsItem.title" />
              </div>
              <div class="article-content">
                <h3>{{ newsItem.title }}</h3>
                <p>{{ newsItem.body }}</p>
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
  name: "ShowNewsItem",
  async fetch({ store, params }) {
    await store.dispatch("news/show", { newsItem_id: params.id })
  },
  computed: {
    ...mapState({
      newsItem: (state) => {
        return state.news.newsItem
      },
    }),
  },
  // TODO: Fix head title
  head() {
    return {
      title: `${this.newsItem.title} - The Art House Gallery`,
    }
  },
}
</script>
