<template>
  <div class="option-card col-6">
    <b-form-checkbox v-show="!draggable" v-model="selected" :label="label">
      <b-input v-model="editedLabel" type="text" />
    </b-form-checkbox>
    <b-row v-show="draggable" align-v="center">
      <b-col class="col-1">
        <i class="fa fa-align-justify handle" />
      </b-col>
      <b-col class="col-8">
        {{ label }}
      </b-col>
      <b-col class="col-3">
        <i class="fa fa-times close" @click="removeAt" />
      </b-col>
    </b-row>
  </div>
</template>

<script>
export default {
  name: "OptionCard",
  props: {
    label: { type: String, required: true },
    idx: { type: Number, required: true },
    draggable: { type: Boolean, required: true },
  },
  data() {
    return {
      selected: false,
      editedLabel: this.label,
      newOption: this.idx === -1,
    }
  },
  methods: {
    removeAt() {
      this.$emit("removeAt")
    },
    addNew() {
      this.$emit("addNew")
    },
  },
}
</script>

<style lang="scss" scoped></style>
