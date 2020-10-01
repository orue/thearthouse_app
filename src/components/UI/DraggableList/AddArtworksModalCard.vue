<template>
  <div class="m-1 p-1" :class="!selected ? 'img-wrap' : 'img-wrap-clicked'" @click="selectImage">
    <i v-if="selected" class="fa fa-check" />
    <b-img-lazy class="img-modal" :src="artwork.cmsTableThumbUrl" />
    <b-form-checkbox v-model="selected" />
    <div class="px-1 pt-2 artwork-info">
      <h6>{{ artwork.title }}</h6>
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
  methods: {
    selectImage: function () {
      this.selected = !this.selected
    },
  },
}
</script>
<style lang="scss" scoped>
.img-wrap {
  border: 3px #d3d3d3 solid;
  position: relative;
  display: inline-block;
}
.img-wrap-clicked {
  border: 3px var(--primary) solid;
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
  // font-size: fit-width;
  word-wrap: break-word;
}

.fa {
  position: absolute;
  color: var(--primary);
  // background-color: #fff;
  padding: 10px;
  top: 0;
  right: 0;
}
.fa {
  display: block !important;
}

.custom-control {
  display: none;
}
h6 {
  font-size: 0.8rem;
}

p {
  font-size: 0.75rem;
}
</style>
