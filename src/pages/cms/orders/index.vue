<template>
  <section class="tables">
    <CMSTableHeader title="Orders" button-text="" button-to="" />
    <OrdersTable />
    <div />
  </section>
</template>

<script>
import { mapGetters } from "vuex"
import OrdersTable from "@/components/cms/orders/OrdersTable"
import CMSTableHeader from "@/components/cms/CMSTableHeader"

export default {
  name: "CMSOrders",
  components: { OrdersTable, CMSTableHeader },
  layout: "dashboard",
  async middleware({ store }) {
    await store.dispatch("cms/dashboard/fetchOrders")
  },
}
</script>
