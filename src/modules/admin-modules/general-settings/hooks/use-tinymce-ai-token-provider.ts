import { useCallback } from "react";

import { TINYMCE_API_KEY } from "../constants/tinymce.constants";

export const useTinyMceAiTokenProvider = () => {
  const tokenProvider = useCallback(async () => {
    await fetch(
      `https://demo.api.tiny.cloud/1/${TINYMCE_API_KEY}/auth/random`,
      { method: "POST", credentials: "include" },
    );

    return {
      token: await fetch(
        `https://demo.api.tiny.cloud/1/${TINYMCE_API_KEY}/jwt/tinymceai`,
        { credentials: "include" },
      ).then((response) => response.text()),
    };
  }, []);

  return tokenProvider;
};
