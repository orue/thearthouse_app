<template>
  <section class="forms">
    <div class="row">
      <div class="col-12 grid-margin">
        <div class="card">
          <div class="card-body">
            <h4 class="card-title">
              {{ item.title }}
            </h4>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  layout: "dashboard",
  async asyncData({ $axios, params }) {
    let response = await $axios.get(`/press/${params.id}`)
    let item = response.data

    return {
      item,
      Category: [
        { value: "a", text: "Press Release" },
        { value: "b", text: "Review" },
      ],
    }
  },
}
</script>
