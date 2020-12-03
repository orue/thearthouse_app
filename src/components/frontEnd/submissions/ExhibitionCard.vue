<template>
  <div class="exhibition-review col-md-12 pl-5 mt-5">
    <ul class="list-group mb-3 sticky-top">
      <h5 class="text-primary">Exhibition: {{ exhibition.title }}</h5>
      <li class="list-group-item d-flex justify-content-center lh-condensed">
        <b-img :src="exhibition.thumbUrl" thumbnail rounded="0" />
        <div class="mt-2 pl-2">
          <h5 class="my-2 text-left text-primary">{{ exhibition.title }}</h5>
          <h6 class="text-muted text-left">lorem ipsum</h6>
        </div>
      </li>
      <li class="list-group-item d-flex justify-content-between lh-condensed">
        <div>
          <h6 class="my-0">Submission Fee</h6>
        </div>
        <span class="text-muted">{{ price | formatCurrency }} for {{ allowedArtworks }} artworks</span>
      </li>
      <li class="list-group-item d-flex justify-content-between">
        <span>Total (USD)</span>
        <strong>{{ price | formatCurrency }}</strong>
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  name: "ExhibitionCard",
  props: {
    exhibition: { type: Object, required: true },
  },
  computed: {
    price() {
      return this.exhibition.submissionFee || 0
    },
    allowedArtworks() {
      return this.exhibition.submissionAllowedArtworks || 0
    },
  },
}
</script>

<style lang="scss" scoped></style>
