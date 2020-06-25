<template>
  <PressForm :title="'New Press Item'" @submit="onSubmitted" />
</template>

<script>
import PressForm from "@/components/cms/press/PressForm"

export default {
  layout: "dashboard",
  components: { PressForm },
  methods: {
    onSubmitted(pressData) {
      this.$store.dispatch("cms/press/addPressItem", pressData).then(() => {
        this.$router.push("/cms/press")
      })
    },
  },
}
</script>
