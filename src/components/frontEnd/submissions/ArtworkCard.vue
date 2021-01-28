<template>
  <div class="mt-3">
    <b-card :img-src="artwork.coverImageUrl" :img-alt="artwork.title" img-top class="mb-4" no-body>
      <b-card-body>
        <b-card-title>
          <h4>
            {{ artwork.title }}
          </h4>
        </b-card-title>
        <a v-show="showEditButton" href="#" class="card-link text-primary" @click="openEditModal()">
          <i class="ti-pencil-alt" /> Edit</a
        >
        <a v-show="showDeleteButton" href="#" class="card-link text-primary" @click="$emit('deleteArtwork')"
          ><i class="ti-trash" /> Remove</a
        >
      </b-card-body>
    </b-card>
  </div>
</template>

<script>
export default {
  name: "ArtworkCard",
  props: {
    artwork: { type: Object, required: true },
    showDeleteButton: { type: Boolean, required: false, default: true },
    showEditButton: { type: Boolean, required: false, default: true },
  },
  methods: {
    openEditModal() {
      this.$emit("openEditModal")
    },
  },
}
</script>

<style lang="scss" scoped>
.artwork-card-div {
  cursor: pointer;
}
.single-blog-post .blog-post-content h3 {
  font-size: 16px;
  font-weight: 400;
}
.single-blog-post .blog-post-content h3 a {
  color: var(--primary);
}
a {
  text-decoration: none;
  background-color: transparent;
}
.close {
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
:hover .close {
  opacity: 1;
}
</style>
