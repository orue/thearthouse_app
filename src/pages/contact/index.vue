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
          <li>Contact Us</li>
        </ul>
      </div>
    </div>

    <section class="contact-area ptb-60">
      <div class="container">
        <div class="section-title">
          <h2><span class="dot" /> Contact Us</h2>
        </div>

        <div class="row">
          <div class="col-lg-5 col-md-12">
            <div class="contact-info">
              <h3>Contact Us</h3>
              <p>
                Thank you for your interest in The Art House Gallery. We are happy to answer any questions you may have about
                upcoming exhibitions, individual instruction through long-distance studio or professional support, or to
                purchase art work.
              </p>
            </div>
          </div>

          <div class="col-lg-7 col-md-12">
            <div class="contact-form">
              <form id="contactForm">
                <div class="row">
                  <div class="col-lg-12 col-md-12">
                    <div class="form-group">
                      <label>Name <span>(required)*</span></label>
                      <input id="name" type="text" name="name" class="form-control" placeholder="Enter your name" />
                    </div>
                  </div>

                  <div class="col-lg-12 col-md-12">
                    <div class="form-group">
                      <label>Email <span>(required)*</span></label>
                      <input
                        id="email"
                        type="email"
                        name="email"
                        class="form-control"
                        placeholder="Enter your Email Address"
                      />
                    </div>
                  </div>

                  <div class="col-lg-12 col-md-12">
                    <div class="form-group">
                      <label>Phone Number <span>(required)*</span></label>
                      <input
                        id="phone_number"
                        type="text"
                        name="phone_number"
                        class="form-control"
                        placeholder="Enter your Phone Number"
                      />
                    </div>
                  </div>

                  <div class="col-lg-12 col-md-12">
                    <div class="form-group">
                      <label>Your Message <span>(required)*</span></label>
                      <textarea
                        id="message"
                        name="message"
                        cols="30"
                        rows="8"
                        class="form-control"
                        placeholder="Enter your Message"
                      />
                    </div>
                  </div>

                  <div class="col-lg-12 col-md-12">
                    <b-btn type="submit" class="btn btn-warning rounded-0 text-white">
                      <span>Send Message</span>
                    </b-btn>
                  </div>
                </div>
              </form>
            </div>
          </div>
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
