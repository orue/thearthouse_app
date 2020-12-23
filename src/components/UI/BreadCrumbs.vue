<template>
  <div class="page-title-area">
    <div class="container">
      <ul>
        <li>
          <nuxt-link to="/">
            Home
          </nuxt-link>
        </li>
        <li v-for="(item, idx) in items" :key="idx">
          <nuxt-link v-if="item.url" :to="item.url">
            {{ item.text }}
          </nuxt-link>
          <span v-if="!item.url"> {{ item.text }} </span>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    items: { type: Array, required: true },
  },
}
</script>

<style lang="scss" scoped></style>
