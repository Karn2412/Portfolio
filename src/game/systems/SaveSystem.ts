const KEY = "portfolio-save";

export type SaveData = {
  skills: Record<string, number>;
};

export const SaveSystem = {
  load(): SaveData {
    const defaultSkills = {
      react: 0,
      javascript: 0,
      typescript: 0,
      exploration: 0,
    };
    const saved = localStorage.getItem(KEY);
    return saved ? JSON.parse(saved) : { skills: defaultSkills };
  },

  save(data: SaveData) {
    localStorage.setItem(KEY, JSON.stringify(data));
  },

  reset() {
    localStorage.removeItem(KEY);
  },
};

