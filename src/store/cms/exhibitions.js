import Vue from "vue"

export const state = () => ({
  exhibition: {},
  exhibitions: [],
  artworkData: [],
  pagination: {
    count: 0,
    pageCount: 0,
    pageSize: 6,
    pageNum: 1,
  },
  submissionArtworks: [],
  submission: {},
  submissionArtworkId: undefined,
  submissionArtwork: {},
  submissionReceiptHtml: "",
})

async function ResizeImage(imageUrl, height, width, axios, overwrite, maintainAspectRatio, imageName) {
  const response = await axios.post("/images/resize", { imageUrl, height, width, overwrite, maintainAspectRatio })
  const result = {}
  result[imageName] = response.data.imageUrl
  return result
}

export const actions = {
  async fetchExhibitions({ commit, state }, filter) {
    await this.$axios
      .get("/exhibitions/all", { params: filter })
      .then((res) => {
        const exhibitions = res.data.exhibitions
        const { count, pageCount } = res.data
        commit("setExhibitions", exhibitions)
        commit("setPagination", { count, pageCount })
        return state.exhibitions
      })
      .catch((error) => Promise.reject(error))
  },

  async fetchExhibitionBySlug({ commit, state }, slug) {
    await this.$axios
      .get(`/exhibitions/${slug}`)
      .then((res) => {
        const exhibition = res.data
        commit("setExhibition", exhibition)
        return state.exhibition
      })
      .catch((error) => Promise.reject(error))
  },

  async fetchAllArtworkData({ commit, state }) {
    await this.$axios
      .get("/exhibitions/artworks")
      .then((res) => {
        const artworkData = res.data
        commit("setArtworkData", artworkData)
        return state.artworkData
      })
      .catch((error) => Promise.reject(error))
  },

  addExhibition({ commit }, exhibition) {
    const createdExhibition = {
      ...exhibition,
      eventDate: new Date(),
    }
    return this.$axios
      .post(`/exhibitions`, createdExhibition)
      .then((res) => {
        const newExhibition = { ...createdExhibition, id: res.data.id }
        commit("addExhibition", newExhibition)
        commit("setExhibition", newExhibition)
      })
      .catch((error) => {
        throw error
      })
  },

  async editExhibition({ commit }, editedExhibition) {
    try {
      await this.$axios.patch(`/exhibitions/${editedExhibition.id}`, editedExhibition)
      commit("setExhibition", { ...editedExhibition })
    } catch (error) {
      return Promise.reject(error)
    }
  },
  async deleteExhibition({ commit }, deletedExhibition) {
    try {
      await this.$axios.$delete(`/exhibitions/${deletedExhibition.id}`)
      commit("removeExhibition", deletedExhibition)
    } catch (error) {
      return Promise.reject(error)
    }
  },

  async addSubmissionImage({ commit, state }, imageUrl) {
    try {
      const fileName = imageUrl.split("/").pop()

      const promises = []
      promises.push(ResizeImage(imageUrl, 0, 180, this.$axios, true, true, "thumbUrl_x180"))
      promises.push(ResizeImage(imageUrl, 265, 0, this.$axios, true, true, "thumbUrl_265x"))
      promises.push(ResizeImage(imageUrl, 80, 80, this.$axios, true, true, "cmsTableThumbUrl"))
      promises.push(ResizeImage(imageUrl, 130, 130, this.$axios, true, true, "cmsFormThumbUrl"))
      const results = await Promise.all(promises)
      const newImage = Object.assign({}, results[0], results[1], results[2], results[3])
      console.log({ newImage })

      newImage.imageUrl = imageUrl
      newImage.fileName = fileName
      newImage.orderId = state.submissionArtwork.images.length + 1
      console.log({ newImage })

      const artworkUrl = `/exhibitions/${state.exhibition.slug}/submissions/${state.submission.id}/artworks/${state.submissionArtwork.id}`
      await this.$axios.patch(artworkUrl, { image: newImage })
      commit("addSubmissionImage", newImage)

      return newImage
    } catch (error) {
      console.error(error)
      return Promise.reject(error)
    }
  },

  async fetchSubmissionArtworks({ commit, state }, exhibitionSlug) {
    try {
      const res = await this.$axios.get(`/exhibitions/${exhibitionSlug}/submissions/artworks`)
      const submissionArtworks = res.data
      commit("setSubmissionArtworks", submissionArtworks)
      return state.submission
    } catch (error) {
      return Promise.reject(error)
    }
  },

  async fetchSubmissionByUserId({ commit, state }, exhibitionSlug) {
    try {
      const res = await this.$axios.get(`/exhibitions/${exhibitionSlug}/userSubmission`)
      const submission = res.data
      commit("setSubmission", submission)
      return state.submission
    } catch (error) {
      return Promise.reject(error)
    }
  },

  async fetchSubmissionById({ commit, state }, { exhibitionSlug, submissionId, artworkId }) {
    await this.$axios
      .get(`/exhibitions/${exhibitionSlug}/submissions/${submissionId}`)
      .then((res) => {
        const submission = res.data
        commit("setSubmission", submission)
        commit("setSubmissionArtworks", submission.artworks)
        commit("setSubmissionArtworkId", artworkId)
        return state.submission
      })
      .catch((error) => {
        return Promise.reject(error)
      })
  },

  async fetchSubmissionArtworkById({ dispatch, commit, state }, { exhibitionSlug, submissionId, artworkId }) {
    await this.$axios
      .get(`/exhibitions/${exhibitionSlug}/submissions/${submissionId}/artworks/${artworkId}`)
      .then((res) => {
        const artwork = res.data
        commit("setSubmissionArtwork", artwork)
        return state.submission
      })
      .catch((error) => {
        return Promise.reject(error)
      })
  },

  async setSubmissionStatus({ commit, state }, { exhibitionSlug, submissionId, artworkId, reviewStatus, reviewComments }) {
    const payload = { reviewStatus, reviewComments }
    await this.$axios
      .patch(`/exhibitions/${exhibitionSlug}/submissions/${submissionId}/artworks/${artworkId}`, payload)
      .then((res) => {
        commit("setSubmissionStatus", { submissionId, artworkId, reviewStatus, reviewComments })
      })
      .catch((error) => {
        return Promise.reject(error)
      })
  },

  async addSubmission({ commit, state }, { exhibitionSlug }) {
    try {
      const payload = { status: "started submission" }
      const res = await this.$axios.post(`/exhibitions/${exhibitionSlug}/submissions`, payload)
      commit("setSubmission", res.data)
      return res.data
    } catch (error) {
      return Promise.reject(error)
    }
  },

  async editSubmission({ commit, state }, { exhibitionSlug, submission, fileUploadTasks }) {
    try {
      if (fileUploadTasks && fileUploadTasks.length > 0) {
        const fileUploadPromises = fileUploadTasks.map((t) => t.promise)
        await Promise.all(fileUploadPromises)

        for (const fileUploadTask of fileUploadTasks) {
          submission[fileUploadTask.attribute] = fileUploadTask.targetPath
        }
      }
      const url = `/exhibitions/${exhibitionSlug}/submissions/${submission.id}`
      const res = await this.$axios.patch(url, submission)
      commit("setSubmission", res.data)
      return submission
    } catch (error) {
      return Promise.reject(error)
    }
  },

  async editSubmissionArtwork({ commit, state }, { exhibitionSlug, submissionId, artwork }) {
    try {
      const res = await this.$axios.patch(
        `/exhibitions/${exhibitionSlug}/submissions/${submissionId}/artworks/${artwork.id}`,
        artwork
      )
      commit("setSubmissionArtwork", artwork)
      return artwork
    } catch (error) {
      return Promise.reject(error)
    }
  },
  async UpdateExhibitionArtworks({ commit, state }, { exhibitionSlug, submissionId, artwork }) {
    if (artwork.reviewStatus !== state.artwork.reviewStatus) {
      if (artwork.reviewStatus === "Accepted") {
        // add artwork to exhibition.artworks
        await this.$axios.patch(`/exhibitions/${exhibitionSlug}/artworks`)
      } else if (artwork.reviewStatus === "Rejected") {
        // remove artwork from exhibition artworks
      }
    }
  },

  async sendSubmissionReviewEmail(state, { exhibitionSlug, submissionId, artworkId }) {
    if (exhibitionSlug && submissionId && artworkId) {
      await this.$axios.post(`/exhibitions/${exhibitionSlug}/submissions/${submissionId}/artworks/${artworkId}/sendEmail`)
    }
  },

  async fetchSubmissionReceiptHtml({ commit }, { exhibitionSlug, submissionId }) {
    try {
      const getReceiptUrl = `/exhibitions/${exhibitionSlug}/submissions/${submissionId}/receipt`
      const receiptHtmlResponse = await this.$axios.get(getReceiptUrl)
      commit("setSubmissionReceiptHtml", receiptHtmlResponse.data)
    } catch (error) {
      console.error(error)
    }
  },

  async sendSubmissionReceiptEmail(state, { exhibitionSlug, submissionId }) {
    try {
      const sendReceiptUrl = `/exhibitions/${exhibitionSlug}/submissions/${submissionId}/sendReceipt`
      await this.$axios.post(sendReceiptUrl)
    } catch (error) {
      console.error(error)
    }
  },

  async deleteSubmission({ commit }, { exhibitionSlug, submissionId }) {
    try {
      const url = `/exhibitions/${exhibitionSlug}/submissions/${submissionId}`
      await this.$axios.$delete(url)
      commit("deleteSubmission")
    } catch (error) {
      return Promise.reject(error)
    }
  },

  async createThumbnails({ commit, dispatch, state }, { imageUrl }) {
    try {
      const cmsResizeResponse = await this.$axios.post("/images/resize", {
        imageUrl,
        height: 90,
        width: 120,
        overwrite: true,
      })
      const thumbUrl = cmsResizeResponse.data.imageUrl

      const featureResizeResponse = await this.$axios.post("/images/resize", {
        imageUrl,
        height: 600,
        width: 800,
        overwrite: true,
      })
      const featureImageUrl = featureResizeResponse.data.imageUrl
      const editPayload = { thumbUrl, featureImageUrl, imageUrl }
      await this.$axios.$patch(`/exhibitions/${state.exhibition.id}`, editPayload)
      commit("setImageUrls", editPayload)

      return editPayload
    } catch (error) {
      return Promise.reject(error)
    }
  },
}

