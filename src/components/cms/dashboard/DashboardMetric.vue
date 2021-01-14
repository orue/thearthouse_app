<template>
  <div class="col-md-4 grid-margin stretch-card">
    <div class="card">
      <nuxt-link :to="url">
        <div class="card-body">
          <p class="card-title text-md-center text-xl-left">
            {{ title }}
          </p>
          <div
            class="d-flex flex-wrap justify-content-between justify-content-md-center justify-content-xl-between align-items-center"
          >
            <h3 class="mb-0 mb-md-2 mb-xl-0 order-md-1 order-xl-0 text-primary">
              {{ metric }}
            </h3>
            <i :class="iconClass" />
          </div>
        </div>
      </nuxt-link>
    </div>
  </div>
</template>

<script>
export default {
  name: "DashboardMetrics",
  props: {
    title: { type: String, required: true },
    metric: { type: Number, required: true },
    icon: { type: String, required: true },
    url: { type: String, required: true },
  },
  computed: {
    iconClass() {
      return `${this.icon} icon-md text-muted mb-0 mb-md-3 mb-xl-0`
    },
  },
  scripts: {
    redirect(path) {
      this.$router.push(path)
    },
  },
  layout: "dashboard",
}
</script>

<style lang="scss" scoped></style>
