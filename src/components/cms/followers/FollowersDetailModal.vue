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
        <ul ref="followerList">
          <li v-for="follower in followers" :key="follower">
            {{ follower }}
          </li>
        </ul>
      </form>

      <template #modal-footer="{ ok, cancel }">
        <b-button size="sm" :variant="copyButtonVariant" @click="updateClipboard">
          {{ copyButtonText }}
        </b-button>
        <b-button size="sm" :variant="exportButtonVariant" @click="exportFollowers">
          {{ exportButtonText }}
        </b-button>

        <!-- Emulate built in modal footer ok and cancel button actions -->
        <b-button size="sm" variant="success" @click="ok()">
          OK
        </b-button>
        <b-button size="sm" variant="danger" @click="cancel()">
          Cancel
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
      this.exported = true
    },
  },
}
</script>
