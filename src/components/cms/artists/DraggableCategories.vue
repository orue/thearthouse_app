<template>
  <b-form-group horizontal :label="title">
    <div v-show="value.length > 0" class="row">
      <div class="col-5">
        <h4>Include</h4>
        <draggable
          :list="includedCategories"
          class="list-group"
          ghost-class="ghost"
          group="categories"
          @start="dragging = true"
          @end="dragging = false"
        >
          <DraggableCategoryCard
            v-for="(object, idx) in includedCategories"
            :key="object.orderId"
            :category="object"
            :idx="idx"
            :draggable="true"
            class="list-group-item"
          />
        </draggable>
      </div>
      <div class="col-5">
        <h4>Exclude</h4>

        <draggable
          :list="excludedCategories"
          class="list-group"
          ghost-class="ghost"
          group="categories"
          @start="dragging = true"
          @end="dragging = false"
        >
          <DraggableCategoryCard
            v-for="(object, idx) in excludedCategories"
            :key="object.orderId"
            :category="object"
            :idx="idx"
            :draggable="true"
            class="list-group-item"
          />
        </draggable>
      </div>
    </div>
    <div v-show="value.length === 0" class="row">No artworks for this artist have categories selected</div>
  </b-form-group>
</template>

<script>
import DraggableCategoryCard from "./DraggableCategoryCard"

export default {
  name: "DraggableCategories",
  components: { DraggableCategoryCard },
  props: {
    value: { type: Array, required: true },
    title: {
      type: String,
      required: false,
      default() {
        return ""
      },
    },
  },
  order: 0,

  data() {
    return {
      includedCategories: [],
      excludedCategories: [],
      dragging: false,
    }
  },

  computed: {
    allCategories() {
      this.includedCategories.forEach((category) => {
        category.include = true
      })
      this.excludedCategories.forEach((category) => {
        category.include = false
      })
      return this.includedCategories.concat(this.excludedCategories)
    },
  },

  watch: {
    allCategories() {
      this.$emit("input", this.allCategories)
    },
  },

  created() {
    this.includedCategories = this.filterCategories(this.value, true)
    this.excludedCategories = this.filterCategories(this.value, false)
  },

  methods: {
    filterCategories(categories, include) {
      const filteredCategories = this.value
        .filter((o) => {
          return o.include === include
        })
        .map((o) => ({ ...o }))
      if (filteredCategories && filteredCategories[0]) {
        filteredCategories.sort((a, b) => a.orderId - b.orderId)
      }
      // if (filteredCategories.length === 0) filteredCategories.push({ category: "", include, orderId: 1 })
      return filteredCategories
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
