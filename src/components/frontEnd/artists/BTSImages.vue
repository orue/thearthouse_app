<template>
  <b-card-group columns>
    <div v-for="btsImage in btsImages" :key="btsImage.fileName">
      <b-card :img-src="btsImage.imageUrl" alt="Behind the Scenes" top>
        <b-card-text>
          <div class="artwork-info">
            <p>{{ btsImage.caption }}</p>
          </div>
        </b-card-text>
      </b-card>
    </div>
  </b-card-group>
</template>

<script>
export default {
  name: "BTSImages",
  props: { btsImages: { type: Array, required: true } },
}
</script>

<style lang="scss" scoped>
.card {
  border: none;
}

.card .card-body {
  padding-top: 0.5rem;
  padding-left: 0.5rem;
}
</style>
