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
          <li>About</li>
        </ul>
      </div>
    </div>
    <section class="contact-area ptb-60">
      <div class="container">
        <div class="section-title">
          <h2><span class="dot" /> About Us</h2>
        </div>

        <div class="row">
          <div class="col-md-12">
            <div class="contact-info">
              <CKViewer :html-content="about" />
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import CKViewer from "@/components/UI/CKEditor/CKViewer"
import { mapGetters } from "vuex"

export default {
  name: "About",
  Components: { CKViewer },
  data() {
    return {
      seoKeywords:
        this.$store.getters["resources/seoKeywords"].find((kw) => {
          return kw.hid === "about"
        }) || {},
    }
  },
  computed: {
    ...mapGetters("resources", ["about"]),
  },
  head() {
    return {
      title: "About Us - The Art House Gallery",
      meta: [this.seoKeywords],
    }
  },
}
</script>
<style lang="scss">
.section-title h2 .dot {
  border: 1px solid #df8023;
}
.section-title h2 .dot::before {
  // background: #222222;
  background: #df8023;
}
::v-deep p {
  font-size: 1rem;
}

::v-deep .image.image_resized {
  max-width: 100%;
  display: block;
  box-sizing: border-box;
}

::v-deep .image.image_resized img {
  width: 100%;
}

::v-deep .image.image_resized > figcaption {
  display: block;
}

::v-deep .image > figcaption {
  display: table-caption;
  caption-side: bottom;
  word-break: break-word;
  color: hsl(0, 0%, 20%);
  background-color: hsl(0, 0%, 97%);
  padding: 0.6em;
  font-size: 0.75em;
  outline-offset: -1px;
}

::v-deep .image-style-side,
.ck-content .image-style-align-left,
.ck-content .image-style-align-center,
.ck-content .image-style-align-right {
  max-width: 50%;
}

::v-deep .image-style-side {
  float: right;
  margin-left: 1.5em;
}

::v-deep .image-style-align-left {
  float: left;
  margin-right: 1.5em;
}

::v-deep .image-style-align-center {
  margin-left: auto;
  margin-right: auto;
}

::v-deep .image-style-align-right {
  float: right;
  margin-left: 1.5em;
}

::v-deep .image-style-align-right {
  float: right;
}

::v-deep .image.image_resized {
  max-width: 100%;
  display: block;
  box-sizing: border-box;
}

::v-deep blockquote {
  overflow: hidden;
  padding-right: 1.5em;
  padding-left: 1.5em;
  margin-left: 0;
  margin-right: 0;
  font-style: italic;
  border-left: solid 5px hsl(0, 0%, 80%);
}

::v-deep .image {
  display: table;
  clear: both;
  text-align: center;
  padding: 10px;
  margin: 1em auto;
}

::v-deep .image > img {
  display: block;
  margin: 0 auto;
  max-width: 100%;
  min-width: 50px;
}
</style>
