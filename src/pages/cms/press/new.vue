<template>
  <PressForm />
</template>

<script>
import PressForm from "@/components/cms/press/PressForm"

export default {
  layout: "dashboard",
  components: { PressForm },
  fetch({ store }) {
    store.commit("press/setpressItems", {})
  },
}
</script>
