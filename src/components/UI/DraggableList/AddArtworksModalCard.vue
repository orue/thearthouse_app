<template>
  <div class="m-2 p-1" :class="!selected ? 'img-wrap' : 'img-wrap-clicked'">
    <b-img class="img-modal" :src="artwork.cmsTableThumbUrl" />
    <b-form-checkbox v-model="selected" />
    <div class="p-1 artwork-info">
      <p>{{ artwork.title }}</p>
      <p>{{ artwork.artistName }}</p>
    </div>
  </div>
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
}
</script>
<style lang="scss" scoped>
.img-wrap {
  border: 1px #d3d3d3 solid;
  position: relative;
  display: inline-block;
}
.img-wrap-clicked {
  border-color: var(--primary);
  border-style: solid;
  position: relative;
  display: inline-block;
}
.img-modal {
  width: 180px;
  height: 180px;
  object-fit: contain;
}
.artwork-info {
  width: 180px;
  word-wrap: break-word;
}
// .custom-control {
//   display: none;
// }
</style>
