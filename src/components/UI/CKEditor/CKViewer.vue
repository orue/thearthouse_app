<template>
  <div class="text-justify" v-html="htmlContent" />
</template>

<script>
export default {
  name: "CKViewer",
  props: {
    htmlContent: { type: String, required: true },
  },
  computed: {
    sanitizedContent() {
      return this.htmlContent.replace(/<script>|<\/script>/, "")
    },
  },
}
</script>

<style lang="scss" scoped>
::v-deep p {
  font-size: 1rem;
  line-height: 1.6;
}
::v-deep a {
  color: #df8023;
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
