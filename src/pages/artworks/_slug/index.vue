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
            <nuxt-link to="/artworks">
              Artworks
            </nuxt-link>
          </li>
          <li>{{ artwork.title }}</li>
        </ul>
      </div>
    </div>
    <section class="ptb-60">
      <div class="col-lg-12 col-md-12">
        <DraggableImage :src="artwork.coverImageUrl" :alt="artwork.title" />
      </div>
    </section>
  </div>
</template>

<script>
import { mapState } from "vuex"
import DraggableImage from "@/components/UI/DraggableImage"

export default {
  name: "ShowArtwork",
  components: { DraggableImage },
  async fetch({ store, params }) {
    await store.dispatch("artworks/fetchArtworkBySlug", params.slug)
  },
  computed: {
    ...mapState({
      artwork: (state) => {
        return state.artworks.artwork
      },
    }),
  },
  head() {
    return {
      title: `${this.artwork.title} - The Art House Gallery`,
    }
  },
}
</script>
<style lang="scss" scoped></style>
