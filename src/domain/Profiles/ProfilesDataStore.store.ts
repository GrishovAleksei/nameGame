import {
  IGetProfilesRequest,
  IGetProfilesResponse,
} from "@/src/api/Profiles/types";

class _ProfilesDataStore {
  public async refresh(req: IGetProfilesRequest) {}

  constructor() {}
}

export const ProfilesDataStore = new _ProfilesDataStore();
