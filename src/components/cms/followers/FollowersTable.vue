<template>
  <section class="tables">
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
      <FollowersDetailModal :followers="selectedFollowers" :item-type="itemType" :title="selectedTitle" />
    </div>
  </section>
</template>

<script>
import FollowersDetailModal from "./FollowersDetailModal"
import FollowersDetailButtons from "./FollowersDetailButtons"

export default {
  name: "FollowersTable",
  components: { FollowersDetailModal, FollowersDetailButtons },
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
