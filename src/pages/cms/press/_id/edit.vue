<template>
  <PressForm />
</template>

<script>
import PressForm from "@/components/cms/PressForm"

export default {
  layout: "dashboard",
  name: "EditPress",
  components: { PressForm },
  async fetch({ store, params }) {
    await store.dispatch("press/show", { pressItem_id: params.id })
  },
}
</script>
