export default function UpdateSticker({ className }: { className: string }) {
  return (
    <img
      src="/media/iris-record-update.webp"
      alt="Update!"
      width={640}
      height={328}
      draggable={false}
      className={className}
    />
  );
}
