import Icon from './Icon';

/** Video thumbnail placeholder: a play icon and the running time, e.g. "12:40". */
export default function VideoThumb({ duration }: { duration: string }) {
  return (
    <div className="thumb">
      <Icon name="video" />
      <span>{duration}</span>
    </div>
  );
}
