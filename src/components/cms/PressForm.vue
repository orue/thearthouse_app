<template>
  <section class="form">
    <div class="row">
      <div class="col-md-6 grid-margin stretch-card">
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
                  name="pressItem[title]"
                  type="text"
                  data-vv-delay="500"
                  placeholder="Enter title here"
                  :value="pressItem.title"
                  @input="UpdateTitle"
                />
              </b-form-group>
              <b-btn variant="success" class="mr-2" @click="submit">
                {{ isUpdate() ? "update" : "save" }}
              </b-btn>
              <b-btn variant="light" :to="'/cms/press'">
                Cancel
              </b-btn>
            </b-form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { mapState } from "vuex"

export default {
  layout: "dashboard",
  name: "PressForm",

  computed: {
    ...mapState("press", ["pressItem"]),
  },
  methods: {
    isUpdate() {
      return this.pressItem && this.pressItem.id ? true : false
    },
    submit() {
      let action = "press/" + (this.isUpdate() ? "update" : "create")
      this.$store.commit("press/mergePressItems", this.pressItem)
      this.$store.dispatch(action, this.pressItem)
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
    },
    UpdateTitle(title) {
      console.log("UpdateTitle")
      console.log(title)
      this.$store.commit("press/mergePressItems", { title })
    },
  },
}
</script>
