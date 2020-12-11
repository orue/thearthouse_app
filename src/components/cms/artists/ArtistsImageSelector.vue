<template>
  <b-form-group :label="title" label-align="center">
    <div class="col-12">
      <h4>{{ selectedImageTitle }}</h4>
      <div v-for="(img, idx) in extendedImages" :key="idx" class="img-wrap" @click="selectImage(img)">
        <b-img :id="img.artworkId" ref="selectedImage" :class="img.class" :src="img.imageUrl" thumbnail />
      </div>
    </div>
  </b-form-group>
</template>
<script>
export default {
  name: "ArtistsImageSelector",
  props: {
    title: {
      type: String,
      required: false,
      default() {
        return ""
      },
    },
    images: { type: Array, required: true },
    value: {
      type: Object,
      required: false,
      default() {
        return ""
      },
    },
    uploading: {
      type: Boolean,
      required: false,
      default() {
        return false
      },
    },
  },
  data() {
    return {
      selectedImageUrl: "",
      selectedImageTitle: "",
    }
  },
  computed: {
    extendedImages() {
      return this.images.map((image) => {
        return {
          artworkId: image.artworkId,
          imageUrl: image.imageUrl,
          title: image.title,
          selected: image.imageUrl === this.selectedImageUrl,
          class: image.imageUrl === this.selectedImageUrl ? "SquareSelectorImage SelectedImage" : "SquareSelectorImage",
        }
      })
    },
  },
  created() {
    const selectedImage = this.extendedImages.find((img) => {
      return img.imageUrl === this.value
    })
    if (selectedImage) this.selectImage(selectedImage)
  },
  methods: {
    selectImage(img) {
      this.selectedImageUrl = img.imageUrl
      this.selectedImageTitle = img.title
      this.$emit("input", img)
    },
  },
}
</script>
<style lang="scss" scoped>
.SelectedImage {
  border: 2px solid #df8023;
}
img {
  height: 100px;
  width: 100px;
}
.img-wrap {
  margin: 10px;
  position: relative;
  display: inline-block;
  font-size: 0;
}
.img-wrap .close {
  position: absolute;
  top: 2px;
  right: 2px;
  z-index: 100;
  background-color: #fff;
  padding: 5px 2px 2px;
  color: #000;
  font-weight: bold;
  cursor: pointer;
  opacity: 0.2;
  text-align: center;
  font-size: 22px;
  line-height: 10px;
  border-radius: 50%;
}
.img-wrap:hover .close {
  opacity: 1;
}

.SquareSelectorImage {
  height: 120px;
  width: 120px;
  padding: 10px;
  margin: auto;
}
</style>
