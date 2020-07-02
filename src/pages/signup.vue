<template>
  <div>
    <div class="page-title-area">
      <div class="container">
        <ul>
          <li>
            <nuxt-link to="/">
              Signup
            </nuxt-link>
          </li>
          <li>Create an Account</li>
        </ul>
      </div>
    </div>

    <section class="signup-area ptb-60">
      <div class="container">
        <div class="signup-content">
          <div class="section-title">
            <h2><span class="dot" /> Create an Account</h2>
          </div>

          <form class="signup-form">
            <div class="form-group">
              <label>First Name</label>
              <input id="fname" type="text" class="form-control" placeholder="Enter your name" name="fname" />
            </div>

            <div class="form-group">
              <label>Last Name</label>
              <input id="lname" type="text" class="form-control" placeholder="Enter your name" name="lname" />
            </div>

            <div class="form-group">
              <label>Email</label>
              <input id="name" type="email" class="form-control" placeholder="Enter your name" name="name" />
            </div>

            <div class="form-group">
              <label>Password</label>
              <input id="password" type="password" class="form-control" placeholder="Enter your password" name="password" />
            </div>

            <b-btn type="submit" class="btn btn-warning rounded-0 text-white">
              Signup
            </b-btn>

            <nuxt-link to="/" class="return-store">
              or Return to Our Gallery
            </nuxt-link>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped>
.section-title h2 .dot {
  border: 1px solid #df8023;
}
.section-title h2 .dot::before {
  // background: #222222;
  background: #df8023;
}
</style>
