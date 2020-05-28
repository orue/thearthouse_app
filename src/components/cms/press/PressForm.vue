<template>
  <b-form class="form" @submit.prevent="onSave">
    <div class="row">
      <div class="col-md-10 grid-margin stretch-card">
        <div class="card">
          <div class="card-body">
            <h4 class="card-title">
              Press Release
            </h4>
            <InputControl v-model="editedPress.title">
              Title
            </InputControl>
          </div>
          <div class="card-body">
            <b-form-group label="Content">
              <Editor v-model="editedPress.body" :value="editedPress.body" :image-folder="imageFolder" />
            </b-form-group>
          </div>
          <div class="card-body">
            <b-btn variant="success" class="mr-2" type="submit">
              Save
            </b-btn>
            <b-btn variant="light" @click="onCancel">
              Cancel
            </b-btn>
          </div>
        </div>
      </div>
    </div>
  </b-form>
</template>

<script>
import InputControl from "@/components/UI/InputControl"

import Editor from "@/components/UI/Editor"

export default {
  layout: "dashboard",
  name: "PressForm",

  components: {
    InputControl,
    Editor,
  },

  props: {
    press: {
      type: Object,
      required: false,
      default() {
        return {}
      },
    },
  },

  data() {
    return {
      editedPress: this.press
        ? { ...this.press }
        : {
            title: "",
          },
    }
  },
  computed: {
    imageFolder() {
      return `press/${this.editedPress.slug}`
    },
  },
  methods: {
    onSave() {
      this.$emit("submit", this.editedPress)
    },
    onCancel() {
      this.$router.push("/cms/press")
    },
  },
}
</script>
