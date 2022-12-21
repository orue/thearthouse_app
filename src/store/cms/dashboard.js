export const state = () => ({
  metrics: {},
  followers: [],
})

export const actions = {
  async fetchMetrics({ commit, state }) {
    await this.$axios
      .get("/dashboard/metrics")
      .then((res) => {
        const artists = res.data
        commit("setMetrics", artists)
        return state.metrics
      })
      .catch((error) => Promise.reject(error))
  },
  async fetchFollowers({ commit, state }) {
    await this.$axios
      .get("/dashboard/followers")
      .then((res) => {
        const followers = res.data
        commit("setFollowers", followers)
        return state.followers
      })
      .catch((error) => Promise.reject(error))
  },
}

export const mutations = {
  setMetrics(state, metrics) {
    state.metrics = metrics
  },
  setFollowers(state, followers) {
    state.followers = followers
  },
}

export const getters = {
  metrics(state) {
    return state.metrics
  },
  followers(state) {
    return state.followers
  },
  artistFollowers(state) {
    return state.followers.artistFollowers
  },
  savedArtworks(state) {
    return state.followers.savedArtworks
  },
  savedEvents(state) {
    return state.followers.savedEvents
  },
}
