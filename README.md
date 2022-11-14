# src

> The Art House Gallery

repos: 

| repo | description | url | 
| ---- | ----------- | --- |
| thearthouse_app | Nuxtjs front end | https://github.com/orue/thearthouse_app | 
| thearthouse_api | express back end | https://github.com/mrreband/thearthouse_api | 
| gallery_email | email templates |  https://github.com/orue/gallery-email | 
| arthouse-resources | utilities for management | https://github.com/mrreband/arthouse-resources |

---
## Requirements

package.json script use `firebase-tools` being installed globally. 

```bash
# install firebase-tools cli
npm install -g firebase-tools@8.10.0

# after installing, login to your firebase account
firebase login
```

package scripts use bash scripting -- for windows machines, set your default script shell to a bash executable (e.g. git bash)

```bash
npm config set script-shell "C:\\Program Files\\git\\bin\\bash.exe"
```

package scripts use `yarn` at the root level but `npm` inside the functions folder

---

## Build Setup

```bash
# install dependencies
$ yarn 

# serve with hot reload at localhost:3000
$ yarn dev

# build for development
$ yarn build:dev

# run the build locally
$ yarn start:dev

# deploy to dev
$ yarn deploy:dev

```

---

## Package Scripts: 

1. clean existing targets: 
   - `yarn clean:public` 
     - ~/public/_nuxt
   - `yarn clean:functions` 
     - ~/functions/.nuxt
     - ~/functions/node_modules (the next build will install)
   - `yarn clean:static`: 
     - ~/src/static/sw.js
2. run locally (eg `yarn dev` or `yarn local`, depending on which env file you want to use)
   - `cross-env NODE_ENV=development nodemon src/server/index.js --watch server`
3. build the app (eg `yarn build:dev`): 
     - `nuxt build` creates build files in `~/functions/.nuxt`
     - `yarn copy` 
        - copies build files from `~/functions/.nuxt` folder to `~/public/_nuxt`
        - copies static files from `~/src/static/*` to `~/public`
     - install dependendencies from `~/functions/package.json`
4. start the app:
   - `yarn start`
     - runs `nuxt start` which serves the files from `~/functions/.nuxt`
   - `yarn start:dev`
     - runs `firebase serve --only functions,hosting` which serves the files from "public" folder
       - "public" is defined as `~/public` (configured in `~/firebase.json`)
5. deploy: 
   - `yarn deploy:dev`
     - runs `firebase deploy --only hosting && firebase deploy --only functions:nuxtssr`
     - deploys the files in the "public" folder
     - use the `only` flag because without it, the deploy would overwrite functions that get deployed by the api

