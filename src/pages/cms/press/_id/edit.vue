<template>
  <PressForm />
</template>

<script>
import PressForm from "@/components/cms/PressForm"

export default {
  layout: "dashboard",

  components: { PressForm },
  async fetch({ store, params }) {
    await store.dispatch("cms/press/show", { pressItem_id: params.id })
  },
}
</script>
