import Vue from "vue"

export const state = () => ({
  auction: {},
  auctions: [],
  auctionCount: 0,
})

export const actions = {
  async fetchAuctions({ commit, state }, filter) {
    const params = {
      ...filter,
    }

    await this.$axios
      .get("/auctions", { params: params })
      .then((res) => {
        const auctions = res.data
        commit("setAuctions", auctions)

        return state.auctions
      })
      .catch((error) => Promise.reject(error))
  },

  async fetchAuctionBySlug({ commit }, slug) {
    await this.$axios
      .get(`/auctions/${slug}`)
      .then((res) => {
        const auction = res.data
        commit("setAuction", auction)
        return state.auction
      })
      .catch((error) => Promise.reject(error))
  },
}

export const mutations = {
  setAuctions(state, auctions) {
    state.auctionCount = auctions.count
    state.auctions = auctions.auctions
    state.auctions.forEach((e) => {
      e.eventStartDate = new Date(e.eventStartDate)
      e.eventEndDate = new Date(e.eventEndDate)
    })
  },

  setAuction(state, auction) {
    state.auction = auction
  },
}

export const getters = {
  allAuctions(state) {
    return state.auctions
  },
  pastAuctions(state) {
    const currentDate = Date.now()
    return state.auctions.filter((e) => currentDate > e.eventEndDate)
  },
  currentAuctions(state) {
    const currentDate = Date.now()
    return state.auctions.filter((e) => e.eventStartDate <= currentDate && currentDate <= e.eventEndDate)
  },
  upcomingAuctions(state) {
    const currentDate = Date.now()
    return state.auctions.filter((e) => e.eventStartDate > currentDate)
  },
}
