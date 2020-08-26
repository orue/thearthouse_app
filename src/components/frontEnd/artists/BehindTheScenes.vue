<template>
  <div>
    <div class="row artist-profile">
      <div class="col-md-4">
        <div class="col-lg-12 col-md-12">
          <b-img :src="artist.btsProfileImage.imageUrl" rounded="circle" :alt="artist.name" class="img-thumbnail" />
        </div>
      </div>
      <div class="col-md-8">
        <div class="scoll-text overflow-auto">
          <h5 class="artist-details">Artist Philosophy</h5>
          <p class="text-justify" v-html="artist.btsArtistPhilosophy" />
          <hr />

          <div class="col-lg-12 col-md-12">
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
          </div>
        </div>
      </div>
    </div>
    <hr />
    <div class="container-fluid">
      <div class="row artwork-list">
        <BTSImages :bts-images="artist.btsImages" />
      </div>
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
@media (min-width: 34em) {
  .card-columns {
    -webkit-column-count: 3;
    -moz-column-count: 3;
    column-count: 4;
  }
}
</style>
