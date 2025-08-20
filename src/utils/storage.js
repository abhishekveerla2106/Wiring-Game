// src/utils/storage.js

// Save and load username
export const saveUsername = (username) => {
  try {
    localStorage.setItem("username", JSON.stringify(username));
  } catch (e) {
    console.error("Error saving username:", e);
  }
};

export const loadUsername = () => {
  try {
    const data = localStorage.getItem("username");
    return data ? JSON.parse(data) : "";
  } catch (e) {
    console.error("Error loading username:", e);
    return "";
  }
};

// Save and load level progress
export const saveProgress = (level) => {
  try {
    localStorage.setItem("progress", JSON.stringify(level));
  } catch (e) {
    console.error("Error saving progress:", e);
  }
};

export const loadProgress = () => {
  try {
    const data = localStorage.getItem("progress");
    return data ? JSON.parse(data) : 1;
  } catch (e) {
    console.error("Error loading progress:", e);
    return 1;
  }
};

// Save and load XP
export const saveXP = (xp) => {
  try {
    localStorage.setItem("xp", JSON.stringify(xp));
  } catch (e) {
    console.error("Error saving XP:", e);
  }
};

export const loadXP = () => {
  try {
    const data = localStorage.getItem("xp");
    return data ? JSON.parse(data) : 0;
  } catch (e) {
    console.error("Error loading XP:", e);
    return 0;
  }
};
