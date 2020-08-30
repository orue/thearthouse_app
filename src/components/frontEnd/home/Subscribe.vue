<template>
  <section class="subscribe-area ptb-60">
    <div class="container">
      <div class="row align-items-center">
        <div class="col-lg-6">
          <div class="newsletter-content owl-theme">
            <h3>Subscribe to our newsletter</h3>
            <p>Subscribe to our newsletter and stay updated on the latest Exibitions!</p>
          </div>
        </div>

        <div class="col-lg-6">
          <form class="newsletter-form">
            <input id="email" type="email" class="form-control" placeholder="Enter your email address" autocomplete="off" />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
<style lang="scss" scoped>
.newsletter-form button {
  background-color: var(--primary);
}
</style>
