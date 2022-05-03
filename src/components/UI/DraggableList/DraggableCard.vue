<template>
  <div class="draggable-card all-scroll">
    <b-row align-v="center">
      <b-col class="col-1">
        <i class="ti-arrows-vertical handle" />
      </b-col>
      <b-col v-show="object[imageFieldName]" class="col-2">
        <b-img :src="object[imageFieldName]" float rounded="0" />
      </b-col>
      <b-col class="col-2">
        <b-form-input
          ref="orderInput"
          v-model="object[orderFieldName]"
          size="sm"
          type="number"
          @focus="selectOrderInput"
          @blur="updateOrder"
          @keydown.enter.prevent="updateOrder"
        />
      </b-col>
      <b-col class="col-5">
        <!-- <b-badge v-show="showOrderNumber" pill variant="warning">{{ object[orderFieldName] }}</b-badge> -->
        <span class="title">
          <label v-show="editing === false" @dblclick="setEditable"> {{ object[labelFieldName] }} </label>
          <input
            v-show="allowEditLabel === true && editing === true"
            ref="labelInputBox"
            v-model="object[labelFieldName]"
            @blur="updateText"
            @keyup.enter="updateText"
            @keyup.esc="cancelEdit"
          />
        </span>
      </b-col>
      <b-col class="col-1">
        <div v-if="showEditModalButton">
          <b-button @click="showEditModal"> edit </b-button>
        </div>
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
    orderFieldName: {
      type: String,
      required: false,
      default() {
        return "orderId"
      },
    },
    showOrderNumber: { type: Boolean, required: false, default: true },
    showRemoveButton: { type: Boolean, required: false, default: true },
    allowEditLabel: { type: Boolean, required: true },
    showEditModalButton: { type: Boolean, required: false, default: false },
  },
  data() {
    return {
      selected: false,
      editing: false,
    }
  },
  methods: {
    showEditModal() {
      this.$emit("showEditModal")
    },
    updateOrder() {
      this.$emit("updateOrder")
    },
    removeAt() {
      this.$emit("removeAt")
    },
    setEditable() {
      if (this.allowEditLabel === true) {
        this.editing = true
        this.$nextTick().then((_) => {
          this.$refs.labelInputBox.focus()
          this.$refs.labelInputBox.select()
        })
      }
    },
    selectOrderInput() {
      this.$refs.orderInput.select()
    },
    updateText(newText) {
      this.editing = false
      this.$emit("updateText")
    },
    cancelEdit() {
      this.editing = false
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
