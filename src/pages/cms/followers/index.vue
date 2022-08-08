<template>
  <section class="tables">
    <CMSTableHeader title="Followers" button-text="" button-to="" />
    <FollowersTable />
    <div />
  </section>
</template>

<script>
import { mapGetters } from "vuex"
import FollowersTable from "@/components/cms/followers/FollowersTable"
import CMSTableHeader from "@/components/cms/CMSTableHeader"

export default {
  name: "CMSFollowers",
  components: { FollowersTable, CMSTableHeader },
  layout: "dashboard",
  async middleware({ store }) {
    await store.dispatch("cms/dashboard/fetchFollowers")
  },
}
</script>
