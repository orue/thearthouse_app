<template>
  <div>
    <b-modal
      :id="modalId"
      button-size="sm"
      size="lg"
      hide-backdrop
      ok-only
      class="modal-lg"
      content-class="shadow"
      :title="title"
    >
      <CKViewer :html-content="htmlContent" />
    </b-modal>
  </div>
</template>

<script>
import CKViewer from "@/components/UI/CKEditor/CKViewer"

export default {
  name: "TextModal",
  components: { CKViewer },
  props: {
    title: { type: String, required: true },
    htmlContent: { type: String, required: true },
    modalId: {
      type: String,
      required: false,
      default() {
        return "text-modal"
      },
    },
  },
}
</script>

<style lang="scss" scoped></style>
