<template>
  <div v-if="showModal">
    <transition name="modal">
      <div class="modal-mask">
        <div class="modal-wrapper">
          <div class="modal-dialog" role="document">
            <div class="modal-content">
              <div class="modal-header">
                <h5 class="modal-title">
                  {{ title }}
                </h5>
                <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                  <span aria-hidden="true" @click="closeModal">&times;</span>
                </button>
              </div>
              <div class="modal-body">
                <input v-model="newOptionText" label="Add new category" type="text" />
              </div>
              <div class="">
                <div class="modal-footer">
                  <button type="button" class="btn btn-secondary" @click="closeModal">
                    Cancel
                  </button>
                  <button type="button" class="btn btn-primary" @click="saveChanges">
                    Create Option
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
export default {
  name: "AddOption",
  props: {
    showModal: { type: Boolean, required: true },
    title: {
      type: String,
      required: false,
      default() {
        return "Add More Items"
      },
    },
  },
  data() {
    return {
      newOptionText: "",
    }
  },
  methods: {
    closeModal() {
      this.$emit("closeModal")
    },
    saveChanges() {
      this.$emit("saveChanges", this.newOptionText)
    },
  },
}
</script>

<style lang="scss" scoped>
.modal-mask {
  position: fixed;
  z-index: 9998;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: table;
  transition: opacity 0.3s ease;
}

.modal-wrapper {
  display: table-cell;
  vertical-align: middle;
}
</style>
