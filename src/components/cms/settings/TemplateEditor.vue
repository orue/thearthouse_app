<template>
  <div>
    Email Subject:
    <b-form-input v-model="editedValue.subject" @keydown.enter.prevent="() => {}" @input="onSubjectInput" />

    Email Body:
    <div class="row ml-3">
      <CKEditor
        v-model="editedValue.emailBody"
        :body="editedValue.emailBody"
        :image-folder="imageFolder"
        class="col-8"
        @input="onEmailBodyInput"
      />
      <div class="col-4 pl-3">
        <h6 class="text-primary">
          Place any of these available options in
          <span v-pre class="text-muted">
            {{ double brackets }}
          </span>
          for dynamic content:
        </h6>
        <ul class="list-unstyled text-muted">
          <li v-for="dynamicOption in dynamicOptions" :key="dynamicOption">{{ dynamicOption }}</li>
        </ul>
      </div>
    </div>
    <b-btn class="mr-2" @click="SendTestEmail()"> Send Test Email </b-btn>
  </div>
</template>

<script>
import CKEditor from "@/components/UI/CKEditor"
const templateOptions = require("@/assets/templateOptions.json")

export default {
  name: "CMSTemplateEditor",
  components: { CKEditor },
  props: {
    value: { type: Object, required: true },
    imageFolder: { type: String, required: true },
    templateName: { type: String, required: true },
    sampleObject: {
      type: Object,
      required: false,
      default() {
        return {}
      },
    },
  },
  data() {
    return {
      editedValue: { ...this.value },
    }
  },
  computed: {
    dynamicOptions() {
      return templateOptions[this.templateName] || []
    },
  },
  methods: {
    onEmailBodyInput(newValue) {
      this.$emit("input", { ...this.editedValue, emailBody: newValue })
    },
    onSubjectInput(newValue) {
      this.$emit("input", { ...this.editedValue, subject: newValue })
    },
    async SendTestEmail() {
      try {
        await this.$store.dispatch("cms/settings/sendTestEmail", this.editedValue)
        this.$snotify.success("Email Sent to the gallery contacts")
      } catch (error) {
        this.$snotify.error("an error occurred in send email")
      }
    },
  },
}
</script>

<style lang="scss">
.ck-editor__editable:not(.ck-editor__nested-editable) {
  min-height: 500px;
}
</style>
