<template>
  <div>
    <BreadCrumbs
      :items="[
        { text: 'Press', url: '/press' },
        { text: pressItem.title, url: '' },
      ]"
    />

    <section class="blog-details-area ptb-60">
      <div class="container">
        <div class="row">
          <div class="col-lg-12 col-md-12">
            <div class="blog-details">
              <Banner :bg-images="featureImageUrls" />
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
import { mapState, mapGetters } from "vuex"

import Banner from "@/components/landing/Banner"
import BreadCrumbs from "@/components/UI/BreadCrumbs"
import CKViewer from "@/components/UI/CKEditor/CKViewer"

export default {
  name: "ShowPressItem",
  components: { CKViewer, BreadCrumbs, Banner },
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
    ...mapGetters("frontEnd/press", ["featureImages"]),
    featureImageUrls() {
      if (this.pressItem.featureImages) return this.pressItem.featureImages.map((fi) => fi.imageUrl)
      else return [this.pressItem.featureImageUrl]
    },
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