export const mutations = {
  setExhibitions(state, exhibitions) {
    state.exhibitions = exhibitions
  },

  setExhibition(state, exhibition) {
    state.exhibition = exhibition
    if (exhibition.artworks) state.exhibition.artworks = JSON.parse(JSON.stringify(exhibition.artworks))
    else state.exhibition.artworks = []
  },

  setSubmissionArtworks(state, submissionArtworks) {
    state.submissionArtworks = submissionArtworks
  },

  setSubmissionArtworkId(state, submissionArtworkId) {
    state.submissionArtworkId = submissionArtworkId
  },

  addExhibition(state, exhibition) {
    state.exhibitions.push(exhibition)
  },

  removeExhibition(state, exhibition) {
    state.exhibitions = state.exhibitions.filter((a) => a.id !== exhibition.id)
  },

  setArtworkData(state, artworkData) {
    state.artworkData = artworkData
  },

  setImageUrls(state, payload) {
    state.exhibition.featureImageUrl = payload.featureImageUrl
    state.exhibition.thumbUrl = payload.thumbUrl
    state.exhibition.imageUrl = payload.imageUrl
  },

  setPage(state, currentPage) {
    Vue.set(state.pagination, "pageNum", currentPage)
  },

  setPagination(state, { count, pageCount }) {
    Vue.set(state.pagination, "count", count)
    Vue.set(state.pagination, "pageCount", pageCount)
  },

  addSubmissionImage(state, image) {
    if (!state.submissionArtwork) state.submissionArtwork = {}
    if (!state.submissionArtwork.images) state.submissionArtwork.images = []
    state.submissionArtwork.images.push(image)
  },

  setSubmission(state, submission) {
    state.submission = submission
  },

  setSubmissionArtwork(state, submissionArtwork) {
    state.submissionArtwork = submissionArtwork
  },

  setSubmissionStatus(state, { submissionId, artworkId, reviewStatus, reviewComments }) {
    state.submissionArtwork.reviewStatus = reviewStatus
    state.submissionArtwork.reviewComments = reviewComments

    const submissionArtwork = state.submissionArtworks.find((a) => a.id == artworkId)
    if (submissionArtwork) {
      submissionArtwork.reviewStatus = reviewStatus
      submissionArtwork.reviewComments = reviewComments
    }
  },

  deleteSubmission(state) {
    state.submission = {}
    state.submissionArtworks = []
    state.submissionArtworkId = undefined
    state.submissionArtwork = {}
  },

  setSubmissionReceiptHtml(state, submissionReceiptHtml) {
    state.submissionReceiptHtml = submissionReceiptHtml
  },
}

export const getters = {
  getAllExhibitions(state) {
    return state.exhibitions
  },
  getExhibition(state) {
    return state.exhibition
  },
  getCurrentPage(state) {
    return state.pagination.pageNum
  },
  getArtworkData(state) {
    return state.artworkData
  },
  submissionArtwork(state) {
    if (state.submissionArtwork) {
      return state.submissionArtwork
    } else if (state.submissionArtworks)
      return state.submissionArtworks.find((a) => {
        return a.id == state.submissionArtworkId
      })
    else return {}
  },
  submissionReceiptHtml(state) {
    return state.submissionReceiptHtml
  },
}
