<template>
  <div>
    {{ reservation }}
  </div>
</template>

<script>
import { mapGetters, mapState } from "vuex"

export default {
  computed: {
    ...mapState({
      artwork: (state) => {
        return state.frontEnd.artworks.artwork
      },
      reservation: (state) => {
        return state.user.reservation
      },
    }),
  },
}
</script>

<style lang="scss" scoped></style>
