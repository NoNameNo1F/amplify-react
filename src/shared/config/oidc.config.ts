import { UserManager, WebStorageStateStore } from "oidc-client-ts";

const oidcConfig = {
  authority: "https://localhost:8080",
  client_id: "amplify-client",
  redirect_uri: "https://localhost:3000/auth/callback",
  post_logout_redirect_uri: "https://localhost:3000/",
  scope: "openid profile email roles api1",
  response_type: "code",
  userStore: new WebStorageStateStore({ store: window.localStorage }),
//   stateStore: new WebStorageStateStore({ store: window.sessionStorage }),
};

const userManager = new UserManager(oidcConfig);

export default userManager;
