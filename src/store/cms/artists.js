export const state = () => ({
  artists: [],
  artist: {},
  emails: [],
})

export const actions = {
  async fetchArtists({ commit, state }) {
    await this.$axios
      .get("/artists")
      .then((res) => {
        const artists = res.data
        commit("setArtists", artists)
        return state.artists
      })
      .catch((error) => Promise.reject(error))
  },

  async fetchArtistById({ commit }, params) {
    await this.$axios.get(`/artists/${params.artist_slug}`).then((res) => {
      let artist = res.data
      commit("setArtist", artist)
    })
  },

  async fetchEmails({ commit, state }) {
    await this.$axios.get("/artists/emails").then((res) => {
      commit("setEmails", res.data)
    })
  },

  addArtist({ commit }, artist) {
    return this.$axios
      .post("/artists", artist)
      .then((res) => {
        commit("addArtist", { ...artist, id: res.data.id })
      })
      .catch((e) => console.log(e))
  },

  editArtist({ commit, state }, artist) {
    return this.$axios.patch(`/artists/${artist.slug}`, artist).then((res) => {
      commit("setArtist", artist)
      return state.artist
    })
  },

  async addBTSImage({ commit, state }, imageUrl) {
    try {
      const fileName = imageUrl.split("/").pop()
      const feThumbResizeResponse = await this.$axios.post("/images/resize", {
        imageUrl,
        height: 180,
        overwrite: true,
      })
      const frontEndThumbUrl = feThumbResizeResponse.data.imageUrl
      commit("addBTSImage", { imageUrl, fileName, frontEndThumbUrl })

      return frontEndThumbUrl
    } catch (err) {
      console.log("editedArtist.addBTSImage failed")
      console.log(err)
    }
  },

  deleteArtist({ commit }, artist) {
    return this.$axios.delete(`/artists/${artist.slug}`).catch((err) => {
      console.log(err)
    })
  },
}

export const mutations = {
  setArtists(state, artists) {
    state.artists = artists
  },

  setArtist(state, artist) {
    state.artist = artist
  },

  addBTSImage(state, image) {
    state.artist.btsImages.push(image)
  },

  setEmails(state, emails) {
    state.emails = emails
  },

  addArtist(state, artist) {
    state.artists.push(artist)
  },
}

export const getters = {
  getAllArtists(state) {
    return state.artists
  },
  getArtistById(state) {
    return state.artist
  },
  artistNames(state) {
    return state.artists.map((artist) => {
      return { name: artist.name, value: artist.slug }
    })
  },
}
