<template>
  <div>
    <b-form-group>
      <b-input-group>
        <b-input-group-text slot="prepend" class="bg-secondary text-white">
          <span>Height - Width{{ showDepth ? " - Depth" : "" }} (inches)</span>
        </b-input-group-text>
        <b-form-input v-model="size.height" placeholder="Height" @input="emitInput" />
        <b-form-input v-model="size.width" placeholder="Width" @input="emitInput" />
        <b-form-input v-show="showDepth" v-model="size.depth" placeholder="Depth" @input="emitInput" />
      </b-input-group>
    </b-form-group>
  </div>
</template>

<script>
export default {
  name: "SizeForm",
  props: {
    value: {
      type: Object,
      required: false,
      default() {
        return { height: null, width: null, depth: null }
      },
    },
    showDepth: {
      type: Boolean,
      required: false,
      default: true,
    },
  },
  data: function () {
    return {
      size: {
        height: this.value.height,
        width: this.value.width,
        depth: this.value.depth,
      },
    }
  },
  methods: {
    emitInput() {
      this.$emit("input", { ...this.size })
    },
  },
}
</script>

<style lang="scss" scoped></style>
