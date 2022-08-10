<template>
  <section class="tables">
    <FollowersTableHeader :title="mainTitle" :button-text="exportAllBtnText" @ExportFollowers="ExportFollowers" />
    <div class="row">
      <div class="col-lg-12 grid-margin stretch-card">
        <div class="card">
          <div class="card-body">
            <b-table
              id="table-list"
              responsive
              striped
              fixed
              hover
              :fields="fields"
              :items="followers"
              :per-page="perPage"
              :current-page="currentPage"
              :sort-by.sync="sortBy"
              :sort-desc.sync="sortDesc"
              :sort-compare="customSortCompare"
            >
              <template v-slot:cell(coverImageUrl)="data">
                <b-img thumbnail float rounded="0" :src="data.item.coverImageUrl" />
                <span class="title">
                  {{ data.item.name }}
                </span>
              </template>
              <template v-slot:cell(id)="data">
                {{ data.item.slug }}
              </template>
              <template v-slot:cell(dateCompleted)="data">
                {{ data.item.followers }}
              </template>
              // eslint-disable-next-line vue/no-unused-vars
              <template v-slot:cell(action)="data" class="col-sm-3">
                <FollowersDetailButtons
                  :followers="data.item.followerEmails"
                  :title="data.item.name"
                  @ShowFollowersDetail="ShowFollowersDetail"
                />
              </template>
            </b-table>
            <b-pagination
              v-model="currentPage"
              :total-rows="rows"
              :per-page="perPage"
              aria-controls="table-list"
              align="right"
            />
          </div>
        </div>
      </div>
      <FollowersDetailModal
        :followers="selectedFollowers"
        :item-type="itemType"
        :title="selectedTitle"
        @ExportFollowers="ExportFollowers"
      />
      <a id="downloadLink" download hidden />
    </div>
  </section>
</template>

<script>
import FollowersTableHeader from "./FollowersTableHeader"
import FollowersDetailModal from "./FollowersDetailModal"
import FollowersDetailButtons from "./FollowersDetailButtons"

export default {
  name: "FollowersTable",
  components: { FollowersTableHeader, FollowersDetailModal, FollowersDetailButtons },
  layout: "dashboard",
  props: {
    followers: {
      type: Array,
      required: true,
    },
    itemType: {
      type: String,
      required: false,
      default() {
        return "Artist"
      },
    },
  },
  data: function () {
    return {
      sortBy: "name",
      perPage: 10,
      currentPage: 1,
      sortDesc: true,
      sortByFormatted: true,
      filterByFormatted: true,
      sortable: true,
      fields: [
        { key: "coverImageUrl", label: this.itemType, sortable: true },
        { key: "followerCount", label: "Followers", sortable: true },
        { key: "action", sortable: false },
      ],
      selectedTitle: "",
      selectedFollowers: [],
    }
  },
  computed: {
    rows() {
      return this.followers.length
    },
    exportAllBtnText() {
      return `Export all ${this.itemType}s`
    },
    mainTitle() {
      return this.itemType == "Artist" ? "Artist Followers" : "Saved Artworks"
    },
  },
  methods: {
    customSortCompare(a, b, key) {
      if (key === "artwork") {
        return a.artwork["title"].localeCompare(b.artwork["title"])
      } else {
        return false
      }
    },
    ShowFollowersDetail(followers, title) {
      this.selectedFollowers = followers
      this.selectedTitle = title
      this.$bvModal.show("modal-show-followers")
    },
    async ExportFollowers() {
      const payload = {
        artistSlugs: [],
        artworkUrls: undefined,
      }
      console.log("ExportFollowers - FollowersTable", { itemType: this.itemType, title: this.selectedTitle })

      const res = await this.$axios.post("/dashboard/followers/export", payload)
      const targetUrl = res.data
      console.log({ targetUrl })
      await this.downloadFile(targetUrl)

      this.$bvModal.hide("modal-show-followers")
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
          debugger
          //   this.$snotify.error(error.message)
        })
    },
  },
}
</script>

<style scoped>
a:link,
a:hover,
a:visited {
  text-decoration: none;
  color: #df8024;
}
.table td img {
  object-fit: contain;
  height: 80px;
  width: 80px;
  border-radius: 100%;
}
i {
  color: #fff;
}
</style>
