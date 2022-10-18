# src

> The Art House Gallery

---
## Requirements

package.json script use `firebase-tools` being installed globally: 

```bash
npm install -g firebase-tools@8.10.0
```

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


