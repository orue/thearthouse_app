<template>
  <b-form-group>
    <div class="col-12">
      <img :src="coverImageUrl" thumbnail />
      <b-form-checkbox v-model="selected" :label="title">
        <h4>{{ label }}</h4>
      </b-form-checkbox>
    </div>
  </b-form-group>
</template>

<script>
export default {
  name: "AddArtworksModalCard",
  props: {
    artwork: { type: Object, required: true },
    idx: { type: Number, required: true },
  },
  data() {
    return { selected: false }
  },
  computed: {
    coverImageUrl() {
      return this.artwork.cmsTableThumbUrl
    },
    title() {
      return this.artwork.title
    },
    artistName() {
      return this.artwork.artistName
    },
    label() {
      return `${this.title} (${this.artistName})`
    },
  },
}
</script>
