<template>
  <b-form-group horizontal :label="title">
    <draggable
      :list="editedObjectArray"
      :disabled="!enabled"
      class="list-group"
      ghost-class="ghost"
      @start="dragging = true"
      @end="dragging = false"
    >
      <OrderedListCard
        v-for="(object, idx) in editedObjectArray"
        :key="idx"
        :obj="object"
        :image-field-name="imageFieldName"
        :label-field-name="labelFieldName"
        :idx="idx"
        :draggable="true"
        :card-height="cardHeight"
        class="list-group-item"
      />
    </draggable>
  </b-form-group>
</template>

<script>
import OrderedListCard from "./OrderedListCard.vue"

export default {
  name: "OrderedList",
  components: { OrderedListCard },
  props: {
    value: { type: Array, required: true },
    imageFieldName: {
      type: String,
      required: false,
      default() {
        return "cmsThumbUrl"
      },
    },
    labelFieldName: {
      type: String,
      required: false,
      default() {
        return "title"
      },
    },
    title: {
      type: String,
      required: false,
      default() {
        return ""
      },
    },
    trackingAction: {
      type: String,
      required: false,
      default() {
        return "cms/artworks/trackArtworkOrder"
      },
    },
    cardHeight: {
      type: String,
      required: false,
      default() {
        return "80"
      },
    },
  },
  order: 0,

  data() {
    return {
      enabled: true,
      editedObjectArray: [],
      dragging: false,
      showAddMoreModal: false,
    }
  },
  watch: {
    editedObjectArray(newArtworks) {
      this.updateOrder()
      this.$emit("input", this.editedObjectArray)
    },
  },

  created() {
    this.refreshObjectArray()
  },
  methods: {
    refreshObjectArray() {
      this.editedObjectArray = this.value.map((o) => ({ ...o }))
      if (this.editedObjectArray && this.editedObjectArray[0]) {
        if (!this.editedObjectArray[0].orderId) {
          this.updateOrder()
        }
        this.editedObjectArray.sort((a, b) => a.orderId - b.orderId)
      }
    },
    updateOrder() {
      this.editedObjectArray.forEach((a, idx) => {
        a.orderId = idx + 1
      })
      if (this.trackingAction) {
        this.$store.dispatch(this.trackingAction, this.editedObjectArray)
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.buttons {
  margin-top: 35px;
}

.ghost {
  opacity: 0.5;
  background: #c8ebfb;
}
</style>
