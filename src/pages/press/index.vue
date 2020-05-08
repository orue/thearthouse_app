<template>
  <div>
    <div class="page-title-area">
      <div class="container">
        <ul>
          <li>
            <nuxt-link to="/">
              Home
            </nuxt-link>
          </li>
          <li>Press</li>
        </ul>
      </div>
    </div>
    <PressCard />
  </div>
</template>

<script>
import PressCard from "~/components/press/PressCard"

export default {
  components: { PressCard },
  async fetch({ store }) {
    await store.dispatch("press/getAll")
  },

  head: {
    title: "Press - The Art House Gallery",
  },
}
</script>
