import { API_URL } from "../api/client";

// Köhnə postlarda tam "http://localhost:8080/uploads/..." ünvanı saxlanılıb — onu cari serverə yönləndiririk
export const mediaUrl = (url = "") => {
  const local = url.match(/^https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?\/(.*)$/);
  if (local) return `${API_URL}/${local[1]}`;
  return url.startsWith("http") ? url : `${API_URL}/${url.replace(/^\/+/, "")}`;
};

// Köhnə postlarda mediaType boşdur — fayl uzantısından və Cloudinary yolundan təyin edilir
export const isVideoMedia = (post) =>
  post.mediaType === "video" || /\/video\/upload\//.test(post.media || "") || /\.(mp4|mov|avi|webm|m4v)(\?|$)/i.test(post.media || "");

/**
 * Kiçik, kəsilmiş şəkil (Cloudinary): siyahıda tam ölçülü fayl yüklənməsin. Videonun ilk kadrı götürülür.
 * Cloudinary-də olmayan video üçün null qaytarır.
 */
export function thumbUrl(post, width, height) {
  const url = mediaUrl(post.media);
  const video = isVideoMedia(post);
  const m = url.match(/^(https:\/\/res\.cloudinary\.com\/[^/]+\/(?:image|video)\/upload\/)(.+)$/);
  if (!m) return video ? null : url;
  const size = `c_fill,w_${width * 2},h_${height * 2},q_auto`;
  return video ? `${m[1]}so_0,${size}/${m[2].replace(/\.\w+$/, ".jpg")}` : `${m[1]}${size},f_auto/${m[2]}`;
}
