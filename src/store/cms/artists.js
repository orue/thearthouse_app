export const state = () => ({
  artists: [],
  artist: {},
  emails: [],
})

export const actions = {
  async fetchArtists({ commit, state }) {
    await this.$axios
      .get("/cms/artists")
      .then((res) => {
        const artists = res.data
        commit("setArtists", artists)
        return state.artists
      })
      .catch((error) => Promise.reject(error))
  },

  async fetchArtistBySlug({ commit }, params) {
    await this.$axios.get(`/cms/artists/${params.artist_slug}`).then((res) => {
      let artist = res.data
      commit("setArtist", artist)
    })
  },

  async fetchEmails({ commit, state }) {
    await this.$axios.get("/artists/emails").then((res) => {
      commit("setEmails", res.data)
    })
  },

  async addArtist({ commit }, artist) {
    return this.$axios
      .post("/artists", artist)
      .then((res) => {
        const newArtist = res.data
        commit("addArtist", newArtist)
        commit("setArtist", newArtist)
      })
      .catch((error) => {
        return Promise.reject(error)
      })
  },

  editArtist({ commit, state }, artist) {
    return this.$axios.patch(`/artists/${artist.id}`, artist).then((res) => {
      commit("setArtist", { ...artist })
      return state.artist
    })
  },

  async addBTSImage({ commit }, imageUrl) {
    try {
      // todo: #375 what should be the dimensions of the front end thumb image? @mrreband
      const fileName = imageUrl.split("/").pop()
      const feThumbResizeResponse = await this.$axios.post("/images/resize", {
        imageUrl,
        height: 180,
        overwrite: true,
      })
      const frontEndThumbUrl = feThumbResizeResponse.data.imageUrl
      commit("addBTSImage", { imageUrl, fileName, frontEndThumbUrl })

      return { frontEndThumbUrl }
    } catch (err) {
      console.error(err)
    }
  },

  async createProfileImage({ commit, state }, { fileName, imageUrl, uncroppedImageUrl }) {
    try {
      const btsProfileImage = { imageUrl, fileName }
      await this.$axios.$patch(`/artists/${state.artist.id}/profileImage`, btsProfileImage)
      commit("setProfileImage", btsProfileImage)
      return btsProfileImage
    } catch (error) {
      console.error(error)
    }
  },

  deleteArtist({ commit }, artist) {
    return this.$axios.delete(`/artists/${artist.id}`).catch((error) => {
      console.error(error)
    })
  },
}

export const mutations = {
  setArtists(state, artists) {
    state.artists = artists
  },

  setArtist(state, artist) {
    state.artist = artist
    state.artist.btsImages = JSON.parse(JSON.stringify(artist.btsImages))
  },

  addBTSImage(state, image) {
    state.artist.btsImages.push(image)
  },

  setEmails(state, emails) {
    state.emails = emails
  },

  setProfileImage(state, btsProfileImage) {
    state.artist.btsProfileImage = btsProfileImage
  },

  addArtist(state, artist) {
    state.artists.push(artist)
  },
}

export const getters = {
  getAllArtists(state) {
    return state.artists
  },
  getArtist(state) {
    return state.artist
  },
  artistNameSlugs(state) {
    const dict = {}
    state.artists.forEach((artist) => {
      dict[artist.name] = artist.slug
    })
    return dict
  },
  artistSlugNames(state) {
    const dict = {}
    state.artists.forEach((artist) => {
      dict[artist.slug] = artist.name
    })
    return dict
  },
}
