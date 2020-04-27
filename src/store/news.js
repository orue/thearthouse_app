import merge from "lodash.merge"
import assign from "lodash.assign"

export const state = () => ({
  list: [],
  newsItem: {},
})

export const mutations = {
  set(state, newsItem) {
    state.list = newsItem
  },
  add(state, value) {
    merge(state.list, value)
  },
  remove(state, { newsItem }) {
    state.list.filter((n) => newsItem.id !== n.id)
  },
  mergenewsItems(state, form) {
    assign(state.newsItem, form)
  },
  setnewsItems(state, form) {
    state.newsItem = form
  },
}

export const actions = {
  async get({ commit }) {
    await this.$axios.get(`/press`).then((res) => {
      if (res.status === 200) {
        commit("set", res.data)
      }
    })
  },
  async show({ commit }, params) {
    await this.$axios.get(`/press/${params.newsItem_id}`).then((res) => {
      if (res.status === 200) {
        commit("mergenewsItems", res.data)
      }
    })
  },
  async set({ commit }, newsItems) {
    await commit("set", newsItems)
  },
  async form({ commit }, form) {
    await commit("mergenewsItems", form)
  },
  async add({ commit }, newsItem) {
    await commit("add", newsItem)
  },
  create({ commit }, params) {
    return this.$axios.post(`/press`, { newsItem: params })
  },
  update({ commit }, params) {
    return this.$axios.put(`/press/${params.id}`, { newsItem: params })
  },
  delete({ commit }, params) {
    return this.$axios.delete(`/press/${params.id}`)
  },
}
