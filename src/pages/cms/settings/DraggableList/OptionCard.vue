<template>
  <div class="option-card col-6">
    <b-form-checkbox v-show="!draggable" v-model="selected" :label="text">
      <b-input v-model="editedText" type="text" />
    </b-form-checkbox>
    <b-row v-show="draggable" align-v="center">
      <b-col class="col-1">
        <i class="fa fa-align-justify handle" />
      </b-col>
      <b-col class="col-7">
        {{ text }}
      </b-col>
      <b-col class="col-2">
        <a href="#" @click="showEditModal(text)"> edit </a>
      </b-col>
      <b-col class="col-2">
        <a href="#" @click="removeAt"> remove </a>
      </b-col>
    </b-row>
  </div>
</template>

<script>
export default {
  name: "OptionCard",
  props: {
    text: { type: String, required: true },
    idx: { type: Number, required: true },
    draggable: { type: Boolean, required: true },
  },
  data() {
    return {
      selected: false,
      editedText: this.text,
      newOption: this.idx === -1,
    }
  },
  methods: {
    removeAt() {
      this.$emit("removeAt")
    },
    showEditModal(text) {
      this.$emit("edit")
    },
    addNew() {
      this.$emit("addNew")
    },
  },
}
</script>

<style lang="scss" scoped></style>
