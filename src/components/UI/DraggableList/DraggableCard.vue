<template>
  <div class="draggable-card all-scroll">
    <b-row align-v="center">
      <b-col class="col-1">
        <i class="ti-arrows-vertical handle" />
      </b-col>
      <b-col v-show="object[imageFieldName]" class="col-2">
        <b-img :src="object[imageFieldName]" float rounded="0" />
      </b-col>
      <b-col class="col-8">
        <b-badge v-show="showOrderNumber" pill variant="warning">{{ object.orderId }}</b-badge>
        <span class="title">
          <label v-show="editing === false" @dblclick="setEditable"> {{ object[labelFieldName] }} </label>
          <input
            v-show="allowEditLabel === true && editing === true"
            v-model="object[labelFieldName]"
            @blur="updateText"
            @keyup.enter="updateText"
          />
        </span>
      </b-col>
      <b-col class="col-1">
        <i v-show="showRemoveButton" class="ti-close close-button" @click="removeAt" />
      </b-col>
    </b-row>
  </div>
</template>

<script>
export default {
  name: "DraggableCard",
  props: {
    object: { type: Object, required: true },
    idx: { type: Number, required: true },
    imageFieldName: { type: String, required: true },
    labelFieldName: { type: String, required: true },
    draggable: { type: Boolean, required: true },
    showOrderNumber: { type: Boolean, required: false, default: true },
    showRemoveButton: { type: Boolean, required: false, default: true },
    allowEditLabel: { type: Boolean, required: false, default: true },
  },
  data() {
    return {
      selected: false,
      editing: false,
    }
  },
  // watch: {
  //   object() {
  //     this.editedLabel = this.object[this.labelField]
  //   },
  // },
  methods: {
    removeAt() {
      this.$emit("removeAt")
    },
    setEditable() {
      if (this.allowEditLabel === true) this.editing = true
    },
    updateText(newText) {
      this.editing = false
      this.$emit("updateText")
    },
  },
}
</script>
<style lang="scss" scoped>
.all-scroll {
  cursor: all-scroll;
}

.close-button {
  cursor: pointer;
}

img {
  object-fit: contain;
  height: 80px;
  width: 80px;
  border-radius: 100%;
}
</style>
