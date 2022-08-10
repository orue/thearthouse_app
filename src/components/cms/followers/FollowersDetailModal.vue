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
      <b-button size="sm" :variant="exportButtonVariant" @click="exportFollowers">
        {{ exportButtonText }}
        <a id="downloadLink" download hidden />
      </b-button>

      <template #modal-footer="{ ok }">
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
    async exportFollowers() {
      const payload = {
        artistSlugs: [],
        artworkUrls: undefined,
      }
      const res = await this.$axios.post("/dashboard/followers/export", payload)
      const targetUrl = res.data
      console.log({ targetUrl })
      await this.downloadFile(targetUrl)
    },
    async downloadFile(targetUrl) {
      const targetFileName = targetUrl.split("/").pop()
      console.log({ targetFileName })

      const fireStorage = require("firebase/app").storage()
      const fileRef = fireStorage.ref().child(targetUrl)
      console.log({ fileRef })

      fileRef
        .getDownloadURL()
        .then(function (url) {
          console.log({ url })
          var xhr = new XMLHttpRequest()
          xhr.responseType = "blob"
          xhr.onload = function (event) {
            var blob = xhr.response
            console.log({ blob })
          }
          xhr.open("GET", url)
          xhr.send()

          const link = document.getElementById("downloadLink")
          console.log({ link })
          link.href = url
          link.setAttribute("download", targetFileName)
          link.click()
        })
        .catch(function (error) {
          console.error("getDownloadURL error: ", { error })
          //   this.$snotify.error(error.message)
        })
    },
  },
}
</script>
