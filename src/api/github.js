import axios from "axios";

const githubAPI = axios.create({
  baseURL: "https://api.github.com",
  timeout: 10000,
});

export const fetchUser = async (username) => {
  const response = await githubAPI.get(`/users/${username}`);
  return response.data;
};

export const fetchRepos = async (username) => {
  const response = await githubAPI.get(
    `/users/${username}/repos?per_page=100`
  );
  return response.data;
};
export const fetchActivity = async (username) => {
  const response = await githubAPI.get(
    `/users/${username}/events/public`
  );

  return response.data;
};
