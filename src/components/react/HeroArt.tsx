import './react-global';
import HeartIcon from 'icon-tree-animate/icons/heart';
import StarIcon from 'icon-tree-animate/icons/star';
import NotificationIcon from 'icon-tree-animate/icons/notification';
import SettingIcon from 'icon-tree-animate/icons/setting-2';
import HomeIcon from 'icon-tree-animate/icons/home';
import CloudIcon from 'icon-tree-animate/icons/cloud';
import CameraIcon from 'icon-tree-animate/icons/camera';
import MusicIcon from 'icon-tree-animate/icons/music';
import FlashIcon from 'icon-tree-animate/icons/flash';
import GiftIcon from 'icon-tree-animate/icons/gift';
import BookmarkIcon from 'icon-tree-animate/icons/bookmark';
import LocationIcon from 'icon-tree-animate/icons/location';

// Per-icon imports: the bundle only contains these twelve animations.
const blue = '#2f7cf6', green = '#2fb463', orange = '#f08a1c', purple = '#a55bf0', red = '#ee4b55';
const icons = [
  [HeartIcon, red], [StarIcon, orange], [NotificationIcon, purple], [SettingIcon, green],
  [HomeIcon, blue], [CloudIcon, blue], [CameraIcon, orange], [MusicIcon, purple],
  [FlashIcon, orange], [GiftIcon, red], [BookmarkIcon, green], [LocationIcon, blue],
] as const;

export default function HeroArt({ mode = 'loop' }: { mode?: 'loop' | 'static' }) {
  return (
    <div className="hero-art" aria-hidden="true">
      {icons.map(([Ico, color], i) => (
        <div className="art-cell" key={i}>
          <Ico size={72} color={color} mode={mode} className="ti" />
        </div>
      ))}
    </div>
  );
}
