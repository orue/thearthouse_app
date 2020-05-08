<template>
  <section class="news-area ptb-60">
    <div class="container">
      <div class="row">
        <div v-for="item in press" :key="item.id" class="col-lg-6 col-md-6">
          <div class="single-blog-post">
            <div class="blog-image">
              <nuxt-link :to="`/press/${item.id}`">
                <img :src="item.imageUrl" :alt="item.title" />
              </nuxt-link>
            </div>
            <div class="blog-post-content">
              <div class="post-tag">
                <span>{{ item.category }}</span>
              </div>
              <h3>
                <nuxt-link :to="`/press/${item.id}`">
                  {{ item.title }}
                </nuxt-link>
              </h3>
              <span class="date">{{ item.dateCreated | formatDate }}</span>
              <br />
              <p>{{ getPreview(item.body) }}</p>
              <nuxt-link :to="`/press/${item.id}`" class="read-more-btn">
                Read More
              </nuxt-link>
            </div>
          </div>
        </div>
      </div>
    </div>
    <client-only placeholder="Loading...">
      <paginate
        :page-count="5"
        :click-handler="() => {}"
        :prev-text="'Prev'"
        :next-text="'Next'"
        :container-class="'paginationContainer justify-content-center'"
      />
    </client-only>
  </section>
</template>

<script>
import { mapState } from "vuex"

export default {
  computed: {
    ...mapState({
      press: (state) => {
        return state.press.list
      },
    }),
  },
  methods: {
    getPreview(body) {
      let previewLength = 120
      if (body) {
        if (body.length > previewLength) return body.substring(0, previewLength) + "..."
        else return body
      } else return ""
    },
  },
}
</script>

<style scope>
.single-blog-post {
  max-height: 100%;
}
.single-blog-post .blog-image {
  position: relative;
  overflow: hidden;
  height: 280px;
}
</style>
