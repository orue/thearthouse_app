<template>
  <div>
    <h1>CMS - Settings</h1>
    <DraggableList v-model="pressCategories" :title="'Press Categories'" />
    <DraggableList v-model="artworkMedium" :title="'Artwork Medium'" />
  </div>
</template>

<script>
import DraggableList from "./DraggableList"

export default {
  layout: "dashboard",
  components: { DraggableList },
  data() {
    return { pressCategories: [], artworkMedium: [] }
  },
  created() {
    this.pressCategories = this.createObjectArray(this.$store.getters["resources/pressCategories"])
    this.artworkMedium = this.createObjectArray(this.$store.getters["resources/medium"])
  },
  methods: {
    createObjectArray(list) {
      const objectArray = []
      let i = 0
      list.forEach((listItem) => {
        objectArray.push({ orderId: i, label: listItem })
        i += 1
      })
      return objectArray
    },
    removeAt(idx) {
      console.log(`removeAt ${idx}`)
    },
  },
}
</script>
