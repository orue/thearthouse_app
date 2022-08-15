<template>
  <div>
    <BreadCrumbs
      :items="[
        { text: 'Auctions', url: '/auctions' },
        { text: auction.title, url: '' },
      ]"
    />
    <div class="container">
      <div class="row product-details-content-fluid">
        <div class="col-md-12 product-info text-center mt-3">
          <h4 class="text-primary">
            <Timer v-show="showAuctionTimer" :deadline="auction.eventEndDate" label-prefix="Ends in " />
            <Timer v-show="isUpcoming" :deadline="auction.eventStartDate" label-prefix="Starts in " />
          </h4>
        </div>
      </div>
    </div>
    <section class="products-details-area ptb-60">
      <div class="container">
        <div class="row" oncontextmenu="return false">
          <div class="col-md-4">
            <div class="col-lg-12 col-md-12">
              <img :src="auction.featureImageUrl" :alt="auction.title" class="img-thumbnail" />
            </div>
            <div class="row b-flex justify-content-around p-2">
              <a href="#" class="btn text-primary p-2" @click="followAuction"
                ><i class="ti-heart" /> {{ followAuctionMethod }}
              </a>
              <!-- <a href="#" class="p-2"><i class="ti-share" /> Share</a> -->
              <social-modal :title="auction.title" />
            </div>
          </div>
          <div class="col-md-8">
            <div class="product-details-content mx-4 pl-2">
              <div class="artwork-tile">
                <h2 class="text-primary">
                  {{ auction.title }}
                </h2>
                <hr />
                <h4>{{ auction.subtitle }}</h4>
              </div>

              <ul class="product-info">
                <li class="pb-4">
                  <span>{{ auction.eventStartDate | formatDate }} - {{ auction.eventEndDate | formatDate }}</span>
                </li>
                <li>
                  <div v-show="isLive || isOver" class="text-overflow-bio overflow-auto">
                    <CKViewer :html-content="auction.body || ''" />
                  </div>
                  <div v-show="isUpcoming" class="text-overflow-bio overflow-auto">
                    <CKViewer :html-content="auction.upcomingDescription || ''" />
                  </div>
                </li>
              </ul>
            </div>
          </div>
          <div v-show="isLive || isOver" class="container-fluid p-4">
            <div class="row artwork-list">
              <ArtworkCardGroup
                :artworks="auction.artworks"
                :artist-name="''"
                :show-price="true"
                :image-field-name="'thumbUrl_265x'"
                :is-auction="true"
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
import BreadCrumbs from "@/components/UI/BreadCrumbs"
import ArtworkCardGroup from "@/components/frontEnd/ArtworkCardGroup"
import CKViewer from "@/components/UI/CKEditor/CKViewer"
import Timer from "@/components/shared/Timer"
import moments from "@/mixins/moments"
import SocialModal from "@/components/frontEnd/SocialModal.vue"

export default {
  name: "Auction",
  components: { ArtworkCardGroup, Timer, CKViewer, BreadCrumbs, SocialModal },
  async middleware({ store, redirect, params }) {
    await store.dispatch("frontEnd/auctions/fetchAuctionBySlug", params.auctionSlug)
    const auction = store.state.frontEnd.auctions.auction
    if (auction && auction.published === false) {
      return redirect("/auctions")
    }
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
      return moments.UTCTime()
    },
    showAuctionTimer() {
      return this.auction.eventStartDate <= this.currentTime && this.auction.eventEndDate > this.currentTime
    },
    isUpcoming() {
      return this.auction.eventStartDate > this.currentTime
    },
    isLive() {
      return this.auction.eventStartDate <= this.currentTime && this.currentTime < this.auction.eventEndDate
    },
    isOver() {
      return this.auction.eventEndDate < this.currentTime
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

.ptb-60 {
  padding-top: 45px;
}
</style>
