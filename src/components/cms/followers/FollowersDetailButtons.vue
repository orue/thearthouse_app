<template>
  <div>
    <template>
      <button class="btn btn btn-success btn-icon btn-secondary">
        <a @click="ShowFollowersDetail()">
          <i class="fas fa-eye" />
        </a>
      </button>
    </template>
  </div>
</template>

<script>
export default {
  name: "FollowersDetail",
  props: {
    url: {
      type: String,
      required: false,
      default() {
        return ""
      },
    },
    title: {
      type: String,
      required: false,
      default() {
        return ""
      },
    },
    followers: {
      type: Array,
      required: false,
      default() {
        return []
      },
    },
  },
  data() {
    return {
      artistName: this.initialArtistName,
    }
  },
  methods: {
    ShowFollowersDetail() {
      this.$emit("ShowFollowersDetail", this.url, this.title, this.followers)
    },
  },
}
</script>
