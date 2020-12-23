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
                  <li><i class="fas fa-calendar" /> {{ pressItem.eventDate | formatDate }}</li>
                </ul>
                <h2 class="card-title">
                  {{ pressItem.title }}
                </h2>
                <h3 class="text-muted">
                  {{ pressItem.subtitle }}
                </h3>
                <CKViewer class="pt-2" :html-content="pressItem.body" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import CKViewer from "@/components/UI/CKEditor/CKViewer"
import { mapState } from "vuex"

export default {
  name: "ShowPressItem",
  components: { CKViewer },
  async middleware({ store, redirect, params }) {
    await store.dispatch("frontEnd/press/fetchPressItemBySlug", params.slug)
    const pressItem = store.state.frontEnd.press.pressItem
    if (pressItem && pressItem.published === false) {
      return redirect("/press")
    }
  },
  computed: {
    ...mapState({
      pressItem: (state) => {
        return state.frontEnd.press.pressItem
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
h2 {
  font-size: 1.95rem;
}
img {
  width: 100%;
  // max-height: 32.5em;
}
</style>
