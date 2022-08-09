<template>
  <div>
    <b-modal
      id="modal-show-followers"
      header-bg-variant="success"
      header-text-variant="light"
      button-size="sm"
      ok-variant="success"
      hide-backdrop
      class="modal-xl"
      content-class="shadow"
      title="Followers"
    >
      <form ref="form">
        <hr />
        <ul>
          <li v-for="follower in followers" :key="follower">
            {{ follower }}
          </li>
        </ul>
      </form>
    </b-modal>
  </div>
</template>

<script>
export default {
  name: "FollowersDetail",
  props: {
    followers: {
      type: Array,
      required: true,
    },
  },
  data() {
    return {
      artistName: this.initialArtistName,
    }
  },
  methods: {
    ShowFollowersDetail() {
      this.$bvModal.show("modal-show-followers")
    },
  },
}
</script>
