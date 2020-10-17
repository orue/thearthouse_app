import Vue from "vue"
import moments from "@/mixins/moments"

export const state = () => ({
  auction: {},
  auctions: [],
  auctionCount: 0,
})

export const actions = {
  async fetchAuctions({ commit, state }, filter) {
    const params = {
      ...filter,
      published: 1,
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
    // state.auctions.forEach((e) => {
    //   e.eventStartDate = new Date(e.eventStartDate)
    //   e.eventEndDate = new Date(e.eventEndDate)
    // })
  },

  setAuction(state, auction) {
    state.auction = { ...auction, url: `/auctions/${auction.slug}` }
  },
}

function getCurrentTime() {
  return moments.ToString(Date.now(), "YYYY-MM-DD HH:mm:ss")
}

export const getters = {
  allAuctions(state) {
    return state.auctions.map((e) => {
      return {
        ...e,
        eventDates: `${moments.formatDate(e.eventStartDate)} - ${moments.formatDate(e.eventEndDate)}`,
        url: `/auctions/${e.slug}`,
      }
    })
  },
  pastAuctions(state, getters) {
    const currentTime = getCurrentTime()
    return getters.allAuctions.filter((e) => currentTime > e.eventEndDate)
  },
  currentAuctions(state, getters) {
    const currentTime = getCurrentTime()
    return getters.allAuctions.filter((e) => e.eventStartDate <= currentTime && currentTime <= e.eventEndDate)
  },
  upcomingAuctions(state, getters) {
    const currentTime = getCurrentTime()
    return getters.allAuctions.filter((e) => e.eventStartDate > currentTime)
  },
}
