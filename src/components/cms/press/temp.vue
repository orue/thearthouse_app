<template>
  <div class="col-12 grid-margin">
    <div class="card">
      <div class="card-body">
        <h4 class="card-title">
          Horizontal Two column
        </h4>
        <form class="form-sample">
          <p class="card-description">
            <strong>Personal info</strong>
          </p>
          <div class="row">
            <div class="col-md-6">
              <b-form-group horizontal label="Name" description="First Name" label-for="input14">
                <b-form-input id="input14" type="text" />
              </b-form-group>
            </div>
            <div class="col-md-6">
              <b-form-group horizontal description="Last Name">
                <b-form-input type="text" />
              </b-form-group>
            </div>
          </div>
          <div class="row">
            <div class="col-md-6">
              <b-form-group horizontal label="Gender" description="Male,Female">
                <b-form-select :options="GenderSelect" placeholder="Select Gender" />
              </b-form-group>
            </div>
            <div class="col-md-6">
              <b-form-group horizontal label="Date of birth" description="DD/MM/YYYY">
                <b-form-input />
              </b-form-group>
            </div>
          </div>
          <div class="row">
            <div class="col-md-6">
              <b-form-group horizontal label="Category">
                <b-form-select :options="Category" placeholder="Select Gender" />
              </b-form-group>
            </div>
            <div class="col-md-6">
              <b-form-group horizontal label="Membership">
                <b-form-radio-group id="radios2" name="radioSubComponent">
                  <b-form-radio value="Free">
                    Free
                  </b-form-radio>
                  <b-form-radio value="Professional">
                    Professional
                  </b-form-radio>
                </b-form-radio-group>
              </b-form-group>
            </div>
          </div>
          <p class="card-description">
            <strong>Address</strong>
          </p>
          <div class="row">
            <div class="col-md-6">
              <b-form-group horizontal label="Address 1" label-for="input15">
                <b-form-input id="input15" type="text" />
              </b-form-group>
            </div>
            <div class="col-md-6">
              <b-form-group horizontal label="State" label-for="input16">
                <b-form-input id="input16" type="text" />
              </b-form-group>
            </div>
          </div>
          <div class="row">
            <div class="col-md-6">
              <b-form-group horizontal label="Address 2" label-for="input17">
                <b-form-input id="input17" type="text" />
              </b-form-group>
            </div>
            <div class="col-md-6">
              <b-form-group horizontal label="Pincode" label-for="input18">
                <b-form-input id="input18" type="text" />
              </b-form-group>
            </div>
          </div>
          <div class="row">
            <div class="col-md-6">
              <b-form-group horizontal label="City" label-for="input19">
                <b-form-input id="input19" type="text" />
              </b-form-group>
            </div>
            <div class="col-md-6">
              <b-form-group horizontal label="Country">
                <b-form-select :options="countries" />
              </b-form-group>
            </div>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
