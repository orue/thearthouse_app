import Vue from "vue"
import moments from "@/mixins/moments"

export const state = () => ({
  exhibition: {},
  exhibitions: [],
  exhibitionCount: 0,
})

export const actions = {
  async fetchExhibitions({ commit, state }, filter) {
    const params = {
      ...filter,
    }

    await this.$axios
      .get("/exhibitions", { params: params })
      .then((res) => {
        const exhibitions = res.data
        commit("setExhibitions", exhibitions)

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
    state.exhibitionCount = exhibitions.count
    state.exhibitions = exhibitions.exhibitions
    state.exhibitions.forEach((e) => {
      e.eventStartDate = new Date(e.eventStartDate)
      e.eventEndDate = new Date(e.eventEndDate)
    })
  },

  setExhibition(state, exhibition) {
    state.exhibition = exhibition
  },
}

export const getters = {
  allExhibitions(state) {
    return state.exhibitions.map((e) => {
      return {
        ...e,
        eventDates: `${moments.formatDate(e.eventStartDate)} - ${moments.formatDate(e.eventEndDate)}`,
        url: `/exhibitions/${e.slug}`,
      }
    })
  },
  pastExhibitions(state) {
    const currentDate = Date.now()
    return state.exhibitions
      .filter((e) => currentDate > e.eventEndDate)
      .map((e) => {
        return {
          ...e,
          eventDates: `${moments.formatDate(e.eventStartDate)} - ${moments.formatDate(e.eventEndDate)}`,
          url: `/exhibitions/${e.slug}`,
        }
      })
  },
  currentExhibitions(state) {
    const currentDate = Date.now()
    return state.exhibitions
      .filter((e) => e.eventStartDate <= currentDate && currentDate <= e.eventEndDate)
      .map((e) => {
        return {
          ...e,
          eventDates: `${moments.formatDate(e.eventStartDate)} - ${moments.formatDate(e.eventEndDate)}`,
          url: `/exhibitions/${e.slug}`,
        }
      })
  },
  upcomingExhibitions(state) {
    const currentDate = Date.now()
    return state.exhibitions
      .filter((e) => e.eventStartDate > currentDate)
      .map((e) => {
        return {
          ...e,
          eventDates: `${moments.formatDate(e.eventStartDate)} - ${moments.formatDate(e.eventEndDate)}`,
          url: `/exhibitions/${e.slug}`,
        }
      })
  },
}
