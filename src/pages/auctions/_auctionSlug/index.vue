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
            <nuxt-link to="/auctions">
              Auctions
            </nuxt-link>
          </li>
          <li>{{ auction.title }}</li>
        </ul>
      </div>
    </div>
    <section class="blog-details-area ptb-60">
      <div class="container">
        <div class="col-lg-12 col-md-12 auction-title">
          <h2>{{ auction.title }}</h2>
          <p>{{ auction.subtitle }}</p>
          <p>{{ auction.venue }}: {{ auction.eventStartDate | formatDate }} - {{ auction.eventEndDate | formatDate }}</p>
        </div>

        <div class="row">
          <div class="col-md-4">
            <div class="col-lg-12 col-md-12">
              <img :src="auction.featureImageUrl" :alt="auction.title" class="img-thumbnail" />
            </div>
          </div>

          <div class="col-md-8">
            <h5 class="artist-details">Description</h5>
            <div class="text-overflow-bio overflow-auto">
              <p class="text-justify" v-html="auction.body" />
            </div>
            <div class="social-btn">
              <b-button class="btn btn-warning rounded-0 text-white" @click="followAuction">
                <span>{{ followAuctionMethod }}</span>
              </b-button>
              <b-button class="btn btn-warning rounded-0 text-white">
                <span><i class="fas fa-share-alt" /> Share</span>
              </b-button>
            </div>
          </div>
        </div>
        <hr />
        <div class="container-fluid">
          <div class="row artwork-list">
            <ArtworkCardGroup
              :artworks="auction.artworks"
              :artist-name="''"
              :show-price="true"
              :image-field-name="'thumbUrl_265x'"
            />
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
  name: "Auction",
  components: { ArtworkCardGroup },
  async fetch({ store, params }) {
    await store.dispatch("frontEnd/auctions/fetchAuctionBySlug", params.auctionSlug)
  },
  computed: {
    ...mapState({
      auction: (state) => {
        return state.frontEnd.auctions.auction
      },
      user: (state) => {
        return state.user.user
      },
    }),
    userIsFollowing() {
      return this.user.savedAuctionSlugs && this.user.savedAuctionSlugs.includes(this.auction.slug)
    },
    followAuctionMethod() {
      if (this.isUserFavorite) {
        return "Saved!"
      } else {
        return "Save"
      }
    },
  },
  methods: {
    followAuction() {
      if (!this.user.id) {
        this.$router.push("/login")
      } else {
        this.$store.dispatch("user/followAuction", {
          auctionSlug: this.auction.slug,
          follow: !this.userIsFollowing,
        })
      }
    },
  },
  head() {
    return {
      title: `${this.auction.title} - The Art House Gallery`,
    }
  },
}
</script>
<style lang="scss" scoped>
.auction-title {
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
