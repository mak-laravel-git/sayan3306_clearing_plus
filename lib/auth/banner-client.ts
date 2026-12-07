import axios from "axios";

type BannerResponse = { message?: string };

function fail(error: unknown, fallback: string): never {
  if (axios.isAxiosError(error)) {
    throw new Error((error.response?.data as BannerResponse | undefined)?.message ?? fallback);
  }
  throw error;
}

export async function uploadBannerClient(file: Blob, onProgress?: (percent: number) => void, signal?: AbortSignal) {
  const body = new FormData();
  body.append("banner", file, file.type === "image/jpeg" ? "banner.jpg" : "banner.png");
  try {
    await axios.post("/api/profile/banner", body, {
      signal,
      onUploadProgress: (event) => {
        const total = event.total && event.total > 0 ? event.total : file.size;
        if (total) onProgress?.(Math.min(100, Math.round((event.loaded / total) * 100)));
      },
    });
  } catch (error) {
    fail(error, "Unable to upload the banner.");
  }
}

export async function chooseBannerPreset(preset: string) {
  try {
    await axios.post("/api/profile/banner", { preset });
  } catch (error) {
    fail(error, "Unable to change the banner.");
  }
}

export async function removeBannerClient() {
  try {
    await axios.delete("/api/profile/banner");
  } catch (error) {
    fail(error, "Unable to remove the banner.");
  }
}
