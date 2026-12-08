import { useStorageStore } from "@/hooks/useStorageStore";
import { infiniteQueryOptions, queryOptions } from "@tanstack/react-query";
import { fetch } from "expo/fetch";

const baseURL = "https://qqlykm.cn/api";

interface DiaryRes {
  success: boolean;
  data: string;
}

const DIARY_PATH = "/diary/index";

export const fetchDiary = () => {
  return infiniteQueryOptions({
    queryKey: [baseURL, DIARY_PATH, "GET"],
    async queryFn({ signal }) {
      const qqlykmKey = useStorageStore.getState().qqlykmKey;
      const url = new URL(baseURL + DIARY_PATH);
      url.searchParams.set("key", qqlykmKey);
      const res = await fetch(url, { signal });
      const data: DiaryRes = await res.json();

      return data;
    },

    initialPageParam: {
      idx: 0,
    },
    getNextPageParam(lastData, AllData, lastParams, AllParams) {
      void { lastData, AllData, AllParams };
      return { idx: lastParams.idx + 1 };
    },
  });
};

interface FengjingRes {
  success: true;
  data: {
    cover: string;
    tag: string;
  };
  text: {
    msg: string;
    copyright: string;
    time: string;
  };
}

const FENGJING_PATH = "/fengjing/index";

export const fetchFengjing = () => {
  return infiniteQueryOptions({
    queryKey: [baseURL, FENGJING_PATH, "GET"],
    async queryFn({ signal }) {
      const qqlykmKey = useStorageStore.getState().qqlykmKey;
      const url = new URL(baseURL + FENGJING_PATH);
      url.searchParams.set("key", qqlykmKey);
      const res = await fetch(url, { signal });

      console.log(url.href);

      const data: FengjingRes = await res.json();

      return data;
    },

    initialPageParam: {
      idx: 0,
    },
    getNextPageParam(lastData, AllData, lastParams, AllParams) {
      void { lastData, AllData, AllParams };
      return { idx: lastParams.idx + 1 };
    },
  });
};

interface HistoryGetRes {
  success: true;
  date: string;
  data: Array<{
    year: string;
    title: string;
    url: string;
  }>;
}

const HISTORY_GET_PATH = "/history/get";

export const fetchHistoryGet = () => {
  return queryOptions({
    queryKey: [baseURL, HISTORY_GET_PATH, "GET"],
    async queryFn({ signal }) {
      const qqlykmKey = useStorageStore.getState().qqlykmKey;
      const url = new URL(baseURL + HISTORY_GET_PATH);
      url.searchParams.set("key", qqlykmKey);
      const res = await fetch(url, { signal });
      const data: HistoryGetRes = await res.json();

      return data;
    },
  });
};

interface JijiangshangyingRes {
  success: boolean;
  data: {
    title: string;
    picUrl: string;
    type: string;
    director: string;
    actors: string;
    releaseDateStr: string;
  }[];
}

const JIJIANGSHANGYING_PATH = "/jijiangshangying/get";

export const fetchJijiangshangying = () =>
  queryOptions({
    queryKey: [baseURL, JIJIANGSHANGYING_PATH, "GET"],
    async queryFn({ signal }) {
      const qqlykmKey = useStorageStore.getState().qqlykmKey;
      const url = new URL(baseURL + JIJIANGSHANGYING_PATH);
      url.searchParams.set("key", qqlykmKey);
      const res = await fetch(url, { signal });
      const data: JijiangshangyingRes = await res.json();

      return data;
    },
  });

interface JokeRes {
  success: true;
  data: {
    joke: string;
  };
  text: {
    msg: string;
    copyright: string;
    time: string;
  };
}

const JOKE_INDEX_PATH = "/joke/index";

export const fetchJoke = () =>
  infiniteQueryOptions({
    queryKey: [baseURL, JOKE_INDEX_PATH, "GET"],
    queryFn: async ({ signal }) => {
      const qqlykmKey = useStorageStore.getState().qqlykmKey;
      const url = new URL(baseURL, JOKE_INDEX_PATH);
      url.searchParams.set("key", qqlykmKey);
      const res = await fetch(url, { signal });
      const data: JokeRes = await res.json();

      return data;
    },

    initialPageParam: {
      idx: 0,
    },
    getNextPageParam(lastData, AllData, lastParams, AllParams) {
      void { lastData, AllData, AllParams };
      return { idx: lastParams.idx + 1 };
    },
  });

interface NewsRes {
  success: true;
  data: {
    date: string;
    news: string[];
    weiyu: string;
  };
  text: {
    copyright: string;
  };
}

const NEWS_PATH = "/60s/index";

export const fetchNews = () =>
  queryOptions({
    queryKey: [baseURL, NEWS_PATH, "GET"],
    queryFn: async ({ signal }) => {
      const qqlykmKey = useStorageStore.getState().qqlykmKey;
      const url = new URL(baseURL + NEWS_PATH);
      url.searchParams.set("key", qqlykmKey);
      const res = await fetch(url, { signal });
      const data: NewsRes = await res.json();

      return data;
    },
  });

interface RandtextRes {
  code: number;
  msg: string;
  data: string;
  debug: string;
  exec_time: number;
  user_ip: string;
}

const RANDTEXT_PATH = "/randtext/get";

export const fetchRandtext = () => {
  return infiniteQueryOptions({
    queryKey: [baseURL, RANDTEXT_PATH, "GET"],
    queryFn: async ({ signal }) => {
      const qqlykmKey = useStorageStore.getState().qqlykmKey;
      const url = new URL(baseURL + RANDTEXT_PATH);
      url.searchParams.set("key", qqlykmKey);
      const res = await fetch(url, { signal });
      const data: RandtextRes = await res.json();

      return data;
    },

    initialPageParam: {
      idx: 0,
    },
    getNextPageParam(lastData, AllData, lastParams, AllParams) {
      void { lastData, AllData, AllParams };
      return { idx: lastParams.idx + 1 };
    },
  });
};
