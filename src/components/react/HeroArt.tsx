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
const tiles = [
  [HeartIcon, '#ff5d73'], [StarIcon, '#ffc24b'], [NotificationIcon, '#7c6cff'], [SettingIcon, '#3ee0b0'],
  [HomeIcon, '#4aa8ff'], [CloudIcon, '#9aa4ff'], [CameraIcon, '#ff8a4b'], [MusicIcon, '#e46bff'],
  [FlashIcon, '#ffd84b'], [GiftIcon, '#ff5d9e'], [BookmarkIcon, '#3ee0b0'], [LocationIcon, '#4aa8ff'],
] as const;

export default function HeroArt() {
  return (
    <div className="hero-art" aria-hidden="true">
      {tiles.map(([Ico, color], i) => (
        <div className="tile" key={i} style={{ ['--d' as string]: `${(i % 4) * 0.35}s` }}>
          <Ico size={76} color={color} mode="loop" className="ti" />
        </div>
      ))}
    </div>
  );
}
