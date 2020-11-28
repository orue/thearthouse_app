<template>
  <div class="row">
    <div class="col-md-8">
      <table class="table">
        <thead>
          <tr>
            <th scope="col">Order Number</th>
            <th scope="col">Date</th>
            <th scope="col">Total</th>
          </tr>
        </thead>
        <tbody>
          <tr>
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
    order: { type: Object, required: true },
  },
}
</script>

<style lang="scss" scoped></style>
