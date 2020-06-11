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
          <li>
            <nuxt-link to="/press">
              Press
            </nuxt-link>
          </li>
          <li>{{ pressItem.title }}</li>
        </ul>
      </div>
    </div>
    <section class="blog-details-area ptb-60">
      <div class="container">
        <div class="row">
          <div class="col-lg-12 col-md-12">
            <div class="blog-details">
              <div class="article-img">
                <img :src="pressItem.featureImageUrl" :alt="pressItem.title" />
              </div>
              <div class="article-content">
                <ul class="entry-meta">
                  <li>
                    <i class="far fa-user" /> <a href="#">{{ pressItem.author }}</a>
                  </li>
                  <li><i class="fas fa-calendar" /> {{ pressItem.eventDate | formatDate }}</li>
                </ul>
                <h1 class="card-title">
                  {{ pressItem.title }}
                </h1>
                <h2 class="text-muted">
                  {{ pressItem.subtitle }}
                </h2>
                <div class="press-body" v-html="pressItem.body" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { mapState } from "vuex"

export default {
  name: "ShowPressItem",
  async fetch({ store, params }) {
    await store.dispatch("press/fetchPressItemBySlug", params.slug)
  },
  computed: {
    ...mapState({
      pressItem: (state) => {
        return state.press.pressItem
      },
    }),
  },
  head() {
    return {
      title: `${this.pressItem.title} - The Art House Gallery`,
    }
  },
}
</script>
<style lang="scss" scoped>
.press-body {
  padding-top: 10px;
}
h2 {
  font-size: 1.95rem;
}
img {
  width: 100%;
  max-height: 32.5em;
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

// ::v-deep figure {
//   // display: block;
//   border: 1px #cccccc solid;
//   // padding: 4px;
//   // margin: auto;
// }

::v-deep .image-style-align-right {
  float: right;
  // margin-left: var(--ck-image-style-spacing);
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
