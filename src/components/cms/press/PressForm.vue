<template>
  <section class="form">
    <div class="row">
      <div class="col-12 grid-margi">
        <div class="row flex-grow">
          <div class="col-md-8 grid-margin stretch-card">
            <div class="card">
              <div class="card-body">
                <h4 class="card-title">
                  Press
                </h4>
                <b-form class="forms-sample" @submit.prevent="onSave">
                  <InputControl v-model="editedPress.title">
                    Title
                  </InputControl>
                  <hr />
                  <div class="container">
                    <Editor v-model="editedPress.body" :value="editedPress.body" />
                  </div>
                  <hr />
                  <b-btn variant="success" class="mr-2" type="submit">
                    Save
                  </b-btn>
                  <b-btn variant="light" @click="onCancel">
                    Cancel
                  </b-btn>
                </b-form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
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
