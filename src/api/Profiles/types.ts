export interface IGetProfilesRequest {}

export type IGetProfilesResponse = IProfile[];

export interface IProfile {
  firstName?: string;
  headshot?: IHeadShot;
  id?: string;
  jobTitle?: string;
  lastName?: string;
  slug?: string;
  socialLinks?: string[];
  type?: string;
}

export interface IHeadShot {
  alt?: string;
  height?: number;
  id?: string;
  mimeType?: string;
  type?: string;
  url?: string;
  width?: number;
}
