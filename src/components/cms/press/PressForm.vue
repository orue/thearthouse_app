<template>
  <section class="form">
    <div class="row">
      <div class="col-12 grid-margi">
        <div class="row flex-grow">
          <div class="col-md-8 grid-margin stretch-card">
            <div class="card">
              <div class="card-body">
                <h4 class="card-title">
                  Press
                </h4>
                <b-form class="forms-sample" @submit.prevent="submit">
                  <b-form-group label="Title" label-for="title">
                    <b-form-input
                      id="title"
                      ref="title"
                      size="sm"
                      name="editedPress[title]"
                      type="text"
                      data-vv-delay="500"
                      placeholder="Enter title here"
                      :value="editedPress.title"
                      @input="UpdateTitle"
                    />
                  </b-form-group>
                  <b-form-group label="Upload Featured Image" label-for="featured_image">
                    <b-form-file id="featured_image" v-model="file" :state="Boolean(file)" placeholder="Choose a file..." />
                  </b-form-group>
                  <b-form-group>
                    <client-only placeholder="Loading Your Editor...">
                      <vue-editor
                        id="body"
                        ref="body"
                        :rows="10"
                        :max-rows="20"
                        name="editedPress[body]"
                        type="text"
                        data-vv-delay="500"
                        placeholder="Enter content here"
                        :value="editedPress.body"
                        @input="UpdateBody"
                      />
                    </client-only>
                  </b-form-group>
                  <b-btn variant="success" class="mr-2" @click="submit">
                    {{ isUpdate() ? "update" : "save" }}
                  </b-btn>
                  <b-btn
                    v-show="isUpdate()"
                    v-b-modal.confirmDestroy
                    variant="danger"
                    :to="'/cms/press'"
                    @click="id = editedPress.id"
                  >
                    remove
                  </b-btn>
                  <b-modal id="confirmDestroy" :title="editedPress.title" @ok="destroy">
                    {{ "destroy_confirm" }}
                  </b-modal>
                  <b-btn variant="light" :to="'/cms/press'">
                    Cancel
                  </b-btn>
                </b-form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
// import { mapState } from "vuex"

export default {
  layout: "dashboard",
  name: "PressForm",

  props: {
    press: {
      type: Object,
      required: false,
      default() {
        return {}
      },
    },
  },

  data() {
    return {
      editedPress: this.press
        ? this.press
        : {
            file: null,
          },
    }
  },

  methods: {
    isUpdate() {
      return this.pressItem && this.pressItem.id ? true : false
    },
    //   submit() {
    //     let action = "press/" + (this.isUpdate() ? "update" : "create")
    //     this.$store.commit("press/mergePressItems", this.pressItem)
    //     this.$store.dispatch(action, this.pressItem).then(() => {
    //       this.$router.push("/cms/press")
    //     })
    // this.$validator.validateAll().then((result) => {
    //   if (result) {
    //     this.$store
    //       .dispatch(action, this.mergePressItem)
    //       .then((resp) => {
    //         let msg = resp.data.title + " " + "pressItem." + this.isUpdate() ? "updated" : "created"
    //         this.$notify({ text: msg, type: "success", group: "alerts" })
    //         this.$router.push("/cms/press")
    //       })
    //       .catch((resp) => {
    //         this.$notify({ text: "forms.errors.standard", type: "warning", group: "alerts" })
    //       })
    //   } else {
    //     this.$notify({ text: "forms.errors.invalid", type: "warning", group: "alerts" })
    //   }
    // })
    // },
    // UpdateTitle(title) {
    //   this.$store.commit("press/mergePressItems", { title })
    // },
    // destroy() {
    //   this.$store.dispatch("press/delete", { id: this.pressItem }).then(() => this.$store.dispatch("press/fetchPress"))
    // },
  },
}
</script>
