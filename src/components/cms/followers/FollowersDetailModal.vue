<template>
  <div>
    <b-modal
      id="modal-show-followers"
      header-bg-variant="success"
      header-text-variant="light"
      button-size="sm"
      ok-title="Apply"
      ok-variant="success"
      hide-backdrop
      class="modal-xl"
      content-class="shadow"
      title="Followers"
      @hide="onModalHide"
    >
      <form ref="form" @submit.stop.prevent="handleNext">
        <hr />
        {{ data }}
      </form>
    </b-modal>
  </div>
</template>

<script>
export default {
  name: "FollowersDetail",
  props: {
    data: {
      type: Array,
      required: false,
      default() {
        return ["a@b.c", "d@e.f"]
      },
    },
  },
  data() {
    return {
      artistName: this.initialArtistName,
    }
  },
  methods: {
    onModalHide(e) {
      if (e.trigger === "cancel") {
        this.removeFilters()
      }
    },
  },
}
</script>
