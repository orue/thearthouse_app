<template>
  <div class="input-control">
    <label><slot /></label>
    <client-only placeholder="Loading Your Editor...">
      <vue-editor
        :rows="10"
        :max-rows="20"
        type="text"
        data-vv-delay="500"
        placeholder="Enter content here"
        :value="value"
        @input="$emit('input', $event)"
      />
    </client-only>
  </div>
</template>

<script>
export default {
  name: "EditorControl",
  props: {
    controlType: {
      type: String,
      default: "input",
    },
    value: {
      type: String,
      default: "",
    },
  },
}
</script>

<style lang="scss" scoped></style>
