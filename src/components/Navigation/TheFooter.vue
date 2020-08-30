<template>
  <footer class="footer-area" variant="dark">
    <div class="container">
      <div class="row">
        <div class="col-lg-3 col-md-6 col-sm-6">
          <div class="single-footer-widget">
            <ul class="footer-contact-info">
              <li>Rebecca Gray, Gallery Owner</li>
              <li>The Art House Gallery</li>
              <li>
                <a href="#">312/914-1596</a>
              </li>
              <li>
                <a href="#">Rebecca@thearthouse.us</a>
              </li>
            </ul>
          </div>
        </div>

        <div class="col-lg-3 col-md-6 col-sm-6">
          <div class="single-footer-widget">
            <h3>Quick Links</h3>

            <ul class="quick-links">
              <li><nuxt-link to="/exhibitions">Exhibitions</nuxt-link></li>
              <li><nuxt-link to="/artists">Artists</nuxt-link></li>
              <li><nuxt-link to="/press">Press</nuxt-link></li>
              <li><nuxt-link to="/auctions">Auctions</nuxt-link></li>
            </ul>
          </div>
        </div>

        <div class="col-lg-3 col-md-6 col-sm-6">
          <div class="single-footer-widget">
            <h3>Information</h3>

            <ul class="information-links">
              <li><nuxt-link to="/login">Login</nuxt-link></li>
              <li><nuxt-link to="/signup">Signup</nuxt-link></li>
              <li><nuxt-link to="/faq">FAQ's</nuxt-link></li>
              <li><nuxt-link to="/contact">Contact Us</nuxt-link></li>
            </ul>
          </div>
        </div>

        <div class="col-lg-3 col-md-6 col-sm-6">
          <div class="single-footer-widget">
            <h3>Connect</h3>
          </div>
          <ul class="information-links">
            <li><a href="https://www.instagram.com/thearthousegallery" target="_blank">Instagram</a></li>
            <li><a href="https://www.facebook.com/thearthousechicago" target="_blank">Facebook</a></li>
          </ul>
        </div>
      </div>
    </div>

    <div class="copyright-area">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-6 col-md-6">
            <p>Copyright &copy; 2020 The Art House Gallery. All Rights Reserved</p>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>
