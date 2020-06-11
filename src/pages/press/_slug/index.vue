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
          <li>{{ pressItem.title }}</li>
        </ul>
      </div>
    </div>
    <section class="blog-details-area ptb-60">
      <div class="container">
        <div class="row">
          <div class="col-lg-12 col-md-12">
            <div class="blog-details">
              <div class="article-img">
                <img :src="pressItem.featureImageUrl" :alt="pressItem.title" />
              </div>
              <div class="article-content">
                <ul class="entry-meta">
                  <li>
                    <i class="far fa-user" /> <a href="#">{{ pressItem.author }}</a>
                  </li>
                  <li><i class="fas fa-calendar" /> {{ pressItem.eventDate | formatDate }}</li>
                </ul>
                <h2 class="card-title">
                  {{ pressItem.title }}
                </h2>
                <h3 class="text-muted">
                  {{ pressItem.subtitle }}
                </h3>
                <p v-html="pressItem.body" />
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
  name: "ShowPressItem",
  async fetch({ store, params }) {
    await store.dispatch("press/fetchPressItemBySlug", params.slug)
  },
  computed: {
    ...mapState({
      pressItem: (state) => {
        return state.press.pressItem
      },
    }),
  },
  head() {
    return {
      title: `${this.pressItem.title} - The Art House Gallery`,
    }
  },
}
</script>
<style lang="scss" scoped>
img {
  width: 100%;
  height: 32.5em;
}
::v-deep p {
  font-size: 1rem;
}
::v-deep figcaption {
  padding-top: 5px;
  text-align: center;
  font-size: 0.85rem;
}
</style>
