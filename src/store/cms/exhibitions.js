import Vue from "vue"

export const state = () => ({
  exhibition: {},
  exhibitions: [],
  pagination: {
    count: 0,
    pageCount: 0,
    pageSize: 6,
    pageNum: 1,
  },
})

export const actions = {
  async fetchExhibitions({ commit, state }, filter) {
    await this.$axios
      .get(`/exhibitions`, { params: filter })
      .then((res) => {
        const exhibitions = res.data.exhibitions
        const { count, pageCount } = res.data
        commit("setExhibitions", exhibitions)
        commit("setPagination", { count, pageCount })
        return state.exhibitions
      })
      .catch((error) => Promise.reject(error))
  },

  async fetchExhibitionBySlug({ commit }, slug) {
    await this.$axios
      .get(`/exhibitions/${slug}`)
      .then((res) => {
        const exhibition = res.data
        commit("setExhibition", exhibition)
        return state.exhibition
      })
      .catch((error) => Promise.reject(error))
  },
}

export const mutations = {
  setExhibitions(state, exhibitions) {
    state.exhibitions = exhibitions
  },

  setExhibition(state, exhibition) {
    state.exhibition = exhibition
  },

  setPage(state, currentPage) {
    Vue.set(state.pagination, "pageNum", currentPage)
  },

  setPagination(state, { count, pageCount }) {
    Vue.set(state.pagination, "count", count)
    Vue.set(state.pagination, "pageCount", pageCount)
  },
}
