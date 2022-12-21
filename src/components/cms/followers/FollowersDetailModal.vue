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
          <li v-for="follower in followers" :key="follower.email">{{ follower.name }}, {{ follower.email }}</li>
        </ul>
      </form>

      <template #modal-footer="{ ok }">
        <b-button size="sm" :variant="copyButtonVariant" @click="updateClipboard">
          {{ copyButtonText }}
        </b-button>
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
    followerStrings() {
      return this.followers.map((f) => {
        return `${f.name},${f.email}`
      })
    },
    clipboardText() {
      return ["Name,Email", ...this.followerStrings].join("\n")
    },
    copyButtonVariant() {
      return this.copied == true ? "success" : "outline-success"
    },
    copyButtonText() {
      return "Copy to Clipboard"
      // return this.copied == true ? "Copied!" : "Copy to Clipboard"
    },
    exportButtonVariant() {
      return this.exported == true ? "success" : "outline-success"
    },
    exportButtonText() {
      return this.exported == true ? "Exported!" : "Export Text File"
    },
    exportPayload() {
      const payload = {}
      const payloadKey = this.itemType == "Artist" ? "artistUrls" : this.itemType == "Artwork" ? "artworkUrls" : "eventUrls"
      payload[payloadKey] = [this.url]
      return payload
    },
  },
  methods: {
    ShowFollowersDetail() {
      this.$bvModal.show("modal-show-followers")
    },
    async updateClipboard() {
      try {
        await navigator.clipboard.writeText(this.clipboardText)
        this.copied = true
        this.$snotify.success("copied to clipboard")
      } catch (error) {
        this.$snotify.error(error.message)
        console.error("error setting clipboard", { error })
      }
    },
    exportFollowers() {
      this.$emit("ExportFollowers", this.exportPayload)
    },
  },
}
</script>
