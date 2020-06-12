<template>
  <i class="fas" :class="[`fa-${name} fa-fw`, `icon-size-${size}`]" aria-hidden="true" />
</template>

<script>
export default {
  props: {
    name: {
      type: String,
      required: true,
    },
    size: {
      type: String,
      required: false,
      default() {
        return "small"
      },
    },
  },
}
</script>

<style scoped lang="scss">
.icon {
  &-size {
    &-small {
      display: inline-block;
      font-size: 15px;
      text-align: left;
    }
    &-normal {
      font-size: 18px;
    }
    &-large {
      font-size: 21px;
    }
  }
}
</style>
