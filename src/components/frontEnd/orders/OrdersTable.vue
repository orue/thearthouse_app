<template>
  <div class="row">
    <div class="col-md-10">
      <table class="table">
        <thead>
          <tr>
            <th scope="col">Order Number</th>
            <th scope="col">Date</th>
            <th scope="col">Total</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="order in orders" :key="order.id">
            <td>{{ order.id }}</td>
            <td>{{ order.datePaid | formatDateTime }}</td>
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
}
</script>

<style lang="scss" scoped></style>
