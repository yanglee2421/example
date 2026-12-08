import { queryOptions } from "@tanstack/react-query";
import { fetch } from "expo/fetch";

interface BingImageParams {
  idx: number;
  n: number;
  format: "js";
}

interface BingImage {
  startdate: string;
  fullstartdate: string;
  enddate: string;
  url: string;
  urlbase: string;
  copyright: string;
  copyrightlink: string;
  title: string;
  quiz: string;
  wp: boolean;
  hsh: string;
  drk: number;
  top: number;
  bot: number;
  hs: [];
}

interface BingImageRes {
  images: BingImage[];
  tooltips: {
    loading: string;
    previous: string;
    next: string;
    walle: string;
    walls: string;
  };
}

const CN_BING = "https://cn.bing.com";
const WWW_BING = "https://www.bing.com";
const path = "/HPImageArchive.aspx";

export const fetchCnBingImage = (params: BingImageParams) =>
  queryOptions({
    queryKey: [CN_BING, path, "GET", params],
    async queryFn({ signal }) {
      const url = new URL(path, CN_BING);
      url.searchParams.set("format", params.format);
      url.searchParams.set("n", params.n.toString(10));
      url.searchParams.set("idx", params.idx.toString(10));
      const res = await fetch(url, { signal });
      const data: BingImageRes = await res.json();

      return data;
    },
  });

export const fetchBingImage = (params: BingImageParams) =>
  queryOptions({
    queryKey: [WWW_BING, path, "GET", params],
    async queryFn({ signal }) {
      const url = new URL(path, WWW_BING);
      url.searchParams.set("format", params.format);
      url.searchParams.set("n", params.n.toString(10));
      url.searchParams.set("idx", params.idx.toString(10));
      const res = await fetch(url, { signal });
      const data: BingImageRes = await res.json();

      return data;
    },
  });
