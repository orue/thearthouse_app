import Vue from "vue"

export const state = () => ({
  pressItem: {},
  items: [],
  pagination: {
    count: 0,
    pageCount: 0,
    pageSize: 6,
    pageNum: 1,
  },
})

export const actions = {
  async fetchPress({ commit, state, rootState }, filter) {
    const params = {
      ...filter,
      published: 1,
    }

    const auth = rootState.auth
    const user = auth.user
    const authToken = user.token
    const authHeader = authToken ? { Authorization: authToken } : {}
    console.log(authHeader)

    await this.$axios
      .get(`/press`, { params: params, headers: authHeader })
      .then((res) => {
        const pressItems = res.data.pressItems
        const { count, pageCount } = res.data
        commit("setPressItems", pressItems)
        commit("setPagination", { count, pageCount })
        return state.items
      })
      .catch((error) => Promise.reject(error))
  },

  async fetchPressItemBySlug({ commit }, slug) {
    await this.$axios
      .get(`/press/${slug}`)
      .then((res) => {
        const pressItem = res.data
        commit("setPressItem", pressItem)
        return state.pressItem
      })
      .catch((error) => Promise.reject(error))
  },
}

export const mutations = {
  setPressItems(state, pressItems) {
    state.items = pressItems
  },

  setPressItem(state, pressItem) {
    state.pressItem = pressItem
  },

  setPage(state, currentPage) {
    Vue.set(state.pagination, "pageNum", currentPage)
  },

  setPagination(state, { count, pageCount }) {
    Vue.set(state.pagination, "count", count)
    Vue.set(state.pagination, "pageCount", pageCount)
  },
}
