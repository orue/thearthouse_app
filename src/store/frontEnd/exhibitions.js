import Vue from "vue"
import moments from "@/mixins/moments"

export const state = () => ({
  exhibition: {},
  exhibitions: [],
  exhibitionCount: 0,
  submissionArtwork: {},
})

export const actions = {
  async fetchExhibitions({ commit, state }, filter) {
    const params = {
      ...filter,
      published: 1,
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
    console.log("fetchExhibitionBySlug")
    const res = await this.$axios.get(`/exhibitions/${slug}`)
    const exhibition = res.data
    commit("setExhibition", exhibition)
    return exhibition
  },

  async fetchSubmissionArtwork({ commit }, { exhibitionSlug, artworkSlug }) {
    const res = await this.$axios.get(`/exhibitions/${exhibitionSlug}/artworks/${artworkSlug}`)
    const submissionArtwork = res.data
    commit("setSubmissionArtwork", submissionArtwork)
    return submissionArtwork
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
    state.exhibition = { ...exhibition, url: `/exhibitions/${exhibition.slug}` }
  },
  setSubmissionArtwork(state, submissionArtwork) {
    state.submissionArtwork = submissionArtwork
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
  pastExhibitions(state, getters) {
    const currentDate = Date.now()
    return getters.allExhibitions.filter((e) => currentDate > e.eventEndDate)
  },
  currentExhibitions(state, getters) {
    const currentDate = Date.now()
    return getters.allExhibitions.filter((e) => e.eventStartDate <= currentDate && currentDate <= e.eventEndDate)
  },
  upcomingExhibitions(state, getters) {
    const currentDate = Date.now()
    return getters.allExhibitions.filter((e) => e.eventStartDate > currentDate)
  },
}
