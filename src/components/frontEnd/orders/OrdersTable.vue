<template>
  <div class="row">
    <div class="col-md-10">
      <table class="table">
        <thead>
          <tr>
            <th scope="col">Order Id</th>
            <th scope="col">Artwork Title</th>
            <th scope="col">Date</th>
            <th scope="col">Total</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="order in orders" :key="order.id">
            <td class="text-primary selected" @click="SelectRow(order)">{{ order.id }}</td>
            <td>{{ (order.artwork || {}).title }}</td>
            <td>{{ order.dateCompleted || order.datePaid | formatDateTime }}</td>
            <td>{{ order.totalPrice | formatCurrency }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
export default {
  name: "OrdersTable",
  props: {
    orders: { type: Array, required: true },
  },
  data() {
    return {
      selectedRow: null,
    }
  },
  methods: {
    SelectRow(order) {
      this.$emit("SelectedRow", order)
    },
  },
}
</script>

<style lang="scss" scoped>
.selected {
  cursor: pointer;
}
</style>
