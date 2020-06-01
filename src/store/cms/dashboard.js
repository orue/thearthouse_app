export const state = () => ({
  metrics: {},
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
}

export const mutations = {
  setMetrics(state, metrics) {
    state.metrics = metrics
  },
}

export const getters = {
  getMetrics(state) {
    return state.metrics
  },
}
