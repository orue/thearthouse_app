<template>
  <div>
    <BreadCrumbs
      :items="[
        { text: 'Artists', url: '/artists' },
        { text: artist.name, url: artist.url },
      ]"
    />
    <section class="blog-details-area ptb-60">
      <div class="container">
        <div class="col-lg-12 col-md-12 artist-name">
          <h2>{{ artist.name }}</h2>
          <p>{{ artist.nationality }}, {{ artist.birthPlace }}, {{ artist.dateOfBirth | formatYear }}</p>
          <p>Works out of: {{ artist.basedIn }}</p>
        </div>
        <b-tabs content-class="mt-2" class="tab-minimal tab-minimal-success" justified>
          <b-tab active>
            <template slot="title">Artist's Profile</template>
            <div class="row">
              <div class="col-md-4">
                <div class="col-lg-12 col-md-12">
                  <img :src="artist.coverImageUrl" :alt="artist.name" class="img-thumbnail" />
                </div>
              </div>

              <div class="col-md-8">
                <h5 class="artist-details text-primary">Bio</h5>
                <div class="text-overflow-bio overflow-auto">
                  <CKViewer :html-content="artist.bio" class="text-muted" />
                </div>
                <div class="row b-flex justify-content-left pt-5">
                  <a href="#" class="btn text-primary p-2" @click="followArtist"
                    ><i class="ti-heart" /> {{ followArtistMessage }}</a
                  >
                  <social-modal :title="artist.name" />
                </div>
              </div>
              <div class="col-md-12 artist-info">
                <b-tabs
                  content-class="mt-1"
                  class="tab-minimal tab-minimal-success"
                  nav-wrapper-class="w-10"
                  justified
                  small
                >
                  <b-tab active>
                    <template slot="title">
                      <span class="artist-details"> <i class="ti-tag" />Related Categories</span>
                    </template>

                    <div class="text-overflow overflow-auto">
                      <p class="text-justify">{{ artist.artworkCategories }}</p>
                    </div>
                  </b-tab>
                  <b-tab lazy>
                    <template slot="title">
                      <span class="artist-details"> <i class="ti-brush" />Artist Statement</span>
                    </template>
                    <div class="text-overflow overflow-auto">
                      <CKViewer :html-content="artist.artistStatement" class="text-muted" />
                    </div>
                  </b-tab>
                  <b-tab lazy>
                    <template slot="title">
                      <span class="artist-details"> <i class="ti-check-box" />CV</span>
                    </template>
                    <div class="text-overflow overflow-auto">
                      <CKViewer :html-content="artist.cv" />
                    </div>
                  </b-tab>
                  <b-tab v-if="!artist.exhibitions.length == 0" lazy>
                    <template slot="title">
                      <span class="artist-details"> <i class="ti-gallery" />Exhibitions</span>
                    </template>
                    <div class="text-overflow overflow-auto">
                      <b-list-group v-for="exhibition in artist.exhibitions" :key="exhibition.title" class="list-unstyled">
                        <b-list-item class="text-primary">
                          <nuxt-link :to="exhibition.url" class="text-reset">
                            <span class="text-primary">{{ exhibition.title }}</span>
                          </nuxt-link>
                        </b-list-item>
                      </b-list-group>
                    </div>
                  </b-tab>
                </b-tabs>
              </div>
            </div>

            <div class="container-fluid">
              <div class="row b-flex">
                <div class="card-title py-4 pl-4">
                  <h3>
                    All Artworks by <span class="text-primary"> {{ artist.name }}</span>
                  </h3>
                </div>

                <ArtworkCardGroup
                  :artworks="artist.artworks"
                  :artist-name="artist.name"
                  :image-field-name="'thumbUrl_265x'"
                />
              </div>
            </div>
          </b-tab>

          <b-tab lazy>
            <template slot="title"> Go Behind the Scenes </template>
            <BehindTheScenes :artist="artist" />
          </b-tab>
        </b-tabs>
      </div>
    </section>
  </div>
</template>

<script>
import { mapState } from "vuex"
import BreadCrumbs from "@/components/UI/BreadCrumbs"
import CKViewer from "@/components/UI/CKEditor/CKViewer"
import ArtworkCardGroup from "@/components/frontEnd/ArtworkCardGroup"
import BehindTheScenes from "@/components/frontEnd/artists/BehindTheScenes.vue"
import SocialModal from "@/components/frontEnd/SocialModal.vue"

export default {
  name: "Artist",
  components: { ArtworkCardGroup, BehindTheScenes, CKViewer, BreadCrumbs, SocialModal },
  async middleware({ store, redirect, params }) {
    await store.dispatch("frontEnd/artists/fetchArtistBySlug", params.artistSlug)
    const artist = store.state.frontEnd.artists.artist
    if (artist && artist.isPublished === false) {
      return redirect("/artists")
    }
  },
  data() {
    return {
      artistsSEOKeywords:
        this.$store.getters["resources/seoKeywords"].find((kw) => {
          return kw.hid === "artists"
        }) || {},
    }
  },
  computed: {
    ...mapState({
      artist: (state) => {
        return state.frontEnd.artists.artist
      },
      user: (state) => {
        return state.user.user
      },
    }),
    artistSEOKeyword() {
      return this.artistsSEOKeywords[this.$route.params.artistSlug] || ""
    },
    breadCrumbItems() {
      return [
        { text: "Artists", url: "/artists" },
        { text: this.artist.name, url: "" },
      ]
    },
    userIsFollowing() {
      return this.user.savedArtistSlugs && this.user.savedArtistSlugs.includes(this.artist.slug)
    },
    followArtistMessage() {
      if (this.userIsFollowing) {
        return "Unfollow this Artist"
      } else {
        return "Follow this Artist"
      }
    },
  },
  methods: {
    followArtist() {
      if (!this.user.id) {
        this.$router.push("/login")
      } else {
        this.$store.dispatch("user/followArtist", { artistSlug: this.artist.slug, follow: !this.userIsFollowing })
      }
    },
  },
  head() {
    return {
      title: `${this.artist.name} - The Art House Gallery`,
    }
  },
}
</script>
<style lang="scss" scoped>
.artist-name {
  color: var(--primary);
  padding-bottom: 35px;
}
.social-btn {
  padding-top: 2rem;
  float: left;
}
.social-btn ul {
  display: block;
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
