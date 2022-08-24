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
    let url = "/press"
    if (filter.archive) {
      url = "/press/archive"
      delete filter.archive
    }

    const params = {
      ...filter,
      published: 1,
    }

    await this.$axios
      .get(url, { params: params })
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

export const getters = {
  featureImages(state) {
    if (state.pressItem.featureImages) return state.pressItem.featureImages
    if (state.pressItem.featureImageUrl) return [{ imageUrl: state.pressItem.featureImageUrl }]
    return []
  },
  featureImageUrls(state, getters) {
    return getters.featureImages.map((fi) => fi.imageUrl)
  },
}
