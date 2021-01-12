<template>
  <div class="row">
    <CKEditor v-model="editedValue" :body="editedValue" :image-folder="imageFolder" class="col-9" @input="onEditorInput" />
    <div class="col-3">
      <div class="text-primary">
        Place any of these available options in
        <span class="text-muted" v-pre>
          {{ double brackets }}
        </span>
        for dynamic content:
      </div>
      <ul>
        <li v-for="dynamicOption in dynamicOptions" :key="dynamicOption">{{ dynamicOption }}</li>
      </ul>
    </div>
  </div>
</template>

<script>
import CKEditor from "@/components/UI/CKEditor"
const templateOptions = require("@/assets/templateOptions.json")

export default {
  name: "CMSTemplateEditor",
  components: { CKEditor },
  props: {
    value: { type: String, required: true },
    imageFolder: { type: String, required: true },
    templateName: { type: String, required: true },
  },
  data() {
    return {
      editedValue: this.value,
    }
  },
  computed: {
    dynamicOptions() {
      return templateOptions[this.templateName]
    },
  },
  methods: {
    onEditorInput(newValue) {
      this.$emit("input", newValue)
    },
  },
}
</script>

<style lang="scss" scoped></style>
