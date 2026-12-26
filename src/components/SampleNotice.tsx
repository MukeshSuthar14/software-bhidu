export function SampleNotice() {
  return (
    <p className="mt-3 text-sm text-mist">
      These are sample videos.
      {process.env.NODE_ENV === "development" &&
        " Set YOUTUBE_API_KEY to show the channel's uploads."}
    </p>
  );
}
