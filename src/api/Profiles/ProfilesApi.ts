import { IGetProfilesResponse } from "./types";

export const ProfilesApi = {
  async getProfiles(): Promise<IGetProfilesResponse> {
    try {
      const res = await fetch(
        "https://namegame.willowtreeapps.com/api/v1.0/profiles",
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        },
      );
      return await res.json();
    } catch (err) {
      console.error("[ProfilesApi]::getProfiles::", err);
      throw err;
    }
  },
};
