export const state = () => {
    posts: [];
    currentPost: {
    }
};

export const mutations = {
    SET_POSTS(state, posts) {
        state.posts = posts;
    },
    SET_CURRENT_POST(state, post) {
        state.currentPost = post;
    },
};
