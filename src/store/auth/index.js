import actions from "./actions"
import getters from "./getters"
import mutations from "./mutations"

let defaultState = {
  authUser: null,
  contentModerator: false,
  admin: false,
}

// if in browser, use pre-fetched state injected by SSR
const inBrowser = typeof window !== "undefined"
defaultState = inBrowser && window.__INITIAL_STATE__ ? window.__INITIAL_STATE__.page : defaultState

const state = () => defaultState
export default { namespaced: true, state, actions, getters, mutations }
