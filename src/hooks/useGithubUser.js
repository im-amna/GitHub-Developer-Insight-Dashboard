import { useState } from "react";
import { fetchActivity, fetchRepos, fetchUser } from "../api/github";

const useGithubUser = () => {
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
const [activity, setActivity] = useState([]);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const getGithubData = async (username) => {
    if (!username.trim()) {
      setError("Please enter a GitHub username");
      return;
    }

    try {
      setLoading(true);
      setError("");

     const [userData, reposData, activityData] =
  await Promise.all([
    fetchUser(username),
    fetchRepos(username),
    fetchActivity(username),
  ]);

      setUser(userData);
      setRepos(reposData);
      setActivity(activityData);

    } catch (err) {
      console.error(err);

      if (err.response?.status === 404) {
        setError("GitHub user not found");
      } else if (err.response?.status === 403) {
        setError("GitHub API rate limit exceeded");
      } else {
        setError("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };
const resetData = () => {
  setUser(null);
  setRepos([]);
  setActivity([]);
  setError("");
};
  return {
    user,
    repos,
    activity,
    loading,
    error,
    resetData,
    getGithubData,
  };
};

export default useGithubUser;