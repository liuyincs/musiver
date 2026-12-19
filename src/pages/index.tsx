import { useEffect, useRef, useState, type ReactNode } from "react";
import Head from "@docusaurus/Head";
import Layout from "@theme/Layout";
import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import useBaseUrl from "@docusaurus/useBaseUrl";
import Translate, { translate } from "@docusaurus/Translate";
import { FiDownload, FiPlay, FiPause, FiBookOpen, FiMonitor, FiWifi, FiMusic, FiRadio, FiMoon, FiWatch, FiArrowRight } from "react-icons/fi";
import s from "./index.module.css";

const services = [
  { name: "Navidrome", guide: "navidrome-subsonic", icon: "navidrome.svg" },
  { name: "Subsonic", guide: "navidrome-subsonic", icon: "subsonic.svg" },
  { name: translate({ id: "homepage.server.fnos", message: "fnOS Music" }), guide: "fnos-music", icon: "fnos_music.png" },
  { name: translate({ id: "homepage.server.daoliyu", message: "Daoliyu Music" }), guide: "daoliyu", icon: "daoliyu.png" },
  { name: translate({ id: "homepage.server.songloft", message: "Songloft" }), guide: "songloft", icon: "songloft.png" },
  { name: "Jellyfin", guide: "emby-jellyfin", icon: "jellyfin.png" },
  { name: "Plex", guide: "plex", icon: "plex.png" },
  { name: "Emby", guide: "emby-jellyfin", icon: "emby.webp" },
  { name: "Audio Station", guide: "audio-station", icon: "audio_station.png" },
  { name: "Audiobookshelf", guide: "audiobookshelf", icon: "audiobookshelf.png" },
  { name: "Tag My Audio", guide: "tag-my-audio", icon: "tag_my_audio.png", preview: true },
];

