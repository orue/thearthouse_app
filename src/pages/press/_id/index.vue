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
          <div class="col-lg-8 col-md-12">
            <div class="blog-details">
              <div class="article-img">
                <img :src="pressItem.featureImageUrl" :alt="pressItem.title" />
              </div>
              <div class="article-content">
                <ul class="entry-meta">
                  <li><i class="fa fa-calendar" /> {{ pressItem.eventDate | formatDate }}</li>
                </ul>
                <h3>{{ pressItem.title }}</h3>
                <p>{{ pressItem.body }}</p>
              </div>
            </div>
          </div>
          <div class="col-lg-4 col-md-12">
            <aside id="secondary" class="widget-area">
              <section class="widget widget_comero_posts_thumb">
                <h3 class="widget-title">
                  Latest News
                </h3>
              </section>
              <section class="widget widget_archive">
                <h3 class="widget-title">
                  Archives
                </h3>

                <ul>
                  <li><a href="#">2019</a></li>
                  <li><a href="#">2018</a></li>
                  <li><a href="#">2017</a></li>
                </ul>
              </section>
            </aside>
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
    await store.dispatch("press/fetchPressItemById", { pressItem_id: params.id })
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
