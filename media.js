"use strict";
// Add assets under dist/ and fill in the matching src.
// For an outside video, use an HTTPS MP4 URL, not a YouTube watch-page URL.
const assets = {
  orca:       { type: "video", src: "exoskeleton.mp4", poster: "exoskeleton.jpg", label: "Wearable hand exoskeleton demonstration" },
  odometry:   { type: "video", src: "kitti.mp4", poster: "kitti.jpg", label: "Visual odometry running on a KITTI sequence" },
  letyping:   { type: "video", src: "letyping.mp4", poster: "letyping.jpg", label: "LeTyping robot demonstration" },
  multiAgent: { type: "video", src: "multi-agent.mp4", poster: "multi-agent.jpg", label: "Multi-agent planning simulation" },
  spaceship:  { type: "video", src: "spaceship.mp4", poster: "spaceship.jpg", label: "Spaceship planning simulation" },
};
const cvUrl = ""; // Add a public, redacted CV PDF path or HTTPS URL.
for (const [id, asset] of Object.entries(assets)) {
  if (!asset.src) continue;
  const container = document.querySelector('[data-media="' + id + '"]');
  const placeholder = container.querySelector(".slot");
  const isImage = asset.type === "image";
  const media = document.createElement(isImage ? "img" : "video");
  if (isImage) { media.alt = asset.label; media.loading = "lazy"; }
  else {
    media.controls = true; media.preload = "none"; media.playsInline = true;
    if (asset.poster) media.poster = asset.poster;
    media.setAttribute("aria-label", asset.label);
    if (asset.captions) {
      const track = document.createElement("track");
      track.kind = "captions"; track.srclang = "en"; track.label = "English";
      track.src = asset.captions; media.append(track);
    }
  }
  media.addEventListener("error", () => { media.remove(); placeholder.hidden = false; }, { once: true });
  media.src = asset.src;
  placeholder.hidden = true;
  container.append(media);
}
if (cvUrl) {
  const cv = document.getElementById("cv");
  cv.href = cvUrl;
  cv.hidden = false;
}
