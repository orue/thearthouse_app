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
            <nuxt-link to="/exhibitions">
              Exhibitions
            </nuxt-link>
          </li>
          <li>{{ exhibition.title }}</li>
        </ul>
      </div>
    </div>

    <section class="products-details-area ptb-60">
      <div class="container">
        <div class="row" oncontextmenu="return false">
          <div class="col-lg-6 col-md-6">
            <div class="products-page-gallery">
              <div class="product-page-gallery-main">
                <img :src="exhibition.featureImageUrl" :alt="exhibition.title" />
              </div>
            </div>
          </div>
          <div class="col-lg-6 col-md-6">
            <div class="product-details-content mx-4 pl-2">
              <div class="artwork-title">
                <h2>{{ exhibition.title }}</h2>
                <h4>{{ exhibition.subtitle }}</h4>
              </div>
              <hr />
              <ul class="product-info">
                <li>
                  <span>{{ exhibition.eventStartDate | formatDate }} - {{ exhibition.eventEndDate | formatDate }}</span>
                </li>
                <li>
                  <span><h5 class="artist-details pt-4">Description</h5></span>
                  <div class="text-overflow-bio overflow-auto">
                    <p class="text-justify" v-html="exhibition.body" />
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div class="row">
            <div class="col-md-8">
              <div class="social-btn">
                <b-button class="btn btn-warning rounded-0 text-white" @click="followExhibition">
                  <span>{{ followExhibitionMethod }}</span>
                </b-button>
                <b-button class="btn btn-warning rounded-0 text-white">
                  <span><i class="fas fa-share-alt" /> Share</span>
                </b-button>
              </div>
            </div>
          </div>
          <hr />
          <div class="container-fluid p-5">
            <div class="row artwork-list">
              <ArtworkCardGroup
                :artworks="exhibition.artworks"
                :artist-name="''"
                :show-price="true"
                :image-field-name="'thumbUrl_265x'"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { mapState } from "vuex"
import ArtworkCardGroup from "@/components/frontEnd/ArtworkCardGroup"

export default {
  name: "Exhibition",
  components: { ArtworkCardGroup },
  async fetch({ store, params }) {
    await store.dispatch("frontEnd/exhibitions/fetchExhibitionBySlug", params.exhibitionSlug)
  },
  computed: {
    ...mapState({
      exhibition: (state) => {
        return state.frontEnd.exhibitions.exhibition
      },
      user: (state) => {
        return state.user.user
      },
    }),
    userIsFollowing() {
      return this.user.savedExhibitionSlugs && this.user.savedExhibitionSlugs.includes(this.exhibition.slug)
    },
    followExhibitionMethod() {
      if (this.isUserFavorite) {
        return "Saved!"
      } else {
        return "Save"
      }
    },
  },
  methods: {
    followExhibition() {
      if (!this.user.id) {
        this.$router.push("/login")
      } else {
        this.$store.dispatch("user/followExhibition", {
          exhibitionSlug: this.exhibition.slug,
          follow: !this.userIsFollowing,
        })
      }
    },
  },
  head() {
    return {
      title: `${this.exhibition.title} - The Art House Gallery`,
    }
  },
}
</script>
<style lang="scss" scoped>
.exhibition-title {
  color: var(--primary);
  padding-bottom: 35px;
}
.social-btn {
  padding-top: 2rem;
  float: left;
}

h5,
.artist-details {
  color: var(--primary);
}
.text-overflow-bio {
  padding: 5px;
  height: 165px;
  min-height: 175px;
}
.text-overflow {
  padding: 5px;
  height: 100px;
  min-height: 130px;
}

.artist-info {
  padding-top: 30px;
}
.artwork-list {
  padding-top: 5px;
}

@media (min-width: 34em) {
  .card-columns {
    -webkit-column-count: 3;
    -moz-column-count: 3;
    column-count: 4;
  }
}
</style>
