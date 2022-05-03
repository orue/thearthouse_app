export const state = () => ({
  homePage: {},
  galleryContactInfo: {},
  about: "",
  submissionsText: "",
  cookiePolicy: "",
  termsOfUse: "",
  privacyPolicy: "",
  returnPolicy: "",
  checkoutEmailTemplate: "",
  submissionEmailTemplate: "",
  submissionAcceptedTemplate: "",
  submissionRejectedTemplate: "",
  auctionOutbidTemplate: "",
  auctionEndedTemplate: "",
  auctionWonTemplate: "",
  seoData: {},
  emailTemplates: {},
  artistOrder: [],
})

export const actions = {
  async fetchAll({ commit, rootState }) {
    return this.$axios
      .get("/cms/settings")
      .then((res) => {
        commit("setAll", { data: res.data, artists: rootState.resources.artists.artistOrder })
      })
      .catch((error) => Promise.reject(error))
  },

  async fetchArtistOrder({ commit }) {
    return this.$axios
      .get("/cms/artists/sortOrder")
      .then((res) => {
        commit("setArtistOrder", res.data)
      })
      .catch((error) => Promise.reject(error))
  },

  async fetchEmailTemplates({ commit }) {
    const res = await this.$axios.get("/cms/settings/emailTemplates")
    const emailTemplates = res.data
    commit("setEmailTemplates", emailTemplates)
  },

  async updateAll(
    { commit, state },
    {
      about,
      submissionsText,
      bannerImages,
      galleryContactInfo,
      homePageTiles,
      cookiePolicy,
      privacyPolicy,
      termsOfUse,
      returnPolicy,
      seoData,
      artistOrder,
    }
  ) {
    try {
      const payload = {}
      if (about && about !== state.about) {
        payload.about = about
      }

      if (submissionsText && submissionsText !== state.submissionsText) {
        payload.submissionsText = submissionsText
      }

      if (cookiePolicy && cookiePolicy !== state.cookiePolicy) {
        payload.cookiePolicy = cookiePolicy
      }

      if (privacyPolicy && privacyPolicy !== state.privacyPolicy) {
        payload.privacyPolicy = privacyPolicy
      }

      if (termsOfUse && termsOfUse !== state.termsOfUse) {
        payload.termsOfUse = termsOfUse
      }

      if (returnPolicy && returnPolicy !== state.returnPolicy) {
        payload.returnPolicy = returnPolicy
      }

      if (galleryContactInfo && galleryContactInfo !== state.galleryContactInfo) {
        payload.galleryContactInfo = galleryContactInfo
      }

      if (seoData && seoData !== state.seoData) {
        payload.seoData = seoData
      }

      if (bannerImages || homePageTiles) {
        payload.homePage = { bannerImages: state.homePage.bannerImages, tiles: state.homePage.tiles }
        if (bannerImages && bannerImages !== state.homePage.bannerImages) {
          payload.homePage.bannerImages = bannerImages
        }
        if (homePageTiles && homePageTiles !== state.homePage.tiles) {
          payload.homePage.tiles = homePageTiles.map((t) => {
            return {
              title: t.title,
              rowId: Math.ceil(t.orderId / 4),
              columnId: t.orderId % 4 || 4,
              imageUrl: t.imageUrl,
              url: t.url,
            }
          })
        }
      }

      if (Object.keys(payload).length > 0) {
        await this.$axios.patch("/cms/settings", payload)
      }

      return true
    } catch (error) {
      return Promise.reject(error)
    }
  },

  async updateArtistOrder({ commit, state }, { artistOrder }) {
    try {
      if (artistOrder !== state.artistOrder) {
        await this.$axios.patch("/cms/artists/sortOrder", artistOrder)
        commit("setArtistOrder", artistOrder)
        return true
      }
    } catch (error) {
      return Promise.reject(error)
    }
  },

  async updateEmailTemplates(
    { commit, state },
    {
      checkoutEmailTemplate,
      submissionEmailTemplate,
      submissionAcceptedTemplate,
      submissionRejectedTemplate,
      auctionOutbidTemplate,
      auctionEndedTemplate,
      auctionWonTemplate,
    }
  ) {
    try {
      const payload = {}
      if (checkoutEmailTemplate && checkoutEmailTemplate !== state.checkoutEmailTemplate) {
        payload.checkoutEmailTemplate = checkoutEmailTemplate
      }

      if (submissionEmailTemplate && submissionEmailTemplate !== state.submissionEmailTemplate) {
        payload.submissionEmailTemplate = submissionEmailTemplate
      }

      if (submissionAcceptedTemplate && submissionAcceptedTemplate !== state.submissionAcceptedTemplate) {
        payload.submissionAcceptedTemplate = submissionAcceptedTemplate
      }

      if (submissionRejectedTemplate && submissionRejectedTemplate !== state.submissionRejectedTemplate) {
        payload.submissionRejectedTemplate = submissionRejectedTemplate
      }

      if (auctionOutbidTemplate && auctionOutbidTemplate !== state.auctionOutbidTemplate) {
        payload.auctionOutbidTemplate = auctionOutbidTemplate
      }

      if (auctionEndedTemplate && auctionEndedTemplate !== state.auctionEndedTemplate) {
        payload.auctionEndedTemplate = auctionEndedTemplate
      }

      if (auctionWonTemplate && auctionWonTemplate !== state.auctionWonTemplate) {
        payload.auctionWonTemplate = auctionWonTemplate
      }

      if (Object.keys(payload).length > 0) {
        await this.$axios.patch("/cms/settings/emailTemplates", payload)
      }
      return true
    } catch (error) {
      return Promise.reject(error)
    }
  },

  async sendTestEmail({ commit }, emailTemplate) {
    await this.$axios.post("/cms/settings/sendTestEmail", { emailTemplate })
  },
}

