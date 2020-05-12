import Vue from "vue"
import merge from "lodash.merge"
import assign from "lodash.assign"

export const state = () => ({
  items: [],
  pressItem: {},
})

export const actions = {
  async fetchPress({ commit, state }) {
    await this.$axios
      .get("/press", { params: { published: 1 } })
      .then((res) => {
        const pressItems = res.data
        const count = res.data.length
        commit("setPressItems", pressItems)
        commit("setPagination", count)
        return state.items
      })
      .catch((error) => Promise.reject(error))
  },

  async show({ commit }, params) {
    await this.$axios.get(`/press/${params.pressItem_id}`).then((res) => {
      if (res.status === 200) {
        let pressItem = res.data
        commit("mergePressItems", res.data)
      }
    })
  },
  async set({ commit }, pressItems) {
    await commit("set", pressItems)
  },
  async form({ commit }, form) {
    await commit("mergePressItems", form)
  },
  async add({ commit }, pressItem) {
    await commit("add", pressItem)
  },
  create({ commit }, params) {
    let pressItem = { title: params.title, body: params.body }

    return this.$axios.post(`/press/`, params)
  },
  update({ commit }, pressItem) {
    return this.$axios.patch(`/press/${pressItem.id}`, pressItem)
  },
  delete({ commit }, params) {
    return this.$axios.delete(`/press/${params.id}`)
  },
}

export const mutations = {
  setPressItems(state, pressItems) {
    state.items = pressItems
  },

  setPage(state, currentPage) {
    Vue.set(state.pagination, "pageNum", currentPage)
  },

  setPagination(state, count) {
    Vue.set(state.pagination, "count", count)
    Vue.set(state.pagination, "pageCount", Math.ceil(count / state.pagination.pageSize))
  },

  add(state, value) {
    merge(state.list, value)
  },
  remove(state, { pressItem }) {
    state.list.filter((n) => pressItem.id !== n.id)
  },

  mergePressItems(state, form) {
    assign(state.pressItem, form)
  },
  // setpressItems(state, form) {
  //   state.pressItem = form
  // },
}
