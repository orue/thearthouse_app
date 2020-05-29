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
          <DropDown v-model="editedPress.category" title="Category" :options="categories" />
          <VueDatePicker v-model="editedPress.eventDate" />

          <SwitchButton v-model="editedPress.published" title="Published" :initial-value="editedPress.published" />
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
import DropDown from "@/components/UI/DropDown"
import Editor from "@/components/UI/Editor"
import SwitchButton from "@/components/UI/SwitchButton"
import { mapGetters } from "vuex"

export default {
  layout: "dashboard",
  name: "PressForm",

  components: {
    InputControl,
    Editor,
    DropDown,
    SwitchButton,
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
    ...mapGetters("resources", ["categories"]),
  },
  methods: {
    onSave() {
      const moment = require("moment")
      this.editedPress.eventDate = moment(this.editedPress.eventDate)
      this.$emit("submit", this.editedPress)
    },
    onCancel() {
      this.$router.push("/cms/press")
    },
  },
}
</script>