function ServerGuides() {
  const viewport = useRef<HTMLDivElement>(null);
  const [manual, setManual] = useState(false);
  const resumeTimer = useRef<number | undefined>(undefined);

  function resumeAfterScroll() {
    setManual(true);
    window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => setManual(false), 2000);
  }

  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(motion.matches);
    sync();
    motion.addEventListener("change", sync);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(viewport.current!);
    return () => {
      observer.disconnect();
      window.clearTimeout(resumeTimer.current);
      motion.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    const row = viewport.current;
    if (!row || !visible || reduced || manual || hovered || focused) return;
    let frame: number;
    let resume: number | undefined;
    let last = performance.now();
    let offset = row.scrollLeft;
    let width = row.scrollWidth / 2;
    const resize = new ResizeObserver(() => { width = row.scrollWidth / 2; });
    resize.observe(row.firstElementChild!);
    const advance = (time: number) => {
      // Keep subpixel progress even when scrollLeft rounds to whole pixels.
      if (width > 0) offset = (offset + Math.min(time - last, 64) * 0.036) % width;
      row.scrollLeft = offset;
      last = time;
      frame = requestAnimationFrame(advance);
    };
    // Leave the compositor free to scroll the page without moving the strip too.
    const pauseForPageScroll = () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(resume);
      resume = window.setTimeout(() => {
        offset = row.scrollLeft;
        last = performance.now();
        frame = requestAnimationFrame(advance);
      }, 180);
    };
    window.addEventListener("scroll", pauseForPageScroll, { passive: true });
    frame = requestAnimationFrame(advance);
    return () => {
      window.removeEventListener("scroll", pauseForPageScroll);
      window.clearTimeout(resume);
      cancelAnimationFrame(frame);
      resize.disconnect();
    };
  }, [visible, reduced, manual, hovered, focused]);

  const images = useBaseUrl("/img/servers");
  return (
    <section className={s.services} aria-labelledby="server-guides">
      <div className={s.serviceHeading}>
        <h2 id="server-guides">
          <Translate id="homepage.services">Choose your server for setup instructions</Translate>
        </h2>
      </div>
      <div className={s.viewport} id="server-list" ref={viewport}
        onPointerEnter={event => setHovered(event.pointerType === "mouse")}
        onPointerLeave={() => setHovered(false)}
        onTouchStart={() => { window.clearTimeout(resumeTimer.current); setManual(true); }}
        onTouchEnd={resumeAfterScroll}
        onTouchCancel={resumeAfterScroll}
        onWheel={event => { if (event.deltaX || event.shiftKey) resumeAfterScroll(); }}
        onFocus={event => {
          if (event.target.matches(":focus-visible")) {
            setFocused(true);
            event.target.scrollIntoView({ block: "nearest", inline: "center" });
          }
        }}
        onBlur={() => setFocused(false)}>
        <div className={s.track}>
          {[false, true].map(duplicate => (
            <div key={String(duplicate)} className={s.serviceLinks} aria-hidden={duplicate || undefined}>
              {services.map(({ name, guide, icon, preview }) => (
                <Link key={icon} tabIndex={duplicate ? -1 : undefined}
                  to={`/docs/${preview ? "experimental" : "servers"}/${guide}`}>
                  <img width="32" height="32" src={`${images}/${icon}`} alt="" />
                  {name}
                  {preview && <small><Translate id="homepage.services.invite">Invite only</Translate></small>}
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const features = [
  {
    Icon: FiMonitor,
    title: translate({
      id: "homepage.features.crossPlatform.title",
      message: "Ten platforms, one library",
    }),
    desc: translate({
      id: "homepage.features.crossPlatform.desc",
      message:
        "iOS, Android, HarmonyOS, macOS, Windows, Linux, Android TV, tvOS, watchOS and Web. From your wrist to your living room, it’s the same library.",
    }),
  },
  {
    Icon: FiWifi,
    title: translate({
      id: "homepage.features.multiSource.title",
      message: "Home or away, it switches for you",
    }),
    desc: translate({
      id: "homepage.features.multiSource.desc",
      message:
        "Give a server its home and remote addresses and Musiver picks the one that connects.",
    }),
  },
  {
    Icon: FiMusic,
    title: translate({
      id: "homepage.features.quality.title",
      message: "Every word on the beat",
    }),
    desc: translate({
      id: "homepage.features.quality.desc",
      message:
        "Word-by-word lyrics light up with the melody, and fill the screen in immersive mode.",
    }),
  },
];

const tour = [
  {
    image: "discover",
    path: "/docs/features/library",
    title: translate({ id: "homepage.tour.discover.title", message: "Explore your library" }),
    desc: translate({
      id: "homepage.tour.discover.desc",
      message: "Browse by album or artist. Find recent additions and old favorites on Discover when your server supports it.",
    }),
  },
  {
    image: "player",
    path: "/docs/features/player",
    title: translate({ id: "homepage.tour.player.title", message: "Set the queue" }),
    desc: translate({
      id: "homepage.tour.player.desc",
      message: "Queue a song without interrupting the current track, or let the sleep timer stop playback when it ends.",
    }),
  },
  {
    image: "lyrics",
    path: "/docs/features/lyrics",
    title: translate({ id: "homepage.tour.lyrics.title", message: "Follow the lyrics" }),
    desc: translate({
      id: "homepage.tour.lyrics.desc",
      message: "Search for missing lyrics in the player, preview a match and adjust the type size and alignment.",
    }),
  },
];

const listeningScenes = [
  {
    Icon: FiWatch,
    path: "/docs/devices/watch",
    title: translate({ id: "homepage.scenes.watch.title", message: "Start your run with Apple Watch" }),
    desc: translate({
      id: "homepage.scenes.watch.desc",
      message: "Leave your phone at home. If your watch can reach your server over Wi-Fi or cellular, you can stream music straight from your library.",
    }),
  },
  {
    Icon: FiDownload,
    path: "/docs/features/offline",
    title: translate({ id: "homepage.scenes.offline.title", message: "Take an album on your commute" }),
    desc: translate({
      id: "homepage.scenes.offline.desc",
      message: "Download an album before you leave. Even underground, find it in your library and play the tracks saved on your device.",
    }),
  },
  {
    Icon: FiRadio,
    path: "/docs/features/player",
    title: translate({ id: "homepage.scenes.discover.title", message: "Keep the music going at work" }),
    desc: translate({
      id: "homepage.scenes.discover.desc",
      message: "On supported servers, members can turn on autoplay to hear similar tracks from their library when the queue ends.",
    }),
  },
  {
    Icon: FiMoon,
    path: "/docs/features/spoken-audio",
    title: translate({ id: "homepage.scenes.sleep.title", message: "Wind down with a book or podcast" }),
    desc: translate({
      id: "homepage.scenes.sleep.desc",
      message: "Pick up where you left off and set a sleep timer. Members can skip intros and outros for a whole book or just one episode.",
    }),
  },
];

function RecordPlayer() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const label = playing
    ? translate({ id: "homepage.demo.pause", message: "Pause preview" })
    : translate({ id: "homepage.demo.play", message: "Play preview" });

  async function toggle() {
    const track = audio.current;
    if (!track) return;
    if (!track.paused) return track.pause();
    setFailed(false);
    try {
      await track.play();
    } catch {
      setFailed(true);
    }
  }

  return (
    <div className={s.player} data-playing={playing}>
      <div className={s.disc} aria-hidden="true" />
      <div className={s.sleeve}>
        <div className={s.album}>Dusk</div>
        <button className={s.listen} type="button" onClick={toggle} aria-label={label}>
          {playing ? <FiPause /> : <FiPlay />}
          {label}
        </button>
        {failed && <span role="alert"><Translate id="homepage.demo.error">Audio unavailable. Try again.</Translate></span>}
      </div>
      <audio ref={audio} preload="none" src={useBaseUrl("/dusk.mp3")}
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)} />
    </div>
  );
}

export default function Home(): ReactNode {
  const { i18n, siteConfig } = useDocusaurusContext();
  const description = translate({
    id: "homepage.meta.desc",
    message: "Stream your private music library from Navidrome, Subsonic, Synology Audio Station or Jellyfin. Listen on your phone, computer, TV or browser with Musiver.",
  });
  const homepage = new URL(siteConfig.baseUrl, siteConfig.url);
  const screenshots = useBaseUrl(
    i18n.currentLocale === "zh-Hans" ? "/img/docs/zh-Hans/features" : "/img/docs/features",
  );
  return (
    <Layout
      title={translate({ id: "homepage.meta.title", message: "Cross-platform NAS Music Player" })}
      description={description}>
      <Head>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Musiver",
            alternateName: "音流",
            url: homepage.href,
            downloadUrl: new URL("download/", homepage).href,
            description,
            applicationCategory: "MultimediaApplication",
            operatingSystem: ["Android", "HarmonyOS", "iOS", "macOS", "Windows", "Linux", "tvOS"],
            offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
          })}
        </script>
      </Head>
      <main className={s.wrapper} data-musiver="">
        <section className={s.hero}>
          <div>
            <div className={s.intro}>
              <FiMusic aria-hidden="true" />
              <Translate id="homepage.hero.category">Personal music player</Translate>
            </div>
            <h1 className={s.title}>
              <Translate id="homepage.hero.title">Your music.</Translate><br />
              <Translate id="homepage.hero.second">Anywhere.</Translate>
            </h1>
            <p className={s.subtitle}>
              <Translate id="homepage.hero.subtitle">Connect Musiver to your NAS or music server and listen to your collection on your phone, computer, TV or browser.</Translate>
            </p>
            <div className={s.buttons}>
              <Link className={s.primary} to="/download">
                <FiDownload /><Translate id="homepage.hero.cta.download">Download free</Translate>
              </Link>
              <Link to="/docs/intro">
                <FiBookOpen /><Translate id="homepage.hero.cta.start">Quick start</Translate>
              </Link>
            </div>
          </div>
          <RecordPlayer />
        </section>
        <ServerGuides />
        <section className={s.features}>
          <img src={useBaseUrl("/img/devices/musiver-devices.png")}
            width="1600" height="1200" decoding="async"
            alt={translate({ id: "homepage.devices.image.alt", message: "Musiver devices preview" })} />
          <div>
            <h2><Translate id="homepage.features.title">Why Musiver</Translate></h2>
            {features.map(({Icon, title, desc}) => (
              <div className={s.feature} key={title}>
                <Icon aria-hidden="true" />
                <div><h3>{title}</h3><p>{desc}</p></div>
              </div>
            ))}
          </div>
        </section>
        <section className={s.tour}>
          <h2><Translate id="homepage.tour.title">Inside Musiver</Translate></h2>
          <div className={s.screens}>
            {tour.map(({ image, path, title, desc }) => (
              <article key={image}>
                <Link to={path}>
                  <div className={s.preview}>
                    <img src={`${screenshots}/iphone-${image}.png`} alt="" loading="lazy" decoding="async" />
                  </div>
                  <h3>{title}</h3>
                </Link>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </section>
        <section className={s.scenes} aria-labelledby="listening-scenes">
          <div className={s.sceneCover}>
            <h2 id="listening-scenes"><Translate id="homepage.scenes.title">From morning to night</Translate></h2>
          </div>
          <div>
            {listeningScenes.map(({ Icon, path, title, desc }) => (
              <Link key={path} to={path} className={s.scene}>
                <Icon aria-hidden="true" />
                <div><h3>{title}</h3><p>{desc}</p></div>
                <FiArrowRight aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
        <div className={s.nextSteps}>
          <section className={s.setup}>
            <h2><Translate id="homepage.setup.title">Play your first song</Translate></h2>
            <p><Translate id="homepage.setup.body">Choose Add Server in Musiver, sign in to your music server and pick an album from your library.</Translate></p>
            <Link to="/docs/getting-started/first-play">
              <Translate id="homepage.setup.link">View setup guide</Translate> <FiArrowRight aria-hidden="true" />
            </Link>
          </section>
          <section className="membership-art">
            <h2><Translate id="homepage.membership.title">Lifetime membership</Translate></h2>
            <p><Translate id="homepage.membership.text">Stream your library for free. Buy once to listen offline, connect more servers and use immersive lyrics.</Translate></p>
            <Link to="/pricing">
              <Translate id="homepage.membership.link">Compare plans</Translate> <FiArrowRight aria-hidden="true" />
            </Link>
          </section>
        </div>
      </main>
    </Layout>
  );
}
