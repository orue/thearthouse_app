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
        {{ itemType }} : {{ title }}
        <hr />
        <ul ref="followerList">
          <li v-for="follower in followers" :key="follower">
            {{ follower }}
          </li>
        </ul>
      </form>

      <b-button size="sm" :variant="copyButtonVariant" @click="updateClipboard">
        {{ copyButtonText }}
      </b-button>

      <template #modal-footer="{ ok }">
        <b-button size="sm" :variant="exportButtonVariant" @click="exportFollowers">
          {{ exportButtonText }}
        </b-button>
        <b-button size="sm" variant="success" @click="ok()">
          Close
        </b-button>
      </template>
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
    itemType: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    url: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      copied: false,
      exported: false,
    }
  },
  computed: {
    copyButtonVariant() {
      return this.copied == true ? "success" : "outline-success"
    },
    copyButtonText() {
      return this.copied == true ? "Copied!" : "Copy to Clipboard"
    },
    exportButtonVariant() {
      return this.exported == true ? "success" : "outline-success"
    },
    exportButtonText() {
      return this.exported == true ? "Exported!" : "Export Text File"
    },
    exportPayload() {
      const payload = {}
      const payloadKey = this.itemType == "Artist" ? "artistUrls" : "artworkUrls"
      payload[payloadKey] = [this.url]
      return payload
    },
  },
  methods: {
    ShowFollowersDetail() {
      this.$bvModal.show("modal-show-followers")
    },
    updateClipboard() {
      navigator.clipboard.writeText(this.followers.join(",")).then(
        () => {
          this.copied = true
        },
        () => {
          console.log("error")
        }
      )
    },
    exportFollowers() {
      console.log("ExportFollowers - FollowersDetailModal", { itemType: this.itemType, title: this.title })
      this.$emit("ExportFollowers", this.exportPayload)
    },
  },
}
</script>