export const mutations = {
  setAll(state, payload) {
    const { data, artists } = payload

    state.homePage = data.homePage
    state.galleryContactInfo = data.galleryContactInfo
    state.about = data.about
    state.submissionsText = data.submissionsText
    state.cookiePolicy = data.cookiePolicy
    state.privacyPolicy = data.privacyPolicy
    state.termsOfUse = data.termsOfUse
    state.returnPolicy = data.returnPolicy
    state.checkoutEmailTemplate = data.checkoutEmailTemplate
    state.submissionEmailTemplate = data.submissionEmailTemplate
    state.submissionAcceptedTemplate = data.submissionAcceptedTemplate
    state.submissionRejectedTemplate = data.submissionRejectedTemplate
    state.auctionOutbidTemplate = data.auctionOutbidTemplate
    state.auctionEndedTemplate = data.auctionEndedTemplate
    state.auctionWonTemplate = data.auctionWonTemplate
    state.seoData = data.seoData

    artists.forEach((artist) => {
      if (state.seoData.artists[artist.slug] == undefined) state.seoData.artists[artist.slug] = ""
    })
  },
  setArtistOrder(state, artistOrder) {
    state.artistOrder = artistOrder
  },
  setEmailTemplates(state, emailTemplates) {
    state.emailTemplates = emailTemplates
  },
}

export const getters = {
  galleryContactInfo(state) {
    return state.galleryContactInfo
  },
  homePage(state) {
    return state.homePage
  },
  bannerImages(state) {
    return state.homePage.bannerImages.map((bannerImage) => {
      return { ...bannerImage, url: bannerImage.imageUrl }
    })
  },
  homePageTiles(state) {
    return state.homePage.tiles.map((t) => {
      return {
        ...t,
        orderId: (t.rowId - 1) * 4 + t.columnId,
      }
    })
  },
  about(state) {
    return state.about
  },
  submissionsText(state) {
    return state.submissionsText
  },
  cookiePolicy(state) {
    return state.cookiePolicy
  },
  privacyPolicy(state) {
    return state.privacyPolicy
  },
  termsOfUse(state) {
    return state.termsOfUse
  },
  returnPolicy(state) {
    return state.returnPolicy
  },
  checkoutEmailTemplate(state) {
    return state.checkoutEmailTemplate
  },
  submissionEmailTemplate(state) {
    return state.submissionEmailTemplate
  },
  submissionAcceptedTemplate(state) {
    return state.submissionAcceptedTemplate
  },
  submissionRejectedTemplate(state) {
    return state.submissionRejectedTemplate
  },
  auctionEndedTemplate(state) {
    return state.auctionEndedTemplate
  },
  auctionOutbidTemplate(state) {
    return state.auctionOutbidTemplate
  },
  auctionWonTemplate(state) {
    return state.auctionWonTemplate
  },
  seoData(state) {
    return state.seoData
  },
  emailTemplates(state) {
    return state.emailTemplates
  },
  artistOrder(state) {
    return state.artistOrder
  },
}
