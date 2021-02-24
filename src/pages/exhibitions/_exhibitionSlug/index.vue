<template>
  <div>
    <BreadCrumbs
      :items="[
        { text: 'Exhibitions', url: '/exhibitions' },
        { text: exhibition.title, url: '' },
      ]"
    />
    <section class="products-details-area ptb-60">
      <div class="container">
        <div class="row" oncontextmenu="return false">
          <div class="col-md-4">
            <div class="col-lg-12 col-md-12">
              <img :src="exhibition.featureImageUrl" :alt="exhibition.title" class="img-thumbnail" />
            </div>
            <div class="row b-flex justify-content-around p-2">
              <a href="#" class="btn text-primary p-2" @click="followExhibition"
                ><i class="ti-heart" /> {{ followExhibitionMethod }}
              </a>
              <social-modal :title="exhibition.title" />
            </div>
          </div>
          <div class="col-md-8">
            <div class="product-details-content mx-4 pl-2">
              <div class="artwork-tile">
                <h2 class="text-primary">
                  {{ exhibition.title }}
                </h2>
                <hr />
                <h4 v-show="isLive">{{ exhibition.subtitle }}</h4>
              </div>

              <ul class="product-info">
                <li class="pb-1">
                  <span>{{ exhibition.eventStartDate | formatDate }} - {{ exhibition.eventEndDate | formatDate }}</span>
                </li>
                <div v-show="isUpcoming">
                  <li class="pt-4">
                    <div class="text-overflow-bio overflow-auto">
                      <CKViewer :html-content="exhibition.upcomingDescription || ''" />
                    </div>
                  </li>
                </div>
                <div v-show="isOpenForSubmissions">
                  <li v-show="exhibition.submissionDeadline" class="pb-3">
                    Submission Deadline: <span class="text-primary">{{ exhibition.submissionDeadline | formatDate }}</span>
                  </li>
                  <li v-show="exhibition.notificationDate" class="pb-3">
                    Notification Date: <span class="text-primary">{{ exhibition.notificationDate | formatDate }}</span>
                  </li>
                  <li class="pb-3">
                    <nuxt-link :to="`/exhibitions/${exhibition.slug}/submissions/welcome`" class="text-primary">
                      <span class="text-primary">Submit artwork to this exhibition</span>
                    </nuxt-link>
                  </li>
                </div>
                <div v-show="isLive || isOver">
                  <li class="pt-4">
                    <div class="text-overflow-bio overflow-auto">
                      <CKViewer :html-content="exhibition.body || ''" />
                    </div>
                  </li>
                </div>
              </ul>
            </div>
          </div>

          <div v-show="isLive || isOver" class="container-fluid p-4">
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

import BreadCrumbs from "@/components/UI/BreadCrumbs"
import ArtworkCardGroup from "@/components/frontEnd/ArtworkCardGroup"
import CKViewer from "@/components/UI/CKEditor/CKViewer"
import moments from "@/mixins/moments"
import SocialModal from "@/components/frontEnd/SocialModal.vue"

export default {
  name: "Exhibition",
  components: { ArtworkCardGroup, CKViewer, BreadCrumbs, SocialModal },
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
      return this.user.savedEventUrls && this.user.savedEventUrls.includes(this.exhibition.url)
    },
    followExhibitionMethod() {
      if (this.userIsFollowing) {
        return "Saved!"
      } else {
        return "Save"
      }
    },
    currentTime() {
      return moments.ToString(Date.now(), "YYYY-MM-DD HH:mm:ss")
    },
    submissionDeadline() {
      if (this.exhibition.submissionDeadline)
        return moments.ToString(this.exhibition.submissionDeadline, "YYYY-MM-DD HH:mm:ss")
      else return undefined
    },
    notificationDate() {
      if (this.exhibition.notificationDate) return moments.ToString(this.exhibition.notificationDate, "YYYY-MM-DD HH:mm:ss")
      else return undefined
    },

    isOpenForSubmissions() {
      return (
        this.exhibition.submissionAllowedArtworks > 0 &&
        this.exhibition.submissionFee !== undefined &&
        this.exhibition.submissionDeadline !== undefined &&
        this.exhibition.submissionDeadline >= this.currentTime
      )
    },
    isUpcoming() {
      return this.exhibition.eventStartDate > this.currentTime
    },
    isLive() {
      return this.exhibition.eventStartDate <= this.currentTime && this.currentTime < this.exhibition.eventEndDate
    },
    isOver() {
      return this.exhibition.eventEndDate < this.currentTime
    },
  },
  async middleware({ store, redirect, params }) {
    await store.dispatch("frontEnd/exhibitions/fetchExhibitionBySlug", params.exhibitionSlug)
    const exhibition = store.state.frontEnd.exhibitions.exhibition
    if (exhibition && exhibition.published === false) {
      return redirect("/exhibitions")
    }
  },
  methods: {
    followExhibition() {
      if (!this.user.id) {
        this.$router.push("/login")
      } else {
        this.$store.dispatch("user/followEvent", {
          eventType: "exhibition",
          eventUrl: this.exhibition.url,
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
