import {
  getOAuthFromFirebase,
  saveTokenToFirebase
} from "../firebase/firebaseModel";
import {
  PROXY_KEY,
  PROXY_URL,
} from "./apiConfig";

export async function createToken() {
  let auth = await getOAuthFromFirebase();
  let clientID = auth.secret.client_id;
  let clientSecret = auth.secret.client_secret;
  let url = PROXY_URL + "https://oauth.fatsecret.com/connect/token";
  const credentials = `${clientID}:${clientSecret}`;
  const encodedCredentials = btoa(credentials); // Base64 encoded

  const options = {
    method: "POST",
    headers: {
      "X-DH2642-Key": PROXY_KEY,
      "X-DH2642-Group": 89,
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: `Basic ${encodedCredentials}`
    },
    body: new URLSearchParams({
      grant_type: "client_credentials",
      scope: "premier"
    })
  };

  async function gotResponseACB(response) {
    //if 2xx parse
    if (response.ok) {
      //response.json() actually returns a promise which resolves when HTTP body has been parsed
      const body = await response.json(); //wait for response.json() to complete
      saveTokenToFirebase(body.access_token);
      return body;
    } else {
      throw new Error(`HTTP not 2xx, instead is: ${response.status}`);
    }
  }

  return fetch(url, options).then(gotResponseACB);
}

export async function searchFood(searchParams) {
  const SEARCH_URL =
    PROXY_URL + "https://platform.fatsecret.com/rest/server.api";
  const auth = await getOAuthFromFirebase();
  const accessToken = auth.token;
  //const secarr = await getOAuthFromFirebase();
  const options = {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken.access_token}`,
      "X-DH2642-Key": PROXY_KEY,
      "X-DH2642-Group": 89
    }
  };
  const url = new URL(SEARCH_URL);

  url.search = new URLSearchParams({
    method: "foods.search.v3",
    format: "json",
    search_expression: searchParams.query,
    include_food_images: true
  }).toString();

  async function gotResponseACB(response) {
    //if 2xx parse
    if (response.ok) {
      //response.json() actually returns a promise which resolves when HTTP body has been parsed
      const body = await response.json(); //wait for response.json() to complete
      return body;
    } else {
      throw new Error(`HTTP not 2xx, instead is: ${response.status}`);
    }
  }

  // 2 step promise
  return fetch(url, options).then(gotResponseACB);
}

export async function getFood(id) {
  const SEARCH_URL =
    PROXY_URL + "https://platform.fatsecret.com/rest/server.api";
  const auth = await getOAuthFromFirebase();
  const accessToken = auth.token;
  const options = {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken.access_token}`,
      "X-DH2642-Key": PROXY_KEY,
      "X-DH2642-Group": 89
    }
  };
  const url = new URL(SEARCH_URL);

  url.search = new URLSearchParams({
    method: "food.get.v4",
    format: "json",
    food_id: id
  }).toString();

  async function gotResponseACB(response) {
    //if 2xx parse
    if (response.ok) {
      //response.json() actually returns a promise which resolves when HTTP body has been parsed
      const body = await response.json(); //wait for response.json() to complete
      return body;
    } else {
      throw new Error(`HTTP not 2xx, instead is: ${response.status}`);
    }
  }

  // 2 step promise
  return fetch(url, options).then(gotResponseACB);
}
