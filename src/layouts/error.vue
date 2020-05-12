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
          <li>{{ message }}</li>
        </ul>
      </div>
    </div>

    <section class="error-area ptb-60">
      <div class="container">
        <div class="error-content">
          <h1>Oops!</h1>
          <h3 v-if="statusCode === 404">{{ statusCode }} - Page Not Found</h3>
          <h3 v-else>{{ statusCode }} - {{ message }}</h3>
          <p>The page you are looking for might have been removed had its name changed or is temporarily unavailable.</p>

          <nuxt-link to="/" class="btn btn btn-warning rounded-0 text-white btn-secondary">
            Go to Home
          </nuxt-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  props: {
    error: {
      type: Object,
      default: null,
    },
  },
  computed: {
    statusCode() {
      return (this.error && this.error.statusCode) || 500
    },
    message() {
      return this.error.message || "<%= messages.client_error %>"
    },
  },
  layout: "error-layout",
}
</script>
