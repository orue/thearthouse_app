import Vue from "vue"

export const state = () => ({
  items: [],
  pressItem: {},
  pagination: {
    pageNum: 1,
  },
})

export const actions = {
  async fetchPress({ commit, state }) {
    await this.$axios
      .get(`/press/all`)
      .then((res) => {
        const pressItems = res.data.pressItems
        commit("setPressItems", pressItems)
        return state.items
      })
      .catch((error) => Promise.reject(error))
  },

  async fetchPressItemBySlug({ commit }, params) {
    await this.$axios.get(`/press/${params.slug}`).then((res) => {
      let pressItem = res.data
      commit("setPressItem", pressItem)
    })
  },

  addPressItem({ commit }, pressItem) {
    const createdPressItem = {
      ...pressItem,
      eventDate: new Date(),
    }
    return this.$axios
      .post(`/press`, createdPressItem)
      .then((res) => {
        const newPressItem = { ...createdPressItem, id: res.data.id }
        commit("addPressItem", newPressItem)
        commit("setPressItem", newPressItem)
      })
      .catch((e) => console.log(e))
  },

  editPressItem({ commit, state }, editedPressItem) {
    const moment = require("moment")
    const pressItem = { ...editedPressItem }
    pressItem.eventDate = moment(pressItem.eventDate, "MM-DD-YYYY")

    return this.$axios.patch(`/press/${pressItem.slug}`, pressItem).then((res) => {
      commit("setPressItem", pressItem)
      return state.pressItem
    })
  },
  deletePressItem({ commit }, deletePressItem) {
    return this.$axios.$delete(`/press/${deletePressItem.id}`)
  },
  async createThumbnails({ commit, state }, imageUrl) {
    try {
      const cmsThumbDimensions = { height: 120, width: 120 }
      const cmsResizeResponse = await this.$axios.post("/images/resize", { imageUrl, ...cmsThumbDimensions })
      const cmsThumbUrl = cmsResizeResponse.data.imageUrl
      console.log(`cmsThumbUrl = ${cmsThumbUrl}`)

      const featureImageDimensions = { height: 600, width: 800 }
      const featureResizeResponse = await this.$axios.post("/images/resize", { imageUrl, ...featureImageDimensions })
      const featureImageUrl = featureResizeResponse.data.imageUrl
      console.log(`featureImageUrl = ${featureImageUrl}`)

      // don't patch for new press items
      const editPayload = { thumbUrl: cmsThumbUrl, featureImageUrl: featureImageUrl, imageUrl: imageUrl }
      if (state.pressItem.slug) {
        await this.$axios.$patch(`/press/${state.pressItem.slug}`, editPayload)
        commit("setImageUrls", editPayload)
      }
      return editPayload
    } catch (err) {
      console.log("editedPressItem.createThumbnails failed")
      console.log(err)
    }
  },
}

export const mutations = {
  setPressItems(state, pressItems) {
    state.items = pressItems
  },

  setPressItem(state, pressItem) {
    state.pressItem = pressItem
  },

  setImageUrls(state, payload) {
    state.pressItem.featureImageUrl = payload.featureImageUrl
    state.pressItem.coverImageUrl = payload.coverImageUrl
    state.pressItem.imageUrl = payload.imageUrl
  },

  addPressItem(state, pressItem) {
    state.items.push(pressItem)
  },

  setThumbUrl(state, thumbUrl) {
    state.pressItem.thumbUrl = thumbUrl
  },

  setPageNum(state, newPage) {
    state.pagination.pageNum = newPage
  },
}

export const getters = {
  getAllPressItems(state) {
    return state.items
  },
  getPressItemBySlug(state) {
    return state.pressItem
  },
  getCurrentPage(state) {
    return state.pagination.pageNum
  },
}
