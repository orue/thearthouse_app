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

    <section class="products-details-area ptb-60">
      <div class="container">
        <div class="row" oncontextmenu="return false">
          <div class="col-lg-6 col-md-6">
            <div class="products-page-gallery">
              <div class="product-page-gallery-main">
                <img :src="auction.featureImageUrl" :alt="auction.title" />
              </div>
            </div>
            <div class="row b-flex justify-content-around p-2">
              <a href="#" class="p-2" @click="followAuction"><i class="ti-heart" /> {{ followAuctionMethod }} </a>
              <a href="#" class="p-2"><i class="ti-share" /> Share</a>
            </div>
          </div>
          <div class="col-lg-6 col-md-6">
            <div class="product-details-content mx-4 pl-2">
              <h4 class="text-primary">
                <Timer v-show="showAuctionTimer" :deadline="auction.eventEndDate" label-prefix="Ends in " />
                <Timer v-show="showUpcomingAuction" :deadline="auction.eventStartDate" label-prefix="Starts in " />
              </h4>
              <div class="artwork-tile">
                <h2>{{ auction.title }}</h2>
                <hr />
                <h4>{{ auction.subtitle }}</h4>
              </div>

              <ul class="product-info">
                <li class="pb-4">
                  <span>{{ auction.eventStartDate | formatDate }} - {{ auction.eventEndDate | formatDate }}</span>
                </li>
                <li>
                  <!-- <span><h5 class="text-primary pt-4">Description:</h5></span> -->
                  <div class="text-overflow-bio overflow-auto">
                    <p class="text-justify" v-html="auction.body" />
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div class="container-fluid p-5">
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
      </div>
    </section>
  </div>
</template>

<script>
import { mapState } from "vuex"
import ArtworkCardGroup from "@/components/frontEnd/ArtworkCardGroup"
import Timer from "@/components/shared/Timer"
import moments from "@/mixins/moments"

export default {
  name: "Auction",
  components: { ArtworkCardGroup, Timer },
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
      return this.user.savedEventUrls && this.user.savedEventUrls.includes(this.auction.url)
    },
    followAuctionMethod() {
      if (this.userIsFollowing) {
        return "Saved!"
      } else {
        return "Save"
      }
    },
    currentTime() {
      return moments.ToString(Date.now(), "YYYY-MM-DD HH:mm:ss")
    },
    showAuctionTimer() {
      return this.auction.eventStartDate <= this.currentTime && this.auction.eventEndDate > this.currentTime
    },
    showUpcomingAuction() {
      return this.auction.eventStartDate > this.currentTime
    },
  },
  methods: {
    followAuction() {
      if (!this.user.id) {
        this.$router.push("/login")
      } else {
        this.$store.dispatch("user/followEvent", {
          eventType: "auction",
          eventUrl: this.auction.url,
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
.social-btn {
  padding-top: 2rem;
  float: left;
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

a {
  color: var(--primary);
  text-decoration: none;
  background: transparent;
}
</style>
