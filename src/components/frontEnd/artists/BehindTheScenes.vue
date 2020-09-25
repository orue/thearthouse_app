<template>
  <div>
    <div class="row">
      <div class="col-md-4">
        <div class="col-lg-12 col-md-12">
          <img :src="artist.btsProfileImage.imageUrl" :alt="artist.name" class="img-thumbnail" />
        </div>
      </div>

      <div class="col-md-8">
        <h5 class="artist-details">Artist Philosophy</h5>
        <div class="text-overflow-bio overflow-auto">
          <p class="text-justify" v-html="artist.btsArtistPhilosophy" />
        </div>
        <div class="social-btn">
          <b-button class="btn btn-warning rounded-0 text-white">
            <span>Follow this Artist</span>
          </b-button>
          <b-button class="btn btn-warning rounded-0 text-white">
            <span><i class="fas fa-share-alt" /> Share</span>
          </b-button>
        </div>

        <!-- <div class="col-lg-12 col-md-12">
          <b-button v-b-modal.contact-artist class="btn btn-warning rounded-0 text-white">
            <span>Contact this Artist</span>
          </b-button>
          <b-modal
            id="contact-artist"
            title="Contact this Artist"
            button-size="sm"
            centered
            hide-header-close
            hide-backdrop
            class="modal-xl"
            content-class="shadow"
          >
            <p>Form Go Here</p>
          </b-modal>
        </div> -->
      </div>
    </div>
    <hr />
    <div class="container-fluid">
      <div class="row artwork-list">
        <div class="col-md-8">
          <div class="col-lg-12 col-md-12">
            <h5>Artist Studio</h5>
          </div>
        </div>
        <hr />
        <BTSImages :bts-images="artist.btsImages" />
      </div>
    </div>
    <hr />
    <div class="row">
      <div class="col-md-6">
        <h5>{{ artist.btsRecentMediaHeader }}</h5>
        <client-only>
          <div v-show="artist.btsHasVideo" class="embed-responsive embed-responsive-16by9">
            <iframe
              :src="artist.btsEmbedUrl"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
            />
          </div>
          <div v-show="!artist.btsHasVideo" class="text-overflow-bio overflow-auto">
            <p class="text-justify" v-html="artist.btsRecentMediaContent" />
          </div>
        </client-only>
      </div>
      <!-- <div class="col-md-6">
        <b-button v-b-modal.contact-artist class="btn btn-warning rounded-0 text-white">
          <span>Contact this Artist</span>
        </b-button>
        <b-modal
          id="contact-artist"
          title="Contact this Artist"
          button-size="sm"
          centered
          hide-header-close
          hide-backdrop
          class="modal-xl"
          content-class="shadow"
        >
          <p>Form Go Here</p>
        </b-modal>
      </div> -->
    </div>
  </div>
</template>

<script>
import BTSImages from "@/components/frontEnd/artists/BTSImages.vue"

export default {
  name: "BehindTheScenes",
  components: { BTSImages },
  props: { artist: { type: Object, required: true } },
}
</script>
<style lang="scss" scoped>
.artist-name {
  color: #df8023;
  padding-bottom: 35px;
}
.social-btn {
  padding-top: 2rem;
  float: left;
}

h5,
.artist-details {
  color: #df8023;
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
